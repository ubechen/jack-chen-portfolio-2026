-- Keep original circuit keys for two laps. Suffix only the new distances
-- so legacy clients and pending moderation entries retain their board.
begin;
create or replace function public.sky_board(p_track text,p_reverse boolean,p_level text,p_grade text,p_secret text,
                                 p_run jsonb default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  course text := split_part(p_track,'-',1);
  laps integer;
  token bytea := sha256(convert_to(p_secret,'UTF8'));
  label text := btrim(p_run->>'nickname');
  model text := p_run->>'car';
  category text;
  finish_time integer := (p_run->>'centis')::integer;
  sector integer;
  previous integer := 0;
  hit text;
  changed integer := 0;
  output jsonb;
begin
  if (p_track ~ '^(exhibit|outer)(-[135])?$' and p_reverse is not null and p_level in ('easy','sport','hard')
      and p_grade in ('all','SS','S','A','B','C','T1','T2','T3') and p_secret ~ '^[0-9a-f]{64}$') is not true
    then raise exception 'invalid board'; end if;
  laps := coalesce(nullif(split_part(p_track,'-',2),'')::integer,2);
  if p_run is not null then
    category := case when model in ('Revuelto','Chiron') then 'SS' when model in ('F40','XJ220') then 'S'
      when model in ('959','Zonda') then 'A' when model in ('A80','GC8') then 'B'
      when model in ('F56','500') then 'C'
      when model in ('Patrol','Hwy') then 'T1' when model in ('Taxi','Van') then 'T2'
      when model in ('Post','Bin') then 'T3' end;
    if (category is not null and (p_grade='all' or category=p_grade)
        and length(label) between 1 and 12 and label !~ '[[:cntrl:]<>]' and label !~ '^[[:space:]]*$'
        and p_run->>'paint' ~ '^#[0-9A-Fa-f]{6}$'
        and finish_time between (case course when 'outer' then 625 else 825 end * laps) and 360000
        and jsonb_array_length(p_run->'splits')=4*laps) is not true
      then raise exception 'invalid run'; end if;
    -- Four ordered sections per lap. Reject missing and implausibly short sections.
    for sector in select value::integer from jsonb_array_elements_text(p_run->'splits') loop
      if sector is null or sector-previous < (case course when 'outer' then 75 else 105 end)
        then raise exception 'invalid splits'; end if;
      previous := sector;
    end loop;
    if previous<>finish_time then raise exception 'invalid finish'; end if;
    perform sky_private.guard('score');
    if exists(select from sky_private.scores where owner_hash=token and circuit=p_track
      and backwards=p_reverse and difficulty=p_level and grade=category and hidden)
      then raise exception 'unavailable entry'; end if;
    hit := sky_private.match_text(label);
    if hit is not null then
      insert into sky_private.review_queue(kind,reason,owner_hash,name,run)
      values ('scores','暱稱 · '||hit,token,label,jsonb_build_object('circuit',p_track,
        'backwards',p_reverse,'difficulty',p_level,'grade',category,'car',model,
        'paint',p_run->>'paint','centis',finish_time));
    else
      insert into sky_private.scores as s(owner_hash,circuit,backwards,difficulty,grade,car,paint,nickname,centis)
      values(token,p_track,p_reverse,p_level,category,model,p_run->>'paint',label,finish_time)
      on conflict(owner_hash,circuit,backwards,difficulty,grade) do update
      set car=excluded.car,paint=excluded.paint,nickname=excluded.nickname,centis=excluded.centis,recorded=clock_timestamp(),revision=s.revision+1
      where not s.hidden and excluded.centis<s.centis;
      get diagnostics changed = row_count;
    end if;
  end if;
  with personal as (
    select distinct on (owner_hash) * from sky_private.scores
    where not hidden and circuit=p_track and backwards=p_reverse and difficulty=p_level and (p_grade='all' or grade=p_grade)
    order by owner_hash,centis,recorded
  ), ranked as (
    select rank() over (order by centis) as place, row_number() over (order by centis,recorded,owner_hash) as slot,
      owner_hash=token as mine, nickname,car,paint,grade,centis from personal
  )
  select jsonb_build_object('pending',hit is not null,'improved',changed=1,'rows',
    coalesce(jsonb_agg(to_jsonb(r)-'slot' order by slot),'[]'::jsonb)) into output
  from ranked r where slot<=10 or mine;
  return output;
end $$;
commit;
