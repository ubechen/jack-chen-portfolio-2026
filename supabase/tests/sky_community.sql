-- In a disposable development database after applying the migration.
-- Exercise the same role used by the visitors. No test rows are retained.
begin;
set local role anon;
select set_config('request.headers','{"cf-connecting-ip":"sky-community-test"}',true);
do $$
declare
  visitor text := replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-','');
  other_visitor text := replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-','');
  entry jsonb := '{"car":"A80","nickname":"Test","paint":"#dee4ee","centis":5140,"splits":[763,1282,2002,2569,3287,3854,4573,5140]}';
  result jsonb;
  card uuid;
begin
  result := public.sky_board('outer',true,'easy','B',visitor,entry);
  assert (result->>'improved')::boolean;
  assert (result->'rows'->0->>'mine')::boolean;
  assert not (result->'rows'->0 ? 'owner_hash');
  assert not (public.sky_board('outer',true,'easy','all',other_visitor)->'rows'->0->>'mine')::boolean;
  assert public.sky_board('outer',false,'easy','B',visitor)->'rows'='[]'::jsonb;
  assert public.sky_board('outer',true,'hard','B',visitor)->'rows'='[]'::jsonb;
  assert public.sky_board('outer',true,'easy','C',visitor)->'rows'='[]'::jsonb;
  result := public.sky_cards('post',visitor,'Test card','Test');
  card := (result->0->>'id')::uuid;
  assert card is not null and not (result->0 ? 'owner_hash');
  begin
    perform public.sky_cards('remove',other_visitor,p_id=>card);
    raise exception 'unexpected deletion';
  exception when raise_exception then
    if sqlerrm <> 'card unavailable' then raise; end if;
  end;
  perform public.sky_cards('remove',visitor,p_id=>card);
  assert not has_schema_privilege('anon','sky_private','usage');
end $$;
rollback;
