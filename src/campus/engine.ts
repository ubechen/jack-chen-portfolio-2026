import { besideGarage, skyRushGarage, type GarageChoice } from './garage';
import { gateBird } from './bulbul';
import { startLead } from './lead';
import { visits, type Walk } from './visits';
import { guideCamera, type GuideView } from './guideCamera';
import { feedingSchedule } from './feeding';
import { familyTrip, babyHours } from './family';
import { campusArrival } from './arrival';
import { strollerTour, promenade, strollNotes } from './stroll';
import { leisureTime } from './leisure';
import { mapHelpMs } from './plan';
import { readingPhone } from './phone';
import * as T from 'three';
import { companions, type Pet } from './companions';
import { bedtime, clockMinute, sunlight, getLighting, isDark } from './lighting';
import { cycleMotion, courses, rideNotes, type RideNote, type Trip } from './cycling';
import { cradle } from './cradle';
import { tableBreak } from './rest';
import { tableService } from './service';
import { dailyPlate, type Drink, type Temperature, type Snack } from './menu';
import { serveCup } from './cups';
import type { Mood } from './expressions';
import { actor, makeActor, dress, actorFiles, type Outfit, type Pose, type Rig } from './actor';
import { contact, world } from './world';
import { dressJack } from './jack-holiday';
import { christmas } from './christmas';
import { readHoliday, type Holiday } from './season';
import { tree } from './navigation';
import {
  isProject,
  gateZ,
  homes,
  walkEnd,
  slope,
  stairs,
  totalDrop,
  lowerEnd,
  groundHeight,
  outsideCampus,
  approachPoint,
  inReach,
  nearbyPlace,
  bedside,
  barista,
  stools,
  barDock,
  stoolIndex,
  stoolZ,
  routeToJack,
  guideRoute,
  guideSpot,
  advancePath,
  yieldToVisitor,
  byId,
  clear,
  distance,
  places,
  route,
  walkable,
  type Point,
  type Stop,
} from './navigation';
import spec from './campus.json';
export type Mode = 'entry' | 'free' | 'inspect';
export type Activity = 'sit' | 'ride' | 'coffee';
export type Backdrop = 'gate' | 'lab' | 'cafe';
export type SelfieView = 'here' | 'view' | 'city' | 'wheel' | 'hotel' | 'port' | 'cable';
// Position, azimuth and downward tilt. Move the viewpoint to frame each
// landmark while keeping the same 24 mm equivalent lens on both layers.
const portraits = {
  city: [0.24, 0.79, 23.56, -0.035, 0.256],
  hotel: [5.25, -1.08, 30.36, -0.369, 0.245],
  wheel: [-4.78, -1.53, 28.17, 0.398, 0.32],
  port: [22, 1, 35, -0.34, 0.63],
  cable: [-32.7, 1.17, 43.2, 0.056, 0.29],
} as const;
function portraitCamera() {
  const aspect = 4 / 5;
  const camera = new T.PerspectiveCamera(undefined, aspect, 0.05, 125);
  // Match the full-frame diagonal for the 4:5 portrait sensor. Three uses
  // filmGauge as the longer edge, which is vertical in portrait orientation.
  camera.filmGauge = Math.hypot(36, 24) / Math.hypot(1, aspect);
  camera.setFocalLength(24);
  return camera;
}
const stories: Partial<Record<Stop, string[]>> = {
  studio: ['歡迎來到我的工作室，這裡有我的工作方式和教學資源。'],
  booth: ['挑一個喜歡的背景，一起拍張明信片吧！'],
  media: ['選一台車，跟我在園區上空比兩圈吧！', '想慢慢逛？開啟自由探索，從賽道上看展品。'],
  collection: ['這一櫃都是我收藏的模型車。靠近看，你喜歡哪一台？'],
  cafe: ['想要喝一杯咖啡嗎？', '要不要休息一下？這裡也有鮮奶茶喔！', '想喝拿鐵，還是卡布奇諾？'],
  moldmage: [
    '模具廠收到圖面，報價前要先做什麼？',
    '這張工程圖，藏著業助每天重複的工作。',
    '想看看我們怎麼測量整理圖面的時間嗎？',
  ],
  babyflow: [
    '換人照顧寶寶時，怎麼讓交接更簡單？',
    '一手抱著寶寶，還能怎麼記錄奶量？',
    '上次幾點餵奶？交接時最常問的就是這句。',
  ],
  'amr-robot': [
    '這台機器人今天跑了幾趟？來看中控台。',
    '醫院和賣場需要的機器人有什麼不同？',
    '機器人卡住了，管理員怎麼知道它在哪？',
  ],
  'ai-pc': [
    '多了一片螢幕，操作會有什麼不同？',
    '十個 AI 功能，你會優先做哪個？',
    '想像你在剪影片，副螢幕要放什麼？',
  ],
  drone: [
    '飛行時，哪些資訊要讓操作員一眼看到？',
    '搖桿和觸控螢幕，怎麼分配操作？',
    '來看看我們和飛手一起測過的控制器。',
  ],
  'esg-board-game': [
    '如果由你經營公司，會怎麼做永續決策？',
    '桌遊試玩時，哪些規則最容易被誤解？',
    '從第一張卡牌到量產，中間要做哪些事？',
  ],
  angleasy: [
    '這對感測器能記錄你抬腿的角度。',
    '這個點子來自一場公司黑客松。',
    '做完一組抬腿，怎麼知道每次的角度？',
  ],
};
const greetings = [
  '逛得還順利嗎？需要我帶路嗎？',
  '想先看哪件作品？我可以陪你一起逛。',
  '想挑一件作品，還是讓我帶你逛三站？',
];
const idleSeconds = 9;
export type Status = {
  garage?: GarageChoice;
  invitation?: boolean;
  walk?: Walk;
  atLimit?: boolean;
  friend?: Pet;
  birdNearby?: boolean;
  doorway?: 'inside' | 'outside';
  overlook?: boolean;
  accepting?: boolean;
  activity?: Activity;
  pushing?: boolean;
  strollerReason?: string;
  tour?: { note: RideNote; step: number; total: number };
  mode: Mode;
  near?: Stop | 'christmas';
  going?: Stop | 'overlook' | Pet;
  atBed?: Pet;
  restingPet?: boolean;
};
export type View = 'custom' | 'front' | 'side' | 'back' | 'close' | 'spin';
type Hooks = {
  loading: (step: 2 | 3 | 4) => Promise<void>;
  state: (s: Status) => void;
  open: (id: Stop | 'christmas' | 'garage') => void;
  step: () => void;
  chirp: () => void;
  greet: (kind: Pet, goodbye?: boolean) => void;
  hushPets: (keep?: (kind: Pet) => boolean) => void;
  lost: () => void;
};
type Person = ReturnType<typeof person>;
const vec = T.Vector3;
const key = 'campus-visit-v1';
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const approach = (a: number, b: number, t: number) => a + wrap(b - a) * t;
const angle = (a: Point, b: Point) => Math.atan2(b[0] - a[0], b[1] - a[1]);
function person(rig: Rig, point: number[], facing: number) {
  const base = new T.Group();
  base.add(rig.group, contact());
  return { base, rig, pos: [...point] as Point, dir: facing, look: facing, path: [] as Point[], moved: 0 };
}
function free(o: T.Object3D) {
  const resources = new Set<{ dispose(): void }>();
  o.traverse((n) => {
    if (n instanceof T.InstancedMesh) resources.add(n);
    if (!(n instanceof T.Mesh || n instanceof T.Sprite || n instanceof T.Points)) return;
    resources.add(n.geometry);
    for (const m of [n.material].flat()) {
      resources.add(m);
      if (m.map) resources.add(m.map);
    }
  });
  resources.forEach((r) => r.dispose());
}
type Saved = {
  v: Point;
  j: Point;
  vd: number;
  jd: number;
  yaw: number;
  tilt: number;
  zoom: number;
  near?: Stop;
};
let memory: Saved | undefined;
export async function createCampus(canvas: HTMLCanvasElement, hooks: Hooks) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    powerPreference: 'high-performance',
  });
  // Start loading Jack only after WebGL succeeds, alongside scene construction.
  const jackRig = actor();
  await hooks.loading(2);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(44, 1, 0.075, 125);
  const campus = world({ garage: true });
  let festive: ReturnType<typeof christmas>;
  function holiday(value: Holiday) {
    dressJack(jack.rig, value.enabled && value.hat !== false);
    if (!festive && !value.enabled) return;
    festive ??= christmas(campus);
    if (value.enabled === campus.ordinary.visible) renderer.shadowMap.needsUpdate = true;
    festive.apply(value);
  }
  scene.onBeforeRender = (_renderer, _scene, camera) => campus.landscape.view(camera);
  const garage = skyRushGarage(campus.root, free);
  const meal = tableBreak(campus);
  await hooks.loading(3);
  const visitor = person(await actor(true), spec.spawn.visitor, Math.PI + 0.27);
  const jack = person(await jackRig, spec.spawn.jack, 0.21);
  holiday(readHoliday());
  await hooks.loading(4);
  const service = tableService(campus, jack);
  const care = cradle(campus, jack.rig);
  const hemi = new T.HemisphereLight(0xfffaff, 0xffe7d1, 1.76);
  const sun = new T.DirectionalLight(0xfff0df, 2.13);
  sun.position.set(10, 19, 8);
  sun.castShadow = true;
  const sc = sun.shadow.camera;
  Object.assign(sc, { left: -22, right: 22, top: 22, bottom: -22, near: 1, far: 52 });
  sc.updateProjectionMatrix();
  sun.shadow.normalBias = 0.038;
  sun.shadow.bias = -0.00022;
  sun.shadow.mapSize.setScalar(innerWidth < 700 ? 1024 : 2048);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  // Moving actors have local soft contacts, so the courtyard depth pass is static.
  for (const p of [jack, visitor]) p.base.traverse((o) => (o.castShadow = false));
  let friend: Pet | undefined;
  let restingPet = false;
  let birdNearby = false,
    waveUntil = 0;
  let riding = false;
  const pets = companions(
    contact(),
    (kind, goodbye) => {
      if (visiblePet(kind)) hooks.greet(kind, goodbye);
    },
    camera,
  );
  const feedings = feedingSchedule();
  const leisure = leisureTime(jack, campus, pets, feedings.served);
  const family = familyTrip(campus);
  const stroll = strollerTour(campus.pram);
  let pushing = false, openPram = false, strollerReason: string | undefined;
  const tourNotes = () => pushing ? strollNotes : rideNotes;
  function availability() {
    const schedule = babyHours(hour);
    if (schedule.home) return '寶寶回家休息了，早上 8 點再來吧。';
    if (schedule.asleep) return '寶寶正在午睡，下午 3 點起可以散步。';
    if (!family.available) return '媽媽正在推車，請等她停好車。';
    if (leisure.current === 'feed') return 'Jack 正在照顧寶寶，請先關閉選單，稍後再來。';
    if (leisure.current === 'stroller') return 'Jack 正在推車散步，請先關閉選單，稍後再來。';
  }
  campus.pram.traverse((o) => (o.castShadow = false));
  const bird = gateBird(contact());
  campus.root.add(pets.group, pets.sleepers, bird.group);
  scene.add(campus.root, visitor.base, jack.base, hemi, sun);
  const halo = new T.Mesh(
    new T.RingGeometry(0.23, 0.285, 36),
    new T.MeshBasicMaterial({ color: 0xffaa09, side: T.DoubleSide }),
  );
  halo.rotation.x = -Math.PI / 2;
  halo.visible = false;
  scene.add(halo);
  const focus = new vec(),
    dest = new vec(),
    aim = new vec(),
    foreground = new vec(),
    probe = new T.Ray(),
    hit = new vec();
  const ray = new T.Raycaster(),
    floor = new T.Plane(new vec(0, 1, 0), 0),
    rampPlane = new T.Plane(
      new vec(0, 1, slope.drop / slope.run),
      (-slope.start * slope.drop) / slope.run,
    ).normalize(),
    lowerPlane = new T.Plane(new vec(0, 1, 0), slope.drop),
    stepsPlane = new T.Plane(
      new vec(0, 1, stairs.rise / stairs.tread),
      slope.drop - (stairs.start * stairs.rise) / stairs.tread,
    ).normalize(),
    deckPlane = new T.Plane(new vec(0, 1, 0), totalDrop);
  const surfaces = [floor, rampPlane, lowerPlane, stepsPlane, deckPlane];
  const keys = new Set<string>(),
    pointers = new Map<number, Point>();
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  let mode: Mode = 'entry',
    previous: Mode = 'entry',
    near: Stop,
    going: Stop,
    paused = false,
    night = isDark(getLighting());
  let view: View = 'front',
    pose: Pose = 'idle',
    inspectVisitor = false,
    spin = 0;
  let yaw = 0,
    tilt = 0.53,
    zoom = 1,
    elapsed = 0,
    arrival = 0,
    step = 0,
    guide = false,
    delay = 0,
    walkingToExhibit = false,
    idle = performance.now() + idleSeconds * 1000,
    checkingIn = false,
    greetingIndex = 0;
  const nextStory = new Map<Stop, number>();
  let walk: Walk | undefined;
  let lead: ReturnType<typeof startLead> | undefined;
  let invitation = false;
  let quietSpot: Point | undefined;
  let screenW = 1,
    screenH = 1;
  let mobile = false,
    snap = true,
    dropped = false,
    quality = 1;
  const signal = new AbortController(),
    events = { signal: signal.signal };
  const pan = new vec(),
    offset = new vec(),
    labelPos = new vec();
  const bubble = canvas.parentElement.querySelector<HTMLElement>('.cp-talk');
  let returnView = false;
  const deckLanding: Point = [0, walkEnd - 0.52];
  let headingToDeck = false;
  let bed: Pet | undefined;
  let overlook = false,
    cityTurn = 0,
    cityPitch = 0.17,
    cityZoom = 1;
  function toggleOverlook() {
    if (mode !== 'free' || doorway !== 'outside' || paused || taking) return;
    overlook = !overlook;
    cityTurn = 0;
    cityPitch = 0.17;
    cityZoom = 1;
    gateView = !overlook;
    pan.set(0, 0, 0);
    rearView = returnView = false;
    zoom = 1;
    yaw = 0;
    tilt = 0.22;
    until = 0;
    snap = true;
    if (overlook) visitor.look = 0;
    state();
  }
  let doorway: Status['doorway'], farewell: 'running' | 'waving' | 'done' | undefined;
  let petSide = 0;
  let welcomeUntil = 0;
  let gateView = false,
    heldYaw: number | undefined;
  let activity: Activity,
    started = 0,
    jumping = -1,
    until = 0,
    speech = '',
    speaker = jack,
    greeted: Stop;
  let carry = false,
    autoSeat = false,
    accepted = false,
    cupTransferred = false;
  const transfer = new vec();
  let orderAt = Infinity;
  let limitUntil = 0,
    headingToLimit = false;
  // Only notify React on a change of visibility, even with a key held down.
  function showLimit(show: boolean) {
    const visible = limitUntil > 0;
    limitUntil = show ? elapsed + 2.5 : 0;
    if (visible !== show) state();
  }
  function active() {
    if (invitation) {
      invitation = false;
      state();
    }
    orderAt = Infinity;
    idle = performance.now() + (near === 'directory' ? mapHelpMs : idleSeconds * 1000);
    if (activity === 'sit') meal.defer(elapsed);
    if (checkingIn && !service.clearing) {
      if (barSeat !== undefined) returnToBar();
      else if (!guide && near !== 'cafe') jack.path = [];
      checkingIn = false;
      until = 0;
    }
  }
  const bike = campus.bike;
  const cycle = cycleMotion();
  let trip: Trip = 'loop';
  let stopIndex = -1;
  let rearView = false;
  function resetView() {
    if (mode !== 'free' || paused || taking) return;
    pan.set(0, 0, 0);
    if (bed) {
      bed = undefined;
      state();
    }
    if (overlook) {
      overlook = false;
      state();
    }
    gateView = returnView = false;
    rearView = true;
    heldYaw = undefined;
    yaw = wrap(visitor.base.rotation.y + Math.PI);
    tilt = 0.43;
    zoom = 1;
    // Do not fly through the rider if the old view is on the opposite side.
    snap = true;
  }
  const rack = byId('bike').target;
  const parked = bike.group.position.clone(),
    parkedYaw = bike.group.rotation.y;
  bike.group.traverse((o) => (o.castShadow = false));
  function say(line: string, who = jack) {
    speech = line;
    speaker = who;
    until = elapsed + 6.2;
    if (!bubble) return;
    bubble.dataset.speaker = who === visitor ? guestName || '訪客' : 'Jack';
    bubble.textContent = line;
    bubble.hidden = false;
    bubbleSize = undefined;
    if (!mq.matches)
      bubble.animate(
        [
          { opacity: 0, translate: '0 7px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 260, easing: 'ease-out' },
      );
  }
  function introduce(id: Stop) {
    const choices = stories[id];
    if (!choices || greeted === id) return;
    const k = nextStory.get(id) ?? (id === 'cafe' ? 0 : Math.floor(Math.random() * choices.length));
    nextStory.set(id, (k + 1) % choices.length);
    greeted = id;
    arrival = elapsed;
    say(walk?.interest ? visits[walk.interest].notes[walk.index] : choices[k]);
  }
  function rackZoom() {
    // Leave room on each side for the pram and visitor in portrait.
    return mobile ? T.MathUtils.clamp((0.56 * screenH) / screenW, 1.04, 1.5) : 0.77;
  }
  function stopAction() {
    walk = undefined;
    lead = undefined;
    leisure.stop();
    rearView = false;
    stopIndex = -1;
    openPram = false;
    if (pushing) {
      stroll.park();
      pushing = false;
    }
    if (activity === 'ride') {
      bike.group.position.copy(parked);
      jack.path = [];
      yaw = -0.34;
      tilt = 0.42;
      zoom = rackZoom();
      bike.group.rotation.y = parkedYaw;
      bike.frontWheel.rotation.x = bike.rearWheel.rotation.x = bike.crank.rotation.x = 0;
    }
    if (activity === 'sit') {
      service.stop();
      replyAt = leaveTableAt = Infinity;
      meal.stop(visitor.rig);
      jack.path = [];
      checkingIn = false;
    }
    activity = undefined;
    barSeat = hostSeat = undefined;
    hostSit = 0;
    requested = undefined;
    campus.refreshments.visible = false;
    carry = autoSeat = accepted = cupTransferred = false;
    jumping = -1;
    if (!farewell) {
      until = 0;
      if (bubble) bubble.hidden = true;
    }
  }
  function jump() {
    if (mode === 'inspect' || paused || activity || jumping > elapsed) return;
    if (mode === 'entry') roam();
    leisure.stop();
    jumping = elapsed + 0.63;
  }
  let drink: Drink = '美式咖啡';
  let barSeat: number | undefined, requested: Snack | undefined;
  let hostSeat: number | undefined,
    hostSit = 0;
  function sitAtBar(index: number, order?: Snack) {
    if (!Number.isInteger(index) || index < 0 || index >= stools.length) return;
    go('bar', barDock(index), false, order);
  }
  let temperature: Temperature = 'hot',
    guestName = '';
  function pour(cup?: T.Group) {
    if (cup) serveCup(cup, drink, temperature);
  }
  function returnToBar() {
    // Use the service aisle to put away dishes first. While the guest
    // eats, walk around the counter to the farthest stool on their side.
    let station = barista;
    hostSeat = undefined;
    if (barSeat !== undefined && !service.clearing) {
      const guest = barSeat;
      hostSeat = stools.reduce((far, x) => (Math.abs(x - guest) > Math.abs(far - guest) ? x : far));
      station = barDock(stoolIndex(hostSeat));
    }
    jack.path = route(jack.pos, station, barSeat === undefined ? visitor.pos : service.seat.pos);
    if (mq.matches && jack.path.length) {
      jack.pos = jack.path.at(-1);
      jack.path = [];
    }
  }
  function ride(destination: Trip | 'stroll') {
    if (destination === 'stroll' && (availability() || activity || near !== 'bike')) return;
    trip = destination === 'stroll' ? 'loop' : destination;
    act('ride');
    pushing = destination === 'stroll';
    if (trip === 'loop') {
      stopIndex = 0;
      state();
    }
    yaw = trip === 'cafe' ? 0.25 : -0.04;
    tilt = trip === 'cafe' ? 0.34 : 0.48;
    zoom = trip === 'cafe' ? 0.69 : 0.92;
    // Meet at the far side of the café. Clear the cycling lane if Jack was
    // left beside an exhibit or was checking in next to the bike.
    if (trip === 'cafe') jack.path = route(jack.pos, [11.26, 4.1], visitor.pos);
    else if (
      (pushing ? promenade : courses.loop.path)
        .getSpacedPoints(130)
        .some((p) => Math.hypot(p.x - jack.pos[0], p.z - jack.pos[1]) < 1.24)
    ) {
      const safe: Point = jack.pos[1] > 2.5 ? [0.1, 6.85] : [-1.91, -2.71];
      jack.path = route(jack.pos, safe, visitor.pos);
    }
  }
  function finishRide() {
    act();
    going = trip === 'loop' ? 'bike' : 'cafe';
    visitor.pos = [...byId(going).at];
    if (going === 'cafe') escort('cafe', visitor.pos);
    arrive();
    if (trip === 'cafe') orderAt = elapsed + 1.65;
  }
  function act(a?: Activity, order: Drink = '美式咖啡', serving: Temperature = 'hot') {
    const ordered = carry,
      orderAtBar = requested;
    stopAction();
    resetKeys();
    pan.set(0, 0, 0);
    activity = a;
    if (a) hooks.hushPets();
    started = elapsed;
    if (a === 'sit') {
      const bench = near === 'bench',
        left = visitor.pos[0] < 10.8;
      if (!ordered) {
        drink = '美式咖啡';
        temperature = 'hot';
      }
      pour(campus.mug);
      if (near === 'bar') barSeat = stools[stoolIndex(visitor.pos[0])];
      meal.serve(
        elapsed,
        bench,
        left,
        ordered,
        barSeat,
        barSeat === undefined ? '餅乾' : (orderAtBar ?? dailyPlate(night)),
      );
      checkingIn = false;
      service.start(elapsed, bench, left, ordered, visitor.rig, barSeat);
      if (mq.matches && jack.path.length) {
        jack.pos = jack.path.at(-1);
        jack.path = [];
      }
      thanked = false;
      yaw = bench ? -0.63 : 0;
      tilt = 0.395;
      zoom = bench ? 0.64 : 0.61;
      if (barSeat !== undefined) {
        // Look along the counter from the guest's end, keeping Jack behind them.
        yaw = (barSeat > 10 ? 1 : -1) * (mobile ? 1.23 : 1.01);
        tilt = 0.39;
        zoom = mobile ? 0.515 : 0.527;
      }
    }
    if (a === 'coffee') {
      drink = order;
      temperature = serving;
      pour(visitor.rig.cup);
      pour(jack.rig.cup);
      if (distance(jack.pos, visitor.pos) > 2.05) escort('cafe', visitor.pos);
      if (!jack.path.length) handoff();
    }
    active();
    state();
  }
  function acceptCoffee() {
    if (activity !== 'coffee') return;
    accepted = true;
    if (!jack.path.length) started = Math.min(started, elapsed - 1.05);
    state();
  }
  function handoff() {
    started = elapsed;
    jack.look = angle(jack.pos, visitor.pos);
    visitor.look = angle(visitor.pos, jack.pos);
    say(drink === '美式咖啡' ? '請你喝咖啡！' : '請你喝' + drink + '！');
  }
  // The seasonal tree has no permanent station or tour stop. Measure from
  // its planter in every direction, including the wish-card viewing spot.
  let treePrompt = false;
  let garageSelection: GarageChoice | undefined;
  let garagePrompt: GarageChoice | undefined;
  let garageDismissed = false;
  function garageChoice(): GarageChoice | undefined {
    if (mode !== 'free' || walk || activity || going || headingToDeck || bed || doorway || garage.level === 'off') return;
    if (garageSelection) return garageSelection;
    if (garageDismissed || !besideGarage(visitor.pos)) return;
    // The outer end of the hedge overlaps the edge of Angleasy's wide trigger.
    if (!near || near === 'jack' || (near === 'angleasy' && visitor.pos[0] <= -12.35)) return 'both';
  }
  function withinTree() {
    return !!festive?.fir.visible && distance(visitor.pos, tree) <= 3.35;
  }
  function canOpenTree() {
    return mode === 'free' && !near && !going && !activity && !bed && !headingToDeck && withinTree();
  }
  function state() {
    treePrompt = canOpenTree();
    garagePrompt = garageChoice();
    const note = tourNotes()[stopIndex];
    strollerReason = availability();
    campus.illuminate(note ? note.exhibit : mode === 'free' && !going ? near : undefined, night);
    hooks.state({
      garage: garagePrompt,
      invitation,
      pushing,
      strollerReason,
      walk,
      mode,
      tour: note ? { note, step: stopIndex + 1, total: tourNotes().length } : undefined,
      doorway,
      overlook,
      near: treePrompt ? 'christmas' : near,
      going: headingToDeck ? 'overlook' : bed && visitor.path.length ? bed : going,
      atBed: !visitor.path.length ? bed : undefined,
      restingPet,
      activity,
      friend,
      birdNearby,
      atLimit: limitUntil > 0,
      accepting: accepted || cupTransferred,
    });
  }
  let studioBounds: DOMRect | null = null,
    onTurn: ((v: View) => void) | undefined;
  let bubbleSize: Point;
  let guideView: GuideView | undefined;
  function size(resize?: Event) {
    bubbleSize = undefined;
    const w = canvas.clientWidth || 1,
      h = canvas.clientHeight || 1;
    screenW = w;
    screenH = h;
    mobile = w / h < 0.86;
    renderer.setDrawingBufferSize(
      w,
      h,
      Math.min(devicePixelRatio, mobile ? 1.32 : 1.08) * (mode === 'inspect' ? 1.15 : quality),
    );
    camera.aspect = w / h;
    if (resize) snap = true;
    if (resize && guideView) drawGuide(guideView);
  }
  let hour = clockMinute(getLighting()) / 60;
  let firstLight = true;
  let shadowTimer: number;
  function light(dark: boolean, time = hour) {
    hour = time;
    const solar = mode === 'inspect' ? 12 : hour;
    const { warm, high, dark: midnight } = sunlight(solar);
    night = dark;
    if (night) {
      bird.hide();
      waveUntil = 0;
      if (birdNearby) {
        birdNearby = false;
        state();
      }
    }
    const sleeping = bedtime(hour);
    if (pets.asleep !== sleeping) {
      if (leisure.petVisit()) leisure.stop();
      hooks.hushPets();
      pets.setBedtime(sleeping, firstLight || mq.matches || riding);
      if (friend) {
        friend = undefined;
        state();
      }
    }
    firstLight = false;
    const darkScene = night && mode !== 'inspect';
    scene.background = new T.Color(mode === 'inspect' ? 0xede9df : darkScene ? 0x23375d : 0xabe0f5);
    scene.fog = mode === 'inspect' ? null : new T.Fog(scene.background as T.Color, 16, 47);
    hemi.color.setHex(darkScene ? 0xb9d1ff : 0xfffaff);
    hemi.groundColor.setHex(darkScene ? 0xba95ae : 0xffe7d1);
    hemi.intensity = darkScene ? 1.07 : 1.76;
    sun.intensity = darkScene ? 0.65 : 2.13;
    sun.color.setHex(darkScene ? 0xa1bbff : 0xfff0df);
    campus.illuminate(mode === 'free' && !going ? near : undefined, darkScene);
    campus.nightLights.visible = darkScene;
    campus.bikeLights.visible = darkScene;
    if (babyHours(hour).asleep) {
      if (pushing) act();
      if (leisure.current === 'stroller' || leisure.current === 'feed') leisure.stop();
    }
    const previousSlot = feedings.slot;
    feedings.clock(hour);
    if (leisure.current === 'feed' && previousSlot !== feedings.slot) leisure.stop();
    family.clock(hour, mq.matches);
    if (availability() !== strollerReason) state();
    campus.cafeLighting(darkScene);
    campus.cottageLighting(darkScene, solar);
    if (mode !== 'inspect') {
      hemi.intensity = 1.4 + high * 0.41 - midnight * 0.33;
      hemi.color.lerp(new T.Color('#ffdccb'), warm * 0.74);
      sun.color.lerp(new T.Color('#ffaf61'), warm);
      sun.intensity = 0.65 + (1 - midnight) * 0.61 + high * 0.95;
      const angle = ((solar - 12) * Math.PI) / 12;
      const direction = new vec(14 * Math.sin(angle), 11 + 14 * high, 8);
      if (midnight === 1) direction.set(10, 19, 8);
      if (sun.position.distanceToSquared(direction) > 0.0001) {
        sun.position.copy(direction);
        window.clearTimeout(shadowTimer);
        shadowTimer = window.setTimeout(() => {
          renderer.shadowMap.needsUpdate = true;
        }, 146);
      }
    }
    campus.landscape.light(darkScene, solar);
    campus.gateLights.visible = darkScene;
    campus.deskGlow.opacity = darkScene ? 0.91 : 0.4;
    campus.deskWash.opacity = darkScene ? 0.68 : 0.27;
    campus.lamps.color.setHex(darkScene ? 0xffd882 : 0xfff8e1);
    if (guideView) drawGuide(guideView);
  }
  function resetKeys() {
    keys.clear();
    pointers.clear();
  }
  function cancel() {
    garageSelection = undefined;
    cancelSelfie();
    waveUntil = 0;
    limitUntil = 0;
    headingToLimit = headingToDeck = false;
    bed = undefined;
    stopAction();
    overlook = false;
    returnView = gateView = false;
    heldYaw = undefined;
    greeted = undefined;
    pan.set(0, 0, 0);
    resetKeys();
    visitor.path = [];
    jack.path = [];
    guide = false;
    walkingToExhibit = false;
    going = undefined;
    near = undefined;
    delay = 0;
    active();
    halo.visible = false;
  }
  function reset() {
    quietSpot = undefined;
    cancel();
    if (opening.progress < 1) {
      opening.finish();
      snap = true;
    }
    mode = 'entry';
    petSide = 0;
    welcomeUntil = 0;
    pets.reset();
    care.reset();
    doorway = undefined;
    farewell = undefined;
    until = 0;
    jack.rig.emotion?.('neutral');
    elapsed = 0;
    idle = performance.now() + idleSeconds * 1000;
    visitor.pos = [...spec.spawn.visitor] as Point;
    jack.pos = [...spec.spawn.jack] as Point;
    visitor.dir = visitor.look = Math.PI + 0.27;
    jack.dir = jack.look = 0.21;
    yaw = 0;
    tilt = 0.53;
    zoom = 1;
    light(night);
    state();
    memory = undefined;
    try {
      sessionStorage.removeItem(key);
    } catch {
      /* in-memory only */
    }
  }
  function roam() {
    cancel();
    mode = 'free';
    state();
  }
  function inspect(enabled: boolean, guest = false) {
    leisure.stop();
    cancelSelfie();
    resetKeys();
    jack.rig.emotion?.('neutral');
    if (enabled) {
      hooks.hushPets();
      if (activity === 'sit') meal.suspend(visitor.rig);
      if (mode !== 'inspect') previous = mode;
      mode = 'inspect';
      inspectVisitor = guest;
      spin = 0;
    } else mode = previous;
    active();
    size();
    snap = true;
    light(night);
    state();
  }
  function escort(id: Stop, goal: Point) {
    const dock = guideSpot(id, goal, visitor.pos);
    if (!dock) return;
    jack.path = guideRoute(jack.pos, dock, distance(visitor.pos, goal) < 0.1 ? visitor.pos : undefined);
    if (mq.matches && jack.path.length) {
      jack.pos = jack.path.at(-1);
      jack.path = [];
    }
  }
  function updateNear() {
    const result = nearbyPlace(visitor.pos);
    const next =
      result ??
      (!withinTree() && visitor.pos[1] < gateZ - 0.68 && distance(visitor.pos, jack.pos) < 1.9
        ? 'jack'
        : undefined);
    if (next !== near || isProject(next) !== guide || treePrompt !== canOpenTree()) {
      near = next;
      if (near === 'directory') idle = performance.now() + mapHelpMs;
      greeted = undefined;
      if (!farewell && elapsed >= welcomeUntil) until = 0;
      guide = isProject(next);
      if (guide || next === 'cafe') escort(next, visitor.pos);
      state();
    }
  }
  function arrive() {
    // A ground click beyond the fence walks to the nearest reachable point.
    // Display the same hint there as when walking with the keyboard.
    if (headingToLimit) {
      limitUntil = elapsed + 2.5;
      headingToLimit = false;
    }
    const id = going;
    going = undefined;
    if (bed) {
      const { approach, head } = homes[bed];
      if (distance(visitor.pos, approach) < 0.12) {
        halo.visible = false;
        near = undefined;
        visitor.look = angle(visitor.pos, head);
        yaw = bed === 'dog' ? -2.37 : 2.37;
        tilt = bed === 'dog' ? 0.25 : 0.37;
        zoom = 0.59;
        arrival = elapsed;
        active();
        state();
        return;
      }
      bed = undefined;
    }
    if (id && (id === 'jack' ? distance(visitor.pos, jack.pos) > 1.9 : !inReach(byId(id), visitor.pos))) {
      walk = undefined;
      guide = false;
      halo.visible = false;
      updateNear();
      state();
      return;
    }
    halo.visible = false;
    if (id) {
      const target = id === 'jack' ? jack.pos : byId(id).target;
      visitor.look = angle(visitor.pos, target);
      if (guide || id === 'cafe' || id === 'jack') jack.look = angle(jack.pos, visitor.pos);
      near = id;
      rearView = false;
      arrival = elapsed;
      active();
      yaw = id === 'bike' ? -0.34 : id === 'cafe' ? -0.24 : id === 'card' ? 0.66 : 0;
      tilt = id === 'bike' ? 0.42 : id === 'card' ? 0.62 : guide ? 0.575 : 0.48;
      zoom = id === 'bike' ? rackZoom() : id === 'card' ? 0.8 : 1;
      if (id === 'babyflow') {
        yaw = -0.21;
        tilt = 0.355;
        zoom = mobile ? 0.805 : 0.67;
      }
      if (id === 'jack') {
        // Frame the conversation side-on, even if Jack was directly behind the guest.
        const side = visitor.look + Math.PI / 2;
        yaw = Math.abs(wrap(side)) <= Math.PI / 2 ? side : side - Math.PI;
        tilt = 0.34;
        zoom = 0.7;
      }
      if (id === 'collection') {
        yaw = visitor.pos[1] < target[1] ? Math.PI - 0.5 : 0.5;
        tilt = 0.34;
        zoom = mobile ? 0.91 : 0.74;
        introduce(id);
      }
      if (id === 'media') {
        yaw = 0.64;
        tilt = 0.405;
        zoom = mobile ? 0.845 : 0.69;
        introduce('media');
      }
      if (id === 'booth' || id === 'directory' || id === 'studio') {
        // Stand beside the screen instead of lining the visitor's head up with its centre.
        yaw = id === 'directory' ? -0.69 : id === 'studio' ? 0.51 : -0.6;
        tilt = id === 'studio' ? 0.64 : 0.48;
        zoom = mobile ? (id === 'directory' ? 0.94 : 0.79) : 0.72;
      }
    } else updateNear();
    if ((id === 'terrace' || id === 'bar') && autoSeat) {
      act('sit');
      return;
    }
    if (walk && id) {
      jack.look = angle(jack.pos, visitor.pos);
      introduce(id);
    } else if ((guide || id === 'cafe') && !jack.path.length && distance(jack.pos, visitor.pos) <= 2.25)
      introduce(id);
    state();
    if (id === 'bike' && openPram) {
      openPram = false;
      hooks.open('bike');
    }
  }
  // The aerial cameras are above roofs and counters. Land on the same
  // walkable approaches as a normal visit, without starting a route.
  function visitView(view: GuideView) {
    const destinations = { lab: 'moldmage', products: 'ai-pc', studio: 'studio', cafe: 'cafe' } as const;
    farewell = doorway = undefined;
    petSide = welcomeUntil = 0;
    quietSpot = undefined;
    cancel();
    care.reset();
    mode = 'free';
    rearView = false;
    if (view === 'overlook') {
      visitor.pos = [...deckLanding];
      jack.pos = [-1.45, gateZ + 0.24];
      visitor.look = 0;
      // Enter the normal city camera once the map has unpaused the scene.
      headingToDeck = true;
    } else if (view === 'plan' || view === 'entrance') {
      const landing = view === 'plan' ? spec.zones.find((z) => z.id === 'plaza').approach : spec.spawn.visitor;
      visitor.pos = [landing[0], landing[1]];
      jack.pos = [visitor.pos[0] - 1.85, visitor.pos[1] - 1.05];
      visitor.look = Math.PI;
      yaw = 0;
      tilt = 0.43;
      zoom = 1;
    } else {
      going = destinations[view];
      visitor.pos = [...byId(going).at];
      jack.pos = guideSpot(going, visitor.pos, visitor.pos) ?? ([...spec.spawn.jack] as Point);
      guide = isProject(going);
    }
    jack.look = angle(jack.pos, visitor.pos);
    arrive();
    visitor.dir = visitor.look;
    jack.dir = jack.look;
    snap = true;
  }
  function skip() {
    if (!visitor.path.length && !jack.path.length && !going) return;
    if (going !== 'babyflow') care.reset();
    if (jack.path.length && going !== 'jack') jack.pos = jack.path.at(-1);
    if (visitor.path.length) visitor.pos = visitor.path.at(-1);
    visitor.path = [];
    jack.path = [];
    delay = 0;
    lead = undefined;
    arrive();
    snap = true;
    visitor.dir = visitor.look;
    jack.dir = jack.look;
  }
  function go(destination?: Stop | 'overlook' | Pet, to?: Point, withCup = false, order?: Snack, tour?: Walk) {
    const id =
      destination === 'overlook' || destination === 'cat' || destination === 'dog' ? undefined : destination;
    if (mode === 'inspect') return;
    if (going && id === going && id !== 'bar' && !tour) return;
    if (activity === 'coffee' && id === 'terrace' && !withCup) {
      acceptCoffee();
      return;
    }
    const start = mode === 'entry';
    roam();
    if (destination === 'dog' || destination === 'cat') {
      bed = destination;
      to = homes[bed].approach;
    }
    headingToDeck = destination === 'overlook';
    if (headingToDeck) {
      to = deckLanding;
      yaw = Math.PI;
      tilt = 0.37;
      zoom = 1;
    }
    going = id;
    carry = withCup;
    autoSeat = withCup || id === 'bar';
    requested = order;
    guide = isProject(id);
    headingToLimit = !!to && outsideCampus(to);
    const goal = to ?? (id === 'jack' ? jack.pos : approachPoint(byId(id), visitor.pos));
    if (headingToDeck && visitor.pos[1] < gateZ - 0.68 && !mq.matches) {
      lead = startLead('overlook', jack, visitor, goal);
      say('跟我來，穿過拱門就到城市觀景台了。');
      until = elapsed + 2.2;
      state();
      return;
    }
    if (tour && id) {
      walk = tour;
      lead = startLead(id, jack, visitor, goal);
      zoom = 1;
      tilt = 0.51;
      if (mq.matches) skip();
      else {
        say('跟我來，下一站是 ' + byId(id).name + '。');
        until = elapsed + 2.2;
        state();
      }
      return;
    }
    if (guide || id === 'cafe') {
      escort(id, goal);
    } else if ((bed || id) && id !== 'jack' && distance(goal, jack.pos) < 1.1) {
      jack.path = route(jack.pos, [goal[0] + (bed === 'cat' ? -1.7 : 1.7), goal[1] - 0.2], visitor.pos);
      delay = 0.47;
    }
    visitor.path =
      id === 'jack'
        ? routeToJack(visitor.pos, jack.pos)
        : (guide || id === 'cafe' ? guideRoute : route)(
            visitor.pos,
            goal,
            mq.matches || care.progress > 0 ? (jack.path.at(-1) ?? jack.pos) : undefined,
          );
    if ((bed || id === 'jack' || id === 'bar') && !visitor.path.length) {
      arrive();
      return;
    }
    if (id || bed || (start && !headingToDeck)) {
      yaw = 0;
      tilt = 0.54;
      zoom = 1;
    }
    if (withCup) returnToBar();
    const last = visitor.path.at(-1);
    if (!last && headingToDeck && doorway === 'outside') {
      // Selecting the deck twice should also restore the view.
      state();
      return;
    }
    if (!last && !id) {
      const atLimit = headingToLimit;
      cancel();
      if (atLimit) showLimit(true);
      else {
        updateNear();
        state();
      }
      return;
    }
    if (last) {
      halo.visible = true;
      halo.position.set(last[0], groundHeight(last[1]) + 0.052, last[1]);
      halo.rotation.x =
        -Math.PI / 2 +
        (last[1] > slope.start && last[1] < slope.start + slope.run ? Math.atan2(slope.drop, slope.run) : 0);
    }
    if (mq.matches) skip();
    else state();
  }
  function advance(p: Person, other: Person, dt: number, speed: number) {
    if (!p.path.length || (p === jack && care.progress > 0)) return;
    advancePath(p, other, dt, speed, guide || going === 'cafe');
  }
  function atGateway() {
    if (mode !== 'free') return;
    const [x, z] = visitor.pos;
    const outside = z >= gateZ + 0.1;
    // Latch on the outer edge and only re-arm after walking through the arch.
    const backInside = petSide !== 0 && z < gateZ - 0.68;
    if (backInside) petSide = 0;
    if (outside || activity || guide || jack.path.length) welcomeUntil = 0;
    const stage = outside ? 'outside' : returnView || (z > 11.56 && Math.abs(x) < 1.8) ? 'inside' : undefined;
    if (!outside) overlook = false;
    if (doorway !== stage) {
      doorway = stage;
      if (outside) void campus.landscape.prepareDistrict();
      state();
    }
    if (headingToDeck && !visitor.path.length && !outside) {
      headingToDeck = false;
      state();
    }
    if (z < gateZ - 0.68 || going || activity) {
      if (farewell) {
        if (!going && !activity && farewell === 'running') jack.path = [];
        if (farewell === 'waving') until = 0;
        farewell = undefined;
        gateView = false;
      }
      if (backInside && !activity && !guide && !jack.path.length && distance(jack.pos, visitor.pos) < 4.2) {
        say('歡迎回來！一起繼續逛逛吧。');
        until = welcomeUntil = elapsed + 3.8;
      }
      if (elapsed < welcomeUntil) jack.look = angle(jack.pos, visitor.pos);
      return;
    }
    if (!outside && !farewell) return;
    if (!farewell) {
      farewell = 'running';
      petSide =
        jack.pos[1] >= gateZ - 0.21 && Math.abs(jack.pos[0]) >= 1.15
          ? -Math.sign(jack.pos[0])
          : x >= 0
            ? 1
            : -1;
      checkingIn = false;
      // Keep the two paths apart and frame the goodbye from outside the gate.
      gateView = true;
      returnView = false;
      if (keys.size) heldYaw = yaw;
      snap = true;
      pan.set(0, 0, 0);
      yaw = 0;
      tilt = 0.22;
      zoom = 1;
    }
    if (farewell === 'running' && !jack.path.length) {
      if (jack.pos[1] < gateZ - 0.21 || Math.abs(jack.pos[0]) < 1.15) {
        const dock: Point = [-petSide * 1.45, gateZ + 0.24];
        jack.path = route(jack.pos, dock, visitor.pos);
        if (mq.matches) {
          jack.pos = dock;
          jack.path = [];
        }
      }
      if (!jack.path.length) {
        farewell = 'waving';
        say('謝謝你的參觀，歡迎下次再來！');
      }
    }
    if (headingToDeck && outside && !visitor.path.length) {
      headingToDeck = false;
      toggleOverlook();
    }
    if (overlook) {
      until = 0;
      visitor.look = 0;
      if (farewell === 'waving') farewell = 'done';
    }
    if (farewell === 'waving') {
      if (elapsed >= until) farewell = 'done';
      else {
        jack.look = angle(jack.pos, visitor.pos) * 0.55;
        if (!visitor.path.length && visitor.moved === 0) visitor.look = angle(visitor.pos, jack.pos);
      }
    }
  }
  let thanked = false,
    replyAt = Infinity,
    leaveTableAt = Infinity;
  function startCheckIn(seated: boolean) {
    checkingIn = true;
    idle = Infinity;
    const target: Point = seated ? [visitor.base.position.x, visitor.base.position.z] : visitor.pos;
    if (seated && (service.pickup || barSeat !== undefined)) {
      hostSeat = undefined;
      jack.path = route(jack.pos, service.pickup ?? [barSeat, 0.48], service.seat.pos);
      if (mq.matches && jack.path.length) {
        jack.pos = jack.path.at(-1);
        jack.path = [];
      }
      return;
    }
    if (!seated && distance(jack.pos, target) <= 1.95 && clear(jack.pos, target)) return;
    // A seat lies inside the collision footprint. Stand in the aisle beside it,
    // leaving the point used to stand up unobstructed.
    const choices: Point[] = seated
      ? near === 'bench'
        ? [
            [-11.69, 8.14],
            [-9.36, 8.12],
          ]
        : target[0] < 10.8
          ? [
              [10.62, 5.47],
              [8.65, 5.63],
              [8.61, 7.04],
              [9.58, 8.39],
            ]
          : [
              [10.97, 5.47],
              [12.93, 5.63],
              [12.92, 7.04],
              [12, 8.39],
            ]
      : [];
    if (!seated) {
      for (let i = 0; i < 16; i++) {
        const a = yaw + (i * Math.PI) / 8;
        const point: Point = [target[0] + 1.48 * Math.sin(a), target[1] + 1.48 * Math.cos(a)];
        if (clear(target, point) && Math.abs(Math.sin(a - yaw)) > 0.6) choices.push(point);
      }
      choices.sort((a, b) => distance(a, jack.pos) - distance(b, jack.pos));
    }
    for (const q of choices) {
      if (!walkable(q, visitor.pos)) continue;
      const path = route(jack.pos, q, visitor.pos);
      if (path.length && distance(path.at(-1), q) < 0.1) {
        jack.path = path;
        break;
      }
    }
    if (!jack.path.length && !seated) jack.path = routeToJack(jack.pos, visitor.pos);
    if (mq.matches && jack.path.length) {
      jack.pos = jack.path.at(-1);
      jack.path = [];
    }
  }
  function footsteps() {
    step += visitor.moved;
    if (step > 0.58) {
      step -= 0.58;
      hooks.step();
    }
  }
  let nextFeedAttempt = 0;
  function move(dt: number) {
    visitor.moved = jack.moved = 0;
    if (mode === 'inspect') return;
    if (limitUntil && elapsed >= limitUntil) showLimit(false);
    if (going || visitor.path.length || keys.size || pointers.size || jumping > elapsed) active();
    if (quietSpot && distance(quietSpot, visitor.pos) > 3) quietSpot = undefined;
    if (lead) {
      if (care.progress > 0) return;
      if (lead(dt)) {
        lead = undefined;
        arrive();
      }
      footsteps();
      return;
    }
    if (elapsed >= orderAt && near === 'cafe' && !activity && !jack.path.length) {
      orderAt = Infinity;
      hooks.open('cafe');
      return;
    }
    const unoccupied = mode === 'free' && !mq.matches && !petSide && !activity && !going &&
      !guide && !farewell && !doorway && !care.progress && !walk && !bed && !checkingIn &&
      !keys.size && !pointers.size && !visitor.path.length && !jack.path.length && !leisure.current &&
      !pets.seekingJack && !pets.awaitingAttention && !invitation && elapsed > until && near !== 'cafe';
    if (unoccupied && feedings.due && family.available && elapsed >= nextFeedAttempt) {
      leisure.start(visitor.pos, true, true);
      nextFeedAttempt = elapsed + 3;
    } else if (unoccupied && quietSpot && performance.now() >= idle) {
      leisure.start(visitor.pos, family.available);
      idle = performance.now() + idleSeconds * 1000;
    }
    if (leisure.current) {
      if (keys.size || mq.matches || petSide || activity || going || guide || farewell) leisure.stop();
      else {
        if (jack.path.length) advance(jack, visitor, dt, 2.58);
        leisure.update(dt);
        if (!leisure.current) idle = performance.now() + idleSeconds * 1000;
        return;
      }
    }
    const seated = activity === 'sit';
    if (seated && elapsed >= meal.finished && !thanked) {
      thanked = true;
      idle = performance.now() + idleSeconds * 1000;
      say(meal.dish === '餅乾' ? '餅乾好好吃，' + drink + '也好好喝！' : meal.dish + '好美味！', visitor);
      until = elapsed + 4.1;
    }
    const available = !activity || (seated && meal.relaxing === 'phone' && elapsed > meal.finished + 6);
    if (
      !farewell &&
      !pets.seekingJack &&
      !walk && (!quietSpot || seated) &&
      !bed &&
      available &&
      performance.now() >= idle &&
      !checkingIn &&
      !jack.path.length &&
      elapsed > until
    )
      startCheckIn(seated);
    if (checkingIn) {
      if (hostSit > 0) {
        hostSit = mq.matches ? 0 : Math.max(0, hostSit - dt / 0.55);
        return;
      }
      if (jack.path.length) {
        if (seated && (service.pickup || barSeat !== undefined))
          advancePath(jack, service.seat, dt, 4.1, false);
        else advance(jack, visitor, dt, seated ? 4.1 : 6.7);
      } else if (idle === Infinity) {
        jack.look = angle(
          jack.pos,
          seated ? [visitor.base.position.x, visitor.base.position.z] : visitor.pos,
        );
        if (seated) {
          const spot: Point = [visitor.base.position.x, visitor.base.position.z];
          meal.listen(elapsed, wrap(angle(spot, jack.pos) - visitor.base.rotation.y));
          service.collect(elapsed);
          say('休息得還好嗎？需要我幫忙嗎？');
          until = elapsed + 3.85;
        } else if (near === 'directory') say('在找哪一站嗎？需要我帶路嗎？');
        else if (near === 'cafe') say('想喝點什麼？我可以幫你準備。');
        else if (guide) say('想聽我介紹這件作品嗎？');
        else say(greetings[greetingIndex++ % greetings.length]);
        if (!seated && mode === 'free') {
          invitation = true;
          state();
        }
        idle = 0;
      } else if (
        !seated &&
        mode === 'free' &&
        !guide &&
        !mq.matches &&
        !petSide &&
        elapsed > until + 1.2 &&
        !doorway &&
        !pets.awaitingAttention &&
        near !== 'cafe' &&
        !care.progress
      ) {
        checkingIn = false;
        invitation = false;
        state();
        if (near === 'jack') {
          near = undefined;
          state();
        }
        leisure.start(visitor.pos, family.available, feedings.due && family.available);
        idle = performance.now() + idleSeconds * 1000;
      } else if (seated && elapsed >= until) {
        checkingIn = false;
        idle = performance.now() + 25000;
        if (near === 'terrace' || near === 'bar') returnToBar();
        else {
          const standby: Point = jack.pos[0] < -10.6 ? [-12.25, 10.38] : [-6.38, 9.15];
          jack.path = route(jack.pos, standby, visitor.pos);
          if (mq.matches && jack.path.length) {
            jack.pos = jack.path.at(-1);
            jack.path = [];
          }
        }
      }
      return;
    }
    if (mode === 'entry') return;
    if (activity) {
      if (activity === 'sit') {
        if (elapsed >= replyAt) {
          replyAt = Infinity;
          say('謝謝！', visitor);
          until = elapsed + 1.8;
          leaveTableAt = barSeat === undefined ? elapsed : until;
        }
        if (elapsed >= leaveTableAt) {
          leaveTableAt = Infinity;
          if (near === 'terrace' || near === 'bar') returnToBar();
          else if (!mq.matches) jack.path = route(jack.pos, [-8.03, 8.54], visitor.pos);
        }
        if (service.active) {
          if (jack.path.length && !care.progress) {
            advancePath(jack, service.seat, dt, 4.35, false);
          }
          service.faceTable(elapsed);
        } else if (jack.path.length) {
          if (barSeat !== undefined) advancePath(jack, service.seat, dt, 3.15, false);
          else advance(jack, visitor, dt, 3.15);
        } else if (hostSeat !== undefined) {
          jack.look = 0;
          if (mq.matches || Math.abs(wrap(jack.dir)) < 0.67)
            hostSit = mq.matches ? 1 : Math.min(1, hostSit + dt / 0.62);
        } else jack.look = angle(jack.pos, [visitor.base.position.x, visitor.base.position.z]);
      }
      if (activity === 'coffee' && jack.path.length) {
        advance(jack, visitor, dt, 6.7);
        if (!jack.path.length) handoff();
      } else if (activity === 'coffee' && cupTransferred && elapsed >= until) {
        go('terrace', undefined, true);
      }
      if (activity === 'ride') {
        if (jack.path.length) advance(jack, visitor, dt, 6.7);
        if (elapsed - started >= courses[trip].seconds) finishRide();
        else if (trip === 'loop' && tourNotes()[stopIndex + 1]?.at <= elapsed - started) {
          stopIndex++;
          state();
        }
      }
      return;
    }
    const hostSpeed =
      farewell === 'running'
        ? 8.75
        : carry
          ? 3.15
          : guide || going === 'cafe' || near === 'cafe'
            ? 6.7
            : 1.42;
    const held = (code: string, alt: string) => +(keys.has(code) || keys.has(alt));
    const x = held('d', 'arrowright') - held('a', 'arrowleft'),
      z = held('s', 'arrowdown') - held('w', 'arrowup');
    if (!x && !z) heldYaw = undefined;
    const heading = (heldYaw ?? yaw) + Math.atan2(x, z);
    const target: Point | undefined =
      x || z
        ? [visitor.pos[0] + 2.85 * Math.sin(heading), visitor.pos[1] + 2.85 * Math.cos(heading)]
        : visitor.path[0];
    const yielding =
      target &&
      going !== 'jack' &&
      !care.progress &&
      yieldToVisitor(jack, visitor.pos, target, dt, hostSpeed);
    if (!yielding) advance(jack, visitor, dt, hostSpeed);
    if (x || z) {
      const a = visitor.pos;
      visitor.look = heading;
      const dx = Math.sin(visitor.look) * dt * (keys.has('shift') ? 5.9 : 3.1),
        dz = Math.cos(visitor.look) * dt * (keys.has('shift') ? 5.9 : 3.1);
      const intended: Point = [a[0] + dx, a[1] + dz];
      for (const b of [intended, [a[0] + dx, a[1]], [a[0], a[1] + dz]] as Point[]) {
        if (walkable(b, jack.pos) && distance(a, b) > 0.0001) {
          visitor.moved = distance(a, b);
          visitor.pos = b;
          break;
        }
      }
      if (visitor.pos !== intended && outsideCampus(intended)) showLimit(true);
      else if (limitUntil && visitor.moved) showLimit(false);
      updateNear();
      walkingToExhibit = guide;
    } else if (walkingToExhibit) {
      // Walking through a trigger can leave Jack directly behind the visitor.
      // Align once at the actual stopping point, never on every key repeat.
      walkingToExhibit = false;
      if (guide && near && !going) escort(near, visitor.pos);
    } else if (delay > 0) delay -= dt;
    else if (visitor.path.length || going) {
      // Keep the original destination if Jack is halfway through a sidestep.
      if (visitor.path.length)
        advancePath(visitor, jack, dt, keys.has('shift') ? 5.9 : 3.52, guide || going === 'cafe', yielding);
      if (!visitor.path.length) arrive();
      else if (!going) {
        // Keep the prompt and lights on during short ground-click adjustments.
        // Wait for the actual stop before routing Jack or starting his story.
        const match = nearbyPlace(visitor.pos);
        const project = isProject(match) ? match : undefined;
        if (near !== project || treePrompt !== canOpenTree()) {
          near = project;
          state();
        }
      }
    }
    footsteps();
    // The host can finish his route long before the visitor reaches the
    // station. Track their live position without starting the narration.
    if (going && (guide || going === 'cafe') && !jack.path.length) {
      jack.look = angle(jack.pos, visitor.pos);
    } else if ((guide || near === 'cafe') && near && !jack.path.length) {
      if (distance(jack.pos, visitor.pos) > 2.25 && visitor.moved === 0 && elapsed > arrival + 0.35) {
        escort(near, visitor.pos);
        arrival = elapsed;
      }
      jack.look = angle(jack.pos, visitor.pos);
      if (!jack.path.length && distance(jack.pos, visitor.pos) <= 2.25) introduce(near);
    } else if (!jack.path.length && !farewell && !care.progress && !pets.seekingJack) {
      jack.look = angle(jack.pos, visitor.pos);
    }
  }
  function sitOnStool(p: Person, x: number, glide: number) {
    p.base.position.x = T.MathUtils.lerp(p.pos[0], x, glide);
    p.base.position.z = T.MathUtils.lerp(p.pos[1], stoolZ, glide);
    p.base.position.y = 0.211 * glide;
    p.base.rotation.y = approach(p.dir, 0, glide);
  }
  function place(p: Person, dt: number) {
    const checking = mode === 'inspect';
    p.base.visible = !checking || (p === visitor) === inspectVisitor;
    if (!p.base.visible) return;
    if (!checking) p.dir = approach(p.dir, p.look, 1 - Math.exp(-dt * (p === jack && guide ? 14 : 9)));
    p.base.position.set(
      checking ? 0 : p.pos[0],
      checking ? 0 : groundHeight(p.pos[1]),
      checking ? 0 : p.pos[1],
    );
    p.base.rotation.y = checking ? spin : p.dir;
    let action: Pose = p.moved > 0.0001 ? 'walk' : 'idle';
    let motionParam: number | undefined;
    if (p === jack) {
      if (activity === 'coffee' && !jack.path.length && elapsed - started < 2.25) action = 'coffee';
      if (
        (guide ||
          activity === 'ride' ||
          (checkingIn && activity !== 'sit') ||
          near === 'cafe' ||
          going === 'cafe' ||
          farewell === 'running') &&
        p.moved > 0
      )
        action = 'run';
      const resting = !checking && leisure.pose();
      if (resting) [action, motionParam] = resting;
      if (farewell === 'waving' || (!checking && elapsed < welcomeUntil && !mq.matches)) action = 'wave';
      if (mode === 'entry' && elapsed < 2.63 && !mq.matches) action = 'wave';
      if (guide && near !== 'babyflow' && !jack.path.length && near && elapsed - arrival < 3.3)
        action = 'point';
      if (!checking && hostSit > 0) {
        action = 'sit';
        sitOnStool(p, p.pos[0], T.MathUtils.smoothstep(hostSit, 0, 0.88));
        motionParam = T.MathUtils.smoothstep(hostSit, 0.23, 1);
      }
    }
    if (p === visitor && !checking) {
      if (activity === 'sit') {
        action = 'sit';
        const bench = near === 'bench';
        const left = visitor.pos[0] < 10.8;
        const glide = mq.matches ? 1 : T.MathUtils.smoothstep(elapsed - started, 0, 0.47);
        motionParam = mq.matches ? 1 : T.MathUtils.smoothstep(elapsed - started, 0.15, 0.53);
        if (barSeat !== undefined) {
          sitOnStool(p, barSeat, glide);
        } else {
          p.base.position.x = T.MathUtils.lerp(p.pos[0], bench ? -10.18 : left ? 9.61 : 11.99, glide);
          p.base.position.z = T.MathUtils.lerp(p.pos[1], bench ? 6.8 : 7, glide);
          p.base.rotation.y = approach(p.dir, bench ? 0 : left ? Math.PI / 2 : -Math.PI / 2, glide);
        }
      } else if (pushing) {
        p.moved = stroll.sample(elapsed - started, p.base);
        action = 'walk';
      } else if (activity === 'ride') {
        action = 'ride';
        cycle.sample(trip, elapsed - started);
        const { x, z } = cycle.position;
        bike.group.position.set(x - rack[0], parked.y, z - rack[1]);
        bike.group.rotation.y = cycle.yaw;
        bike.frontWheel.rotation.x = bike.rearWheel.rotation.x = cycle.roll;
        motionParam = bike.crank.rotation.x = cycle.roll * 0.72;
        p.base.position.set(x, 0, z);
        p.base.rotation.y = cycle.yaw;
      } else if (jumping > elapsed) {
        action = 'jump';
        motionParam = 1 - (jumping - elapsed) / 0.63;
      } else if (p.moved || going || p.path.length) {
        waveUntil = 0;
        if (keys.has('shift')) action = 'run';
      } else if (elapsed < waveUntil) action = 'wave';
    }
    p.rig.animate(
      dt,
      checking ? pose : action,
      checking ? dt * 1.62 : p.moved,
      checking
        ? 0
        : motionParam !== undefined
          ? motionParam
          : p === jack && action === 'point'
            ? jack.pos[0] > visitor.pos[0]
              ? -0.54
              : 0.54
            : T.MathUtils.clamp(wrap(p.look - p.dir), -0.41, 0.41),
      !checking &&
        p === visitor &&
        (carry || (activity === 'coffee' && !jack.path.length && elapsed - started > 1.05)),
    );
    if (!checking && pushing && p === visitor) stroll.hold(p.rig);
    if (!checking && action === 'ride') p.rig.group.position.y += parked.y;
  }
  function passCup() {
    const from = jack.rig.cup,
      to = visitor.rig.cup;
    if (mode === 'inspect' || !from || !to || activity !== 'coffee' || jack.path.length) return;
    // One visible mug follows the curved hand-to-hand path between the two animated wrists.
    const u = T.MathUtils.smoothstep(elapsed - started, 1.42, 2.24);
    if (u === 1 && !cupTransferred) {
      cupTransferred = true;
      say('謝謝！', visitor);
      until = elapsed + 1.85;
      state();
    }
    to.visible = u === 1;
    from.visible = u < 1;
    if (u > 0 && u < 1) {
      to.getWorldPosition(transfer);
      transfer.y += Math.sin(u * Math.PI) * 0.072;
      from.position.lerp(from.parent.worldToLocal(transfer), u);
    }
  }
  function cameraUpdate(dt: number) {
    const checking = mode === 'inspect',
      entry = mode === 'entry';
    let entryFov = mobile ? 52 : 44;
    if (opening.progress < 1) {
      // A move, drag or shortcut takes control straight away.
      snap = true;
      if (!entry || mq.matches) opening.finish();
    }
    campus.root.visible = !checking;
    halo.visible = mode === 'free' && !!visitor.path.length;
    if (!checking && camera.view?.enabled) camera.clearViewOffset();
    if (checking) {
      const close = view === 'close';
      // Centre the model in the clear space between the controls, including after rotation.
      const w = studioBounds?.width || screenW,
        h = studioBounds?.height || screenH;
      if (studioBounds && snap) {
        const bounds = canvas.getBoundingClientRect();
        camera.setViewOffset(
          screenW,
          screenH,
          (screenW - w) / 2 + bounds.left - studioBounds.left,
          (screenH - h) / 2 + bounds.top - studioBounds.top,
          screenW,
          screenH,
        );
      }
      const depth = Math.max(((close ? 1.54 : 3.23) * screenH) / h, ((close ? 1.3 : 2.12) * screenH) / w);
      aim.set(0, close ? 1.59 : 1.05, 0);
      dest.set(0, close ? 1.69 : 1.31, depth);
    } else if (overlook) {
      // Look down into the valley from just inside the railing, beyond
      // the visitor's shoulders. Orbit controls resume on the return path.
      const [x, z] = visitor.pos;
      const inLane = Math.abs(x) > slope.inner;
      dest.set(inLane ? x : 0, 2.56 + groundHeight(z), inLane ? Math.max(z + 0.5, 16.79) : 16.79);
      aim.set(
        dest.x - Math.sin(cityTurn) * 10,
        dest.y - 10 * Math.tan(cityPitch),
        dest.z + 10 * Math.cos(cityTurn),
      );
    } else if (entry) {
      aim.set(mobile ? -0.86 : 0, mobile ? 1.02 : 0.92, 7.8);
      dest.set(mobile ? 1.65 : 0, mobile ? 4.19 : 4.7, mobile ? 18.65 : 18.38);
      if (opening.progress < 1) entryFov = opening.pose(dt, camera.aspect, dest, aim, entryFov);
    } else {
      const { x, z } = visitor.base.position;
      const station = near && near !== 'jack' && !activity ? byId(near) : undefined;
      aim.set(x, 0.88, z - 0.55);
      // In portrait, let both characters enter the frame during the last
      // few steps, without panning away from the visitor on a long walk.
      if (mobile && going && (guide || going === 'cafe') && !jack.path.length) {
        const closeBy = 1 - T.MathUtils.smoothstep(distance(jack.pos, visitor.pos), 4, 7);
        aim.x += T.MathUtils.clamp((jack.pos[0] - x) * 0.61, -1.91, 1.91) * closeBy;
      }
      if (returnView) aim.set(0, 2.24, 11.8);
      if (station) {
        aim.set((x + station.target[0]) * 0.5, mobile ? 1.16 : 0.91, (z + station.target[1]) * 0.5);
        if (near === 'media') {
          aim.x -= mobile ? 0.16 : 0.22;
          aim.y = 1.25;
        }
        if (near === 'bike')
          aim.set(station.target[0] + (mobile ? -0.01 : 0.16), 0.89, station.target[1] + 0.33);
        if (near === 'directory' && mobile) {
          aim.x -= 0.31;
          aim.z -= 0.26;
        }
        if (near === 'directory' || near === 'booth' || near === 'studio') {
          aim.y = mobile ? 1.42 : 1.22;
        }
        if (near === 'terrace' && mobile) aim.x -= 0.58;
        if (guide || near === 'cafe') aim.x += T.MathUtils.clamp(jack.pos[0] - x, -1.5, 1.5) * 0.22;
      } else if (near === 'jack' && !activity)
        aim.set((x + jack.pos[0]) * 0.5, 1.03, (z + jack.pos[1]) * 0.5);
      else if (activity === 'ride') aim.set(x, 0.96, z).addScaledVector(pushing ? stroll.tangent : cycle.tangent, pushing ? 0.68 : 0.36);
      else if (activity === 'sit') {
        if (barSeat !== undefined) aim.set(barSeat, 1.165, -0.43);
        else if (near === 'bench') aim.set(-9.84, 0.96, 7.21);
        else aim.set(x < 10.8 ? 10.32 : 11.28, 0.99, 7);
      } else if (activity === 'coffee' && !jack.path.length) aim.set((x + jack.pos[0]) * 0.5, 1.04, z - 0.25);
      if (near === 'babyflow' && guide) aim.set(-10.67, 1.2, -6.9);
      if (checkingIn && !jack.path.length && !returnView) {
        aim.x = 0.5 * (x + jack.pos[0]);
        aim.z = 0.5 * (z + jack.pos[1]);
        aim.y = 1.03;
      }
      // When leaving off-centre, look back along the path between Jack and
      // the pets so the departing visitor doesn't hide either animal.
      if (rearView) {
        if (activity === 'ride' || going || visitor.path.length) {
          yaw = approach(yaw, visitor.base.rotation.y + Math.PI, 1 - Math.exp(-dt * 7));
        }
        aim.set(x - Math.sin(yaw) * 0.52, 1, z - Math.cos(yaw) * 0.52);
      } else if (stopIndex >= 0) {
        const stop = tourNotes()[stopIndex].exhibit;
        if (stop) {
          const [sx, sz] = byId(stop).target;
          const proximity = 1 - T.MathUtils.smoothstep(Math.hypot(sx - x, sz - z), 2.8, 5.9);
          aim.x += T.MathUtils.clamp(sx - x, -1.25, 1.25) * proximity * 0.37;
          aim.z += T.MathUtils.clamp(sz - z, -2.35, 1.2) * proximity * 0.45;
        }
      }
      if (!gateView && !returnView && !activity && tilt < 0.27) {
        aim.y += 0.8 * (1 - T.MathUtils.smoothstep(tilt, 0.025, 0.27));
      }
      const atBed = bed && !visitor.path.length;
      if (atBed) {
        const [hx, hz] = homes[bed].head;
        // Keep the nameplate above the action bar and leave room for the roof in portrait.
        const weight = mobile ? 0.72 : 0.5;
        aim.set(T.MathUtils.lerp(x, hx, weight), mobile ? 0.91 : 0.76, T.MathUtils.lerp(z, hz, weight));
      }
      const downhill = T.MathUtils.smoothstep(z, 15.94, 19.15);
      const viewYaw = gateView ? (1 - downhill) * Math.atan2(x, 3.68) : yaw;
      if (gateView)
        aim.set(
          x * (0.34 + 0.66 * downhill),
          T.MathUtils.lerp(mobile ? 2.22 : 2.47, 0.95, downhill),
          T.MathUtils.lerp(13.96, z, downhill),
        );
      // Keep the waving arm and both tails inside the portrait frame while the
      // guest crosses the threshold, then ease back to the existing orbit.
      const welcome =
        elapsed < welcomeUntil && !rearView && !mq.matches
          ? T.MathUtils.smoothstep(welcomeUntil - elapsed, 0, 0.85) *
            (1 - T.MathUtils.smoothstep(Math.hypot(x, z - 11.5), 1.4, 3.2))
          : 0;
      if (welcome) {
        aim.x *= 1 - welcome;
        aim.z = T.MathUtils.lerp(aim.z, 11.8, welcome);
        aim.y = T.MathUtils.lerp(aim.y, 1.14, welcome);
      }
      aim.y += groundHeight(z);
      aim.add(pan);
      const radius =
        zoom *
        (1 + (mobile ? 0.22 : 0.03) * welcome) *
        (gateView
          ? T.MathUtils.lerp(mobile ? 16.7 : 10.35, mobile ? 10 : 7, downhill)
          : returnView
            ? mobile
              ? 19.5
              : 10.8
            : mobile
              ? 11
              : 8.15) *
        (atBed ? (mobile ? 0.88 : 0.72) : activity === 'coffee' ? 0.76 : 1);
      dest
        .copy(aim)
        .add(
          offset
            .set(Math.sin(viewYaw) * Math.cos(tilt), Math.sin(tilt), Math.cos(viewYaw) * Math.cos(tilt))
            .multiplyScalar(radius),
        );
    }
    const a = snap || mq.matches ? 1 : 1 - Math.exp(-dt * 6);
    focus.lerp(aim, a);
    camera.position.lerp(dest, a);
    const fov = checking
      ? 40
      : overlook
        ? (mobile ? 65 : 62) * cityZoom
        : entry
          ? entryFov
          : mobile
            ? 48
            : 45;
    camera.fov += (fov - camera.fov) * a;
    camera.updateProjectionMatrix();
    camera.lookAt(focus);
    camera.updateMatrixWorld();
    if (opening.progress < 1) opening.frameEdge(camera, screenH);
    snap = false;
    if (bubble) {
      const hide = checking || !speech || elapsed >= until;
      if (bubble.hidden !== hide) bubble.hidden = hide;
      if (!hide) {
        // Measure on text or viewport changes only, not on each animation frame.
        labelPos
          .set(speaker.base.position.x, speaker.base.position.y + 2.17, speaker.base.position.z)
          .project(camera);
        const anchor = (labelPos.x + 1) * screenW * 0.5;
        let top = (1 - labelPos.y) * screenH * 0.5 - 10;
        const caption =
          labelPos.z > 1 || anchor < 12 || anchor > screenW - 12 || top < 135 || top > screenH - 90;
        if (caption !== bubble.classList.contains('cp-caption')) {
          bubble.classList.toggle('cp-caption', caption);
          bubbleSize = undefined;
        }
        bubbleSize ??= [bubble.offsetWidth, bubble.offsetHeight];
        const [w, h] = bubbleSize;
        const outward = guide && !mobile ? Math.sign(anchor - screenW / 2) * w * 0.24 : 0;
        const left = T.MathUtils.clamp(
          caption ? (screenW - w) / 2 : anchor - w / 2 + outward,
          10,
          screenW - w - 10,
        );
        if (!caption) {
          const tail = T.MathUtils.clamp(anchor - left, 24, w - 24);
          bubble.style.setProperty('--tail', Math.round(tail) + 'px');
          const other = speaker === visitor ? jack : visitor;
          labelPos.set(other.base.position.x, 2.17, other.base.position.z).project(camera);
          const vx = ((labelPos.x + 1) * screenW) / 2;
          if (vx > left - 28 && vx < left + w + 28)
            top = Math.min(top, ((1 - labelPos.y) * screenH) / 2 - 10);
        }
        bubble.style.transform =
          'translate3d(' +
          Math.round(left) +
          'px,' +
          Math.round(caption ? (mobile ? 68 : 83) : Math.max(mobile ? 64 : 82, top - h)) +
          'px,0)';
      }
    }
    if (checking || overlook) return;
    probe.origin.copy(camera.position);
    const station = near && activity !== 'ride' && byId(near);
    // A nearby roof can cover the bottom of a portrait view without crossing
    // either face. Keep a small patch of paving visible below the guide.
    if (guide) {
      foreground.copy(camera.position).sub(visitor.base.position);
      foreground.y = 0;
      foreground.setLength(1.7).add(visitor.base.position);
    }
    for (const item of campus.occluders) {
      const { obj, id, bounds } = item;
      const gate = obj.position.z > 12;
      if (obj === campus.pram && family.away) {
        shade(item, 0);
        continue;
      }
      if (
        (obj === campus.pram && (pushing || family.moving || leisure.current === 'stroller')) ||
        (id === 'bike' && (leisure.current === 'bike' || (activity === 'ride' && !pushing)))
      ) {
        shade(item, 1);
        continue;
      }
      if (gate && (gateView || opening.progress < 0.39)) {
        shade(item, 1);
        continue;
      }
      // Never cull a project because a ray hits the visitor behind its plinth.
      if (
        id &&
        (id === near ||
          id === going ||
          (isProject(id) &&
            (activity === 'ride' ? tourNotes()[stopIndex]?.exhibit === id : !station || !guide)))
      ) {
        shade(item, 1);
        continue;
      }
      let blocked =
        (gate && camera.position.z > 12.35 && focus.z < 13) ||
        (obj === campus.awning && !campus.cafeFrame.visible);
      if (!entry && !blocked) {
        blocked =
          cuts(bounds, visitor.base.position.x, 1.89, visitor.base.position.z) ||
          cuts(bounds, visitor.base.position.x, 0.64, visitor.base.position.z) ||
          (guide &&
            obj.name === 'facade' &&
            (cuts(bounds, jack.pos[0], 0.08, jack.pos[1]) || cuts(bounds, foreground.x, 0.05, foreground.z)));
        if (
          !blocked &&
          id !== 'cafe' &&
          // Keep the shade steady when Jack walks behind it to the counter.
          !(obj === campus.parasol && activity === 'sit') &&
          (guide ||
            checkingIn ||
            activity === 'coffee' ||
            (activity === 'sit' && (near === 'bar' || (near === 'terrace' && jack.path.length))))
        )
          blocked = cuts(bounds, jack.pos[0], 1.84, jack.pos[1]);
        if (!blocked && bed && !visitor.path.length) {
          const [hx, hz] = homes[bed].head;
          if (obj !== campus.petBeds[bed]) blocked = cuts(bounds, hx, 0.54, hz);
        }
        if (!blocked && activity === 'ride') {
          // Test the full wheelbase as well as the rider's head and torso.
          const { x, z } = visitor.base.position;
          const dx = cycle.tangent.x * 0.89,
            dz = cycle.tangent.z * 0.89;
          blocked = cuts(bounds, x + dx, 0.36, z + dz) || cuts(bounds, x - dx, 0.36, z - dz);
        }
        if (!blocked && station && obj !== campus.cabinet) {
          const [x, z] = station.target;
          const inset = station.width * 0.46;
          blocked =
            cuts(bounds, x, station.height * 0.69, z) ||
            cuts(bounds, x + inset, station.height * 0.56, z) ||
            cuts(bounds, x - inset, station.height * 0.56, z);
        }
      }
      // The opaque kiosk artwork can fill the lens when orbiting nearby.
      // Remove it from the foreground like a wall, including its location decals.
      // The phone camera can sit inside the photo booth when visiting Eric.
      const closeUp = bed && !visitor.path.length;
      shade(item, blocked ? (id && id !== 'directory' && !closeUp ? 0.16 : 0) : 1);
    }
  }
  const petProjection = new vec();
  function visiblePet(kind: Pet) {
    if (paused || mode !== 'free' || activity || riding || taking || going || document.hidden) return false;
    const point = pets.position(kind);
    if (!point) return false;
    const [x, z] = point;
    petProjection.set(x, 0.48, z).project(camera);
    if (Math.abs(petProjection.x) > 0.96 || Math.abs(petProjection.y) > 0.94 || Math.abs(petProjection.z) > 1)
      return false;
    // Reuse the camera's occlusion boxes while a call is playing. A pet
    // visiting Jack across the campus may be behind a counter or a wall.
    return !campus.occluders.some((o) => o.alpha === 1 && o.obj.visible && cuts(o.bounds, x, 0.48, z));
  }
  function cuts(bounds: T.Box3, x: number, y: number, z: number) {
    probe.direction.set(x, y, z).sub(probe.origin);
    const len = probe.direction.length();
    probe.direction.normalize();
    return (
      bounds.containsPoint(probe.origin) ||
      (!!probe.intersectBox(bounds, hit) && hit.distanceTo(probe.origin) < len - 0.15)
    );
  }
  function shade(o: (typeof campus.occluders)[number], alpha: number) {
    if (o.alpha === alpha) return;
    o.obj.visible = alpha !== 0;
    if ((o.alpha > 0 && o.alpha < 1) || (alpha > 0 && alpha < 1))
      o.materials.forEach((m) => {
        // Re-select the material program when switching to/from opaque shading.
        if (m.transparent !== alpha < 1) {
          m.transparent = alpha < 1;
          m.needsUpdate = true;
        }
        m.depthWrite = alpha === 1;
        m.opacity = alpha;
      });
    o.alpha = alpha;
  }
  // Render on selection, clock changes and resize only. The guide is a
  // snapshot of the current scene, with the foreground cutaways restored.
  function drawGuide(view: GuideView) {
    const lens = guideCamera(view, camera.aspect);
    const fog = scene.fog;
    const alphas = campus.occluders.map((o) => o.alpha);
    const showHalo = halo.visible;
    try {
      halo.visible = false;
      if (view !== 'overlook')
        scene.fog = new T.Fog(scene.background as T.Color, lens.position.y + 16, lens.position.y + 49);
      for (const o of campus.occluders) {
        shade(o, o.obj === campus.pram && family.away ? 0 : 1);
      }
      renderer.render(scene, lens);
      if (measure && view === 'overlook' && canvas.dataset.stats) {
        const stats = JSON.parse(canvas.dataset.stats);
        stats.district = campus.landscape.district();
        canvas.dataset.stats = JSON.stringify(stats);
      }
    } finally {
      scene.fog = fog;
      halo.visible = showHalo;
      campus.occluders.forEach((o, i) => shade(o, alphas[i]));
    }
  }
  function groundTarget() {
    // Intersect the actual walk surface, including taps from below the slope.
    let nearest = Infinity;
    let to: Point | undefined;
    for (const plane of surfaces) {
      if (!ray.ray.intersectPlane(plane, hit)) continue;
      if (
        plane === stepsPlane
          ? hit.z < stairs.start || hit.z > lowerEnd - slope.deck
          : Math.abs(hit.y - groundHeight(hit.z)) > 0.001
      )
        continue;
      const d = camera.position.distanceToSquared(hit);
      if (d < nearest) {
        nearest = d;
        to = [hit.x, hit.z];
      }
    }

    return to;
  }
  function pick(x: number, y: number, hover = false) {
    const b = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(((x - b.left) * 2) / b.width - 1, 1 - ((y - b.top) * 2) / b.height),
      camera,
    );
    if (overlook) {
      const to = groundTarget();
      const ramp =
        to &&
        to[1] >= slope.start &&
        to[1] <= lowerEnd &&
        Math.abs(to[0]) >= slope.inner - 0.16 &&
        Math.abs(to[0]) <= slope.outer + 0.16;
      if (hover) canvas.style.cursor = ramp ? 'pointer' : 'grab';
      else if (ramp) {
        go(undefined, [
          (Math.sign(to[0]) * (slope.inner + slope.outer)) / 2,
          to[1] >= slope.start + slope.run - 0.22 ? lowerEnd - 0.78 : to[1],
        ]);
        yaw = Math.PI;
        tilt = 0.46;
        zoom = 0.82;
        snap = true;
      }
      return;
    }
    let pickedSeat: number | undefined;
    let found: Stop | 'bird' | 'christmas' | 'pram' | Pet,
      best = Infinity;
    function check(id: typeof found, cx: number, cz: number, w: number, h: number, depth: number) {
      const box = new T.Box3(new vec(cx - w * 0.5, 0, cz - depth), new vec(cx + w * 0.5, h, cz + depth));
      if (ray.ray.intersectBox(box, hit) && hit.distanceTo(camera.position) < best) {
        found = id;
        best = hit.distanceTo(camera.position);
      }
    }
    if (birdNearby) check('bird', bird.group.position.x, bird.group.position.z, 0.74, 0.63, 0.37);
    if (festive?.fir.visible && campus.planter.visible) {
      // Smaller hit area at the crown keeps clicks beside the tree walkable.
      check('christmas', ...tree, 2.79, 2.08, 1.32);
      check('christmas', ...tree, 1.95, 3.4, 1.06);
      check('christmas', ...tree, 1.05, 4.93, 0.58);
    }
    check('jack', jack.base.position.x, jack.base.position.z, 0.79, 2.08, 0.32);
    for (const p of places)
      if (campus.targets.get(p.id).visible && !campus.occluders.some((o) => o.id === p.id && o.alpha < 1))
        if (p.id === 'bar') {
          check('bar', 10, -0.48, 5.12, 1.16, 0.322);
          check('bar', 10, -0.56, 0.38, 1.67, 0.09);
          stools.forEach((x, i) => {
            const prior = best;
            check('bar', x, stoolZ, 0.65, 0.854, 0.315);
            if (best < prior) pickedSeat = i;
          });
        } else check(p.id, ...p.target, p.width, p.height, p.id === 'collection' ? 0.415 : p.id === 'bike' ? 0.62 : 0.7);
    for (const id of ['dog', 'cat'] as const)
      if (campus.petBeds[id].visible) check(id, ...homes[id].at, 1.52, id === 'dog' ? 1.65 : 0.85, 0.7);
    if (campus.pram.visible) check('pram', campus.pram.position.x, campus.pram.position.z, 1.02, 1.44, 0.61);
    const car = !activity && !walk && !doorway && !bed && !going && !headingToDeck
      ? garage.pick(ray, hover, best)
      : undefined;
    if (hover) {
      canvas.style.cursor = car || found ? 'pointer' : 'grab';
      return;
    }
    if (car) {
      if (mode === 'entry' || visitor.path.length) roam();
      active();
      garageDismissed = false;
      garageSelection = car;
      state();
      return;
    }
    if (found === 'bird') {
      greetBird();
      return;
    }
    if (found === 'christmas') {
      hooks.open('christmas');
      return;
    }
    if (found === 'dog' || found === 'cat') {
      if (bed === found && pets.asleep && !visitor.path.length) pet();
      else go(found);
      return;
    }
    if (found === 'bar') {
      if (pickedSeat !== undefined) sitAtBar(pickedSeat);
      else hooks.open('bar');
      return;
    }
    if (found === 'pram') {
      if (activity) return;
      if (near === 'bike' && !going) hooks.open('bike');
      else {
        go('bike');
        openPram = going === 'bike';
        if (!openPram && near === 'bike') hooks.open('bike');
      }
      return;
    }
    if (found) {
      if (
        found === 'jack'
          ? distance(visitor.pos, jack.pos) <= 1.9 && clear(visitor.pos, jack.pos)
          : near === found
      )
        hooks.open(found);
      else go(found);
    } else {
      const to = groundTarget();
      if (to) go(undefined, to);
    }
  }
  let dragged = false,
    down: Point,
    middle = false;
  canvas.addEventListener(
    'auxclick',
    (e) => {
      if (e.button === 1) e.preventDefault();
    },
    events,
  );
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (paused || taking || e.button > 1) return;
      middle = e.button === 1;
      if (middle) e.preventDefault();
      canvas.setPointerCapture(e.pointerId);
      down = [e.clientX, e.clientY];
      pointers.set(e.pointerId, down);
      dragged = middle || pointers.size > 1;
    },
    events,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      const last = pointers.get(e.pointerId);
      if (!last && e.pointerType === 'mouse' && !paused && mode !== 'inspect')
        pick(e.clientX, e.clientY, true);
      if (!last || paused) return;
      const p: Point = [e.clientX, e.clientY];
      if (!dragged && distance(down, p) < 6) return;
      dragged = true;
      gateView = false;
      if (mode === 'entry') {
        mode = 'free';
        state();
      }
      rearView = returnView = false;
      const other = [...pointers.values()].find((q) => q !== last);
      if (mode === 'inspect') {
        spin += (p[0] - last[0]) * 0.013;
        if (view !== 'close' && view !== 'custom') {
          view = 'custom';
          onTurn?.(view);
        }
      } else if (overlook) {
        if (other)
          cityZoom = T.MathUtils.clamp(
            (cityZoom * distance(other, last)) / Math.max(2, distance(other, p)),
            0.65,
            1.15,
          );
        else {
          cityTurn = T.MathUtils.clamp(cityTurn - (p[0] - last[0]) * 0.0026, -0.48, 0.48);
          cityPitch = T.MathUtils.clamp(cityPitch - (p[1] - last[1]) * 0.0026, -0.13, 0.46);
        }
      } else if (middle) {
        const unit = (zoom * (mobile ? 10 : 7)) / canvas.clientHeight;
        const dx = (last[0] - p[0]) * unit,
          dz = ((last[1] - p[1]) * unit) / Math.max(0.26, Math.sin(tilt));
        pan.x += dx * Math.cos(yaw) + dz * Math.sin(yaw);
        pan.z += dz * Math.cos(yaw) - dx * Math.sin(yaw);
        pan.clampLength(0, 10);
      } else if (other)
        zoom = T.MathUtils.clamp((zoom * distance(other, last)) / Math.max(2, distance(other, p)), 0.55, 1.8);
      else {
        yaw -= (p[0] - last[0]) * 0.006;
        tilt = T.MathUtils.clamp(tilt + (p[1] - last[1]) * 0.004, 0.025, 1.14);
      }
      pointers.set(e.pointerId, p);
    },
    events,
  );
  canvas.addEventListener(
    'pointerup',
    (e) => {
      if (pointers.delete(e.pointerId) && !dragged && !paused && mode !== 'inspect')
        pick(e.clientX, e.clientY);
    },
    events,
  );
  canvas.addEventListener('pointercancel', resetKeys, events);
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      if (paused || mode === 'inspect') return;
      if (overlook) {
        cityZoom = T.MathUtils.clamp(cityZoom * Math.exp(e.deltaY * 0.001), 0.65, 1.15);
        return;
      }
      if (mode === 'entry') roam();
      gateView = false;
      zoom = T.MathUtils.clamp(zoom * Math.exp(e.deltaY * 0.001), 0.55, 1.8);
    },
    { ...events, passive: false },
  );
  window.addEventListener(
    'keydown',
    (e) => {
      if (
        paused ||
        e.defaultPrevented ||
        (e.target instanceof Element && e.target.closest('.cp-clock')) ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        /input|textarea|select/i.test((e.target as HTMLElement)?.tagName)
      )
        return;
      const k = e.key.toLowerCase();
      if (taking) {
        if (k === 'escape') cancelSelfie();
        return;
      }
      if (mode === 'inspect') {
        if (k === 'escape') inspect(false);
        return;
      }
      if (overlook && k === 'escape') {
        toggleOverlook();
        return;
      }
      if (k === 'r' && !e.repeat) {
        resetView();
        return;
      }
      if (k === 'shift') {
        keys.add(k);
        return;
      }
      if (k === ' ' && !(e.target instanceof HTMLButtonElement && e.target.matches(':focus-visible'))) {
        e.preventDefault();
        if (!e.repeat) jump();
        return;
      }
      if (k === 'e' && e.repeat) return;
      if (k === 'e' && activity === 'coffee') {
        acceptCoffee();
        return;
      }
      if (k === 'e' && activity) {
        act();
        return;
      }
      if (k === 'e' && garagePrompt && !invitation) {
        hooks.open('garage');
        return;
      }
      if (k === 'e' && (treePrompt || near) && !e.repeat) {
        hooks.open(treePrompt ? 'christmas' : near);
        return;
      }
      if (!['a', 's', 'd', 'w', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) return;
      garageSelection = undefined;
      e.preventDefault();
      if (overlook) toggleOverlook();
      if (mode === 'entry' || visitor.path.length || activity || going || bed || walk) roam();
      returnView = false;
      pan.set(0, 0, 0);
      if (e.shiftKey) keys.add('shift');
      keys.add(k);
    },
    events,
  );
  for (const name of ['pointerdown', 'wheel', 'keydown'])
    window.addEventListener(name, (e) => {
      if (e.target instanceof Element && e.target.closest('.cp-guide-actions') &&
          (!(e instanceof KeyboardEvent) || ['Tab', 'Enter', ' '].includes(e.key))) return;
      active();
    }, { ...events, capture: true, passive: true });
  window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()), events);
  window.addEventListener('blur', resetKeys, events);
  document.addEventListener('visibilitychange', resetKeys, events);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) campus.clock.refresh(true);
  }, events);
  window.addEventListener('resize', size, events);
  mq.addEventListener(
    'change',
    () => {
      if (mq.matches) skip();
    },
    events,
  );
  canvas.addEventListener(
    'webglcontextlost',
    () => {
      dropped = true;
      hooks.lost();
    },
    events,
  );
  function save() {
    if (mode !== 'free') return;
    memory = { v: visitor.pos, j: jack.pos, vd: visitor.dir, jd: jack.dir, yaw, tilt, zoom, near };
    try {
      sessionStorage.setItem(key, JSON.stringify(memory));
    } catch {
      /* in-memory only */
    }
  }
  window.addEventListener('pagehide', save, events);
  try {
    memory = JSON.parse(sessionStorage.getItem(key)) || memory;
  } catch {
    /* in-memory only */
  }
  const params = new URLSearchParams(location.search);
  // A preview link can replay the arrival once without discarding a saved
  // visit or replaying it again when returning from a case study.
  const replay = params.has('intro');
  if (replay) {
    const url = new URL(location.href);
    url.searchParams.delete('intro');
    history.replaceState(history.state, '', url);
  }
  if (!replay && memory && walkable(memory.v, memory.j) && walkable(memory.j)) {
    mode = 'free';
    visitor.pos = memory.v;
    jack.pos = memory.j;
    visitor.dir = visitor.look = memory.vd;
    jack.dir = jack.look = memory.jd;
    ({ yaw, tilt, zoom, near } = memory);
    const restored = nearbyPlace(visitor.pos);
    if (isProject(near) || (!near && isProject(restored))) near = restored;
    guide = isProject(near);
    if (guide || near === 'cafe') {
      if (distance(jack.pos, visitor.pos) > 2.05) escort(near, visitor.pos);
      else greeted = near;
    }
  }
  const opening = campusArrival(canvas, scene, campus.gateLights.parent);
  if (mode !== 'entry' || mq.matches) opening.finish();
  size();
  light(night);
  state();
  // Portrait screens reveal many previously off-camera signs during the first walk.
  // Spread their first GPU uploads over spare entrance frames, one texture per frame.
  const textures = new Set<T.Texture>();
  campus.root.traverse((o) => {
    if (o instanceof T.Mesh && o.material.map) textures.add(o.material.map);
  });
  const pending = [...textures];
  const measure = params.has('measure');
  const selfiePhone = readingPhone();
  const poseCamera = new T.PerspectiveCamera(42, 1, 0.05, 125);
  let taking:
    | {
        start: number;
        lower: number;
        ready: boolean;
        rotation: number;
        backdrop: SelfieView;
        done: (png: string) => void;
      }
    | undefined;
  function selfPortrait(backdrop: SelfieView) {
    const cam = portraitCamera();
    const size = renderer.getSize(new T.Vector2()),
      ratio = renderer.getPixelRatio();
    const alpha = campus.occluders.map((o) => o.alpha),
      oldHalo = halo.visible;
    const base = visitor.base;
    const before = {
      background: scene.background,
      autoClear: renderer.autoClear,
      campus: campus.root.visible,
      jack: jack.base.visible,
      position: base.position.clone(),
    };
    // Sit near the front of the round chair when turning for the portrait,
    // so the backrest cannot cut through the phone-side sleeve.
    if (activity === 'sit' && near === 'terrace') base.translateZ(0.215);
    const height = visitor.rig.group.position.y;
    const head = new vec(0.06, 1.56 + height, 0.03);
    base.localToWorld(head);
    cam.position.copy(base.localToWorld(new vec(-0.21, 1.74 + height, 1.61)));
    cam.lookAt(head);
    // Back up and keep the lens close to eye level to avoid stretching the
    // face and converging walls. Shift the crop to keep the waist at the edge.
    cam.updateMatrixWorld();
    const waist = base.localToWorld(new vec(0, (activity === 'sit' ? 1.02 : 0.94) + height, 0.075));
    const bottom = waist.project(cam).y;
    cam.setViewOffset(960, 1200, 0, -Math.round((1 + bottom) * 600), 960, 1200);
    try {
      selfiePhone.hide();
      // The lens sits beyond the hand. Keep the near sleeve in the frame
      // and let the hand holding the phone extend past the lower-left edge.
      const arm = visitor.rig.joints?.arms[0];
      if (arm) {
        visitor.rig.joints.head.rotation.x -= 0.12;
        visitor.rig.joints.head.rotation.y = -0.13;
        arm[0].rotation.set(-0.9, 0, -0.63);
        arm[1].rotation.set(-0.12, 0, 0);
        arm[2].rotation.set(0, 0, 0);
      }
      halo.visible = false;
      probe.origin.copy(cam.position);
      for (const o of campus.occluders) shade(o, cuts(o.bounds, head.x, head.y, head.z) ? 0 : 1);
      renderer.setSize(960 / ratio, 1200 / ratio, false);
      if (backdrop !== 'here') {
        // Compose the actual day/night valley with the live avatar, once
        // at shutter time. No campus props or railings in the foreground.
        const cityCam = portraitCamera();
        cityCam.layers.set(1);
        const [x, y, z, az, pitch] =
          backdrop === 'view'
            ? [
                camera.position.x,
                camera.position.y,
                camera.position.z,
                cityTurn,
                T.MathUtils.clamp(cityPitch + 0.093, 0.047, 0.43),
              ]
            : portraits[backdrop];
        cityCam.position.set(x, y, z);
        cityCam.lookAt(x - Math.sin(az) * 10, y - 10 * Math.tan(pitch), z + Math.cos(az) * 10);
        if (backdrop === 'view') cityCam.translateZ(-(7 + (1 - cityZoom) * 18));
        renderer.render(scene, cityCam);
        renderer.autoClear = false;
        renderer.clearDepth();
        scene.background = null;
        campus.root.visible = jack.base.visible = false;
      }
      renderer.render(scene, cam);
      return canvas.toDataURL('image/png');
    } finally {
      base.position.copy(before.position);
      renderer.autoClear = before.autoClear;
      scene.background = before.background;
      campus.root.visible = before.campus;
      jack.base.visible = before.jack;
      renderer.setSize(size.x, size.y, false);
      campus.occluders.forEach((o, i) => shade(o, alpha[i]));
      halo.visible = oldHalo;
    }
  }
  function cancelSelfie() {
    if (!taking) return;
    if (taking.lower) meal.resume(elapsed, Math.min(taking.lower, (performance.now() - taking.start) / 1000));
    visitor.base.rotation.y = taking.rotation;
    place(visitor, 0);
    taking = undefined;
    selfiePhone.hide();
  }
  let raf = 0,
    last = performance.now(),
    slow = 0;
  function frame(now: number) {
    if (dropped) return;
    raf = requestAnimationFrame(frame);
    if (document.hidden || paused) {
      last = now;
      return;
    }
    const dt = Math.min(0.06, (now - last) / 1000);
    const resting =
      (mode === 'entry' && elapsed > 3) ||
      (mode === 'free' &&
        !going &&
        !visitor.path.length &&
        !jack.path.length &&
        !keys.size &&
        !pointers.size &&
        (!activity || (activity === 'sit' && !service.active && !meal.moving && elapsed - started > 1)) &&
        (care.progress === 0 || care.progress === 1) &&
        jumping < elapsed &&
        elapsed > arrival + 4.8 &&
        camera.position.distanceToSquared(dest) < 0.00002);
    if (dt < (resting && !snap ? 0.031 : 0.011)) return;
    last = now;
    if (taking) {
      const since = Math.max(0, (now - taking.start) / 1000);
      if (taking.lower && !mq.matches && since < taking.lower) {
        place(visitor, dt);
        meal.update(elapsed, visitor.rig, false, since);
        renderer.render(scene, camera);
        return;
      }
      if (!taking.ready) {
        meal.suspend(visitor.rig);
        taking.ready = true;
      }
      const t = mq.matches ? 1 : Math.min(1, (since - taking.lower) / 1.85);
      const ease = T.MathUtils.smoothstep;
      const v = visitor.base.position;
      // In panoramic mode the regular eye point sits in front of the
      // visitor. Step back temporarily to show the turn and phone gesture.
      if (overlook) {
        poseCamera.aspect = camera.aspect;
        poseCamera.updateProjectionMatrix();
        const angle = cityTurn + 0.23;
        poseCamera.position.set(v.x + Math.sin(angle) * 3.46, v.y + 1.63, v.z - Math.cos(angle) * 3.46);
        poseCamera.lookAt(v.x, v.y + 1.16, v.z);
      }
      const live = overlook ? poseCamera : camera;
      const front = Math.atan2(live.position.x - v.x, live.position.z - v.z);
      const turning = wrap(front - taking.rotation);
      const turn = ease(t, 0, 0.46);
      visitor.base.rotation.y = taking.rotation + turning * turn;
      const seated = activity === 'sit';
      const pivot = !seated && Math.abs(turning) > 0.48 && t < 0.43;
      visitor.rig.animate(
        dt,
        seated ? 'sit' : pivot ? 'walk' : 'idle',
        pivot ? dt * Math.min(1.6, Math.abs(turning)) : 0,
        seated ? 1 : 0,
        false,
        ease(t, 0.51, 0.86),
      );
      selfiePhone.extend(visitor.rig, t, seated);
      if (measure && seated) canvas.dataset.stowed = String(meal.onTable);
      if (t >= 1) {
        const done = taking.done;
        try {
          done(selfPortrait(taking.backdrop));
        } finally {
          cancelSelfie();
        }
      }
      renderer.render(scene, live);
      return;
    }
    elapsed += dt;
    festive?.update(elapsed, mq.matches);
    campus.clock.refresh();
    campus.landscape.advance(elapsed, mq.matches, hour);
    if (!resting && mode !== 'inspect') slow = dt > 0.022 ? slow + 1 : Math.max(0, slow - 0.55);
    if (slow > 19 && quality > 0.8) {
      quality = Math.max(0.79, quality * 0.88);
      slow = 0;
      size();
    }
    if (mode === 'inspect' && view === 'spin') spin += dt * 0.88;
    move(dt);
    atGateway();
    place(visitor, dt);
    if (mode !== 'inspect')
      campus.locate(
        visitor.base.position.x,
        visitor.base.position.z,
        near === 'directory' && !mq.matches ? elapsed : 0,
      );
    place(jack, dt);
    if (activity === 'sit' && mode === 'free') {
      if (!service.active) {
        meal.update(elapsed, visitor.rig, mq.matches);
        if (service.clearing) {
          service.update(elapsed, visitor.rig, mq.matches, checkingIn);
          if (!service.clearing && barSeat !== undefined) returnToBar();
        }
      } else if (!care.progress && service.update(elapsed, visitor.rig, mq.matches)) {
        meal.defer(elapsed + 1.5);
        // Hold at the table until the line is readable, then head back.
        say('請慢慢享用');
        until = replyAt = elapsed + 2.65;
      }
    }
    leisure.after();
    family.advance(dt, mq.matches);
    if (availability() !== strollerReason) state();
    campus.roll();
    if (mode !== 'inspect')
      care.update(
        dt,
        elapsed,
        near === 'babyflow' && !going && !jack.path.length && distance(jack.pos, bedside) < 0.08,
        mq.matches,
      );
    passCup();
    cameraUpdate(dt);
    const onBike = activity === 'ride' || leisure.current === 'bike';
    bird.update(
      dt,
      visitor.pos,
      jack.pos,
      !night && mode !== 'inspect' && !onBike && !overlook && opening.progress === 1 && !mq.matches,
      mobile,
    );
    const availableBird =
      (mode === 'entry' || mode === 'free') &&
      !going &&
      !activity &&
      !visitor.path.length &&
      !visitor.moved &&
      !headingToDeck &&
      bird.approachable(visitor.pos);
    if (birdNearby !== availableBird) {
      birdNearby = availableBird;
      state();
    }
    if (onBike && !riding) {
      pets.dismiss();
      hooks.hushPets();
    }
    riding = onBike;
    if (!onBike && mode !== 'inspect')
      pets.update(
        dt,
        elapsed,
        leisure.petVisit() ? jack.pos : visitor.pos,
        leisure.petVisit() ? visitor.pos : jack.pos,
        yaw,
        mode === 'free' &&
          !activity &&
          !mq.matches &&
          !guide &&
          !farewell &&
          !going &&
          near !== 'cafe' &&
          (!leisure.current || leisure.petVisit() || pets.activeVisit),
        petSide,
        mq.matches,
        !leisure.current && !jack.path.length && !care.progress,
      );
    // Also cancel a second meow or bark already scheduled in Web Audio.
    hooks.hushPets(visiblePet);
    const host = leisure.petVisit() || pets.seekingJack ? jack : visitor;
    if (!onBike && mode === 'free') pets.pose(host.rig, host.base);
    const offer =
      onBike ||
      leisure.petVisit() ||
      mode !== 'free' ||
      activity ||
      going ||
      visitor.path.length ||
      (pets.asleep && jumping > elapsed)
        ? undefined
        : pets.offer(visitor.pos);
    const settled = !!bed && pets.routine(bed) === 'sleep';
    if (offer !== friend || settled !== restingPet) {
      restingPet = settled;
      friend = offer;
      state();
    }
    garage.update(visitor.pos, elapsed, camera.position);
    if (garageDismissed && !besideGarage(visitor.pos)) garageDismissed = false;
    if (garagePrompt !== garageChoice()) state();
    renderer.render(scene, camera);
    if (mode === 'entry' && elapsed > 0.12 && pending.length && dt < 0.04) {
      const texture = pending.pop();
      const image = texture.image as { width?: number } | undefined;
      if (image?.width) renderer.initTexture(texture);
    }
    if (measure)
      canvas.dataset.stats = JSON.stringify({
        intro: opening.progress,
        garage: garage.level,
        eye: camera.position.toArray(),
        fov: camera.fov,
        v: visitor.pos,
        j: jack.pos,
        leisure: leisure.current,
        leisureAge: leisure.age,
        pushing,
        feeding: feedings.stats(),
        strollerReason,
        dir: visitor.dir,
        hostYaw: jack.base.rotation.y,
        hostBend: jack.rig.group.rotation.x,
        waiting: !!going && (guide || going === 'cafe') && !jack.path.length && !activity,
        activity,
        carrying: carry,
        drink,
        temperature,
        pet: pets.stats(),
        sleeping: pets.asleep,
        routines: pets.routines(),
        dream: pets.dream,
        atBed: bed && !visitor.path.length ? bed : undefined,
        goodbye: pets.goodbye(),
        hour,
        bikeLights: campus.bikeLights.visible,
        babySleeping: campus.asleep.visible,
        family: family.stats(),
        cottage: campus.cottageState(),
        bird: bird.stats(),
        christmas: {
          bulbs: festive?.brightness(),
          enabled: !!festive?.fir.visible,
          card: !!(festive?.fir.visible && festive.tag.visible),
          visible: campus.planter.visible,
          ndc: new vec(tree[0], 2.66, tree[1]).project(camera).toArray(),
        },
        flight: campus.landscape.flight.plane.position.toArray(),
        flightVisible: campus.landscape.flight.plane.visible,
        deskTime: campus.clock.texture.name,
        flightScale: campus.landscape.flight.plane.scale.x,
        rooftopLights: campus.landscape.rooftopLevels(),
        tower: campus.landscape.tower(),
        district: campus.landscape.district(),
        barSeat,
        hostStool: hostSit === 1 ? jack.base.position.toArray() : undefined,
        dish: activity === 'sit' ? meal.dish : undefined,
        service: service.phase,
        meal: activity === 'sit' ? meal.stats() : undefined,
        onTable: activity === 'sit' && !service.clearing && campus.refreshments.visible && meal.onTable,
        dishes: campus.refreshments.visible && campus.cupSetting.visible,
        trayPosition: campus.refreshments.visible ? campus.refreshments.position.toArray() : undefined,
        checkingIn,
        baby: care.progress,
        glow: campus.baseGlow.visible ? near : null,
        spot: campus.spot.intensity,
        relaxing: meal.relaxing,
        headTurn: activity === 'sit' ? visitor.rig.joints.head.rotation.y : undefined,
        hand:
          activity === 'sit'
            ? visitor.rig.joints.arms[1][2].getWorldPosition(new vec()).toArray()
            : undefined,
        farewell,
        overlook,
        tilt,
        mug: visitor.rig.cup?.visible
          ? 'visitor'
          : jack.rig.cup?.visible
            ? 'jack'
            : service.active || service.clearing
              ? 'service'
              : campus.refreshments.visible
                ? 'table'
                : '',
        jumping: jumping > elapsed,
        pan: pan.toArray(),
        frame: visitor.base.position.toArray(),
        yaw,
        rearView,
        stopIndex,
        zoom,
        night,
        quality,
        draws: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
      });
  }
  function greetBird() {
    if (paused || night || !birdNearby || !bird.approachable(visitor.pos)) return;
    if (mode === 'entry') roam();
    active();
    visitor.look = angle(visitor.pos, [bird.group.position.x, bird.group.position.z]);
    waveUntil = elapsed + 2;
    bird.greet();
    hooks.chirp();
    birdNearby = false;
    state();
  }
  function pet() {
    if (paused || mode !== 'free' || going || activity || visitor.path.length || !pets.pet(visitor.pos))
      return;
    active();
    resetKeys();
    friend = undefined;
    state();
  }
  frame(last + 16);
  return {
    location(): Point {
      const { x, z } = visitor.base.position;
      return mode === 'inspect' ? [...visitor.pos] : [x, z];
    },
    go,
    lead(tour: Walk) {
      go(tour.stops[tour.index], undefined, false, undefined, tour);
    },
    introduceHere(id: Stop, summary: string) {
      if (near !== id || going || activity) return;
      active();
      walk = { stops: [id], index: 0 };
      jack.look = angle(jack.pos, visitor.pos);
      greeted = id;
      say(summary);
      until = elapsed + 9;
      state();
    },
    dismissGarage() {
      garageSelection = undefined;
      garageDismissed = besideGarage(visitor.pos);
      active();
      state();
    },
    decline() {
      quietSpot = [...visitor.pos];
      active();
      if (walk && going) roam();
      else {
        walk = undefined;
        until = 0;
        state();
      }
    },
    holiday(value: Holiday) {
      holiday(value);
      state();
    },
    sharedWishes(messages: string[]) {
      festive?.share(messages);
    },
    visitTree() {
      if (mode === 'inspect') inspect(false);
      go(undefined, [tree[0] - 1.13, tree[1] + 2.96]);
      // Frame the star above the card and leave the visitor just to its left.
      pan.y = mobile ? 0.69 : 1.16;
      yaw = -0.195;
      tilt = 0.197;
      zoom = mobile ? 0.9 : 1.02;
    },
    sitAtBar,
    act,
    ride,
    greetBird,
    pet,
    acceptCoffee,
    outfit(value: Outfit) {
      guestName = value.name.trim();
      const current = visitor.rig.group.userData;
      if (!actorFiles.visitor && (current.female !== (value.style === 'female') || current.face !== value.face)) {
        const old = visitor.rig;
        visitor.rig = makeActor(true, value.style === 'female', value.face);
        visitor.rig.group.traverse((o) => (o.castShadow = false));
        visitor.base.add(visitor.rig.group);
        old.group.removeFromParent();
        old.dispose();
        free(old.group);
      }
      dress(visitor.rig.group, value);
      pour(visitor.rig.cup);
    },
    roam,
    skip,
    visitView,
    reset,
    resetView,
    inspect,
    toggleOverlook,
    crossGate() {
      const back = doorway === 'outside';
      if (overlook) snap = true;
      go(undefined, [0, back ? 10.64 : walkEnd - 0.52]);
      gateView = back;
      yaw = back ? 0 : Math.PI;
      zoom = 1;
      tilt = 0.37;
    },
    entrance() {
      reset();
      mode = 'free';
      returnView = true;
      visitor.dir = visitor.look = 0;
      jack.pos = [-1, 10.88];
      jack.dir = jack.look = Math.PI - 0.28;
      yaw = Math.PI;
      tilt = 0.31;
      snap = true;
      state();
    },
    light,
    frameStudio(rect: DOMRect | null, reportTurn?: (v: View) => void) {
      studioBounds = rect;
      onTurn = reportTurn;
      snap = true;
    },
    face(v: View) {
      view = v;
      spin = v === 'side' ? Math.PI / 2 : v === 'back' ? Math.PI : 0;
      snap = true;
    },
    emotion(m: Mood) {
      jack.rig.emotion?.(m);
    },
    pose(p: Pose) {
      pose = p;
    },
    selfie(done: (png: string) => void, backdrop: SelfieView = 'here') {
      if (mode !== 'free' || paused || taking) return;
      resetKeys();
      hooks.hushPets();
      const seated = activity === 'sit';
      const lower = seated && !mq.matches ? meal.portraitDelay(elapsed) : 0;
      taking = {
        start: performance.now(),
        lower,
        ready: !seated,
        rotation: visitor.base.rotation.y,
        backdrop,
        done,
      };
    },
    preview(view?: GuideView) {
      if (guideView === view) return;
      const resize = !!guideView !== !!view;
      guideView = view;
      if (resize) size();
      if (view) {
        drawGuide(view);
        // The guide pauses the render loop. Refresh its still image once,
        // provided the visitor has not switched cameras or left the page.
        if (view === 'overlook' && campus.landscape.district().phase === 'loading') {
          void campus.landscape.prepareDistrict().then(() => {
            if (!dropped && guideView === 'overlook') drawGuide(guideView);
          });
        }
      } else if (!snap) {
        // On a jump, the next walking frame positions both actors and the
        // camera together. Do not flash the pre-preview position in between.
        camera.updateProjectionMatrix();
        renderer.render(scene, camera);
      }
    },
    pause(b: boolean, waitedForMap = false) {
      if (b) {
        cancelSelfie();
        hooks.hushPets();
      }
      paused = b;
      active();
      if (!b && waitedForMap && !activity && !going && !visitor.path.length) idle = performance.now() + 300;
      resetKeys();
      if (b) save();
    },
    photo(location: Backdrop, selfie: boolean) {
      // A second camera on the existing renderer, no extra WebGL context.
      const cam = new T.PerspectiveCamera(42, 1600 / 827, 0.075, 75);
      const gate = location === 'gate',
        lab = location === 'lab';
      const x = gate ? 0 : lab ? -6.4 : 10,
        z = gate ? 10.8 : lab ? -5.25 : 4.18,
        side = gate ? -1 : 1;
      cam.position.set(x, gate ? 1.85 : 1.68, gate ? 3.65 : lab ? 0.46 : 9.65);
      cam.lookAt(x, gate ? 2.54 : 1.68, gate ? 13 : lab ? -8 : 2);
      const viewport = renderer.getSize(new T.Vector2());
      const ratio = renderer.getPixelRatio();
      const before = campus.occluders.map((o) => o.alpha);
      const wasHalo = halo.visible,
        wasVisiting = pets.group.visible;
      try {
        pets.group.visible = false;
        halo.visible = false;
        campus.occluders.forEach((o) => {
          // Clear foreground furniture only for the staged composition.
          const front = lab ? o.bounds.max.z > -3.8 : !gate && (o.bounds.max.z > 5.6 || o.id === 'bike');
          shade(o, front ? 0 : 1);
        });
        campus.illuminate(night && !gate ? (lab ? 'moldmage' : 'cafe') : undefined, night);
        for (const p of [visitor, jack]) {
          p.base.position.set(x + side * (p === jack ? -0.95 : 0.95), 0, z);
          p.base.rotation.y = (gate ? Math.PI : 0) + (p === jack ? 0.1 : -0.1);
          p.rig.animate(0.6, p === jack ? 'wave' : 'peace', 0, 0);
        }
        visitor.base.visible = !selfie;
        renderer.setSize(1600 / ratio, 827 / ratio, false);
        renderer.render(scene, cam);
        return canvas.toDataURL('image/jpeg', 0.96);
      } finally {
        renderer.setSize(viewport.x, viewport.y, false);
        campus.occluders.forEach((o, i) => shade(o, before[i]));
        campus.illuminate(mode === 'free' && !going ? near : undefined, night);
        halo.visible = wasHalo;
        pets.group.visible = wasVisiting;
        place(visitor, 0);
        place(jack, 0);
        renderer.render(scene, camera);
      }
    },
    dispose() {
      save();
      opening.finish();
      cancelAnimationFrame(raf);
      window.clearTimeout(shadowTimer);
      signal.abort();
      garage.dispose();
      campus.landscape.dispose();
      family.dispose();
      visitor.rig.dispose();
      jack.rig.dispose();
      sun.shadow.dispose();
      free(scene);
      renderer.dispose();
    },
  };
}
export type Campus = Awaited<ReturnType<typeof createCampus>>;
