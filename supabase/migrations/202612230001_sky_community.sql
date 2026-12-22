-- Only these two RPCs are public. Ownership is a random per-browser or per-card credential.
begin;
create schema sky_private;
revoke all on schema sky_private from public, anon, authenticated;
create table sky_private.scores (
  owner_hash bytea not null,
  circuit text not null,
  backwards boolean not null,
  difficulty text not null,
  grade text not null,
  car text not null,
  paint text not null,
  nickname text not null,
  centis integer not null,
  recorded timestamptz not null default clock_timestamp(),
  primary key (owner_hash,circuit,backwards,difficulty,grade)
);
create index sky_times on sky_private.scores(circuit,backwards,difficulty,centis);
create table sky_private.cards (
  id uuid primary key default gen_random_uuid(),
  posted timestamptz not null default clock_timestamp(),
  name text not null,
  message text not null,
  owner_hash bytea not null unique
);
create table sky_private.cooldowns (
  bucket text primary key,
  touched timestamptz not null default clock_timestamp()
);
alter table sky_private.scores enable row level security;
alter table sky_private.cards enable row level security;
alter table sky_private.cooldowns enable row level security;
revoke all on all tables in schema sky_private from public, anon, authenticated;

-- Limit bursts independently by feature and connection, with a global ceiling.
create function sky_private.guard(feature text) returns void
language plpgsql set search_path = '' as $$
declare
  headers jsonb := coalesce(nullif(current_setting('request.headers',true),''),'{}')::jsonb;
  ip text := coalesce(headers->>'cf-connecting-ip',split_part(headers->>'x-forwarded-for',',',1),'local');
  key_name text := feature || encode(sha256(convert_to(ip,'UTF8')),'hex');
begin
  perform pg_advisory_xact_lock(hashtext('sky.' || feature));
  delete from sky_private.cooldowns where touched < clock_timestamp() - interval '1 minute';
  if (select count(*) from sky_private.cooldowns where bucket like feature || '%') >= 150
    or exists(select from sky_private.cooldowns where bucket=key_name and touched >
      clock_timestamp() - case when feature='card' then interval '6 seconds' else interval '2 seconds' end)
  then raise exception 'cooldown'; end if;
  insert into sky_private.cooldowns(bucket) values (key_name)
    on conflict(bucket) do update set touched=clock_timestamp();
end $$;
revoke execute on function sky_private.guard(text) from public, anon, authenticated;

create function public.sky_board(p_track text,p_reverse boolean,p_level text,p_grade text,p_secret text,
                                 p_run jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  token bytea := sha256(convert_to(p_secret,'UTF8'));
  label text := btrim(p_run->>'nickname');
  model text := p_run->>'car';
  category text;
  finish_time integer := (p_run->>'centis')::integer;
  sector integer;
  previous integer := 0;
  changed integer := 0;
  output jsonb;
begin
  if (p_track in ('exhibit','outer') and p_reverse is not null and p_level in ('easy','hard')
      and p_grade in ('all','SS','S','A','B','C') and p_secret ~ '^[0-9a-f]{64}$') is not true
    then raise exception 'invalid board'; end if;
  if p_run is not null then
    category := case when model in ('Revuelto','Chiron') then 'SS' when model in ('F40','XJ220') then 'S'
      when model in ('959','Zonda') then 'A' when model in ('A80','GC8') then 'B'
      when model in ('F56','500') then 'C' end;
    if (category is not null and (p_grade='all' or category=p_grade)
        and length(label) between 1 and 12 and label !~ '[[:cntrl:]<>]' and label !~ '^[[:space:]]*$'
        and p_run->>'paint' ~ '^#[0-9A-Fa-f]{6}$'
        and finish_time between (case p_track when 'outer' then 1250 else 1650 end) and 360000
        and jsonb_array_length(p_run->'splits')=8) is not true
      then raise exception 'invalid run'; end if;
    -- Four ordered sections per lap. Reject missing and implausibly short sections.
    for sector in select value::integer from jsonb_array_elements_text(p_run->'splits') loop
      if sector is null or sector-previous < (case p_track when 'outer' then 75 else 105 end)
        then raise exception 'invalid splits'; end if;
      previous := sector;
    end loop;
    if previous<>finish_time then raise exception 'invalid finish'; end if;
    perform sky_private.guard('score');
    insert into sky_private.scores as s(owner_hash,circuit,backwards,difficulty,grade,car,paint,nickname,centis)
      values(token,p_track,p_reverse,p_level,category,model,p_run->>'paint',label,finish_time)
      on conflict(owner_hash,circuit,backwards,difficulty,grade) do update
      set car=excluded.car,paint=excluded.paint,nickname=excluded.nickname,centis=excluded.centis,recorded=clock_timestamp()
      where excluded.centis<s.centis;
    get diagnostics changed = row_count;
  end if;
  with personal as (
    select distinct on (owner_hash) * from sky_private.scores
    where circuit=p_track and backwards=p_reverse and difficulty=p_level and (p_grade='all' or grade=p_grade)
    order by owner_hash,centis,recorded
  ), ranked as (
    select rank() over (order by centis) as place, row_number() over (order by centis,recorded,owner_hash) as slot,
      owner_hash=token as mine, nickname,car,paint,grade,centis from personal
  )
  select jsonb_build_object('improved',changed=1,'rows',
    coalesce(jsonb_agg(to_jsonb(r)-'slot' order by slot),'[]'::jsonb)) into output
  from ranked r where slot<=10 or mine;
  return output;
end $$;

create function public.sky_cards(p_action text default 'list', p_key text default null,
                                 p_message text default null,p_name text default '',p_id uuid default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  token bytea := sha256(convert_to(p_key,'UTF8'));
  output jsonb;
begin
  if p_action in ('post','remove') and (p_key ~ '^[0-9a-f]{64}$') is not true
    then raise exception 'invalid key'; end if;
  if p_action='post' then
    if (length(btrim(p_message)) between 1 and 36 and length(p_name)<=10
        and p_message !~ '^[[:space:]]*$' and p_name !~ '[[:cntrl:]]') is not true
      then raise exception 'invalid card'; end if;
    perform sky_private.guard('card');
    insert into sky_private.cards(name,message,owner_hash) values (btrim(p_name),btrim(p_message),token);
    delete from sky_private.cards where id in (select id from sky_private.cards order by posted desc offset 120);
  elsif p_action='remove' then
    delete from sky_private.cards where id=p_id and owner_hash=token;
    if not found then raise exception 'card unavailable'; end if;
  elsif p_action is distinct from 'list' then raise exception 'invalid action';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'message',message,'name',name) order by posted desc),'[]'::jsonb)
    into output from sky_private.cards;
  return output;
end $$;
revoke all on function public.sky_board(text,boolean,text,text,text,jsonb) from public,anon,authenticated;
revoke all on function public.sky_cards(text,text,text,text,uuid) from public,anon,authenticated;
grant execute on function public.sky_board(text,boolean,text,text,text,jsonb) to anon;
grant execute on function public.sky_cards(text,text,text,text,uuid) to anon;
commit;
