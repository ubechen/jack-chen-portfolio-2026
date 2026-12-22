begin;
-- The normalized value is for literal comparisons only. Never compile user-entered regex.
create function sky_private.fold_word(raw text) returns text
language sql immutable strict set search_path='' as $$
  select regexp_replace(lower(normalize(raw,NFKC)), '[[:space:][:punct:]]+', '', 'g')
$$;
revoke all on function sky_private.fold_word(text) from public,anon,authenticated;

create table sky_private.keywords (
  id uuid primary key default gen_random_uuid(),
  word text not null check (length(word) between 1 and 36),
  folded text generated always as (sky_private.fold_word(word)) stored unique check (folded<>''),
  mode text not null check (mode in ('contains','exact','word')),
  updated timestamptz not null default clock_timestamp(),
  revision bigint not null default 1
);
-- Pending scores are independent of the live best for the same visitor and class.
create table sky_private.review_queue (
  id uuid primary key default gen_random_uuid(),
  kind text not null check(kind in ('scores','cards')),
  submitted timestamptz not null default clock_timestamp(),
  reason text not null,
  owner_hash bytea not null,
  name text not null,
  message text,
  run jsonb,
  revision bigint not null default 1,
  check ((kind='cards' and message is not null and run is null)
    or (kind='scores' and run is not null and message is null))
);
create index review_recent on sky_private.review_queue(submitted desc,id);
create unique index pending_card_key on sky_private.review_queue(owner_hash) where kind='cards';
alter table sky_private.keywords enable row level security;
alter table sky_private.review_queue enable row level security;
revoke all on sky_private.keywords,sky_private.review_queue from public,anon,authenticated;

-- Seed the old word list once. Match mode stays editable for every entry.
insert into sky_private.keywords(word,mode)
select word,'contains' from unnest(string_to_array(
  'fuck|fukyou|bitch|asshole|bullshit|dickhead|motherfuk|cocksuck|porn|nigger|nigga|killyourself|killurself|去死|白癡|他媽的|死全家|智障|白痴|低能兒|低能儿|垃圾人|王八蛋|混帳|混账|混蛋|狗屎|狗屁|傻逼|傻比|傻b|賤人|贱人|婊子|廢物|废物|他妈的|雞巴|鸡巴|機掰|雞掰|三小啦|媽的逼|媽的比|妈的逼|妈的比|色情|裸聊|援交|約炮|约炮|加賴|加赖|加line|加好友賺|免費下注|投資群組|線上娛樂城|线上娱乐城|加微信|私訊領|私信领|賭場|赌场|博弈平台|代開發票|代开发票|保證獲利|稳赚不赔|免費領取|免费领取|buyfollowers|freecrypto|你媽的|妳媽的','|')) word;
insert into sky_private.keywords(word,mode)
select a||b||c,'contains' from unnest(array['幹','干','操','草','肏']) a
  cross join unnest(array['你','妳','他','她']) b cross join unnest(array['媽','妈','娘','']) c
  where (a='草' or b in ('他','她')) = (c<>'');
insert into sky_private.keywords(word,mode)
select word,'exact' from unnest(string_to_array('三小|dick|wtf|靠北|幹|幹拎娘|操|垃圾|北七|媽的|妈的|屁孩','|')) word;
insert into sky_private.keywords(word,mode) values ('shit','word'),('cunt','word'),('slut','word');

create function sky_private.match_text(raw text) returns text
language plpgsql stable strict set search_path='' as $$
declare
  s text := lower(normalize(raw,NFKC));
  plain text := sky_private.fold_word(raw);
  alternate text := sky_private.fold_word(translate(s,'014@$','oiaas'));
  matched text;
begin
  if s ~ U&'[\0001-\001F\007F-\009F\200B-\200F\202A-\202E\2060-\206F\FEFF]' then return '隱形或控制字元'; end if;
  if regexp_replace(s,'[[:space:]]','','g') ~ '(https?[:/]|www[.]|[a-z0-9-]+[.。](com|net|org|xyz|tw|cn|io|cc|ru|vip|link|shop|top|me|ly|gg|co)([^a-z]|$)|<[/!]?[a-z])'
    then return '網址或網頁標籤'; end if;
  select word into matched from sky_private.keywords
    where case mode
      when 'contains' then strpos(plain,folded)>0 or strpos(alternate,folded)>0
      when 'exact' then folded in (plain,alternate)
      when 'word' then folded in (plain,alternate) or folded=any(regexp_split_to_array(s,'[^[:alnum:]]+'))
    end
    order by length(folded) desc,word limit 1;
  if matched is not null then return '關鍵字「'||matched||'」'; end if;
  return null;
end $$;
revoke all on function sky_private.match_text(text) from public,anon,authenticated;
create or replace function sky_private.blocked(raw text) returns boolean
language sql stable strict set search_path='' as $$
  select sky_private.match_text(raw) is not null
$$;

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
  hit text;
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


create or replace function public.sky_cards(p_action text default 'list', p_key text default null,
                                 p_message text default null,p_name text default '',p_id uuid default null)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  token bytea := sha256(convert_to(p_key,'UTF8'));
  output jsonb;
  hit text;
  card_id uuid;
begin
  if p_action in ('post','remove') and (p_key ~ '^[0-9a-f]{64}$') is not true
    then raise exception 'invalid key'; end if;
  if p_action='post' then
    if (length(btrim(p_message)) between 1 and 36 and length(p_name)<=10
        and p_message !~ '^[[:space:]]*$' and p_name !~ '[[:cntrl:]]') is not true
      then raise exception 'invalid card'; end if;
    perform sky_private.guard('card');
    hit := concat_ws('、','署名 · '||sky_private.match_text(p_name),'卡片 · '||sky_private.match_text(p_message));
    if exists(select from sky_private.review_queue where kind='cards' and owner_hash=token)
      or exists(select from sky_private.cards where owner_hash=token) then raise exception 'duplicate card'; end if;
    if hit<>'' then
      insert into sky_private.review_queue(kind,reason,owner_hash,name,message)
        values('cards',hit,token,btrim(p_name),btrim(p_message)) returning id into card_id;
      return jsonb_build_object('pending',true,'id',card_id);
    end if;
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

-- Only sky_admin calls this helper, after verifying both account and session.
create function sky_private.review_action(p_kind text,p_action text,p_id uuid,p_revision bigint,
  p_name text,p_message text,p_filter text,p_search text,p_page integer)
returns jsonb language plpgsql set search_path='' as $$
declare
  title text := btrim(p_name);
  content text := btrim(p_message);
  q text := lower(btrim(p_search));
  result jsonb;
  entry sky_private.review_queue;
  changed int;
begin
  if (p_kind in ('keywords','review') and length(q)<=64 and p_page between 0 and 100000
      and p_filter in ('all','scores','cards') and p_action in ('list','edit','delete','restore','add')) is not true
    then raise exception 'invalid request'; end if;
  if p_action='list' then
    with items as (
      select id,updated as stamp,revision,word as name,mode,null::text as kind,null::text as message,
             null::text as reason,null::jsonb as run
        from sky_private.keywords where p_kind='keywords' and
          (q='' or strpos(lower(word),q)>0 or (sky_private.fold_word(q)<>'' and strpos(folded,sky_private.fold_word(q))>0))
      union all
      select id,submitted,revision,name,null,kind,message,reason,run from sky_private.review_queue
        where p_kind='review' and (p_filter='all' or kind=p_filter)
          and (q='' or strpos(lower(concat_ws(' ',name,message,reason,run->>'car')),q)>0)
    ), page as (
      select * from items order by stamp desc, name, id limit 20 offset 20*p_page
    )
    select jsonb_build_object('total',count(*),'rows',coalesce(
      (select jsonb_agg((to_jsonb(p)-'run')||coalesce(p.run,'{}'::jsonb) order by stamp desc,name,id) from page p),
      '[]'::jsonb)) into result from items;
    return result;
  end if;
  if p_kind='keywords' then
    if p_action in ('edit','add') then
      if (length(title) between 1 and 36 and sky_private.fold_word(title)<>''
        and title !~ U&'[\0001-\001F\007F-\009F\200B-\200F\202A-\202E\2060-\206F\FEFF]'
        and content in ('contains','exact','word')) is not true then raise exception 'invalid keyword'; end if;
      begin
        if p_action='add' then
          insert into sky_private.keywords(word,mode) values(title,content);
        else
          update sky_private.keywords set word=title,mode=content,updated=clock_timestamp(),revision=revision+1
            where id=p_id and revision=p_revision;
          if not found then raise exception 'stale'; end if;
        end if;
      exception when unique_violation then raise exception 'duplicate keyword'; end;
    elsif p_action='delete' then
      delete from sky_private.keywords where id=p_id and revision=p_revision;
      if not found then raise exception 'stale'; end if;
    else raise exception 'invalid action'; end if;
    return jsonb_build_object('ok',true);
  end if;

  select * into entry from sky_private.review_queue where id=p_id and revision=p_revision for update;
  if not found then raise exception 'stale'; end if;
  if p_action='edit' then
    if (case entry.kind when 'scores' then length(title) between 1 and 12 and title !~ '^[[:space:]<>]*$'
          and title !~ '[[:cntrl:]<>]' else length(title)<=10 and title !~ '[[:cntrl:]]'
          and length(content) between 1 and 36 and content !~ '^[[:space:]]*$' end) is not true
      then raise exception 'invalid text'; end if;
    update sky_private.review_queue set name=title,message=case when kind='cards' then content end,
      revision=revision+1 where id=p_id;
    return jsonb_build_object('ok',true);
  elsif p_action='restore' then
    -- Deliberate one-item override. Never weaken a rule or unhide a manually hidden score.
    if entry.kind='cards' then
      perform pg_advisory_xact_lock(hashtext('sky.card'));
      insert into sky_private.cards(id,owner_hash,name,message)
        values(entry.id,entry.owner_hash,entry.name,entry.message);
      delete from sky_private.cards where id in
        (select id from sky_private.cards where not hidden order by posted desc offset 120);
    else
      perform pg_advisory_xact_lock(hashtext('sky.score'));
      insert into sky_private.scores as s(owner_hash,circuit,backwards,difficulty,grade,car,paint,nickname,centis,recorded)
      values(entry.owner_hash,entry.run->>'circuit',(entry.run->>'backwards')::boolean,
        entry.run->>'difficulty',entry.run->>'grade',entry.run->>'car',entry.run->>'paint',
        entry.name,(entry.run->>'centis')::integer,entry.submitted)
      on conflict(owner_hash,circuit,backwards,difficulty,grade) do update
        set car=excluded.car,paint=excluded.paint,nickname=excluded.nickname,centis=excluded.centis,
            recorded=excluded.recorded,revision=s.revision+1
        where not s.hidden and excluded.centis<s.centis;
      get diagnostics changed = row_count;
      if changed=0 and exists(select from sky_private.scores where owner_hash=entry.owner_hash
        and circuit=entry.run->>'circuit' and backwards=(entry.run->>'backwards')::boolean
        and difficulty=entry.run->>'difficulty' and grade=entry.run->>'grade' and hidden)
        then raise exception 'hidden best'; end if;
    end if;
  elsif p_action<>'delete' then raise exception 'invalid action'; end if;
  delete from sky_private.review_queue where id=p_id;
  return jsonb_build_object('ok',true,'keptBest',coalesce(changed=0,false));
end $$;
revoke all on function sky_private.review_action(text,text,uuid,bigint,text,text,text,text,integer) from public,anon,authenticated;

-- Authenticate every call, including reads. Never return ownership hashes,
-- account IDs, client addresses, or deletion keys to the dashboard.
create or replace function public.sky_admin(p_kind text, p_action text default 'list', p_id uuid default null,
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
  if p_kind in ('keywords','review') then
    result := sky_private.review_action(p_kind,p_action,p_id,p_revision,p_name,p_message,p_filter,p_search,p_page);
    return result || jsonb_build_object('pending',(select count(*) from sky_private.review_queue));
  end if;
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
    select jsonb_build_object('pending',(select count(*) from sky_private.review_queue),'total',count(*),'hidden',count(*) filter(where hidden),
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
