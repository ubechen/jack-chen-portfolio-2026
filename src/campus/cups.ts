import * as T from 'three';
import { drinks, type Drink, type Temperature } from './menu';

// Both cups have the same rim and grip anchors. Keep the moving liquid surface
// shared with the table animation, so the last sip really empties the glass.
function glassware(cup: T.Group) {
  const surface = cup.children.find(
    (o) => o instanceof T.Mesh && o.material.color.getHex() === 0x6d4028,
  ) as T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
  surface.material = surface.material.clone();
  surface.userData.liquid = true;
  const ceramic = cup.children.filter((o) => o !== surface);
  const glass = new T.Group();
  const shell = new T.Mesh(
    new T.CylinderGeometry(0.065, 0.055, 0.155, 22, 1, true),
    new T.MeshBasicMaterial({ color: 0xb6e8f6, transparent: true, opacity: 0.24, depthWrite: false }),
  );
  shell.position.y = 0.08;
  glass.add(shell);
  const rim = new T.MeshBasicMaterial({
    color: 0xe4f9ff,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
  });
  for (const bottom of [false, true]) {
    const ring = new T.Mesh(new T.TorusGeometry(bottom ? 0.053 : 0.063, bottom ? 0.006 : 0.003, 6, 22), rim);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = bottom ? 0.008 : 0.158;
    glass.add(ring);
  }
  const liquid = new T.Mesh(new T.CylinderGeometry(0.054, 0.05, 0.136, 18), surface.material);
  const ice = new T.Group(),
    cube = new T.BoxGeometry(0.031, 0.022, 0.031);
  for (let i = 0; i < 3; i++) {
    const block = new T.Mesh(cube, rim);
    block.position.set(Math.cos(i * 2.1) * 0.031, 0, Math.sin(i * 2.1) * 0.031);
    block.rotation.set(0.23, i * 0.7, 0.27);
    ice.add(block);
  }
  glass.add(liquid, ice);
  cup.add(glass);
  return { glass, liquid, ice, surface, ceramic };
}
const sets = new WeakMap<T.Group, ReturnType<typeof glassware>>();
export function serveCup(cup: T.Group, drink: Drink, temperature: Temperature) {
  const set = sets.get(cup) ?? glassware(cup);
  sets.set(cup, set);
  const iced = temperature === 'iced';
  set.glass.visible = iced;
  set.ceramic.forEach((p) => (p.visible = !iced));
  set.surface.material.color.set(drinks[drink].liquid);
  fillCup(cup, 1);
}
export function fillCup(cup: T.Group, amount: number) {
  const { liquid, ice, surface, glass } = sets.get(cup)!;
  surface.visible = amount > 0;
  surface.position.y = -0.114 * (1 - amount);
  if (glass.visible) {
    liquid.visible = ice.visible = surface.visible;
    liquid.scale.y = (0.136 + surface.position.y) / 0.136;
    liquid.position.y = 0.078 + surface.position.y / 2;
    ice.position.y = 0.147 + surface.position.y;
  }
}
