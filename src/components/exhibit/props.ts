import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { batchModel } from './models';

// Small stylized exhibit props. These communicate object type, not exact product CAD.
const geometryCache = new Map<string, THREE.BufferGeometry>();
const materialCache = new Map<string, THREE.MeshStandardMaterial>();
const colors = {
  steel: '#a8b6c2', steelDark: '#526675', ink: '#202b36', navy: '#233c5c',
  blue: '#1674bd', white: '#eeeae0', wood: '#bf9674', paleWood: '#dfc6a6',
  orange: '#e9a33a', glass: '#a9c8d6', cream: '#f5eee4', teal: '#6b9b9d',
};
type Tone = keyof typeof colors | string;
function mat(tone:Tone, metalness=0, roughness=.65) {
  const color=colors[tone as keyof typeof colors] ?? tone;
  const key=`${color}/${metalness}/${roughness}`;
  if(!materialCache.has(key))materialCache.set(key,new THREE.MeshStandardMaterial({color,metalness,roughness}));
  return materialCache.get(key)!;
}
function mesh(parent:THREE.Object3D,key:string,make:()=>THREE.BufferGeometry,tone:Tone,metalness=0) {
  if(!geometryCache.has(key))geometryCache.set(key,make());
  const object=new THREE.Mesh(geometryCache.get(key),mat(tone,metalness));
  object.castShadow=true;object.receiveShadow=true;parent.add(object);return object;
}
function box(p:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,tone:Tone,r=.02,metalness=0) {
  const object=mesh(p,`b/${w}/${h}/${d}/${r}`,()=>new RoundedBoxGeometry(w,h,d,r>.04?2:1,Math.min(r,w/3,h/3,d/3)),tone,metalness);
  object.position.set(x,y,z);return object;
}
function cylinder(p:THREE.Object3D,x:number,y:number,z:number,r:number,h:number,tone:Tone,segments=12,metalness=0) {
  const object=mesh(p,`c/${r}/${h}/${segments}`,()=>new THREE.CylinderGeometry(r,r,h,segments),tone,metalness);
  object.position.set(x,y,z);return object;
}
function rod(p:THREE.Object3D,a:THREE.Vector3,b:THREE.Vector3,r:number,tone:Tone,metalness=0) {
  const length=a.distanceTo(b);const object=cylinder(p,0,0,0,r,length,tone,8,metalness);
  object.position.copy(a).add(b).multiplyScalar(.5);
  object.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize());return object;
}
function tube(p:THREE.Object3D,points:number[][],r:number,tone:Tone) {
  for(let i=1;i<points.length;i++)rod(p,new THREE.Vector3(...points[i-1]),new THREE.Vector3(...points[i]),r,tone);
}
function ring(p:THREE.Object3D,x:number,y:number,z:number,r:number,thickness:number,tone:Tone) {
  const object=mesh(p,`t/${r}/${thickness}`,()=>new THREE.TorusGeometry(r,thickness,6,32),tone);object.position.set(x,y,z);return object;
}
function faceDisk(p:THREE.Object3D,x:number,y:number,z:number,r:number,h:number,tone:Tone) {
  const object=cylinder(p,x,y,z,r,h,tone,16);object.rotation.x=Math.PI/2;return object;
}

/** Open tool die with a recessed lower cavity, upper block and four guide columns. Front +Z. */
export function buildMoldProp():THREE.Group {
  const group=new THREE.Group();group.name='MoldMage-tool-die';
  box(group,0,.09,0,1.20,.18,.96,'steelDark',.022,.55);
  box(group,0,.195,0,1.13,.045,.88,'steel',.012,.65);
  // Four thick walls leave a real inset opening, rather than drawing a fake hole.
  box(group,0,.26,-.27,.75,.095,.14,'steel',.012,.65);
  box(group,0,.26,.27,.75,.095,.14,'steel',.012,.65);
  for(const side of [-1,1])box(group,side*.31,.26,0,.13,.095,.42,'steel',.012,.65);
  box(group,0,.222,0,.49,.012,.40,'steelDark',.003,.45);
  box(group,0,.235,0,.27,.025,.22,'#778a9a',.012,.55);
  for(const x of [-.45,.45])for(const z of [-.32,.32]){
    cylinder(group,x,.49,z,.042,.61,'steel',16,.75);
    cylinder(group,x,.25,z,.077,.075,'steelDark',12,.65);
    cylinder(group,x,.77,z,.072,.06,'steelDark',12,.65);
  }
  box(group,0,.85,0,1.15,.18,.90,'steel',.025,.6);
  box(group,0,.958,0,1.20,.035,.96,'steelDark',.01,.55);
  box(group,0,.72,0,.36,.08,.31,'steelDark',.012,.55);
  for(const x of [-.43,.43])for(const z of [-.30,.30]){
    cylinder(group,x,.983,z,.038,.017,'ink',12,.5);
  }
  // A machined centre channel catches light on the upper surface.
  box(group,0,.98,0,.56,.01,.11,'steel',.004,.7);
  return batchModel(group);
}

/** Actual quadrotor silhouette; suspension lines rise to y=2.7. Front camera faces +Z. */
export function buildHangingDrone():THREE.Group {
  const group=new THREE.Group();group.name='Suspended-quadcopter';
  box(group,0,.49,0,.56,.24,.60,'white',.065);
  box(group,0,.625,-.05,.40,.05,.37,'steelDark',.02);
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const endpoint=new THREE.Vector3(sx*.70,.50,sz*.64);
    rod(group,new THREE.Vector3(sx*.19,.47,sz*.16),endpoint,.047,'steelDark',.35);
    cylinder(group,endpoint.x,.56,endpoint.z,.082,.18,'ink',14,.25);
    cylinder(group,endpoint.x,.66,endpoint.z,.047,.035,'steel',12,.6);
    const blade=box(group,endpoint.x,.689,endpoint.z,.72,.018,.073,'ink',.018);blade.rotation.y=sx*sz*.10;
    const nav=box(group,endpoint.x,.48,endpoint.z+sz*.085,.05,.025,.012,sx<0?'#ba584f':'#65a493',.004);nav.castShadow=false;
  }
  box(group,0,.30,.28,.23,.20,.21,'steelDark',.03);
  faceDisk(group,0,.30,.402,.073,.04,'ink');faceDisk(group,0,.30,.426,.049,.012,'#38677d');
  for(const side of [-1,1]){
    tube(group,[[side*.20,.41,-.15],[side*.27,.08,-.15],[side*.27,.08,.24]],.022,'ink');
    rod(group,new THREE.Vector3(side*.27,.065,-.30),new THREE.Vector3(side*.27,.065,.34),.026,'steelDark');
  }
  for(const side of [-1,1]){
    const cable=rod(group,new THREE.Vector3(side*.21,.64,0),new THREE.Vector3(side*.11,2.69,0),.0035,'#7b8993');cable.castShadow=false;
  }
  box(group,0,2.695,0,.29,.025,.09,'steelDark',.006);
  return batchModel(group);
}

/** A baby cot and larger upright phone showing the screenshot supplied by Jack. */
export function buildBabyflow(texture?:THREE.Texture, frontRail?:THREE.Group):THREE.Group {
  const group=new THREE.Group();group.name='Babyflow-cot-and-app';
  const crib=new THREE.Group();crib.position.set(-.52,0,.12);group.add(crib);
  if(frontRail){
    crib.scale.setScalar(.79);
    crib.position.z=.262;
    frontRail.position.copy(crib.position);
    frontRail.scale.copy(crib.scale);
  }
  for(const x of [-.73,.73])for(const z of [-.49,.49])box(crib,x,.61,z,.085,1.22,.085,'paleWood',.025);
  box(crib,0,.40,0,1.52,.10,1.03,'paleWood',.025);
  box(crib,0,.48,0,1.37,.09,.87,'cream',.04);
  // Folded bedding and pillow.
  box(crib,-.39,.545,0,.42,.045,.73,'#dd987d',.02);
  box(crib,.40,.55,0,.28,.045,.59,'#e4cfba',.025);
  for(const z of [-.49,.49]){
    const side = z>0 && frontRail ? frontRail : crib;
    box(side,0,1.14,z,1.52,.075,.075,'white',.025);
    box(side,0,.58,z,1.47,.055,.06,'white',.018);
    for(let i=0;i<11;i++)box(side,-.65+i*.13,.86,z,.037,.52,.042,'white',.012);
  }
  for(const x of [-.73,.73]){
    box(crib,x,1.14,0,.075,.075,1.03,'white',.025);
    for(let i=0;i<6;i++)box(crib,x,.86,-.38+i*.15,.042,.52,.037,'white',.012);
  }
  // A slim steel cradle lets the phone stand clear of the cot, readable from +Z.
  box(group,.93,.035,.10,.86,.07,.68,'steelDark',.025);
  box(group,.93,.38,-.03,.075,.70,.09,'steelDark',.012);
  const phone=new THREE.Group();phone.position.set(.93,1.10,.055);phone.rotation.x=-.04;phone.scale.setScalar(1.09);group.add(phone);
  box(phone,0,0,0,.65,1.40,.085,'ink',.073);
  box(phone,0,0,.05,.59,1.32,.025,'cream',.06);
  box(phone,0,.60,.067,.23,.034,.016,'ink',.01);
  if(texture){
    const screen=new THREE.Mesh(new THREE.PlaneGeometry(.55,1.20),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));screen.position.set(0,-.018,.065);phone.add(screen);
  }else{
    // Low-detail screen placeholder; no fabricated data or charts.
    const moon=faceDisk(phone,-.035,.26,.069,.10,.008,'#e6bd75');moon.castShadow=false;
    const cutout=faceDisk(phone,.007,.295,.076,.083,.006,'cream');cutout.castShadow=false;
    box(phone,0,.02,.069,.29,.018,.008,'#c1cdc8',.004);
    box(phone,0,-.065,.069,.37,.018,.008,'#c1cdc8',.004);
    box(phone,0,-.30,.069,.36,.12,.01,'#a1c4c0',.035);
  }
  return batchModel(group);
}

function bicycle():THREE.Group {
  const g=new THREE.Group();g.name='Blue-drop-bar-road-bike';
  const rear=new THREE.Vector3(-.73,.405,0),front=new THREE.Vector3(.73,.405,0);
  for(const hub of [rear,front]){
    ring(g,hub.x,hub.y,0,.375,.023,'ink');ring(g,hub.x,hub.y,0,.349,.012,'steel');
    faceDisk(g,hub.x,hub.y,0,.041,.11,'steelDark');
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;rod(g,new THREE.Vector3(hub.x,hub.y,.015),new THREE.Vector3(hub.x+Math.cos(a)*.343,hub.y+Math.sin(a)*.343,.015),.003,'steel');
    }
  }
  const crank=new THREE.Vector3(-.10,.35,0),seat=new THREE.Vector3(-.30,.96,0),head=new THREE.Vector3(.48,.98,0);
  for(const [a,b,r] of [[rear,seat,.017],[rear,crank,.017],[seat,crank,.031],[seat,head,.026],[head,crank,.037],[head,front,.022]] as const)rod(g,a,b,r,'blue',.22);
  rod(g,seat,new THREE.Vector3(-.33,1.10,0),.018,'ink');
  box(g,-.36,1.12,0,.26,.045,.12,'ink',.02);
  faceDisk(g,crank.x,crank.y,.045,.091,.025,'steelDark');
  for(const side of [-1,1]){
    rod(g,new THREE.Vector3(crank.x,crank.y,side*.05),new THREE.Vector3(crank.x+side*.10,crank.y-.065,side*.07),.012,'steel');
    box(g,crank.x+side*.10,crank.y-.065,side*.105,.10,.026,.07,'ink',.006);
  }
  rod(g,new THREE.Vector3(rear.x,rear.y,.06),new THREE.Vector3(crank.x,crank.y,.06),.006,'steelDark');
  rod(g,head,new THREE.Vector3(.50,1.12,0),.018,'ink');
  rod(g,new THREE.Vector3(.50,1.12,0),new THREE.Vector3(.65,1.12,0),.018,'ink');
  for(const side of [-1,1])tube(g,[[.65,1.12,0],[.65,1.12,side*.13],[.73,1.08,side*.17],[.76,.96,side*.17],[.68,.91,side*.17],[.60,.92,side*.17]],.018,'ink');
  // A discreet rear-wheel floor stand makes the bicycle physically supported.
  box(g,-.73,.025,0,.25,.05,.48,'steelDark',.01);
  for(const side of [-1,1])rod(g,new THREE.Vector3(-.73,.05,side*.17),new THREE.Vector3(-.73,.37,side*.07),.012,'steelDark');
  return g;
}
function modelCar(parent:THREE.Object3D,x:number,y:number,z:number,tone:Tone,kind=0) {
  const car=new THREE.Group();car.position.set(x,y,z);car.rotation.y=Math.PI/4;parent.add(car);
  const length=kind===5?.58:kind===3?.46:.40,height=kind===4?.17:kind===5?.22:kind===1?.075:.11;
  box(car,0,.075,0,length,.10,.18,tone,.025);
  if(kind!==2){box(car,kind===1?-.035:0,.13+height/2,0,kind===5?.48:kind===3?.32:.24,height,.16,tone,.018);
    for(const side of [-1,1])box(car,0,.14+height/2,side*.083,kind===5?.43:kind===3?.28:.19,height*.62,.008,'#96b5c7',.004);
  }else{box(car,-.04,.14,0,.18,.035,.13,'ink',.006);box(car,.08,.18,0,.015,.10,.16,'glass',.004);}
  if(kind===1)box(car,-.17,.16,0,.035,.025,.24,'steelDark',.005);
  for(const sx of [-1,1])for(const sz of [-1,1]){const wheel=cylinder(car,sx*length*.31,.055,sz*.092,.04,.025,'ink',10);wheel.rotation.x=Math.PI/2;}
  box(car,length/2,.085,0,.008,.025,.13,'cream',.003);
}
function camera(parent:THREE.Object3D,x:number,y:number,z:number) {
  box(parent,x,y+.11,z,.27,.19,.13,'ink',.025);
  box(parent,x-.075,y+.22,z-.01,.10,.07,.095,'ink',.018);
  faceDisk(parent,x+.025,y+.11,z+.115,.076,.13,'steelDark');
  faceDisk(parent,x+.025,y+.11,z+.19,.065,.026,'ink');
  faceDisk(parent,x+.025,y+.11,z+.206,.047,.009,'#39788e');
  cylinder(parent,x-.075,y+.255,z-.01,.022,.014,'steel',12,.4);
  tube(parent,[[x-.14,y+.17,z],[x-.20,y+.05,z+.07],[x-.14,y+.012,z+.14],[x+.15,y+.012,z+.14],[x+.20,y+.10,z]],.008,'#5c655e');
}
function coffeeSet(parent:THREE.Object3D,x:number,y:number,z:number) {
  box(parent,x,y+.23,z,.31,.45,.28,'cream',.07);
  box(parent,x,y+.23,z+.15,.22,.36,.027,'ink',.025);
  box(parent,x,y+.035,z+.23,.32,.05,.29,'steelDark',.015);
  box(parent,x,y+.26,z+.20,.06,.055,.10,'steel',.014,.55);
  box(parent,x,y+.46,z-.005,.12,.028,.15,'steelDark',.012);
  cylinder(parent,x,y+.479,z+.03,.018,.012,'teal',12);
  cylinder(parent,x,y+.12,z+.26,.064,.13,'white',16);
  cylinder(parent,x,y+.188,z+.26,.051,.003,'#6a4c36',16);
  const handle=ring(parent,x+.068,y+.125,z+.26,.033,.009,'white');handle.rotation.y=Math.PI/2;
  // Capsule tray stays inside the tabletop (right edge x=1.775), behind the camera.
  box(parent,x-.27,y+.012,z-.16,.27,.024,.14,'cream',.012);
  for(let i=0;i<3;i++)cylinder(parent,x-.35+i*.08,y+.052,z-.16,.026,.055,['orange','teal','steel'][i],12);
}

/** Small personal-interest lounge. No pedestal or exhibit signage; objects are stylized. */
export function buildLounge():THREE.Group {
  const group=new THREE.Group();group.name='Jack-personal-lounge';
  // Blue-grey living room, with all furniture inside the lounge footprint.
  box(group,0,.018,0,4.65,.035,3.7,'#8094a8',.015);
  box(group,0,.039,0,4.35,.008,3.4,'#a3b1be',.004);
  // Deep three-seat sofa and chaise.
  box(group,-.7,.28,-1.05,2.55,.38,1.05,'#536f8c',.10);
  box(group,-.7,.84,-1.53,2.55,.83,.23,'#587591',.10);
  for(const x of [-1.85,.45])box(group,x,.62,-1.0,.25,.65,1.1,'#5e7c99',.10);
  for(let i=0;i<3;i++){box(group,-1.46+i*.76,.53,-.99,.70,.20,.85,'#8299ae',.085);box(group,-1.46+i*.76,.91,-1.35,.70,.49,.18,'#92a6b8',.07);}
  box(group,-1.48,.4,-.25,.79,.43,.9,'#718ba4',.09);
  for(const x of [-1.65,.2])box(group,x,.12,-1.25,.09,.24,.09,'steelDark',.01);
  const bike=bicycle();bike.position.set(-2.65,.012,-.55);bike.scale.setScalar(1.08);bike.rotation.y=-Math.PI/2;group.add(bike);
  // Glass-front model cabinet: 15 models, six silhouettes, each angled 45 degrees.
  box(group,1.3,1.02,-1.52,1.62,2.04,.08,'#53697d',.02);
  for(const x of [.49,2.11])box(group,x,1.02,-1.22,.045,2.04,.65,'steel',.01);
  const tones=['#d6dee4','#467caa','#d4b063','#b87566','#829683'];
  for(let row=0;row<5;row++){const y=.10+row*.39;box(group,1.3,y,-1.22,1.64,.035,.66,'#dbe1e5',.006);for(let col=0;col<3;col++)modelCar(group,.76+col*.54,y+.025,-1.12,tones[(row+col)%5],(row*3+col)%6);}
  box(group,1.3,2.04,-1.22,1.68,.06,.7,'#53697d',.01);
  const glassMat=new THREE.MeshPhysicalMaterial({color:'#c5e2ee',transparent:true,opacity:.12,roughness:.12,metalness:.1,depthWrite:false,side:THREE.DoubleSide});
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(1.58,1.95),glassMat);glass.position.set(1.3,1.04,-.865);group.add(glass);
  for(const x of [.50,2.10]){const sideGlass=new THREE.Mesh(new THREE.PlaneGeometry(.62,1.95),glassMat);sideGlass.position.set(x,1.04,-1.20);sideGlass.rotation.y=Math.PI/2;group.add(sideGlass);}
  for(const x of [.83,1.77])box(group,x,1.02,-.85,.018,.22,.025,'steelDark',.006);
  // Coffee console retains the position used by Jack's existing coffee animation.
  for(const x of [.53,1.67])for(const z of [.30,.93])box(group,x,.23,z,.06,.46,.06,'steelDark',.012);
  box(group,1.10,.49,.615,1.35,.09,.83,'#dfe5e9',.035);
  coffeeSet(group,1.41,.535,.46);camera(group,.80,.535,.66);
  // Low round-edged table with tablet and magazines.
  box(group,-.55,.31,.55,1.15,.09,.68,'#edf0f1',.06);
  for(const x of [-.99,-.11])box(group,x,.15,.55,.06,.3,.43,'steelDark',.012);
  const tablet=box(group,-.3,.38,.56,.42,.035,.30,'ink',.025);tablet.rotation.y=-.15;
  const tabletScreen=box(group,-.3,.400,.56,.37,.008,.25,'#8cbed6',.015);tabletScreen.rotation.y=-.15;
  for(let i=0;i<3;i++){const book=box(group,-.84,.37+i*.018,.53,.28,.018,.38,['#6a849c','#c4cdd3','#ebedef'][i],.005);book.rotation.y=.12*i;}
  // Compact side bookshelf, with a row of blue/grey books and an open magazine.
  box(group,2.13,.5,.40,.52,1.0,.58,'#edf0f1',.02);
  for(const y of [.12,.52,.92])box(group,2.13,y,.71,.49,.025,.05,'steelDark',.004);
  for(let row=0;row<2;row++)for(let i=0;i<5;i++)box(group,1.95+i*.085,.28+row*.4,.72,.06,.27,.12,['#6b829a','#a4b4c2','#d9dfe5'][i%3],.004);
  return batchModel(group);
}
