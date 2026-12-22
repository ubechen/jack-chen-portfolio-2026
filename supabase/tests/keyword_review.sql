-- Exercise the private worker as the database owner, without changing the admin account.
begin;
do $$
declare
  prefix text := left(replace(gen_random_uuid()::text,'-',''),9);
  secret text := replace(gen_random_uuid()::text,'-','')||replace(gen_random_uuid()::text,'-','');
  rec jsonb;
  entry jsonb;
  result jsonb;
  sample jsonb := jsonb_build_object('car','A80','nickname',prefix,'paint','#f9f9f9',
    'centis',5140,'splits',jsonb_build_array(763,1282,2002,2569,3287,3854,4573,5140));
begin
  if has_function_privilege('anon','public.sky_admin(text,text,uuid,bigint,text,text,text,text,integer)','execute')
     or has_function_privilege('authenticated','sky_private.review_action(text,text,uuid,bigint,text,text,text,text,integer)','execute')
     or has_table_privilege('anon','sky_private.review_queue','select')
     or has_table_privilege('authenticated','sky_private.keywords','update') then raise exception 'unexpected grant'; end if;
  begin
    perform public.sky_admin('keywords','add',p_name=>prefix,p_message=>'contains');
    raise exception 'unexpected access';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.headers',jsonb_build_object('cf-connecting-ip',prefix)::text,true);
  perform sky_private.review_action('keywords','add',null,null,prefix,'exact','all','',0);
  rec:= sky_private.review_action('keywords','list',null,null,null,null,'all',prefix,0)->'rows'->0;
  if rec is null or not sky_private.blocked(upper(prefix)) or sky_private.blocked(prefix||'ABC') then
    raise exception 'exact comparison'; end if;
  perform sky_private.review_action('keywords','edit',(rec->>'id')::uuid,1,prefix,'contains','all','',0);
  if not sky_private.blocked(prefix||'ABC') then raise exception 'partial comparison'; end if;
  begin
    perform sky_private.review_action('keywords','add',null,null,upper(prefix),'exact','all','',0);
    raise exception 'unexpected duplicate';
  exception when raise_exception then
    if sqlerrm<>'duplicate keyword' then raise; end if;
  end;
  result:=public.sky_cards('post',secret,'審核測試',prefix);
  if (result->>'pending') is distinct from 'true' or exists(select from sky_private.cards where id=(result->>'id')::uuid)
      then raise exception 'card escaped'; end if;
  result:=public.sky_board('outer',true,'easy','B',secret,sample);
  if (result->>'pending') is distinct from 'true' or exists(select from sky_private.scores where nickname=prefix)
      then raise exception 'score escaped'; end if;
  perform sky_private.review_action('keywords','delete',(rec->>'id')::uuid,2,null,null,'all','',0);
  result:=sky_private.review_action('review','list',null,null,null,null,'all',prefix,0);
  if sky_private.blocked(prefix) or (result->>'total')::int<>2 or result::text like '%owner_hash%' then
    raise exception 'invalid review data'; end if;
  for entry in select value from jsonb_array_elements(result->'rows') loop
    if strpos(entry->>'reason',prefix)=0 then raise exception 'missing reason'; end if;
    perform sky_private.review_action('review','restore',(entry->>'id')::uuid,1,null,null,'all','',0);
  end loop;
  if not exists(select from sky_private.cards where name=prefix) or
    not exists(select from sky_private.scores where nickname=prefix and centis=5140) then
      raise exception 'restore failed'; end if;
end $$;
rollback;
