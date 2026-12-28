-- Keep previous delivery van entries and submissions from cached clients.
-- Extend only the T2 roster in the installed lap-aware ranking function.
begin;
do $migration$
declare
  current_fn text := pg_get_functiondef('public.sky_board(text,boolean,text,text,text,jsonb)'::regprocedure);
  before_t2 constant text := $old$when model in ('Taxi','Van') then 'T2'$old$;
  after_t2 constant text := $new$when model in ('Taxi','Van','Uber') then 'T2'$new$;
begin
  if strpos(current_fn, after_t2) > 0 then return; end if;
  if strpos(current_fn, before_t2) = 0 or strpos(current_fn, '4*laps') = 0 then
    raise exception 'Unexpected sky_board version';
  end if;
  execute replace(current_fn, before_t2, after_t2);
end
$migration$;

-- Use an intentionally incomplete set of splits. This must pass vehicle
-- validation but stop before rate limiting, moderation or score insertion.
do $check$
declare
  test_car text;
begin
  foreach test_car in array array['Taxi','Van','Uber'] loop
    begin
      perform public.sky_board('outer-1',false,'sport','T2',repeat('0',64),
        jsonb_build_object('car',test_car,'paint','#aaaaaa','nickname','test',
                           'centis',4000,'splits',jsonb_build_array(1000,2000,3000,3000)));
      raise exception 'Invalid splits accepted';
    exception when raise_exception then
      if sqlerrm <> 'invalid splits' then raise; end if;
    end;
  end loop;
end
$check$;
commit;
