import { advancePath, distance, gateZ, guideRoute, guideSpot, type Point, type Stop } from './navigation';

type Walker = Parameters<typeof advancePath>[0];

// Join the first clear stretch ahead of the guest. Follow the same corners
// through the garden, then step off to one side so the guest can see the exhibit.
export function startLead(id: Stop | 'overlook', host: Walker, guest: Walker, goal: Point) {
  guest.path = guideRoute(guest.pos, goal);
  // At the arch Jack steps aside to wave. Only the guest continues to the railing.
  const dock: Point | undefined = id === 'overlook'
    ? [guest.pos[0] >= 0 ? -1.45 : 1.45, gateZ + 0.24]
    : guideSpot(id, goal, guest.pos);
  const remaining = guest.path.slice();
  let join = guest.pos;
  let lead = 1.55;
  while (remaining.length) {
    const next = remaining[0];
    const length = distance(join, next);
    if (length > lead) {
      const f = lead / length;
      join = [join[0] + (next[0] - join[0]) * f, join[1] + (next[1] - join[1]) * f];
      break;
    }
    lead -= length;
    join = remaining.shift()!;
  }
  const waiting = distance(join, guest.pos) > 1.05 && remaining.length > 0;
  host.path = guideRoute(host.pos, waiting ? join : (dock ?? goal), guest.pos);
  // If the last bend is near the exhibit, take the open side rather than
  // turn back through the guest on the way to the host's mark.
  if (dock && waiting) {
    const last = remaining.at(-2) ?? join;
    if (distance(last, goal) > 1.1) {
      remaining.pop();
      remaining.push(...guideRoute(last, dock, goal));
    } else remaining.push(dock);
  }
  let meeting = waiting;
  const destination = host.path.at(-1);
  if (meeting) host.path = [...host.path, ...remaining];
  return (dt: number) => {
    if (meeting && (!destination || !host.path.includes(destination))) meeting = false;
    const gap = distance(host.pos, guest.pos);
    const atCorner = host.path.length > 1 && distance(host.pos, host.path[0]) < 0.2;
    const wait = !meeting && gap > (atCorner ? 1.75 : 2.2) && guest.path.length;
    if (host.path.length && !wait) {
      advancePath(host, guest, dt, meeting ? 5.2 : 3.45, true);
    } else host.look = Math.atan2(guest.pos[0] - host.pos[0], guest.pos[1] - host.pos[1]);
    if (!meeting && guest.path.length && (!host.path.length || gap > 1.22)) {
      advancePath(guest, host, dt, gap > 1.9 ? 3.85 : 3.25, true);
    }
    return !host.path.length && !guest.path.length;
  };
}
