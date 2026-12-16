import type { Snack } from './menu';
import { fillCup } from './cups';
import { armSolver, lapPose } from './reach';
import { readingPhone } from './phone';
import * as T from 'three';
import type { Rig } from './actor';
import type { world } from './world';

const smooth = T.MathUtils.smoothstep;
const V = T.Vector3;

// Drive the physical cup and snacks already on the tray. All timing comes from the
// simulation clock so opening a panel or switching tabs pauses the entire gesture.
export function tableBreak({
  refreshments: tray,
  cupSetting,
  servingBoard,
  mug,
  biscuits: cookies,
  burger,
  toast,
  fries,
  snacks,
}: ReturnType<typeof world>) {
  const saucer = mug.position.clone();
  let dish: Snack = '餅乾';
  let portions = cookies;
  let plate = cookies.map(({ biscuit }) => biscuit.position.clone());
  function prepare(order: Snack) {
    dish = order;
    for (const piece of snacks) piece.biscuit.visible = false;
    if (order === '餅乾') portions = cookies;
    else if (order === '漢堡、薯條') {
      portions = [burger, fries[0], fries[1]];
      burger.biscuit.position.set(0.111, 0.135, 0);
      fries[0].biscuit.position.set(0.298, 0.074, -0.064);
      fries[1].biscuit.position.set(0.298, 0.074, 0.066);
    } else if (order === '薯條') {
      portions = fries;
      fries.forEach(({ biscuit }, i) => biscuit.position.set(0.174, 0.072, (i - 1) * 0.132));
    } else {
      portions = order === '漢堡' ? [burger] : [toast];
      portions[0].biscuit.position.set(0.174, order === '漢堡' ? 0.135 : 0.113, 0);
    }
    plate = portions.map(({ biscuit }) => biscuit.position.clone());
    sips = portions.length + 1;
  }
  let liquid: T.Object3D,
    bench = false;
  let turn = 0,
    next = 0,
    start = -1;
  let sips = portions.length + 1;
  // While taking a photo, lower the current snack before freeing either hand.
  // Reversing this motion must not advance the drink level or take another bite.
  const lowerDuration = 0.62;
  let resumeAt = -Infinity;
  function stowProps() {
    mug.position.copy(saucer);
    mug.rotation.set(0, bench ? Math.PI / 2 : Math.PI, 0);
    portions.forEach(({ biscuit }, i) => {
      biscuit.position.copy(plate[i]);
      biscuit.rotation.set(0, 0, 0);
    });
  }
  const phone = readingPhone();
  let finished = Infinity,
    greetedAt = -Infinity;
  let turnToJack = 0;
  let relaxing: 'smile' | 'phone' | 'listen' | 'lap' | undefined;
  function listen(time: number, angle: number) {
    greetedAt = time;
    turnToJack = T.MathUtils.clamp(angle, -1.14, 1.14);
  }
  function stop(rig: Rig) {
    phone.hide();
    cupSetting.visible = tray.visible = false;
    rig.emotion?.('neutral');
    finished = Infinity;
    relaxing = undefined;
    start = -1;
  }
  function fill(left: number) {
    fillCup(mug, left / sips);
  }
  function serve(
    time: number,
    onBench: boolean,
    left: boolean,
    ordered = false,
    barX?: number,
    order: Snack = '餅乾',
  ) {
    prepare(order);
    turn = 0;
    start = -1;
    next = time + 3;
    greetedAt = -Infinity;
    relaxing = undefined;
    bench = onBench;
    tray.scale.setScalar(bench ? 0.76 : 1);
    servingBoard.visible = !ordered;
    const surface = bench ? 0.806 : 0.862;
    tray.position.set(
      bench ? -9.59 : left ? 10.27 : 11.33,
      surface + (ordered ? 0 : 0.033 * tray.scale.x),
      bench ? 7.215 : 7,
    );
    tray.rotation.y = bench ? -Math.PI / 2 : left ? Math.PI / 2 : -Math.PI / 2;
    if (barX !== undefined) {
      tray.position.set(barX, 1.138 + 0.033, -0.48);
      tray.rotation.y = 0;
    }
    cupSetting.scale.copy(tray.scale);
    cupSetting.position.copy(tray.position);
    cupSetting.quaternion.copy(tray.quaternion);
    resumeAt = -Infinity;
    stowProps();
    liquid = mug.children.find((o) => o.userData.liquid)!;
    fill(sips);
    portions.forEach(({ biscuit, full, half }) => {
      biscuit.visible = full.visible = true;
      half.visible = false;
    });
  }
  function defer(time: number) {
    next = time + 3;
  }

  const reach = armSolver(),
    across = new V(1, 0, 0),
    inverse = new T.Quaternion();
  const home = new V(),
    lips = new V(),
    grip = new V(),
    item = new V(),
    offset = new V();
  const toSeat = new T.Matrix4(),
    toTray = new T.Matrix4(),
    rot = new T.Euler();
  const orientation = new T.Quaternion(),
    seatRotation = new T.Quaternion();
  const onThigh = lapPose();
  function update(time: number, rig: Rig, reduced: boolean, loweringSeconds = 0) {
    if (turn >= sips + portions.length) {
      const t = time - finished;
      if (t < 4.2) {
        relaxing = 'smile';
        rig.emotion?.('laugh');
        if (rig.joints && !reduced) {
          rig.joints.head.rotation.z += 0.095 * Math.sin(t * 2);
          rig.joints.head.rotation.x -= 0.09 + 0.038 * Math.cos(t * 5);
        }
      } else {
        rig.emotion?.('neutral');
        const since = time - greetedAt;
        const attention = smooth(since, 0, 0.53) * (1 - smooth(since, 2.1, 2.79));
        const up = 1 - smooth(since, 2.78, 3.64) + smooth(since, 7.6, 8.52);
        relaxing = since < 2.78 ? 'listen' : up < 0.5 ? 'lap' : 'phone';
        phone.read(rig, t - 4.2, reduced, up, attention);
        if (rig.joints) rig.joints.head.rotation.y += turnToJack * attention;
      }
      return;
    }
    if (start < 0) {
      if (time < next) return;
      start = time;
    }
    const sip = turn % 2 === 0,
      index = Math.floor(turn / 2),
      t = Math.max(time, resumeAt) - start;
    const stow = (Math.max(0, resumeAt - time) + loweringSeconds) / lowerDuration;
    const finish = sip ? 3.75 : 4.45;
    const cookie = portions[index];
    const prop = sip ? mug : cookie.biscuit;
    const rest = sip ? saucer : plate[index];
    const side = bench || !sip ? 1 : -1;
    if (sip) fill(sips - index - smooth(t, 1.64, 2.18));
    else {
      cookie.full.visible = t < 1.57;
      cookie.half.visible = t >= 1.57;
      prop.visible = t < 2.82;
    }
    if (t >= finish) {
      prop.position.copy(rest);
      prop.rotation.set(0, sip ? (bench ? Math.PI / 2 : Math.PI) : 0, 0);
      turn++;
      if (turn === sips + portions.length) finished = time;
      start = -1;
      next = time + (sip ? 2.75 : 3.35);
      return;
    }
    const { group, joints } = rig;
    if (stow >= 1 || reduced || !joints) {
      stowProps();
      return;
    }
    const { head, eyes, arms, legs } = joints;
    // A cup must be set back down. A biscuit is gone on the second bite.
    const weight =
      (1 - smooth(stow, 0.59, 1)) *
      smooth(t, 0, 0.58) *
      (1 - (sip ? smooth(t, finish - 0.65, finish) : smooth(t, 2.86, 3.72)));
    const lift =
      (1 - smooth(stow, 0, 0.6)) *
      smooth(t, 0.58, 1.48) *
      (sip ? 1 - smooth(t, finish - 1.42, finish - 0.65) : 1);
    const contact =
      (1 - smooth(stow, 0, 0.35)) *
      (sip
        ? smooth(t, 1.36, 1.88) * (1 - smooth(t, 2.08, 2.39))
        : smooth(t, 1.18, 1.53) * (1 - smooth(t, 1.62, 1.99)) +
          smooth(t, 2.31, 2.74) * (1 - smooth(t, 2.86, 3.1)));
    const chewing = sip ? 0 : smooth(t, 1.57, 1.7) * (1 - smooth(t, 3.34, 3.85));
    // Hinge at the hips and counter-rotate the thighs, leaving the shoes still.
    const lean = (bench ? 0.16 : 0.245) * weight * (1 - lift);
    group.rotation.x = lean;
    group.position.z = -0.78 * Math.sin(lean);
    group.position.y += 0.78 * (1 - Math.cos(lean));
    for (const [i, [hip]] of legs.entries()) {
      hip.rotation.x -= lean;
      if (lean) onThigh(arms[i], hip, i ? 1 : -1, group.userData.female, 1, lean);
    }
    head.rotation.y += side * weight * (bench ? 0.62 : 0.16) * (1 - lift);
    head.rotation.x +=
      0.18 * weight * (1 - lift) - (sip ? 0.155 : 0.038) * contact + chewing * 0.04 * Math.sin(15 * t);
    head.position.y += chewing * 0.009 * Math.cos(15 * t);
    eyes.scale.y *= 1 - (sip ? 0.87 : 0.53) * contact;
    const base = group.parent!;
    head.updateWorldMatrix(true, false);
    tray.updateWorldMatrix(true, false);
    toSeat.copy(base.matrixWorld).invert().multiply(tray.matrixWorld);
    toTray.copy(toSeat).invert();
    home.copy(rest).applyMatrix4(toSeat);
    lips.set(0, 0.072, 0.139).applyMatrix4(head.matrixWorld);
    base.worldToLocal(lips);
    const size = tray.scale.x * prop.scale.x;
    const bun = !sip && cookie === burger;
    const bread = !sip && (bun || cookie === toast);
    const tilt = sip ? -(0.37 + 0.14 * index) * contact : lift * (bread ? 0.15 : 1.14);
    // Aim the near rim, not the centre of the cup, at the moving lower lip.
    orientation.setFromEuler(rot.set(tilt, sip && side < 0 ? Math.PI : 0, 0));
    if (sip) offset.set(0, 0.155, -0.059).multiplyScalar(size);
    else if (bread) offset.set(0, 0, -(t < 1.64 ? 0.118 : 0.082) * size);
    else offset.set(0, 0, -(t < 1.64 ? 0.084 : 0.031) * size);
    offset.applyAxisAngle(across, tilt);
    const retreat = sip ? 0 : 1 - contact;
    lips.sub(offset);
    lips.x += side * 0.043 * retreat;
    lips.y -= 0.143 * retreat;
    lips.z += 0.089 * retreat;
    item.copy(home).lerp(lips, lift);
    item.y += 0.085 * Math.sin(Math.PI * lift);
    prop.position.copy(item).applyMatrix4(toTray);
    seatRotation.copy(tray.quaternion).invert().multiply(base.quaternion);
    prop.quaternion.copy(seatRotation).multiply(orientation);
    grip.set(side * (sip ? 0.081 : 0.045) * size, (sip ? 0.082 : -0.03) * size, 0.016).add(item);
    if (bread) {
      grip.x += 0.024;
      grip.y -= bun ? 0.034 : 0.012;
    }
    grip.y += 0.024 - 0.092 * lift;
    grip.z -= 0.07 - 0.057 * lift;
    grip.sub(group.position).applyQuaternion(inverse.copy(group.quaternion).invert());
    reach(arms[side > 0 ? 1 : 0], grip, side, weight, lift);
  }
  function stats() {
    return {
      turn,
      action: start < 0 ? 'rest' : turn % 2 ? 'bite' : 'sip',
      cookies: portions.filter((b) => b.biscuit.visible).length,
      left: liquid.visible ? Math.round(sips * (1 + liquid.position.y / 0.114)) : 0,
    };
  }
  return {
    serve,
    get dish() {
      return dish;
    },
    stop,
    listen,
    get relaxing() {
      return relaxing;
    },
    suspend(rig: Rig) {
      stowProps();
      phone.hide();
      rig.emotion?.('neutral');
    },
    portraitDelay(time: number) {
      if (start < 0 || (turn % 2 === 1 && !portions[Math.floor(turn / 2)].biscuit.visible)) return 0;
      return Math.max(0, lowerDuration - Math.max(0, resumeAt - time));
    },
    resume(time: number, duration: number) {
      if (start < 0) return;
      start += duration;
      resumeAt = Math.max(time, resumeAt) + duration;
    },
    get finished() {
      return finished;
    },
    defer,
    update,
    stats,
    get onTable() {
      return (
        mug.position.equals(saucer) &&
        portions.every(({ biscuit }, i) => !biscuit.visible || biscuit.position.equals(plate[i]))
      );
    },
    get moving() {
      return start >= 0 || relaxing === 'listen';
    },
  };
}
