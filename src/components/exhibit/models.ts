import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Shared geometry and materials keep the sculpted, block-like details inexpensive.
const geometries = new Map<string, THREE.BufferGeometry>();
const materials = new Map<string, THREE.MeshStandardMaterial>();
const palette = {
  ink: '#192331', hair: '#29292e', hairLight: '#45434a', skin: '#efb985',
  skinLight: '#ffcf9a', skinShade: '#d4976b', navy: '#2d436a', navyLight: '#405784',
  navyDark: '#1c2e50', tee: '#afb3bd', pants: '#3b3d43', white: '#f4f1e8',
  stone: '#e3d7c4', stoneLight: '#f6eddd', gold: '#efb52f', metal: '#78899c',
};
type Color = keyof typeof palette | string;
function material(color: Color, metalness = 0, roughness = .7) {
  const value = palette[color as keyof typeof palette] || color;
  const key = `${value}/${metalness}/${roughness}`;
  if (!materials.has(key)) materials.set(key, new THREE.MeshStandardMaterial({color: value, metalness, roughness}));
  return materials.get(key)!;
}
function box(parent: THREE.Object3D, x:number,y:number,z:number,w:number,h:number,d:number,color:Color, radius=.015, segments=1): THREE.Mesh {
  const key = `${w}/${h}/${d}/${radius}/${segments}`;
  if (!geometries.has(key)) geometries.set(key, radius > 0 ? new RoundedBoxGeometry(w,h,d,segments,Math.min(radius,w/3,h/3,d/3)) : new THREE.BoxGeometry(w,h,d));
  const mesh = new THREE.Mesh(geometries.get(key), material(color));
  mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh;
}
function cylinder(parent:THREE.Object3D,x:number,y:number,z:number,r:number,h:number,color:Color,segments=12) {
  const key = `c/${r}/${h}/${segments}`;
  if(!geometries.has(key))geometries.set(key,new THREE.CylinderGeometry(r,r,h,segments));
  const mesh=new THREE.Mesh(geometries.get(key),material(color));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function roundedPanel(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,color:Color,r=.08):THREE.Mesh {
  const key=`panel/${w}/${h}/${d}/${r}`;
  if(!geometries.has(key)){
    const shape=new THREE.Shape();const l=-w/2,b=-h/2;
    shape.moveTo(l+r,b);shape.lineTo(l+w-r,b);shape.quadraticCurveTo(l+w,b,l+w,b+r);
    shape.lineTo(l+w,b+h-r);shape.quadraticCurveTo(l+w,b+h,l+w-r,b+h);
    shape.lineTo(l+r,b+h);shape.quadraticCurveTo(l,b+h,l,b+h-r);
    shape.lineTo(l,b+r);shape.quadraticCurveTo(l,b,l+r,b);
    const geometry=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:6});geometry.translate(0,0,-d/2);geometries.set(key,geometry);
  }
  const mesh=new THREE.Mesh(geometries.get(key),material(color));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function roundedCabinet(parent:THREE.Object3D,y:number,w:number,h:number,d:number,color:Color,r=.18){
  const mesh=roundedPanel(parent,0,y,0,w,d,h,color,r);mesh.rotation.x=-Math.PI/2;return mesh;
}
function faceDisk(parent:THREE.Object3D,x:number,y:number,z:number,r:number,d:number,color:Color){const mesh=cylinder(parent,x,y,z,r,d,color,20);mesh.rotation.x=Math.PI/2;return mesh;}

/** Flatten a static subtree to one draw call per material, retaining the root transform.
 * Call separately for animated pivot groups; never batch an articulated character's root.
 * Source shared geometry stays cached. Only temporary transformed clones are disposed.
 */
export function batchModel(group: THREE.Group): THREE.Group {
  group.updateWorldMatrix(true, true);
  const inverse = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const batches = new Map<string, { material: THREE.Material; geometries: THREE.BufferGeometry[]; castShadow: boolean; receiveShadow: boolean }>();
  const originals: THREE.Mesh[] = [];
  group.traverse((object) => {
    if (!(object instanceof THREE.Mesh) || Array.isArray(object.material)) return;
    const key = `${object.material.uuid}/${object.castShadow}/${object.receiveShadow}`;
    let batch = batches.get(key);
    if (!batch) {
      batch = { material: object.material, geometries: [], castShadow: object.castShadow, receiveShadow: object.receiveShadow };
      batches.set(key, batch);
    }
    // Rounded boxes are non-indexed while cylinders are indexed. Normalize them so
    // one colored detail material can be shared across both shapes in a single mesh.
    const geometry = object.geometry.index ? object.geometry.toNonIndexed() : object.geometry.clone();
    geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inverse, object.matrixWorld));
    batch.geometries.push(geometry);
    originals.push(object);
  });
  for (const mesh of originals) mesh.removeFromParent();
  for (const batch of batches.values()) {
    const merged = mergeGeometries(batch.geometries, false);
    for (const geometry of batch.geometries) geometry.dispose();
    if (!merged) throw new Error('Exhibit model geometry could not be batched');
    merged.computeBoundingSphere();
    const mesh = new THREE.Mesh(merged, batch.material);
    mesh.castShadow = batch.castShadow;
    mesh.receiveShadow = batch.receiveShadow;
    mesh.name = `${group.name || 'model'}-batch`;
    group.add(mesh);
  }
  return group;
}

function eye(parent: THREE.Object3D,x:number,y:number,z:number) {
  box(parent,x,y,z,.205,.26,.035,'#fff8e7',.035);
  box(parent,x+.015,y-.008,z+.025,.115,.176,.025,'#4b352b',.027);
  box(parent,x+.018,y-.004,z+.045,.073,.139,.018,'#181a22',.02);
  box(parent,x+.003,y+.045,z+.059,.034,.051,.011,'#ffffff',.01);
}

/** A whole label is a single texture on a front-facing plane, never individual glyph geometry. */
export function plaque(text:string,width=2.2):THREE.Group {
  const group=new THREE.Group();
  box(group,0,0,0,width,.36,.09,'gold',.016);
  box(group,.018,0,.053,width-.055,.31,.035,'navyDark',.01);
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=160;
  const ctx=canvas.getContext('2d')!;
  ctx.fillStyle='#192e50';ctx.fillRect(0,0,1024,160);
  ctx.fillStyle='#faf3df';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=`600 ${text.length>15?66:82}px Arial, sans-serif`;ctx.fillText(text,512,85,925);
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(width-.43,.265),new THREE.MeshBasicMaterial({map:texture}));plane.position.set(.15,0,.078);group.add(plane);
  const accent=new THREE.Shape();accent.moveTo(-.18,-.205);accent.lineTo(.045,-.205);accent.lineTo(.20,.205);accent.lineTo(-.025,.205);accent.closePath();
  const slash=new THREE.Mesh(new THREE.ExtrudeGeometry(accent,{depth:.065,bevelEnabled:true,bevelThickness:.008,bevelSize:.006,bevelSegments:1}),new THREE.MeshStandardMaterial({color:'#ffbf30',emissive:'#d99216',emissiveIntensity:.25,metalness:.15,roughness:.45}));slash.position.set(-width/2+.11,0,.075);slash.castShadow=true;group.add(slash);
  for(const x of [width/2-.065]){const screw=cylinder(group,x,.115,.083,.014,.008,'gold',8);screw.rotation.x=Math.PI/2;}
  return group;
}

export function buildJack() {
  const group=new THREE.Group();group.name='Jack';
  // Separate hip pivots allow a short walking animation without skinning or a skeleton.
  const leftLeg=new THREE.Group(),rightLeg=new THREE.Group();
  [leftLeg,rightLeg].forEach((leg,i)=>{
    leg.position.set(i===0?-.18:.18,.68,0);group.add(leg);
    box(leg,0,-.24,0,.285,.48,.31,'pants',.018);
    box(leg,0,-.47,.015,.27,.11,.32,'#292c34',.012);
    box(leg,0,-.57,.105,.32,.16,.49,'white',.028);
    box(leg,0,-.655,.11,.345,.055,.51,'#d6d4d1',.01);
    box(leg,0,-.534,.155,.245,.028,.18,'#ffffff',.004);
    for(let k=0;k<3;k++)box(leg,0,-.515,.105+k*.044,.22,.016,.015,'#d2d6dc',.002);
  });
  box(group,0,.75,0,.68,.22,.37,'pants',.025);
  box(group,0,1.055,0,.77,.61,.415,'navy',.045);
  box(group,0,1.04,.222,.255,.56,.025,'tee',.006);
  for(const s of [-1,1]){
    box(group,s*.23,1.055,.24,.22,.57,.055,'navyLight',.012);
    const lapel=box(group,s*.14,1.29,.261,.14,.19,.045,'navyDark',.008);lapel.rotation.z=-s*.3;
    box(group,s*.245,1.085,.277,.18,.14,.044,'navy',.008);
    box(group,s*.245,1.154,.30,.18,.032,.018,'navyLight',.002);
    box(group,s*.245,1.15,.314,.025,.02,.012,'metal',.003);
  }
  for(let i=0;i<4;i++)box(group,-.115,.85+i*.105,.289,.017,.017,.009,'metal',.002);
  box(group,0,1.4,0,.25,.21,.26,'skin',.025);
  const leftArm=new THREE.Group(),rightArm=new THREE.Group();
  leftArm.position.set(-.43,1.28,0);rightArm.position.set(.43,1.28,0);
  group.add(leftArm,rightArm);
  // Relaxed left hand and a welcoming raised right hand.
  leftArm.rotation.z=-.22;
  box(leftArm,0,-.16,0,.255,.37,.33,'navy',.022);
  box(leftArm,-.01,-.35,.038,.24,.19,.29,'navyLight',.018);
  box(leftArm,0,-.46,.062,.19,.15,.20,'skin',.046,3);
  rightArm.rotation.z=.92;
  box(rightArm,0,-.16,0,.255,.37,.33,'navy',.02);
  const forearm=new THREE.Group();forearm.position.set(0,-.3,0);forearm.rotation.z=.75;rightArm.add(forearm);
  box(forearm,0,-.115,0,.235,.25,.28,'navyLight',.018);
  box(forearm,0,-.245,0,.24,.055,.29,'#52688e',.012);
  box(forearm,0,-.37,.012,.20,.22,.135,'skinLight',.043,3);
  for(let i=0;i<4;i++){
    const finger=box(forearm,-.076+i*.05,-.50-Math.sin(i/3*Math.PI)*.03,.01,.043,.13,.10,'skinLight',.014,3);
    finger.rotation.z=(1.5-i)*.09;
  }
  const thumb=box(forearm,-.15,-.37,.025,.095,.065,.11,'skinLight',.018);thumb.rotation.z=-.65;
  // Softer head volume, with a neck pivot independent from the walking body.
  const head=new THREE.Group();head.name='Jack-head';group.add(head);
  box(head,0,1.835,.012,.88,.79,.69,'skin',.19,3);
  box(head,0,1.565,.075,.69,.23,.58,'skin',.072,3);
  for(const s of [-1,1]){
    box(head,s*.475,1.79,.012,.17,.225,.23,'skin',.055,3);
    box(head,s*.495,1.785,.139,.064,.12,.023,'skinShade',.012);
    eye(head,s*.225,1.835,.38);
    // A thick rectangular frame is recognizable at the entry distance.
    for(const y of [1.681,1.99])box(head,s*.225,y,.438,.405,.042,.055,'ink',.008);
    for(const x of [s*.225-.185,s*.225+.185])box(head,x,1.836,.438,.038,.32,.055,'ink',.007);
    box(head,s*.435,1.915,.205,.038,.055,.43,'ink',.006);
    const brow=box(head,s*.225,2.045,.397,.255,.063,.042,'hair',.008);brow.rotation.z=s*.09;
  }
  box(head,0,1.88,.451,.085,.045,.058,'ink',.008);
  box(head,0,1.727,.43,.105,.115,.13,'skinLight',.035,3);
  // Small open smile with a tooth highlight.
  const smile=box(head,.045,1.565,.375,.265,.075,.035,'#944735',.027);smile.rotation.z=.07;
  const teeth=box(head,.038,1.587,.397,.225,.025,.011,'#fff8eb',.008);teeth.rotation.z=.07;
  box(head,-.288,1.649,.371,.10,.04,.014,'#e6a17a',.01);
  box(head,.31,1.649,.371,.10,.04,.014,'#e6a17a',.01);
  // Flowing, softly bevelled hair strands retain the side-swept silhouette.
  box(head,0,2.155,-.065,.88,.27,.65,'hair',.09,3);
  box(head,0,1.96,-.295,.84,.48,.17,'hair',.05,3);
  for(const side of [-1,1])box(head,side*.397,2.01,-.035,.13,.30,.48,'hair',.04,3);
  for(let i=0;i<8;i++){
    const x=-.37+i*.105;
    const tuft=box(head,x,2.225+Math.sin(i/8*Math.PI)*.075,-.005,.15,.155,.53,'hair',.048,3);
    tuft.rotation.z=-.22;tuft.rotation.x=-.08;
    const fringe=box(head,x-.02,2.133+i*.013,.302,.15,.092,.155,i===2||i===6?'hairLight':'hair',.03,3);fringe.rotation.z=.25;
  }
  for(const child of head.children)child.position.y-=1.45;
  head.position.y=1.45;
  // Keep four animation pivots intact; bake every static head/body detail together.
  const torso = new THREE.Group(); torso.name = 'Jack-body';
  for (const child of [...group.children]) if (child instanceof THREE.Mesh) torso.add(child);
  group.add(torso);
  for (const part of [torso, head, leftLeg, rightLeg, leftArm, rightArm]) batchModel(part);
  return {group,leftLeg,rightLeg,leftArm,rightArm,head};
}

/** Recessed strip with a baked floor spill: no extra lights or post-processing. */
export function addBaseLighting(group:THREE.Group,width:number,depth:number){
  const strip=new THREE.Mesh(new THREE.BoxGeometry(width-.08,.028,depth-.08),new THREE.MeshBasicMaterial({color:'#ffdb91',toneMapped:false}));strip.position.y=.067;strip.name='Recessed warm LED strip';group.add(strip);
  const w=width+1.0,d=depth+1.0,size=128,pixels=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const px=Math.abs((x/(size-1)-.5)*w),pz=Math.abs((y/(size-1)-.5)*d);
    const distance=Math.hypot(Math.max(0,px-width/2),Math.max(0,pz-depth/2));
    const a=Math.exp(-distance/.13)*.35;
    const i=(y*size+x)*4;pixels[i]=255;pixels[i+1]=198;pixels[i+2]=100;pixels[i+3]=Math.round(a*255);
  }
  const texture=new THREE.DataTexture(pixels,size,size,THREE.RGBAFormat);texture.colorSpace=THREE.SRGBColorSpace;texture.needsUpdate=true;texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearFilter;
  const glow=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:texture,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));glow.rotation.x=-Math.PI/2;glow.position.y=.026;glow.name='Soft under-plinth light spill';group.add(glow);
}

export function buildMoldMage(texture:THREE.Texture):THREE.Group {
  const group=new THREE.Group();group.name='MoldMage';
  box(group,0,.16,0,4.4,.16,1.5,'stone',.025);
  box(group,0,.28,0,4.25,.10,1.38,'stoneLight',.02);
  box(group,0,.47,-.1,3.92,.29,1.12,'stone',.025);
  box(group,0,.635,-.1,4.03,.065,1.2,'stoneLight',.012);
  addBaseLighting(group,4.4,1.5);
  for(const x of [-1.45,-.5,.5,1.45])box(group,x,.43,.467,.012,.30,.01,'#d1c1a9',0);
  for(const x of [-1.12,1.12])box(group,x,.91,-.05,.20,.59,.24,'navyDark',.018);
  box(group,0,2.03,-.05,3.86,2.21,.30,'navyDark',.035);
  box(group,0,2.03,.117,3.73,2.10,.10,'navy',.02);
  box(group,0,2.03,.178,3.52,1.89,.035,'#759bd2',.008);
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  const screen=new THREE.Mesh(new THREE.PlaneGeometry(3.41,1.78),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));
  screen.position.set(0,2.03,.205);group.add(screen);
  // Subtle large blocks across the bezel echo the large-pixel reference.
  for(let i=0;i<11;i++)box(group,-1.75+i*.35,3.103,.05,.335,.12,.36,i%3===0?'navyLight':'navy',.008);
  for(const s of [-1,1])for(let i=0;i<5;i++)box(group,s*1.89,1.20+i*.37,.055,.13,.35,.34,i%2===0?'navy':'navyDark',.008);
  const gold=box(group,-1.56,3.2,.19,.26,.36,.06,'gold',.008);gold.rotation.z=-.4;
  const label=plaque('MoldMage',2.25);label.position.set(0,.46,.63);group.add(label);
  return batchModel(group);
}

/** Simplified SL100: closed delivery cabinet, angled face display and concealed drive base. */
export function buildRobot():THREE.Group {
  const g=new THREE.Group();g.name='Wifundity SL100';
  const white='#f0f1ef',seam='#8b9297',dark='#24282d';
  for(const side of [-1,1]){
    const wheel=cylinder(g,side*.34,.08,-.12,.09,.12,dark,16);wheel.rotation.z=Math.PI/2;
  }
  roundedCabinet(g,.20,.94,.30,.79,white,.19);
  roundedCabinet(g,.38,.91,.13,.77,dark,.18);
  // A low lidar window sits inside the dark band, not on the head.
  cylinder(g,0,.435,.24,.125,.065,'#10171c',24);
  roundedCabinet(g,.495,.94,.025,.80,'#31ade4',.19);
  roundedCabinet(g,.535,.97,.055,.82,white,.19);
  roundedCabinet(g,1.235,.96,1.36,.81,seam,.19);
  roundedCabinet(g,.88,.962,.65,.817,white,.19);
  roundedCabinet(g,1.57,.962,.69,.817,white,.19);
  // Closed doors are recognizable by their full-height centre seam.
  box(g,0,1.235,.410,.011,1.34,.008,'#80898d',0);
  roundedCabinet(g,1.97,.99,.17,.83,white,.20);
  faceDisk(g,0,1.99,.419,.018,.009,'#252a2e');
  roundedPanel(g,0,1.938,.426,.125,.04,.008,'#50585c',.017);
  for(const side of [-1,1])for(let row=0;row<4;row++)for(let col=0;col<6;col++){
    box(g,side*.24+(col-2.5)*.009,1.965+(row-1.5)*.011,.421,.003,.004,.004,'#9ba1a3',0);
  }
  // Rear support and tablet lean upward towards a standing visitor.
  const neck=box(g,0,2.105,-.12,.39,.24,.24,white,.065,3);neck.rotation.x=-.25;
  const display=new THREE.Group();display.position.set(0,2.19,.02);display.rotation.x=-.58;g.add(display);
  roundedPanel(display,0,0,0,.79,.49,.08,white,.105);
  roundedPanel(display,0,0,.045,.745,.445,.018,'#171a1d',.09);
  roundedPanel(display,0,0,.058,.65,.35,.008,'#070d12',.035);
  const glow=new THREE.MeshStandardMaterial({color:'#6adfff',emissive:'#24b9ed',emissiveIntensity:1.3,roughness:.3});
  for(const side of [-1,1])for(let row=0;row<5;row++)for(let col=0;col<3;col++){
    const pixel=box(display,side*.145+(col-1)*.018,.015+(row-2)*.017,.067,.013,.012,.003,'#60e0ff',.002);pixel.material=glow;
  }
  faceDisk(display,0,.194,.064,.007,.005,'#5a6369');
  for(const x of [-.28,-.24,.24,.28])faceDisk(g,x,.21,.397,.012,.008,'#252a2e');
  roundedPanel(g,0,.23,.406,.085,.04,.01,'#596166',.005);
  return batchModel(g);
}

export function buildSmallExhibit(kind:'ai-pc'|'drone'|'angleasy'|'esg-board-game', texture?:THREE.Texture):THREE.Group {
  const g=new THREE.Group();g.name=kind;
  if(kind==='ai-pc'){
    box(g,0,.045,.08,1.5,.09,.91,'metal',.02);
    box(g,0,.10,-.04,1.31,.018,.47,'navyDark',.006);
    for(let j=0;j<4;j++)for(let i=0;i<11;i++)box(g,-.56+i*.112,.115,-.20+j*.09,.087,.012,.058,'#b2bdcb',.002);
    box(g,0,.101,.36,.40,.009,.19,'#a0afc1',.004);
    const lid=new THREE.Group();lid.position.set(0,.09,-.35);lid.rotation.x=-.1;g.add(lid);
    box(lid,0,.47,0,1.48,.94,.065,'navyDark',.015);
    box(lid,0,.48,.042,1.34,.79,.019,'#3074ba',.005);
    box(lid,-.38,.49,.06,.43,.66,.005,'#2563a1',0);
    for(let i=0;i<4;i++)box(lid,.22,.72-i*.145,.063,.53-i*.055,.06,.005,'#94cef0',0);
  }else if(kind==='drone'){
    // Handheld ground control station based on the supplied GCS product image.
    const device=new THREE.Group();device.position.set(0,.53,0);device.rotation.x=-.16;g.add(device);
    roundedPanel(device,0,0,0,1.90,1.04,.20,'#252b32',.19);
    for(const side of [-1,1]){
      roundedPanel(device,side*.77,-.01,.015,.37,.94,.24,'#303842',.16);
      faceDisk(device,side*.755,.22,.16,.135,.037,'#141a21');
      faceDisk(device,side*.755,.22,.188,.10,.018,'#323b46');
      faceDisk(device,side*.755,.22,.21,.07,.03,'#252c34');
      faceDisk(device,side*.755,-.03,.151,.065,.023,'#525b66');
      for(let i=0;i<3;i++)roundedPanel(device,side*.755,-.19-i*.085,.147,.085,.055,.02,'#131a22',.009);
    }
    roundedPanel(device,0,0,.121,1.29,.93,.025,'#070c12',.034);
    const screenMaterial=texture?new THREE.MeshBasicMaterial({map:texture,toneMapped:false}):new THREE.MeshBasicMaterial({color:'#173346'});
    const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.18,.70),screenMaterial);screen.position.set(0,.01,.139);device.add(screen);
    if(!texture){
      // Simplified status layout, with an actual controller-shaped exhibit.
      box(device,0,-.27,.146,1.15,.12,.004,'#0b2332',0);
      for(let i=0;i<3;i++)roundedPanel(device,-.38+i*.38,-.27,.152,.33,.072,.003,i===2?'#087fc1':'#385367',.008);
      for(let i=0;i<4;i++)box(device,.25,.20-i*.075,.148,.34-i*.025,.016,.003,i===0?'#e9f1f7':'#95adbc',0);
      roundedPanel(device,-.31,.075,.149,.25,.13,.008,'#c2c9ca',.026);
      for(const a of [-1,1])for(const b of [-1,1]){const arm=box(device,-.31+a*.11,.075+b*.09,.153,.13,.018,.009,'#a5b0b9',.004);arm.rotation.z=a*b*.7;}
    }
    faceDisk(device,0,.412,.145,.01,.008,'#4c5862');
    box(g,0,.04,-.10,.70,.08,.44,'#424a54',.018);
  }else if(kind==='angleasy'){
    // Fabric straps, separate black sensor modules and a phone match the product.
    for(const x of [-.54,-.18]){
      const band=cylinder(g,x,.26,-.08,.18,.43,'#202930',24);band.scale.z=.72;
      for(const y of [.065,.45]){const stitch=cylinder(g,x,y,-.08,.183,.012,'#ea8b31',24);stitch.scale.z=.72;}
      box(g,x,.25,.064,.20,.30,.08,'#26313b',.027,3);
    }
    for(let i=0;i<2;i++){
      const sensor=new THREE.Group();sensor.position.set(-.44+i*.33,.29,.30);sensor.rotation.z=i===0?-.15:.45;sensor.rotation.x=-.3;g.add(sensor);
      roundedPanel(sensor,0,0,0,.235,.46,.10,'#1d252e',.04);
      roundedPanel(sensor,0,0,.056,.214,.435,.016,'#272f38',.033);
      faceDisk(sensor,0,.065,.075,.057,.018,'#10171d');faceDisk(sensor,0,.065,.087,.046,.009,'#38434d');
      const led=roundedPanel(sensor,0,-.07,.073,.044,.015,.005,'#13bfff',.006);led.material=new THREE.MeshBasicMaterial({color:'#13c9ff'});
      const arrow=box(sensor,0,-.127,.077,.035,.035,.004,'#111b25',0);arrow.rotation.z=Math.PI/4;
    }
    const phone=new THREE.Group();phone.position.set(.50,.80,-.08);phone.scale.setScalar(1.36);phone.rotation.z=.09;phone.rotation.x=-.12;g.add(phone);
    roundedPanel(phone,0,0,0,.57,1.12,.067,'#10171c',.073);
    roundedPanel(phone,0,0,.041,.515,1.055,.012,'#faf9f4',.05);
    roundedPanel(phone,0,.49,.052,.22,.045,.008,'#11171d',.018);
    box(phone,0,.33,.052,.35,.015,.004,'#a7a08f',0);
    if(texture){const screen=new THREE.Mesh(new THREE.PlaneGeometry(.48,.91),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));screen.position.set(0,-.025,.058);phone.add(screen);}
    else{
      const points:THREE.Vector2[]=[];for(let i=0;i<5;i++){const a=Math.PI/2+i*Math.PI*2/5;points.push(new THREE.Vector2(Math.cos(a)*.16,Math.sin(a)*.16-.025));}
      for(let ring=1;ring<4;ring++)for(let i=0;i<5;i++){
        const a=points[i].clone().multiplyScalar(ring/3),b=points[(i+1)%5].clone().multiplyScalar(ring/3);const edge=box(phone,(a.x+b.x)/2,(a.y+b.y)/2,.057,a.distanceTo(b),.003,.003,'#b8b4a7',0);edge.rotation.z=Math.atan2(b.y-a.y,b.x-a.x);
      }
      for(let i=0;i<5;i++)faceDisk(phone,points[i].x*.8,points[i].y*.8,.061,.013,.004,'#ef9a57');
      roundedPanel(phone,.08,-.35,.057,.27,.075,.004,'#f5a25e',.03);
      roundedPanel(phone,-.14,-.35,.057,.13,.075,.004,'#a7a08f',.03);
    }
  }else{
    box(g,0,.045,.1,1.42,.09,.85,'gold',.01);
    for(let i=0;i<4;i++)for(let j=0;j<3;j++)box(g,-.51+i*.34,.097,-.17+j*.25,.33,.014,.24,['#8baa6f','#5d998c','#cfd18a','#94b2bc'][(i+j)%4],0);
    box(g,0,.55,-.32,1.45,1.02,.13,'navy',.015);
    box(g,0,.56,-.24,1.30,.85,.025,'#79b7db',.004);
    // Geometric landscape as an intentionally stylized game-box illustration.
    for(let i=0;i<6;i++){
      const hill=box(g,-.57+i*.23,.38+(i%2)*.09,-.215,.43,.38,.018,i%2?'#598f69':'#95b579',0);hill.rotation.z=Math.PI/4;
    }
    box(g,.34,.64,-.18,.23,.25,.025,'#f2e4b5',0);const roof=box(g,.34,.79,-.17,.20,.20,.03,'#c6684a',0);roof.rotation.z=Math.PI/4;
    for(const [i,c] of ['#df5650','#2d72ad','#e8b835'].entries()){
      const x=-.49+i*.36;box(g,x,.19,.27,.085,.16,.08,c,.01);box(g,x,.30,.27,.085,.08,.08,c,.008);
      box(g,x,.23,.27,.20,.047,.07,c,.006);
    }
    for(let i=0;i<4;i++)box(g,.53,.13+i*.026,.30,.26,.02,.34,i%2?'#e2d9c6':'#b34c41',.004);
  }
  return batchModel(g);
}
