begin;
set local role anon;
do $$
declare
 n integer;
 circuit_key text;
 visitor text:=repeat('a',64);
 entry jsonb;
 result jsonb;
begin
 foreach n in array array[2,1,3,5] loop
  circuit_key:='exhibit'||case n when 2 then '' else '-'||n::text end;
  perform set_config('request.headers',jsonb_build_object('cf-connecting-ip','lap-test-'||n)::text,true);
  entry:=jsonb_build_object('car','Hwy','paint','#ffffff','nickname','測試','centis',4000*n,
    'splits',(select jsonb_agg(x*1000 order by x) from generate_series(1,4*n) x));
  result:=public.sky_board(circuit_key,false,'sport','T1',visitor,entry);
  assert (result->>'improved')::boolean;
  begin
   perform public.sky_board(circuit_key,false,'sport','T1',visitor,
      jsonb_set(entry,'{splits}',(entry->'splits')-0));
   raise exception 'accepted wrong number of splits';
  exception when raise_exception then
   if sqlerrm<>'invalid run' then raise; end if;
  end;
 end loop;
 foreach n in array array[1,2,3,5] loop
  circuit_key:='exhibit'||case n when 2 then '' else '-'||n::text end;
  result:=public.sky_board(circuit_key,false,'sport','all',visitor);
  assert (result#>>'{rows,0,centis}')::integer=4000*n;
 end loop;
 begin
  perform public.sky_board('exhibit-2',false,'sport','T1',visitor);
  raise exception 'accepted duplicate key';
 exception when raise_exception then
  if sqlerrm<>'invalid board' then raise; end if;
 end;
end $$;
rollback;
