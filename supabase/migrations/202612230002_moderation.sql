begin;
-- A single slot, populated out of band. Neither public registration nor profile
-- metadata can appoint a moderator. Removing the Auth user revokes the slot.
create table sky_private.moderator (
  singleton boolean primary key default true check (singleton),
  user_id uuid not null unique references auth.users(id) on delete cascade
);
alter table sky_private.moderator enable row level security;
revoke all on sky_private.moderator from public, anon, authenticated;

alter table sky_private.scores
  add column id uuid not null unique default gen_random_uuid(),
  add column hidden boolean not null default false,
  add column revision bigint not null default 1;
alter table sky_private.cards
  add column hidden boolean not null default false,
  add column revision bigint not null default 1;
create index sky_scores_recent on sky_private.scores(recorded desc,id);
create index sky_cards_recent on sky_private.cards(posted desc,id);

-- Keep the submitted display text intact. Only compare a normalized copy.
create function sky_private.blocked(raw text) returns boolean
language plpgsql immutable strict set search_path = '' as $$
declare
  s text := lower(normalize(raw, NFKC));
  compact text;
begin
  if s ~ U&'[\0001-\001F\007F-\009F\200B-\200F\202A-\202E\2060-\206F\FEFF]' then return true; end if;
  s := regexp_replace(s, '[[:space:]]', '', 'g');
  if s ~ '(https?[:/]|www[.]|[a-z0-9-]+[.。](com|net|org|xyz|tw|cn|io|cc|ru|vip|link|shop|top|me|ly|gg|co)([^a-z]|$)|[a-z0-9-]+[.](com|net)[.]|<[/!]?[a-z])'
    then return true; end if;
  compact := regexp_replace(translate(s,'014@$','oiaas'),'[^a-z0-9一-鿿]','','g');
  return compact ~ '(fuck|fukyou|bitch|asshole|bullshit|dickhead|motherfuk|cocksuck|porn|n[i1]gg(er|a)|kill(yourself|urself)|去死|白癡|他媽的|死全家|智障|白痴|低能兒|低能儿|垃圾人|王八蛋|混[帳账蛋]|狗[屎屁]|傻[逼比b]|[賤贱]人|婊子|廢物|废物|[幹干操草肏][你妳他她][媽妈娘]|[幹干操肏][你妳]|[他你妳]媽的|他妈的|雞巴|鸡巴|機掰|雞掰|三小啦|[媽妈]的[逼比]|色情|裸聊|援交|約炮|约炮|加賴|加赖|加line|加好友賺|免費下注|投資群組|線上娛樂城|线上娱乐城|加微信|私訊領|私信领|賭場|赌场|博弈平台|代開發票|代开发票|保證獲利|稳赚不赔|免費領取|免费领取|buyfollowers|freecrypto)'
    or lower(normalize(raw, NFKC)) ~ '\m(shit|cunt|slut)\M'
    or compact ~ '^(三小|shit|dick|cunt|slut|wtf|靠北|幹|幹拎娘|操|垃圾|白癡|北七|媽的|妈的|屁孩)$';
end $$;
revoke execute on function sky_private.blocked(text) from public, anon, authenticated;
update sky_private.scores set hidden=true where sky_private.blocked(nickname);
update sky_private.cards set hidden=true where sky_private.blocked(name) or sky_private.blocked(message);

create or replace function public.sky_board(p_track text,p_reverse boolean,p_level text,p_grade text,p_secret text,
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
    if length(label)>12 or sky_private.blocked(label) then raise exception 'blocked'; end if;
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
    if exists(select from sky_private.scores where owner_hash=token and circuit=p_track
      and backwards=p_reverse and difficulty=p_level and grade=category and hidden)
      then raise exception 'unavailable entry'; end if;
    insert into sky_private.scores as s(owner_hash,circuit,backwards,difficulty,grade,car,paint,nickname,centis)
      values(token,p_track,p_reverse,p_level,category,model,p_run->>'paint',label,finish_time)
      on conflict(owner_hash,circuit,backwards,difficulty,grade) do update
      set car=excluded.car,paint=excluded.paint,nickname=excluded.nickname,centis=excluded.centis,recorded=clock_timestamp(),revision=s.revision+1
      where not s.hidden and excluded.centis<s.centis;
    get diagnostics changed = row_count;
  end if;
  with personal as (
    select distinct on (owner_hash) * from sky_private.scores
    where not hidden and circuit=p_track and backwards=p_reverse and difficulty=p_level and (p_grade='all' or grade=p_grade)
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

create or replace function public.sky_cards(p_action text default 'list', p_key text default null,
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
    if sky_private.blocked(p_name) or sky_private.blocked(p_message) then raise exception 'blocked'; end if;
    perform sky_private.guard('card');
    insert into sky_private.cards(name,message,owner_hash) values (btrim(p_name),btrim(p_message),token);
    delete from sky_private.cards where id in (select id from sky_private.cards where not hidden order by posted desc offset 120);
  elsif p_action='remove' then
    delete from sky_private.cards where id=p_id and owner_hash=token;
    if not found then raise exception 'card unavailable'; end if;
  elsif p_action is distinct from 'list' then raise exception 'invalid action';
  end if;
  select coalesce(jsonb_agg(jsonb_build_object('id',id,'message',message,'name',name) order by posted desc),'[]'::jsonb)
    into output from sky_private.cards where not hidden;
  return output;
end $$;
-- Authenticate every call, including reads. Never return ownership hashes,
-- account IDs, client addresses, or deletion keys to the dashboard.
create function public.sky_admin(p_kind text, p_action text default 'list', p_id uuid default null,
  p_revision bigint default null, p_name text default null, p_message text default null,
  p_filter text default 'all', p_search text default '', p_page integer default 0)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  result jsonb;
  title text := btrim(p_name);
  content text := btrim(p_message);
  query_text text := lower(btrim(p_search));
  visible_filter boolean := case p_filter when 'hidden' then true when 'visible' then false end;
  affected int := 0;
begin
  if not exists (
    select 1 from sky_private.moderator m join auth.sessions s on s.user_id=m.user_id
    where m.user_id=auth.uid() and s.id=(auth.jwt()->>'session_id')::uuid
      and (s.not_after is null or s.not_after > now())
  ) then raise exception 'forbidden' using errcode='42501'; end if;
  if (p_kind in ('scores','cards') and p_filter in ('all','visible','hidden')
      and length(query_text)<=64 and p_page between 0 and 100000
      and p_action in ('list','hide','restore','edit','delete')) is not true
    then raise exception 'invalid request'; end if;

  if p_action='list' then
    -- One snapshot for counts and the current page, newest first.
    with items as (
      select id,hidden,revision,recorded as stamp,nickname as name,null::text as message,
        circuit,backwards,difficulty,grade,car,centis from sky_private.scores
        where p_kind='scores' and (query_text='' or strpos(lower(nickname||' '||car),query_text)>0)
      union all
      select id,hidden,revision,posted,name,message,null,null,null,null,null,null
        from sky_private.cards where p_kind='cards'
          and (query_text='' or strpos(lower(name||' '||message),query_text)>0)
    ), page as (
      select * from items where visible_filter is null or hidden=visible_filter
        order by stamp desc, id limit 20 offset (20*p_page)
    )
    select jsonb_build_object('total',count(*),'hidden',count(*) filter(where hidden),
      'rows',coalesce((select jsonb_agg(to_jsonb(p) order by stamp desc,id) from page p),'[]'::jsonb))
    into result from items;
    return result;
  end if;

  if p_action='edit' then
    if (case when p_kind='scores' then length(title) between 1 and 12 and title !~ '^[[:space:]]*$'
          else length(title)<=10 and length(content) between 1 and 36 and content !~ '^[[:space:]]*$' end) is not true
       or title ~ '[<>]' then raise exception 'invalid text'; end if;
    if sky_private.blocked(title) or (p_kind='cards' and sky_private.blocked(content))
       then raise exception 'blocked'; end if;
  end if;

  if p_kind='scores' then
    if p_action='delete' then
      delete from sky_private.scores where id=p_id and revision=p_revision;
    else
      update sky_private.scores set
        nickname=case when p_action='edit' then title else nickname end,
        hidden=case p_action when 'hide' then true when 'restore' then false else hidden end,
        revision=revision+1
        where id=p_id and revision=p_revision;
    end if;
  else
    if p_action='delete' then
      delete from sky_private.cards where id=p_id and revision=p_revision;
    else
      update sky_private.cards set
        name=case when p_action='edit' then title else name end,
        message=case when p_action='edit' then content else message end,
        hidden=case p_action when 'hide' then true when 'restore' then false else hidden end,
        revision=revision+1
        where id=p_id and revision=p_revision;
    end if;
  end if;
  get diagnostics affected = row_count;
  if affected<>1 then raise exception 'stale'; end if;
  return jsonb_build_object('ok',true);
end $$;
revoke all on function public.sky_admin(text,text,uuid,bigint,text,text,text,text,integer) from public, anon, authenticated;
grant execute on function public.sky_admin(text,text,uuid,bigint,text,text,text,text,integer) to authenticated;
notify pgrst, 'reload schema';
commit;
