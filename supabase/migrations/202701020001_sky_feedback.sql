-- Private portfolio mail. The public RPC has no read or list action.
begin;
create table sky_private.feedback (
  id uuid primary key,
  stamp timestamptz not null default clock_timestamp(),
  category text not null check (category in ('鼓勵打氣','許願清單','意見回饋','合作洽詢','版權申訴')),
  message text not null check (char_length(message) between 1 and 1500),
  email text not null default '' check (char_length(email)<=254)
);
alter table sky_private.feedback enable row level security;
revoke all on table sky_private.feedback from public, anon, authenticated;
create index sky_feedback_time on sky_private.feedback(stamp desc);

create function public.sky_feedback(p_id uuid, p_category text, p_message text, p_email text default '', p_website text default '')
returns boolean language plpgsql security definer set search_path='' as $$
declare
  msg text := btrim(p_message, E' \r\n\t');
  contact text := btrim(p_email);
begin
  if (p_id is not null and p_website='' and p_category in ('鼓勵打氣','許願清單','意見回饋','合作洽詢','版權申訴')
      and char_length(msg) between 1 and 1500 and msg ~ '[^[:space:]]'
      and char_length(contact)<=254 and (
        (contact='' and p_category not in ('合作洽詢','版權申訴')) or
        contact ~ '^[a-zA-Z0-9._%+~-]+@[a-zA-Z0-9.-]+\.[a-zA-Z0-9-]+$'
      )) is not true then raise exception 'invalid feedback'; end if;
  perform pg_advisory_xact_lock(hashtext('sky.feedback'));
  if exists(select from sky_private.feedback where id=p_id) then return true; end if;
  perform sky_private.guard('feedback');
  if (select count(*) from sky_private.feedback where stamp>now()-interval '1 hour')>=100
    then raise exception 'cooldown'; end if;
  delete from sky_private.feedback where stamp < now()-interval '30 days';
  insert into sky_private.feedback(id,category,message,email) values(p_id,p_category,msg,contact);
  return true;
end $$;
revoke all on function public.sky_feedback(uuid,text,text,text,text) from public,anon,authenticated;
grant execute on function public.sky_feedback(uuid,text,text,text,text) to anon,authenticated;

create function public.sky_inbox(p_page integer default 0, p_search text default '', p_remove uuid default null)
returns jsonb language plpgsql security definer set search_path='' as $$
declare
  result jsonb;
begin
  if not exists (
    select 1 from sky_private.moderator m join auth.sessions s on s.user_id=m.user_id
    where m.user_id=auth.uid() and s.id=(auth.jwt()->>'session_id')::uuid
      and (s.not_after is null or s.not_after > now())
  ) then raise exception 'forbidden' using errcode='42501'; end if;
  if (p_page between 0 and 100000 and length(p_search)<=64) is not true
    then raise exception 'invalid request'; end if;
  delete from sky_private.feedback where stamp < now()-interval '30 days' or id=p_remove;
  with matches as (
    select * from sky_private.feedback
    where strpos(lower(category||' '||message||' '||email),lower(p_search))>0
  ), page as (
    select * from matches order by stamp desc,id limit 20 offset p_page*20
  )
  select jsonb_build_object('total',(select count(*) from matches),
    'rows',coalesce((select jsonb_agg(page order by stamp desc,id) from page),'[]'::jsonb))
  into result;
  return result;
end $$;
revoke all on function public.sky_inbox(integer,text,uuid) from public,anon,authenticated;
grant execute on function public.sky_inbox(integer,text,uuid) to authenticated;
notify pgrst,'reload schema';
commit;
