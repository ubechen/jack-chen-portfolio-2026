-- Run inside a transaction and roll back to avoid persisting the test letter.
begin;
do $checks$
declare sample uuid:=gen_random_uuid();
begin
 if has_table_privilege('anon','sky_private.feedback','select')
   or has_table_privilege('authenticated','sky_private.feedback','select')
   or has_function_privilege('anon','public.sky_inbox(integer,text,uuid)','execute')
   or not has_function_privilege('anon','public.sky_feedback(uuid,text,text,text,text)','execute')
   then raise exception 'unexpected grant'; end if;
 begin
  perform public.sky_inbox();
  raise exception 'missing moderator check';
 exception when insufficient_privilege then null; end;
 begin
  perform public.sky_feedback(sample,'版權申訴','test','');
  raise exception 'missing email accepted';
 exception when raise_exception then if sqlerrm<>'invalid feedback' then raise; end if; end;
 perform public.sky_feedback(sample,'意見回饋','中文測試','test@example.com');
 perform public.sky_feedback(sample,'意見回饋','duplicate','test@example.com');
 if (select count(*) from sky_private.feedback where id=sample and message='中文測試')<>1
 then raise exception 'duplicate'; end if;
end $checks$;
rollback;
