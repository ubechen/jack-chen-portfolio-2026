-- Disposable dev database only. Roll back fixtures and do not change real ownership.
begin;
do $$
begin
  assert sky_private.blocked('白 癡');
  assert sky_private.blocked('Ｆ.u.C.K');
  assert sky_private.blocked('加 LINE');
  assert sky_private.blocked('https://example.org');
  assert not sky_private.blocked('新年快樂，祝你今年拿第一！');
  assert not sky_private.blocked('Jack 500');
  assert not has_function_privilege('anon','public.sky_admin(text,text,uuid,bigint,text,text,text,text,integer)','execute');
  assert not has_table_privilege('authenticated','sky_private.moderator','insert');
  assert not has_table_privilege('anon','sky_private.cards','select');
  assert not has_table_privilege('authenticated','sky_private.scores','update');
  begin
    perform public.sky_admin('cards');
    raise exception 'unexpected access';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.sky_cards('post',repeat('a',64),'加 LINE','Someone');
    raise exception 'unfiltered card';
  exception when raise_exception then
    if sqlerrm <> 'blocked' then raise; end if;
  end;
end $$;
rollback;
