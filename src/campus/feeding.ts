// Minutes on the campus clock. Crossing a slot by scrubbing the clock
// should not queue missed meals, nor feed twice after rewinding.
const slots = [540, 690, 990];
export function feedingSchedule() {
  const served = new Set<number>();
  let day = '',
    pending: number | undefined;
  function clock(hour: number, today = new Date().toDateString()) {
    if (today !== day) {
      served.clear();
      pending = undefined;
      day = today;
    }
    const minute = Math.round(hour * 60);
    if (
      pending !== undefined &&
      (minute < pending || minute >= (pending === 540 ? 690 : pending === 690 ? 720 : 1260))
    )
      pending = undefined;
    const due = slots.find((s) => minute >= s && minute < s + 5);
    if (due !== undefined && !served.has(due)) pending = due;
  }
  return {
    clock,
    get slot() {
      return pending;
    },
    get due() {
      return pending !== undefined;
    },
    // Commit on first sip. An interrupted approach remains pending.
    served() {
      if (pending !== undefined) served.add(pending);
      pending = undefined;
    },
    stats: () => ({ pending, served: [...served] }),
  };
}
