-- Test as the public client in a disposable database.
begin;
set local role anon;
do $$
declare
  visitor text := repeat('e',64);
  entry jsonb := '{"car":"Revuelto","nickname":"小風","paint":"#69c326","centis":5695,"splits":[763,1282,2002,2569,3287,3854,4573,5695]}';
  result jsonb;
  fleet text[] := array['Patrol','Hwy','Taxi','Van','Post','Bin'];
  grade text;
begin
  perform set_config('request.headers','{"cf-connecting-ip":"sport-board"}',true);
  result:=public.sky_board('exhibit',false,'sport','SS',visitor,entry);
  assert (result->>'improved')::boolean and result#>>'{rows,0,nickname}'='小風';
  assert public.sky_board('exhibit',false,'sport','all',visitor)#>>'{rows,0,grade}'='SS';
  assert public.sky_board('exhibit',false,'easy','all',visitor)->'rows'='[]'::jsonb;
  assert public.sky_board('exhibit',false,'hard','all',visitor)->'rows'='[]'::jsonb;
  assert public.sky_board('exhibit',true,'sport','all',visitor)->'rows'='[]'::jsonb;
  for i in 1..6 loop
    perform set_config('request.headers',jsonb_build_object('cf-connecting-ip','fleet-'||i)::text,true);
    grade:='T'||((i+1)/2);
    entry:=jsonb_set(entry,'{car}',to_jsonb(fleet[i]));
    begin
      perform public.sky_board('outer',true,'sport','SS',visitor,entry);
      raise exception 'incorrect grade allowed';
    exception when raise_exception then
      if sqlerrm<>'invalid run' then raise; end if;
    end;
    result:=public.sky_board('outer',true,'sport',grade,lpad(i::text,64,'0'),entry);
    assert (result->>'improved')::boolean and result#>>'{rows,0,grade}'=grade;
  end loop;
end $$;
rollback;
