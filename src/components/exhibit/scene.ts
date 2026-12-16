import * as THREE from 'three';
import { nextRenderScale } from './renderQuality';
import { playSound } from './sound';
import { buildEntrance, entranceFurniture } from './entrance';
import { buildEnvironment } from './environment';
import { buildMoldMage, buildSmallExhibit, plaque, addBaseLighting } from './models';
import { buildRobotCluster, buildLaptopCluster, buildBoardGameCluster } from './product-clusters';
import { buildJack } from './jack';
import { buildHandCamera, buildCoffeeCup, buildRideBike } from './jack-props';
import type { JackAction } from './jack-types';
import { buildMoldProp, buildHangingDrone, buildBabyflow, buildLounge } from './props';
import type { View, LightingMode, MovementDirection } from './data';
import { layout, loungeLayout, walkingPath, slideMove, walkable, type Point } from './navigation';
import screenUrl from '@/assets/moldmage-generic-final-review.jpg';
type Options = {
    initialView: View;
    initialLighting?: LightingMode;
    onLightingChange?: (phase: 'day' | 'night') => void;
    onSelect: (view: View) => void;
    onArrive: () => void;
    onJackHover?: () => void;
    onInformation?: () => void;
    onFailure: () => void;
    onActionChange?: (action: JackAction | null) => void;
    onActionMessage?: (message: string) => void;
};
const labels: Record<string, string> = { 'moldmage': 'MoldMage', 'amr-robot': 'Wifundity AMR', 'ai-pc': 'AI PC', drone: 'Drone System', angleasy: 'Angleasy', 'esg-board-game': 'Wi-Thrive', babyflow: 'BabyFlow' };
export async function createExhibit(host: HTMLElement, options: Options) {
    const cinema = /\/cinematic\/?$/.test(location.pathname) ? await import('./cinematic') : null;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    const canvas = renderer.domElement;
    canvas.tabIndex = 0;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Jack 產品展館 3D 場景。可點 Jack 或展品；左鍵拖曳環看、滾輪拉近拉遠、中鍵拖曳平移。自由探索時方向鍵或 WASD 移動，其他操作亦可使用下方按鈕。');
    host.appendChild(canvas);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#c6dbea');
    scene.fog = new THREE.Fog('#d5e0e5', 30, 65);
    const camera = new THREE.PerspectiveCamera(57, 1, .1, 230);
    const look = new THREE.Vector3();
    const ambient = new THREE.HemisphereLight('#e6f3ff', '#a6a0a0', 1.8);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight('#fff0d7', 2.8);
    sun.position.set(-9, 15, 8);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 15, bottom: -16, near: 1, far: 55 });
    sun.shadow.bias = -.0005;
    sun.shadow.normalBias = .035;
    sun.shadow.radius = 3;
    sun.target.position.set(0, 0, -7);
    scene.add(sun, sun.target);
    const fill = new THREE.DirectionalLight('#d4e6ff', 1.1);
    fill.position.set(8, 7, 1);
    scene.add(fill);
    const mats: Record<string, THREE.MeshStandardMaterial> = {};
    const batches: Record<string, THREE.Matrix4[]> = {};
    const unit = new THREE.BoxGeometry(1, 1, 1);
    const tmp = new THREE.Object3D();
    const material = (color: string) => mats[color] ?? (mats[color] = new THREE.MeshStandardMaterial({ color, roughness: .72, metalness: color === '#52677f' ? .25 : 0 }));
    function block(x: number, y: number, z: number, w: number, h: number, d: number, color: string, rz = 0) { tmp.position.set(x, y, z); tmp.rotation.set(0, 0, rz); tmp.scale.set(w, h, d); tmp.updateMatrix(); (batches[color] ??= []).push(tmp.matrix.clone()); }
    function beam(a: THREE.Vector3, b: THREE.Vector3, width: number, color: string) { tmp.position.copy(a).add(b).multiplyScalar(.5); tmp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); tmp.scale.set(width, a.distanceTo(b), width); tmp.updateMatrix(); (batches[color] ??= []).push(tmp.matrix.clone()); }
    // Ten-metre bays and slender mullions keep the curtain wall visually open.
    for (let z = 10; z >= -80; z -= 10) {
        for (const side of [-1, 1]) {
            block(side * 8, 3.3, z, .24, 6.6, .26, '#d7dfe0');
            block(side * 8, .12, z, .34, .24, .36, '#d7dfe0');
            block(side * 8.03, 3.3, z - 5, .055, 6.6, .055, '#bdcbd2');
            beam(new THREE.Vector3(side * 8, 6.7, z), new THREE.Vector3(0, 8.6, z), .12, '#b9c8cf');
            beam(new THREE.Vector3(side * 8, 6.6, z), new THREE.Vector3(0, 6.6, z), .10, '#b9c8cf');
            for (let x = 0; x < 8; x += 4)
                beam(new THREE.Vector3(side * x, 6.6, z), new THREE.Vector3(side * (x + 4), 8.6 - (x + 4) * .2375, z), .065, '#c4cfd4');
        }
        block(0, 6.56, z, .7, .06, .4, '#ffe7ae');
    }
    for (const side of [-1, 1]) {
        block(side * 8, .1, -34, .12, .12, 88, '#d7dfe0');
        block(side * 8, 6.5, -34, .15, .15, 88, '#b9c8cf');
    }
    for (const x of [-4, 0, 4])
        block(x, 8.6 - Math.abs(x) * .2375, -34, .07, .10, 88, '#c4cfd4');
    // Bright doorway repeated behind the exhibition hall.
    for (const z of [-30, -38, -46, -54, -62, -70, -78]) {
        for (const x of [-5.5, 5.5])
            block(x, 2.5, z, .85, 5, 1, '#e6dfd2');
        block(0, 5.3, z, 11.8, 1, 1, '#e6dfd2');
        block(0, 4.83, z + .52, 10.6, .035, .06, '#ffca65');
    }
    // Real low-detail geometry continues beyond the walking boundary; no sky hole at the end.
    block(0, 3.6, -79, 17, 7.2, .4, '#d9d4cb');
    for (const z of [-35, -43, -51, -59, -67, -75]) {
        for (const side of [-1, 1]) {
            block(side * 5.9, .3, z, 2.2, .6, 1.5, '#e4dccb');
            block(side * 5.9, 1.4, z, 1.6, 1.6, .12, '#52677f');
            block(side * 5.9, 1.4, z + .08, 1.4, 1.35, .035, '#a5b9c6');
        }
    }
    // The street and plaza continue past a clear, unlabelled entrance.
    for (const x of [-5.55, 5.55]) block(x, 2.25, 10.8, 4.9, 4.5, .32, '#e4dfd4');
    for (const x of [-3.08, 3.08]) block(x, 2.25, 10.76, .16, 4.5, .42, '#bdcbd2');
    block(0, 4.62, 10.8, 16, .24, .36, '#e4dfd4');
    for (const x of [-6, -3, 0, 3, 6]) block(x, 5.65, 10.8, .07, 1.82, .12, '#bdcbd2');
    block(0, 6.5, 10.8, 16, .13, .13, '#b9c8cf');
    if (cinema) {
        for (const side of [-1,1]) {
            for(let i=0;i<13;i++) block(side*(4.5+i*.26),6.43,-34,.115,.27,88,'#855036');
            block(side*2.65,6.48,-34,.13,.10,88,'#38414d');
            block(side*2.65,6.42,-34,.085,.03,88,'#ffe7ae');
            for(let z=10;z>=-80;z-=10)
                block(side*7.84,3.3,z,.036,6.5,.065,'#ffe7ae');
        }
        for(const key of ['#b9c8cf','#c4cfd4','#bdcbd2','#d7dfe0']){
            const steel=material(key);
            steel.color.set('#495867');steel.metalness=.38;steel.roughness=.33;
        }
    }
    const environment = await buildEnvironment(cinema?.skyTexture());
    scene.add(environment.group);
    const doors=new THREE.Group();doors.name='Automatic entrance doors';scene.add(doors);
    const doorGlass=new THREE.MeshPhysicalMaterial({color:'#b3d3e0',transparent:true,opacity:.38,roughness:.12,metalness:.25,side:THREE.DoubleSide,depthWrite:false,clearcoat:1});
    const doorFrame=new THREE.MeshStandardMaterial({color:'#9faeb7',metalness:.55,roughness:.3});
    const leaves=[-1,1].map(side=>{const leaf=new THREE.Group();leaf.position.set(side*1.5,0,10.73);doors.add(leaf);const pane=new THREE.Mesh(new THREE.BoxGeometry(2.94,4.35,.045),doorGlass);pane.position.y=2.2;leaf.add(pane);for(const x of [-1.47,1.47]){const rail=new THREE.Mesh(new THREE.BoxGeometry(.045,4.4,.085),doorFrame);rail.position.set(x,2.2,0);leaf.add(rail);}for(const y of [.04,4.38]){const rail=new THREE.Mesh(new THREE.BoxGeometry(3,.045,.085),doorFrame);rail.position.y=y;leaf.add(rail);}const band=new THREE.Mesh(new THREE.BoxGeometry(2.92,.055,.05),new THREE.MeshBasicMaterial({color:'#ecf4f5',transparent:true,opacity:.65}));band.position.y=1.4;leaf.add(band);return leaf;});
    let doorOpen=0;
    function updateDoors(dt:number){const closeToDoor=Math.abs(camera.position.x)<2.8&&Math.abs(camera.position.z-10.73)<3.2;const target=closeToDoor?1:0;doorOpen=THREE.MathUtils.damp(doorOpen,target,5,dt);if(Math.abs(doorOpen-target)<.002)doorOpen=target;leaves.forEach((leaf,i)=>leaf.position.x=(i===0?-1:1)*(1.5+doorOpen*2.85));host.dataset.doorOpen=doorOpen.toFixed(3);return doorOpen!==target;}
    const rear = plaque('JACK’S PRODUCT GALLERY', 9.6);
    rear.scale.y = 2.2;
    rear.position.set(0, 5.3, -29.43);
    scene.add(rear);
    // Floor texture includes tile variation and broad window light. No full-screen post effects.
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 2048;
    floorCanvas.height = 2048;
    const ctx = floorCanvas.getContext('2d')!;
    ctx.fillStyle = '#b4b6b8';
    ctx.fillRect(0, 0, 2048, 2048);
    let seed = 42;
    const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let y = 0; y < 2048; y += 128)
        for (let x = 0; x < 2048; x += 128) {
            const v = Math.floor(random() * 14);
            ctx.fillStyle = `rgb(${171 + v},${176 + v},${182 + v})`;
            ctx.fillRect(x + 1, y + 1, 126, 126);
        }
    for (let i = 0; i < 35000; i++) {
        const a = random() * .045;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fillRect(random() * 2048, random() * 2048, 2, 2);
    }
    const nightFloorCanvas = document.createElement('canvas');
    nightFloorCanvas.width = nightFloorCanvas.height = 2048;
    nightFloorCanvas.getContext('2d')!.drawImage(floorCanvas, 0, 0);
    for (let y = -400; y < 2500; y += 250) {
        ctx.fillStyle = 'rgba(255,239,204,.38)';
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(1700, y + 580);
        ctx.lineTo(1700, y + 750);
        ctx.lineTo(0, y + 170);
        ctx.fill();
    }
    for (let x = 0; x < 2200; x += 260) {
        ctx.fillStyle = 'rgba(66,78,98,.11)';
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + 80, 0);
        ctx.lineTo(x + 650, 2048);
        ctx.lineTo(x + 580, 2048);
        ctx.fill();
    }
    if(cinema){
        cinema.limestone(floorCanvas,false);
        cinema.limestone(nightFloorCanvas,true);
    }
    const ft = new THREE.CanvasTexture(floorCanvas);
    ft.colorSpace = THREE.SRGBColorSpace;
    ft.anisotropy = 4;
    ft.wrapT = THREE.RepeatWrapping;
    ft.repeat.y = cinema ? 1 : 94 / 52;
    const nightFt = new THREE.CanvasTexture(nightFloorCanvas);
    nightFt.colorSpace = THREE.SRGBColorSpace;
    nightFt.anisotropy = 4;
    nightFt.wrapT = THREE.RepeatWrapping;
    nightFt.repeat.y = cinema ? 1 : 94 / 52;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 94), new THREE.MeshStandardMaterial({ map: ft, roughness: .63, metalness: .08 }));
    const dusk = cinema?.polishedFloor(floor.material);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -.015, -34);
    floor.receiveShadow = true;
    scene.add(floor);
    // A continuous warm ribbon leads through the room.
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(.5, .008, 12), new THREE.Vector3(.6, .008, 4), new THREE.Vector3(.4, .008, -1), new THREE.Vector3(1.4, .008, -6), new THREE.Vector3(-.7, .008, -12), new THREE.Vector3(.8, .008, -19), new THREE.Vector3(0, .008, -30), new THREE.Vector3(.4, .008, -50), new THREE.Vector3(0, .008, -78)]);
    const verts: number[] = [], uv: number[] = [];
    for (let i = 0; i <= 220; i++) {
        const p = curve.getPoint(i / 220), t = curve.getTangent(i / 220), n = new THREE.Vector3(-t.z, 0, t.x).multiplyScalar(.2);
        for (const k of [-1, 1]) {
            verts.push(p.x + n.x * k, p.y, p.z + n.z * k);
            uv.push((k + 1) / 2, i / 220);
        }
    }
    const indices: number[] = [];
    for (let i = 0; i < 220; i++) {
        const a = i * 2;
        indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    const ribbonG = new THREE.BufferGeometry();
    ribbonG.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    ribbonG.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    ribbonG.setIndex(indices);
    ribbonG.computeVertexNormals();
    scene.add(new THREE.Mesh(ribbonG, new THREE.MeshStandardMaterial({ color: '#f1b842', metalness: .3, roughness: .45, side: THREE.DoubleSide })));
    // Small, quiet topiary: one rounded canopy and a cylindrical pot.
    const plantPotGeometry=new THREE.CylinderGeometry(.28,.24,.52,16),plantCrownGeometry=new THREE.SphereGeometry(.43,16,12);
    for(const side of [-1,1])for(const z of [3,-6,-15,-26,-38,-50,-64]){
        const x=side*7.35,pot=new THREE.Mesh(plantPotGeometry,material('#deded7'));
        pot.position.set(x,.26,z);pot.castShadow=true;scene.add(pot);
        block(x,.79,z,.08,.6,.08,'#84715e');
        const crown=new THREE.Mesh(plantCrownGeometry,material('#8b9f83'));crown.position.set(x,1.2,z);crown.scale.y=1.15;crown.castShadow=true;scene.add(crown);
    }
    for (const [color, matrices] of Object.entries(batches)) {
        const mesh = new THREE.InstancedMesh(unit, material(color), matrices.length);
        matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
        mesh.castShadow = !(cinema && ['#855036', '#38414d', '#ffe7ae'].includes(color)) && !['#52677f', '#687d93', '#b9c8cf', '#c4cfd4', '#bdcbd2'].includes(color);
        mesh.receiveShadow = true;
        scene.add(mesh);
    }
    const interactive: THREE.Object3D[] = [];
    const entrance = await buildEntrance();scene.add(entrance.group);interactive.push(entrance.kiosk,entrance.desk);
    function target(g: THREE.Group, id: View) { g.traverse(o => { o.userData.target = id; }); interactive.push(g); scene.add(g); }
    function blob(x: number, z: number, w: number, d: number) { const c = document.createElement('canvas'); c.width = c.height = 64; const cc = c.getContext('2d')!; const grad = cc.createRadialGradient(32, 32, 3, 32, 32, 31); grad.addColorStop(0, 'rgba(30,36,49,.40)'); grad.addColorStop(1, 'rgba(30,36,49,0)'); cc.fillStyle = grad; cc.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(x, .022, z); scene.add(m); return m; }
    const jack = cinema ? cinema.buildStudioJack() : buildJack();
    const upperBody = cinema ? new THREE.Bone() : new THREE.Group();
    upperBody.name = 'Jack-upper-body-lean';
    upperBody.position.y = .78;
    jack.group.add(upperBody);
    for (const part of [jack.head, jack.leftArm, jack.rightArm, jack.group.getObjectByName('Jack-jacket')!]) upperBody.attach(part);
    jack.group.position.set(-3.25, 0, 2.9);
    target(jack.group, 'jack');
    const handCamera = buildHandCamera(), coffeeCup = buildCoffeeCup(), rideBike = buildRideBike();
    handCamera.scale.setScalar(cinema ? 1.18 : 1.65);
    for (const prop of [handCamera, coffeeCup]) {
        prop.visible = false;
        prop.traverse(o => { o.userData.target = 'jack'; });
        jack.group.add(prop);
    }
    rideBike.group.scale.setScalar(.9);
    target(rideBike.group, 'jack');
    rideBike.group.visible = false;
    // Moving bicycle uses no cached shadow silhouette: the map updates only on demand.
    rideBike.group.traverse(o => { if (o instanceof THREE.Mesh) o.castShadow = false; });
    const jackShadow = blob(-3.25, 2.9, 1.9, 1.3);
    // A soft key light follows Jack, keeping his face readable in every night-time stop.
    // No additional shadow map or continuous animation is needed.
    const jackKey = new THREE.SpotLight('#fff1d5', 8, 7, Math.PI / 3, 1, 1.5);
    scene.add(jackKey, jackKey.target);
    let disposed = false;
    let texture: THREE.Texture, babyTexture: THREE.Texture, dashboardTexture: THREE.Texture;
    try {
        const loader = new THREE.TextureLoader();
        [texture, babyTexture, dashboardTexture] = await Promise.all([loader.loadAsync(screenUrl), loader.loadAsync(`${import.meta.env.BASE_URL}exhibit/babyflow-app.jpg`), loader.loadAsync(`${import.meta.env.BASE_URL}exhibit/robot-dashboard.jpg`)]);
    }
    catch (error) {
        renderer.dispose();
        canvas.remove();
        throw error;
    }
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    babyTexture.colorSpace = THREE.SRGBColorSpace;
    // The supplied current app screenshot fits the portrait screen without cropping.
    babyTexture.anisotropy = 4;
    dashboardTexture.colorSpace = THREE.SRGBColorSpace;
    dashboardTexture.anisotropy = 4;
    const mold = buildMoldMage(texture);
    mold.position.set(layout.moldmage.x, 0, layout.moldmage.z);
    mold.rotation.y = layout.moldmage.yaw;
    const moldSide = new THREE.Mesh(new THREE.BoxGeometry(1.25, .38, 1.25), new THREE.MeshStandardMaterial({ color: '#e4dccb', roughness: .7 }));
    moldSide.position.set(2.65, .19, .25);
    moldSide.castShadow = moldSide.receiveShadow = true;
    mold.add(moldSide);
    const physicalMold = buildMoldProp();
    physicalMold.scale.setScalar(.62);
    physicalMold.position.set(2.65, .38, .25);
    mold.add(physicalMold);
    cinema?.finishProduct(mold);
    target(mold, 'moldmage');
    blob(layout.moldmage.x, layout.moldmage.z, 5.6, 4);
    for (const id of ['amr-robot', 'ai-pc', 'drone', 'angleasy', 'esg-board-game', 'babyflow'] as const) {
        const { x, z, yaw } = layout[id];
        const group = new THREE.Group();
        group.position.set(x, 0, z);
        group.rotation.y = yaw;
        const stone = new THREE.MeshStandardMaterial({ color: cinema ? '#444952' : '#e4dccb', roughness: cinema ? .36 : .85 });
        for (const [w, h, d, y] of [[layout[id].w, .42, layout[id].d, .29], [layout[id].w - .25, .15, layout[id].d - .2, .575]] as number[][]) {
            const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), stone);
            mesh.position.y = y;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            group.add(mesh);
        }
        addBaseLighting(group, layout[id].w, layout[id].d);
        const model = id === 'amr-robot' ? buildRobotCluster(dashboardTexture) : id === 'ai-pc' ? buildLaptopCluster() : id === 'esg-board-game' ? buildBoardGameCluster() : id === 'babyflow' ? buildBabyflow(babyTexture) : buildSmallExhibit(id);
        model.position.y = .65;
        group.add(model);
        if (id === 'drone') {
            const aircraft = buildHangingDrone();
            aircraft.position.set(0, 3.45, 0);
            group.add(aircraft);
        }
        const sign = plaque(labels[id], 2.5);
        sign.position.set(0, .32, layout[id].d / 2 + .015);
        group.add(sign);
        if(id!=='esg-board-game') cinema?.finishProduct(group);
        target(group, id);
        blob(x, z, 4, 3);
    }
    const lounge = buildLounge();
    lounge.position.set(loungeLayout.x, 0, loungeLayout.z);
    lounge.rotation.y = loungeLayout.yaw;
    target(lounge, 'lounge');
    blob(loungeLayout.x, loungeLayout.z, 4.8, 4.8);
    const exhibitLights: THREE.SpotLight[] = [];
    for (const item of Object.values(layout)) {
        const normal = new THREE.Vector3(Math.sin(item.yaw), 0, Math.cos(item.yaw));
        const lamp = new THREE.SpotLight('#ffdfae', 90, 12, Math.PI / 4, .7, 2);
        lamp.position.set(item.x + normal.x * 1.4, 5.9, item.z + normal.z * 1.4);
        lamp.target.position.set(item.x, 1, item.z);
        scene.add(lamp, lamp.target);
        exhibitLights.push(lamp);
        const shade = new THREE.Mesh(new THREE.CylinderGeometry(.17, .24, .18, 12), new THREE.MeshStandardMaterial({ color: '#24344b', roughness: .4 }));
        shade.position.copy(lamp.position);
        scene.add(shade);
        const bulb = new THREE.Mesh(new THREE.CircleGeometry(.16, 16), new THREE.MeshBasicMaterial({ color: '#ffe8b5' }));
        bulb.rotation.x = -Math.PI / 2;
        bulb.position.copy(lamp.position).y -= .1;
        scene.add(bulb);
    }
    const loungeLamp=new THREE.SpotLight('#ffe9c9',0,10,Math.PI/3,.8,2);
    loungeLamp.position.set(loungeLayout.x,3.6,loungeLayout.z);loungeLamp.target.position.set(loungeLayout.x,.4,loungeLayout.z);scene.add(loungeLamp,loungeLamp.target);
    const pendantMaterial=new THREE.MeshStandardMaterial({color:'#f4f1e9',roughness:.55,emissive:'#ffdf9e',emissiveIntensity:0});
    const pendant=new THREE.Mesh(new THREE.CylinderGeometry(.38,.66,.24,40),pendantMaterial);pendant.position.copy(loungeLamp.position);scene.add(pendant);
    const pendantRing=new THREE.Mesh(new THREE.TorusGeometry(.65,.025,8,40),material('#6c8194'));pendantRing.rotation.x=Math.PI/2;pendantRing.position.copy(loungeLamp.position).y-=.12;scene.add(pendantRing);
    const cable=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,2.7,8),material('#576a7c'));cable.position.set(loungeLayout.x,5.07,loungeLayout.z);scene.add(cable);
    const grain = document.createElement('canvas');
    grain.width = grain.height = 128;
    const gc = grain.getContext('2d')!;
    gc.fillStyle = '#eee9df';
    gc.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2400; i++) {
        gc.fillStyle = `rgba(90,78,62,${random() * .09})`;
        gc.fillRect(random() * 128, random() * 128, 1, 1);
    }
    const stoneTexture = new THREE.CanvasTexture(grain);
    stoneTexture.colorSpace = THREE.SRGBColorSpace;
    stoneTexture.wrapS = stoneTexture.wrapT = THREE.RepeatWrapping;
    stoneTexture.repeat.set(2, 2);
    scene.traverse(o => {
        if (o instanceof THREE.Mesh) {
            for (const m of Array.isArray(o.material) ? o.material : [o.material])
                if (m instanceof THREE.MeshStandardMaterial && ['e3d7c4', 'f6eddd', 'e4dccb', 'e4ded2', 'e6dfd2'].includes(m.color.getHexString()))
                    m.map = stoneTexture;
        }
    });
    renderer.shadowMap.needsUpdate = true;
    let view: View = options.initialView, raf = 0, lastFrame = 0;
    let lighting: LightingMode = options.initialLighting ?? 'auto', phase: 'day' | 'night' = 'day';
    const held = new Set<MovementDirection>();
    let yaw = 0, pitch = 0, manualLook = false, initialized = false;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    type Travel = {
        start: number;
        duration: number;
        cameraRoute: THREE.Vector3[];
        jackRoute: THREE.Vector3[];
        fromL: THREE.Vector3;
        toL: THREE.Vector3;
        toJ: THREE.Vector3;
        destinationYaw: number;
    };
    let animation: Travel | null = null;
    type ActionState = { kind: JackAction; start: number; duration: number; basePosition: THREE.Vector3; baseYaw: number; complete: boolean };
    let action: ActionState | null = null;
    let motionTimes: number[] = [], lastMotionFrame = 0, lastStepSound = 0;
    const v3 = (p: Point, y: number) => new THREE.Vector3(p.x, y, p.z);
    function route(a: THREE.Vector3, b: THREE.Vector3) { const points = walkingPath(a, b); const result = points.map((p, i) => v3(p, a.y + (b.y - a.y) * i / Math.max(1, points.length - 1))); host.dataset.routePoints = String(points.length); return result; }
    function along(points: THREE.Vector3[], t: number) { const lengths = points.slice(1).map((p, i) => p.distanceTo(points[i])); let distance = lengths.reduce((a, b) => a + b, 0) * t; for (let i = 0; i < lengths.length; i++) {
        if (distance <= lengths[i] || i === lengths.length - 1)
            return points[i].clone().lerp(points[i + 1], lengths[i] ? Math.min(1, distance / lengths[i]) : 1);
        distance -= lengths[i];
    } return points[0].clone(); }
    function pose(v: View) {
        const mobile = host.clientWidth < 700;
        if(v==='directory'){const item=entranceFurniture[1],center=new THREE.Vector3(item.x,1.8,item.z),n=new THREE.Vector3(Math.sin(item.yaw),0,Math.cos(item.yaw));return{p:center.clone().addScaledVector(n,mobile?3.3:4.3),l:center.clone().add(new THREE.Vector3(mobile?0:.7,0,mobile?0:.7)),j:new THREE.Vector3(1.2,0,3.7)};}
        if (v === 'entry' || v === 'free')
            return { p: mobile ? new THREE.Vector3(-1.6, 3.25, 9.8) : new THREE.Vector3(0, 3.4, 10), l: mobile ? new THREE.Vector3(-4, 1.3, 0) : new THREE.Vector3(0, -.5, -5), j: mobile ? new THREE.Vector3(-4.2, 0, 3.8) : new THREE.Vector3(-2.9, 0, 4.1) };
        if (v === 'jack' && cinema && !mobile) {
            const j=jack.group.position.clone();
            return {p:j.clone().add(new THREE.Vector3(.38,1.99,2.72)),l:j.clone().add(new THREE.Vector3(.85,1.55,0)),j};
        }
        if (v === 'jack')
            return { p: jack.group.position.clone().add(new THREE.Vector3(1.3, 2.5, 5.1)), l: jack.group.position.clone().add(new THREE.Vector3(0, 1.5, 0)), j: jack.group.position.clone() };
        if (v === 'lounge') {
            const center = new THREE.Vector3(loungeLayout.x, 0, loungeLayout.z), n = new THREE.Vector3(-Math.SQRT1_2, 0, Math.SQRT1_2), side = new THREE.Vector3(-Math.SQRT1_2, 0, -Math.SQRT1_2);
            return { p: center.clone().addScaledVector(n, mobile ? 10.7 : 8).add(new THREE.Vector3(0, mobile ? 3.9 : 3.8, 0)), l: center.clone().add(new THREE.Vector3(0, 1.2, 0)), j: center.clone().addScaledVector(n, 3.8).addScaledVector(side, mobile ? 1.15 : 2.2) };
        }
        const item = layout[v], n = new THREE.Vector3(Math.sin(item.yaw), 0, Math.cos(item.yaw)), side = new THREE.Vector3(-n.z, 0, n.x), center = new THREE.Vector3(item.x, 0, item.z);
        return { p: center.clone().addScaledVector(n, mobile ? 9.8 : 6.5).addScaledVector(side, mobile ? .5 : 0).add(new THREE.Vector3(0, mobile ? 3.3 : 3.2, 0)), l: center.clone().addScaledVector(side, mobile ? .5 : 0).add(new THREE.Vector3(0, 1.45, 0)), j: center.clone().addScaledVector(n, 2.5).addScaledVector(side, mobile && v === 'babyflow' ? 1.65 : 2.15) };
    }
    function syncAngles() { const dir = look.clone().sub(camera.position).normalize(); yaw = Math.atan2(-dir.x, -dir.z); pitch = Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1)); }
    function aim() { look.copy(camera.position).add(new THREE.Vector3(-Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(10)); }
    function characterShadows(enabled: boolean) { jack.group.traverse(o => { if (o instanceof THREE.Mesh) o.castShadow = enabled; }); renderer.shadowMap.needsUpdate = true; }
    function restPose() {
        jack.resetPose();
        upperBody.rotation.x = 0;
        if (view !== 'free' && view !== 'lounge' && view !== 'jack') {
            jack.rightArm.rotation.z = .48;
            jack.rightForearm.rotation.x = -.75;
            jack.rightForearm.rotation.z = .28;
        }
    }
    let actionReturnTimer: ReturnType<typeof setTimeout> | undefined;
    function clearAction() {
        clearTimeout(actionReturnTimer);
        options.onActionMessage?.('');
        host.dataset.jackAction = 'idle';
        host.dataset.actionMoving = 'false';
        if (action) {
            jack.group.position.copy(action.basePosition);
            jack.group.rotation.y = action.baseYaw;
        }
        action = null;
        handCamera.visible = coffeeCup.visible = rideBike.group.visible = false;
        restPose();
        characterShadows(true);
        options.onActionChange?.(null);
    }
    function act(kind: JackAction) {
        if (animation || disposed || !['entry', 'free', 'jack', 'lounge'].includes(view)) return;
        clearAction();
        if (kind === 'coffee' || kind === 'cycle') playSound(kind);
        const duration = kind === 'cycle' ? 6000 : kind === 'photo' ? 2600 : kind === 'coffee' ? 7200 : kind === 'wave' ? 2100 : 1300;
        action = { kind, start: performance.now() - (reduce.matches ? duration : 0), duration, basePosition: jack.group.position.clone(), baseYaw: jack.group.rotation.y, complete: false };
        characterShadows(false);
        options.onActionChange?.(kind);
        request();
    }
    function solveLeg(upper: THREE.Object3D, lower: THREE.Object3D, targetY: number, targetZ: number) {
        const l1 = Math.abs(lower.position.y), l2 = .32;
        const down = upper.position.y - targetY, back = -targetZ;
        const distance = THREE.MathUtils.clamp(Math.hypot(down, back), .08, l1 + l2 - .005);
        const bend = Math.acos(THREE.MathUtils.clamp((distance * distance - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1));
        upper.rotation.x = Math.atan2(back, down) - Math.atan2(l2 * Math.sin(bend), l1 + l2 * Math.cos(bend));
        lower.rotation.x = bend;
    }
    function solveArm(upper: THREE.Object3D, lower: THREE.Object3D, worldTarget: THREE.Vector3, side: number) {
        const goal = upper.parent!.worldToLocal(worldTarget.clone()), start = upper.position.clone(), delta = goal.sub(start);
        const l1 = .28, l2 = .315, d = Math.min(delta.length(), l1 + l2 - .003), direction = delta.normalize();
        const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), height = Math.sqrt(Math.max(0, l1 * l1 - a * a));
        const bend = new THREE.Vector3(side, -.45, -.2).addScaledVector(direction, -new THREE.Vector3(side, -.45, -.2).dot(direction)).normalize();
        const elbow = direction.clone().multiplyScalar(a).addScaledVector(bend, height);
        upper.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), elbow.clone().normalize());
        const lowerAim = direction.multiplyScalar(d).sub(elbow).applyQuaternion(upper.quaternion.clone().invert()).normalize();
        lower.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), lowerAim);
    }
    function palmPosition(forearm: THREE.Object3D) { jack.group.updateWorldMatrix(true, true); return jack.group.worldToLocal(forearm.localToWorld(new THREE.Vector3(0, -.315, .015))); }
    function animateAction(now: number) {
        if (!action) return;
        const a = action, t = THREE.MathUtils.clamp((now - a.start) / a.duration, 0, 1), blend = THREE.MathUtils.smoothstep(t, 0, .22);
        jack.resetPose();
        upperBody.rotation.x = 0;
        jack.group.position.copy(a.basePosition);
        jack.group.rotation.y = a.baseYaw;
        handCamera.visible = a.kind === 'photo';
        coffeeCup.visible = a.kind === 'coffee' && t > .48;
        rideBike.group.visible = a.kind === 'cycle';
        if (a.kind === 'wave') {
            jack.rightArm.rotation.z = 2.35 * blend;
            jack.rightForearm.rotation.z = (.40 + Math.sin(t * Math.PI * 6) * .24 * Math.sin(t * Math.PI)) * blend;
            jack.setExpression('joy');
        } else if (a.kind === 'photo') {
            // A full-sized DSLR: right palm wraps its grip, left palm supports the lens.
            // The two known contact points drive the arms instead of placing a prop on one hand.
            if(cinema) handCamera.position.set(.06,1.04+.48*blend,.21+.055*blend);
            else handCamera.position.set(.12, 1.04 + .38 * blend, .25 + .06 * blend);
            jack.group.updateWorldMatrix(true, true);
            const grips = [new THREE.Vector3(-.117, -.083, .09), new THREE.Vector3(.035, -.015, .04)];
            for (const [index, arm, elbow, side] of [[0, jack.leftArm, jack.leftForearm, -1], [1, jack.rightArm, jack.rightForearm, 1]] as const) {
                const contact = handCamera.localToWorld(grips[index].clone());
                solveArm(arm, elbow, contact, side);
            }
            jack.group.updateWorldMatrix(true, true);
            host.dataset.cameraGripError = JSON.stringify(grips.map((grip, i) => {
                const palm = jack.group.localToWorld(palmPosition(i ? jack.rightForearm : jack.leftForearm));
                return Number(palm.distanceTo(handCamera.localToWorld(grip.clone())).toFixed(4));
            }));
            jack.head.rotation.x = -.035;
        } else if (a.kind === 'coffee') {
            const blend = THREE.MathUtils.smoothstep(t, .48, .68);
            const station = lounge.localToWorld(new THREE.Vector3(1.41, 0, 1.6));
            const walking = t < .28 || t > .76;
            const travel = t < .28 ? THREE.MathUtils.smoothstep(t, 0, .28) : t > .76 ? 1 - THREE.MathUtils.smoothstep(t, .76, 1) : 1;
            jack.group.position.lerpVectors(a.basePosition, station, travel);
            jack.group.rotation.y = walking ? Math.atan2((t < .28 ? 1 : -1)*(station.x-a.basePosition.x), (t < .28 ? 1 : -1)*(station.z-a.basePosition.z)) : lounge.rotation.y + Math.PI;
            if (walking) {jack.setWalking(t*32);if(now-lastStepSound>380){playSound('step');lastStepSound=now;}}
            if(t===1) jack.group.rotation.y=a.baseYaw;
            for (const [arm, elbow, side] of [[jack.leftArm, jack.leftForearm, 1], [jack.rightArm, jack.rightForearm, -1]] as const) {
                arm.rotation.set(-.72 * blend, 0, side * .50 * blend);
                elbow.rotation.x = -1.12 * blend;
                elbow.rotation.z = side * .14 * blend;
            }
            coffeeCup.position.copy(palmPosition(jack.leftForearm)).add(palmPosition(jack.rightForearm)).multiplyScalar(.5).add(new THREE.Vector3(0, -.075, .025));
            if(t < .48) {jack.rightArm.rotation.x = -1.25; jack.rightForearm.rotation.x = -.25; jack.rightArm.rotation.z = .25;}
            jack.setExpression('joy');
        } else if (a.kind === 'cycle') {
            const facing = a.baseYaw + .5 + Math.PI * 2 * (t * t * (3 - 2 * t)), phase = t * Math.PI * 8;
            rideBike.group.position.copy(a.basePosition);
            rideBike.group.rotation.y = facing;
            rideBike.frontWheel.rotation.x = rideBike.rearWheel.rotation.x = -phase;
            rideBike.crank.rotation.x = -phase;
            jack.group.rotation.y = facing;
            jack.group.position.add(new THREE.Vector3(-Math.sin(facing) * .27, .20, -Math.cos(facing) * .27));
            upperBody.rotation.x = .6;
            scene.updateMatrixWorld(true);
            for (const [leg, shin, side] of [[jack.leftLeg, jack.leftShin, -1], [jack.rightLeg, jack.rightShin, 1]] as const) {
                const pedal = jack.group.worldToLocal(rideBike.crank.localToWorld(new THREE.Vector3(side * .145, side * .14, 0)));
                solveLeg(leg, shin, pedal.y + .13, pedal.z - .075);
            }
            for (const [arm, elbow, side] of [[jack.leftArm, jack.leftForearm, -1], [jack.rightArm, jack.rightForearm, 1]] as const) {
                solveArm(arm, elbow, rideBike.group.localToWorld(new THREE.Vector3(side * .18, 1.12, .65)), side);
            }
            jack.head.rotation.x = -.35;
            jack.setExpression('joy');
        } else {
            jack.setExpression(a.kind);
            if (a.kind === 'delight') {
                jack.leftArm.rotation.z = -1.95 * blend;
                jack.rightArm.rotation.z = 1.95 * blend;
                jack.leftForearm.rotation.z = -.4;
                jack.rightForearm.rotation.z = .4;
                jack.group.position.y += Math.sin(t * Math.PI) * .09;
            } else if (a.kind === 'joy') {
                jack.leftArm.rotation.z = -.62 * blend;
                jack.rightArm.rotation.z = .62 * blend;
                jack.leftForearm.rotation.x = jack.rightForearm.rotation.x = -.62 * blend;
            } else if (a.kind === 'angry') {
                jack.leftArm.rotation.z = -.4 * blend;
                jack.rightArm.rotation.z = .4 * blend;
                jack.leftForearm.rotation.x = jack.rightForearm.rotation.x = -1.7 * blend;
            } else {
                jack.rightArm.rotation.set(-.3 * blend, 0, -.24 * blend);
                jack.rightForearm.rotation.x = -1.9 * blend;
                jack.head.rotation.x = .12 * blend;
            }
        }
        if (t === 1 && !a.complete) {
            a.complete = true; characterShadows(true);
            const message = a.kind === 'coffee' ? '請你喝咖啡。' : a.kind === 'cycle' ? '騎了一圈好開心！' : a.kind === 'photo' ? '看這邊，一、二、三！' : '';
            if (message) {
                options.onActionMessage?.(message);
                actionReturnTimer = setTimeout(() => { if (action === a && !disposed) { clearAction(); request(); } }, 4000);
            }
        }
        host.dataset.jackAction = a.kind;
        host.dataset.actionMoving = String(!a.complete);
        host.dataset.jackExpression = String(jack.group.userData.expression);
    }
    function setLighting(mode: LightingMode) {
        lighting = mode;
        const hour = new Date().getHours();
        const next = mode === 'auto' ? (hour >= 6 && hour < 18 ? 'day' : 'night') : mode;
        phase = next;
        scene.background = new THREE.Color(next === 'night' ? '#111b32' : '#c6dbea');
        scene.fog = new THREE.Fog(next === 'night' ? '#263952' : '#e3f0f4', 48, 130);
        environment.setPhase(next === 'night');
        ambient.intensity = next === 'night' ? .8 : 2.1;
        ambient.color.set(next === 'night' ? '#a8b7db' : '#e6f3ff');
        ambient.groundColor.set(next === 'night' ? '#686071' : '#a6a0a0');
        sun.intensity = next === 'night' ? .85 : 2.5;
        sun.color.set(next === 'night' ? '#ffe1b8' : '#fff0d7');
        sun.position.set(next === 'night' ? 0 : -9, next === 'night' ? 12 : 15, next === 'night' ? 3 : 8);
        fill.intensity = next === 'night' ? .55 : 1.2;
        fill.color.set(next === 'night' ? '#c5d3ff' : '#d4e6ff');
        jackKey.intensity = next === 'night' ? 8 : 2;
        exhibitLights.forEach(light => light.intensity = next === 'night' ? 85 : 12);
        floor.material.map = next === 'night' ? nightFt : ft;
        floor.material.needsUpdate = true;
        if (mats['#ffe7ae']) {
            mats['#ffe7ae'].emissive.set('#ffd180');
            mats['#ffe7ae'].emissiveIntensity = next === 'night' ? 2 : .4;
        }
        renderer.shadowMap.needsUpdate = true;
        if (dusk) {
            const dark=next==='night';
            dusk.value=Number(dark);
            scene.fog=new THREE.FogExp2(dark?'#172238':'#e7cfb6',dark?.021:.016);
            ambient.intensity=dark?.68:1.22;
            ambient.color.set(dark?'#96b6ff':'#c0d8ff');
            sun.position.set(-16,dark?14:8,1);
            sun.color.set(dark?'#adc8ff':'#ffcb91');
            sun.intensity=dark?.62:3.3;
            fill.intensity=dark?.42:.58;
            jackKey.intensity=dark?9:4;
            mats['#ffe7ae'].emissiveIntensity=dark?3:1.7;
        }
        host.dataset.lighting = next;
        options.onLightingChange?.(next);
        request();
    }
    function saveCamera() { if (view !== 'free')
        return; try {
        sessionStorage.setItem('jack-exhibit-camera-v2', JSON.stringify({ x: camera.position.x, y: camera.position.y, z: camera.position.z, yaw, pitch }));
    }
    catch { /* Storage is optional. */ } }
    function move(direction: MovementDirection, active: boolean) { if (!active) {
        held.delete(direction);
        saveCamera();
        return;
    } if (view !== 'free' || animation)
        return; if (!held.has(direction)) {
        held.add(direction);
        lastFrame = performance.now();
    } request(); }
    const frameBudget:number[]=[];
    let lastQualityChange=0;
    function render() {
        raf = 0;
        if (disposed || document.hidden)
            return;
        const now = performance.now(), dt = Math.min(.05, (now - lastFrame) / 1000 || 0);
        const frameMs=now-lastFrame;
        const activelyMoving=!!(animation||held.size||down||(action&&!action.complete));
        if(activelyMoving&&lastFrame&&frameMs<1500){
            frameBudget.push(frameMs);if(frameBudget.length>16)frameBudget.shift();
            if(now-lastQualityChange>1000){const scale=nextRenderScale(renderer.getPixelRatio(),frameBudget);if(scale<renderer.getPixelRatio()){renderer.setPixelRatio(scale);host.dataset.quality='adaptive';lastQualityChange=now;frameBudget.length=0;}}
        }else frameBudget.length=0;
        host.dataset.renderScale=String(renderer.getPixelRatio());
        lastFrame = now;
        const ambientMoving = environment.update(now, reduce.matches);
        host.dataset.ambientMoving = String(ambientMoving);
        if (animation) {
            if (lastMotionFrame)
                motionTimes.push(now - lastMotionFrame);
            lastMotionFrame = now;
            const a = animation, t = Math.min(1, (now - a.start) / a.duration), e = t * t * (3 - 2 * t);
            camera.position.copy(along(a.cameraRoute, e));
            look.lerpVectors(a.fromL, a.toL, e);
            jack.group.position.copy(along(a.jackRoute, e));
            const next = along(a.jackRoute, Math.min(1, e + .01)), delta = next.sub(jack.group.position);
            const distance = a.jackRoute.reduce((sum, p, i) => i ? sum + p.distanceTo(a.jackRoute[i - 1]) : 0, 0);
            if (distance > .1 && t < .95) {
                const angle = Math.atan2(delta.x, delta.z);
                jack.group.rotation.y += Math.atan2(Math.sin(angle - jack.group.rotation.y), Math.cos(angle - jack.group.rotation.y)) * .22;
                jack.group.position.y = Math.abs(Math.sin(t * distance * 5)) * .035;
                jack.setWalking(t * distance * 5, 1);
            }
            if (t >= 1) {
                animation = null;
                jack.group.position.copy(a.toJ);
                jack.group.rotation.y = a.destinationYaw;
                restPose();
                jack.group.traverse(o => { if (o instanceof THREE.Mesh)
                    o.castShadow = true; });
                renderer.shadowMap.needsUpdate = true;
                syncAngles();
                const sorted = motionTimes.slice().sort((a, b) => a - b);
                host.dataset.motionP95Ms = String(sorted[Math.floor(sorted.length * .95)] ?? 0);
                options.onArrive();
                playSound('arrival');
                if (view === 'entry') act('wave');
            }
        }
        else if (held.size && view === 'free') {
            const forward = Number(held.has('forward')) - Number(held.has('backward')), right = Number(held.has('right')) - Number(held.has('left')), length = Math.hypot(forward, right) || 1, speed = 2.6 * dt;
            const dx = (-Math.sin(yaw) * forward + Math.cos(yaw) * right) / length * speed, dz = (-Math.cos(yaw) * forward - Math.sin(yaw) * right) / length * speed;
            const p = slideMove(camera.position, dx, dz);
            camera.position.set(p.x, 1.72, p.z);
            aim();
        }
        if ((animation || held.size) && now - lastStepSound > 380) {playSound('step');lastStepSound=now;}
        if (!animation && action) animateAction(now);
        if (!animation && (!action || !['photo', 'cycle', 'sad'].includes(action.kind))) {
            const angle = Math.atan2(camera.position.x - jack.group.position.x, camera.position.z - jack.group.position.z) - jack.group.rotation.y;
            jack.head.rotation.y = THREE.MathUtils.clamp(Math.atan2(Math.sin(angle), Math.cos(angle)), -.65, .65);
            jack.head.rotation.x = THREE.MathUtils.clamp((1.8 - camera.position.y) * .1, -.15, .15);
        }
        jackShadow.position.set(jack.group.position.x, .022, jack.group.position.z);
        jackShadow.visible = action?.kind !== 'cycle';
        const jackFront = new THREE.Vector3(Math.sin(jack.group.rotation.y), 0, Math.cos(jack.group.rotation.y));
        jackKey.position.copy(jack.group.position).addScaledVector(jackFront, 1.5).add(new THREE.Vector3(-.45, 3.7, 0));
        jackKey.target.position.copy(jack.group.position).add(new THREE.Vector3(0, 1.45, 0));
        camera.lookAt(look);
        camera.updateMatrixWorld();
        // Anchor dialogue above Jack in screen space, also while the camera moves.
        const anchor = jack.head.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0, cinema ? .52 : 1.0, 0)).project(camera);
        const stage = host.parentElement!, main = stage.parentElement!;
        const width = host.clientWidth, height = host.clientHeight;
        const panel = main.querySelector<HTMLElement>('.exhibit-dialog-wrap');
        const panelLeft = width > 700 && panel && !panel.classList.contains('is-entry') && !panel.classList.contains('is-free') ? panel.offsetLeft : width;
        const half = width > 700 ? 130 : 110;
        const x = THREE.MathUtils.clamp((anchor.x + 1) * width / 2, half + 12, Math.max(half + 12, panelLeft - half - 16));
        const y = THREE.MathUtils.clamp((1 - anchor.y) * height / 2, 125, height - 20);
        main.style.setProperty('--jack-bubble-x', `${x}px`);
        main.style.setProperty('--jack-bubble-y', `${y}px`);
        // Only three nearby spotlights contribute to shading; all fixtures remain visible.
        // This bounds the per-pixel lighting cost while retaining lit exhibits around the visitor.
        const nearbyLights=exhibitLights.slice().sort((a,b)=>a.position.distanceToSquared(camera.position)-b.position.distanceToSquared(camera.position)).slice(0,3);
        exhibitLights.forEach(light=>{light.visible=nearbyLights.includes(light);});
        const nearLounge = Math.hypot(camera.position.x-loungeLayout.x,camera.position.z-loungeLayout.z)<11.5;
        const loungeLit = phase==='night'&&nearLounge;
        loungeLamp.intensity=loungeLit?55:0;pendantMaterial.emissiveIntensity=loungeLit?1.2:0;host.dataset.loungeLight=String(loungeLit);
        const doorsMoving=updateDoors(dt);
        renderer.render(scene, camera);
        host.dataset.frames = String(Number(host.dataset.frames || 0) + 1);
        host.dataset.drawCalls = String(renderer.info.render.calls);
        host.dataset.triangles = String(renderer.info.render.triangles);
        host.dataset.view = view;
        host.dataset.camera = JSON.stringify({ x: camera.position.x, y: camera.position.y, z: camera.position.z, yaw, pitch });
        host.dataset.jack = JSON.stringify({ x: jack.group.position.x, z: jack.group.position.z, yaw: jack.group.rotation.y, headYaw: jack.head.rotation.y });
        host.dataset.moving = String(!!animation);
        if (doorsMoving || ambientMoving || animation || held.size || (action && !action.complete))
            request();
    }
    function request() { if (!raf && !disposed)
        raf = requestAnimationFrame(render); }
    function goTo(v: View, immediate = false) {
        clearAction();
        delete host.dataset.jackAction;
        host.dataset.actionMoving = 'false';
        held.clear();
        motionTimes = [];
        lastMotionFrame = 0;
        manualLook = false;
        if (v === 'free' && initialized) {
            if (view !== 'free') camera.position.y = 1.72;
            view = v;
            animation = null;
            syncAngles();
            pitch = THREE.MathUtils.clamp(pitch, -.4, .4);
            aim();
            restPose();
            options.onArrive();
            saveCamera();
            request();
            return;
        }
        view = v;
        const dest = pose(v);
        if (!walkable(dest.p)) {
            const p = slideMove({ x: 0, z: dest.p.z }, dest.p.x, 0);
            dest.p.x = p.x;
            dest.p.z = p.z;
        }
        if (v === 'free' && !initialized) {
            dest.p.y = 1.72;
            try {
                const saved = JSON.parse(sessionStorage.getItem('jack-exhibit-camera-v2') ?? 'null');
                if (saved && [saved.x, saved.z, saved.yaw, saved.pitch].every(Number.isFinite) && walkable(saved)) {
                    dest.p.set(saved.x, Number.isFinite(saved.y) ? THREE.MathUtils.clamp(saved.y, .85, 6.4) : 1.72, saved.z);
                    camera.position.copy(dest.p);
                    yaw = saved.yaw;
                    pitch = THREE.MathUtils.clamp(saved.pitch, -1.1, 1.1);
                    aim();
                    dest.l = look.clone();
                }
            }
            catch { /* Optional restoration. */ }
        }
        const toYaw = Math.atan2(dest.p.x - dest.j.x, dest.p.z - dest.j.z);
        if (immediate || reduce.matches || !initialized) {
            animation = null;
            camera.position.copy(dest.p);
            look.copy(dest.l);
            jack.group.position.copy(dest.j);
            jack.group.rotation.y = toYaw;
            restPose();
            jack.group.traverse(o => { if (o instanceof THREE.Mesh)
                o.castShadow = true; });
            syncAngles();
            renderer.shadowMap.needsUpdate = true;
            options.onArrive();
            if (v === 'entry') act('wave');
        }
        else {
            const cameraRoute = route(camera.position, dest.p), jackRoute = route(jack.group.position, dest.j);
            const distance = jackRoute.reduce((sum, p, i) => i ? sum + p.distanceTo(jackRoute[i - 1]) : 0, 0);
            animation = { start: performance.now(), duration: THREE.MathUtils.clamp(distance / 2.8 * 1000, 1800, 5200), cameraRoute, jackRoute, fromL: look.clone(), toL: dest.l, toJ: dest.j, destinationYaw: toYaw };
            jack.group.traverse(o => { if (o instanceof THREE.Mesh)
                o.castShadow = false; });
            renderer.shadowMap.needsUpdate = true;
        }
        initialized = true;
        request();
    }
    let previousMobile = host.clientWidth < 700;
    const resize = () => { renderer.setSize(host.clientWidth, host.clientHeight); camera.aspect = host.clientWidth / host.clientHeight; const mobile = host.clientWidth < 700; camera.fov = mobile ? 48 : 57; camera.updateProjectionMatrix(); if (mobile !== previousMobile && view !== 'free' && !animation && !manualLook) {
        const dest = pose(view);
        camera.position.copy(dest.p);
        look.copy(dest.l);
        syncAngles();
    } previousMobile = mobile; request(); };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    const ray = new THREE.Raycaster(), pointer = new THREE.Vector2();
    let hoveringJack = false, lastHoverHit=0;
    const touches=new Map<number,{x:number;y:number}>();
    let pinchDistance=0, multiTouch=false;
    const touchDistance=()=>{const points=[...touches.values()];return points.length===2?Math.hypot(points[1].x-points[0].x,points[1].y-points[0].y):0;};
    let down: {
        x: number;
        y: number;
        px: number;
        py: number;
        button: number;
        distance: number;
    } | null = null;
    function hit(e: PointerEvent) { const r = canvas.getBoundingClientRect(); pointer.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(pointer, camera); return ray.intersectObjects(interactive, true)[0]?.object.userData.target as View | 'information' | undefined; }
    function translateCamera(delta: THREE.Vector3) {
        const next = slideMove(camera.position, delta.x, delta.z);
        camera.position.set(next.x, THREE.MathUtils.clamp(camera.position.y + delta.y, .85, 6.4), next.z);
        aim();
        manualLook = true;
        request();
        clearTimeout(wheelSaveTimer);wheelSaveTimer=window.setTimeout(saveCamera,180);
    }
    const onDown = (e: PointerEvent) => { if (animation || (e.button !== 0 && e.button !== 1))
        return; e.preventDefault();
        if(e.pointerType==='touch'){
            touches.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);
            if(touches.size>1){multiTouch=true;pinchDistance=touchDistance();down=null;syncAngles();return;}
        }
        down = { x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, button: e.button, distance: 0 }; canvas.setPointerCapture(e.pointerId); canvas.focus({ preventScroll: true }); canvas.style.cursor = 'grabbing'; syncAngles(); };
    const onMove = (e: PointerEvent) => {
        if(e.pointerType==='touch'&&touches.has(e.pointerId)){
            touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
            if(touches.size>1){const distance=touchDistance();if(!animation&&pinchDistance>0&&distance>0){syncAngles();translateCamera(look.clone().sub(camera.position).normalize().multiplyScalar(THREE.MathUtils.clamp(Math.log(distance/pinchDistance)*4,-.5,.5)));}pinchDistance=distance;return;}
        }
        if (down && !animation) {
        manualLook = true;
        const dx = e.clientX - down.px, dy = e.clientY - down.py;
        down.distance += Math.hypot(dx, dy);
        if (down.button === 1) {
            const scale = 9 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / host.clientHeight;
            const right = new THREE.Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
            const up = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
            translateCamera(right.multiplyScalar(-dx * scale).addScaledVector(up, dy * scale));
        } else {
            yaw -= dx * .004;
            pitch = THREE.MathUtils.clamp(pitch + dy * .003, -1.05, .85);
        }
        down.px = e.clientX;
        down.py = e.clientY;
        aim();
        request();
    }
    else if (!down && e.pointerType!=='touch') {
        const now=performance.now();if(now-lastHoverHit<70)return;lastHoverHit=now;
        const target=hit(e);canvas.style.cursor=target?'pointer':'grab';
        if(target==='jack'&&!hoveringJack&&!animation&&!action)options.onJackHover?.();
        hoveringJack=target==='jack';
    } };
    const onUp = (e: PointerEvent) => {
        if(e.pointerType==='touch'){
            touches.delete(e.pointerId);
            if(multiTouch){if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);const remaining=[...touches.values()][0];down=remaining?{x:remaining.x,y:remaining.y,px:remaining.x,py:remaining.y,button:0,distance:Infinity}:null;if(!touches.size)multiTouch=false;pinchDistance=0;canvas.style.cursor='grab';saveCamera();return;}
        }
        if (down?.button === 0 && down.distance < 8 && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 8 && !animation) {
        const id = hit(e);
        if (id==='information') { options.onInformation?.(); }
        else if (id && !(id==='directory' && view==='directory')) {
            const r=ray.intersectObjects(entrance.rows,true);
            options.onSelect(r.length && r[0].object.userData.target===id && view!=='directory' ? 'directory' : id);
        }
    } down = null; if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId); canvas.style.cursor = 'grab'; saveCamera(); };
    let wheelPixels=0,wheelFrame=0,wheelSaveTimer=0;
    const onWheel = (e: WheelEvent) => {
        e.preventDefault();
        if (animation) return;
        syncAngles();
        const pixels = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? host.clientHeight : 1);
        // Dolly through the actual scene, bounded by the same display and room collisions.
        wheelPixels+=pixels;
        if(!wheelFrame)wheelFrame=requestAnimationFrame(()=>{wheelFrame=0;if(disposed||animation){wheelPixels=0;return;}syncAngles();translateCamera(look.clone().sub(camera.position).normalize().multiplyScalar(THREE.MathUtils.clamp(-wheelPixels*.004,-1.4,1.4)));wheelPixels=0;});
    };
    const onAuxClick = (e: MouseEvent) => { if (e.button === 1) e.preventDefault(); };
    const keyMap: Record<string, MovementDirection> = { ArrowUp: 'forward', ArrowDown: 'backward', ArrowLeft: 'left', ArrowRight: 'right', w: 'forward', s: 'backward', a: 'left', d: 'right' };
    const onKey = (e: KeyboardEvent) => { const key = keyMap[e.key] ?? keyMap[e.key.toLowerCase()]; if (view === 'free' && key) {
        e.preventDefault();
        move(key, true);
    } };
    const onKeyUp = (e: KeyboardEvent) => { const key = keyMap[e.key] ?? keyMap[e.key.toLowerCase()]; if (key)
        move(key, false); };
    const stop = () => { held.clear(); down = null; touches.clear();multiTouch=false;pinchDistance=0;saveCamera(); };
    const onCancel=(e:PointerEvent)=>{stop();if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);canvas.style.cursor='grab';};
    const lost = (e: Event) => { e.preventDefault(); options.onFailure(); };
    const visibility = () => { if (document.hidden) {
        stop();
        cancelAnimationFrame(raf);
        raf = 0;
    }
    else {
        if (animation)
            goTo(view, true);
        if (lighting === 'auto')
            setLighting('auto');
        request();
    } };
    const lightTimer = window.setInterval(() => { if (lighting === 'auto') {
        const h = new Date().getHours(), next = h >= 6 && h < 18 ? 'day' : 'night';
        if (next !== phase)
            setLighting('auto');
    } }, 60000);
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', () => { hoveringJack=false; });
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onCancel);
    canvas.addEventListener('lostpointercapture', e=>{if(touches.has(e.pointerId))onCancel(e);});
    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('auxclick', onAuxClick);
    canvas.addEventListener('pointercancel', stop);
    canvas.addEventListener('keydown', onKey);
    canvas.addEventListener('blur', stop);
    canvas.addEventListener('webglcontextlost', lost);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', visibility);
    goTo(view, true);
    resize();
    setLighting(lighting);
    render();
    function captureEntry(portrait = false) {
        const size=renderer.getSize(new THREE.Vector2()),ratio=renderer.getPixelRatio(),aspect=camera.aspect,fov=camera.fov;
        const position=camera.position.clone(),quaternion=camera.quaternion.clone(),jp=jack.group.position.clone(),jr=jack.group.rotation.clone();
        const joints=[jack.head,jack.leftArm,jack.rightArm,jack.leftForearm,jack.rightForearm,jack.leftLeg,jack.rightLeg,jack.leftShin,jack.rightShin,upperBody];
        const rotations=joints.map(j=>j.quaternion.clone());
        const visible=[handCamera.visible,coffeeCup.visible,rideBike.group.visible];
        const expression=jack.group.userData.expression;
        try {
            const width=portrait?780:1600,height=portrait?1688:900;
            renderer.setPixelRatio(1);renderer.setSize(width,height,false);camera.aspect=width/height;camera.fov=portrait?48:57;camera.updateProjectionMatrix();
            camera.position.set(...(portrait?[-1.6,3.25,9.8]:[0,3.4,10]) as [number,number,number]);camera.lookAt(...(portrait?[-4,1.3,0]:[0,-.5,-5]) as [number,number,number]);
            jack.group.position.set(...(portrait?[-4.2,0,3.8]:[-2.9,0,4.1]) as [number,number,number]);jack.group.rotation.set(0,Math.atan2(camera.position.x-jack.group.position.x,camera.position.z-jack.group.position.z),0);jack.resetPose();upperBody.rotation.set(0,0,0);jack.rightArm.rotation.z=2.2;jack.group.updateMatrixWorld(true);jack.head.lookAt(camera.position);
            handCamera.visible=coffeeCup.visible=rideBike.group.visible=false;
            jackKey.position.set(-3.3,3.7,5.6);jackKey.target.position.set(-2.9,1.45,4.1);
            jackShadow.position.set(-2.9,.022,4.1);
            const near=exhibitLights.slice().sort((a,b)=>a.position.distanceToSquared(camera.position)-b.position.distanceToSquared(camera.position)).slice(0,3);exhibitLights.forEach(light=>light.visible=near.includes(light));
            renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);
            return canvas.toDataURL('image/png');
        } finally {
            renderer.setPixelRatio(ratio);renderer.setSize(size.x,size.y,false);camera.aspect=aspect;camera.fov=fov;camera.updateProjectionMatrix();camera.position.copy(position);camera.quaternion.copy(quaternion);
            jack.group.position.copy(jp);jack.group.rotation.copy(jr);joints.forEach((j,i)=>j.quaternion.copy(rotations[i]));jack.setExpression(expression);
            [handCamera.visible,coffeeCup.visible,rideBike.group.visible]=visible;renderer.shadowMap.needsUpdate=true;request();
        }
    }
    return { goTo, move, setLighting, act, rest() { clearAction(); request(); }, captureEntry, dispose() { if (disposed)
            return; cancelAnimationFrame(wheelFrame);clearTimeout(wheelSaveTimer);clearTimeout(actionReturnTimer); saveCamera(); environment.dispose(); disposed = true; cancelAnimationFrame(raf); clearInterval(lightTimer); observer.disconnect(); document.removeEventListener('visibilitychange', visibility); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', stop); canvas.removeEventListener('webglcontextlost', lost); const gs = new Set<THREE.BufferGeometry>(), ms = new Set<THREE.Material>(), ts = new Set<THREE.Texture>([ft, nightFt]); scene.traverse(o => { if (o instanceof THREE.Mesh) {
            if(o instanceof THREE.SkinnedMesh) o.skeleton.dispose();
            gs.add(o.geometry);
            for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
                ms.add(m);
                for (const v of Object.values(m))
                    if (v instanceof THREE.Texture)
                        ts.add(v);
            }
        } }); gs.forEach(g => g.dispose()); ms.forEach(m => m.dispose()); ts.forEach(t => t.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove(); } };
}
