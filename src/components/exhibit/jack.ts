import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { batchModel } from './models';
import type { JackExpression } from './jack-types';
export type { JackExpression } from './jack-types';

// Sculpted three-dimensional character; all faces, hair and expressions are geometry.
const geometries = new Map<string, THREE.BufferGeometry>();
const materials = new Map<string, THREE.MeshStandardMaterial>();
const palette = {
  skin:'#e9b184',skinLight:'#f0bc91',ear:'#cb8c68',hair:'#292c2d',hairLight:'#383c3e',
  frame:'#282c30',navy:'#2d4262',navyDark:'#24344e',tee:'#a5a8a9',pants:'#363b3c',
  pantsDark:'#2c3032',white:'#efefeb',sole:'#c9ccca',metal:'#8d9497',mouth:'#7d3c30',
};
type Tone=keyof typeof palette|string;
function material(tone:Tone){
  const color=palette[tone as keyof typeof palette]??tone;
  if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.68}));
  return materials.get(color)!;
}
function add(parent:THREE.Object3D,key:string,geometry:()=>THREE.BufferGeometry,tone:Tone){
  if(!geometries.has(key))geometries.set(key,geometry());
  const object=new THREE.Mesh(geometries.get(key),material(tone));object.castShadow=true;object.receiveShadow=true;parent.add(object);return object;
}
function box(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,tone:Tone,r=.014){
  const key=`b/${w}/${h}/${d}/${r}`;
  const object=add(parent,key,()=>new RoundedBoxGeometry(w,h,d,1,Math.min(r,w/3,h/3,d/3)),tone);
  object.position.set(x,y,z);return object;
}
function oval(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,tone:Tone){
  const object=add(parent,'sphere14x10',()=>new THREE.SphereGeometry(1,14,10),tone);
  object.position.set(x,y,z);object.scale.set(w/2,h/2,d/2);return object;
}
const headSections=[
  [.020,.100,.130,.135],[.045,.205,.195,.210],[.080,.280,.240,.270],
  [.130,.322,.277,.320],[.190,.371,.307,.351],[.265,.421,.330,.373],
  [.350,.454,.333,.386],[.440,.455,.326,.389],[.540,.455,.316,.380],
  [.635,.445,.300,.358],[.715,.418,.273,.323],[.775,.360,.235,.280],
  [.825,.270,.181,.215],[.855,.140,.100,.115],[.867,.015,.015,.015],
];
function faceFront(x:number,y:number){
  let section=headSections[0];
  for(let i=1;i<headSections.length;i++)if(y<=headSections[i][0]){
    const a=headSections[i-1],b=headSections[i];const t=THREE.MathUtils.clamp((y-a[0])/(b[0]-a[0]),0,1);
    section=a.map((v,j)=>THREE.MathUtils.lerp(v,b[j],t));break;
  }
  const ratio=Math.min(.995,Math.abs(x)/section[1]);
  return section[2]*Math.pow(Math.sqrt(Math.max(.001,1-Math.pow(ratio,2/.62))),.62);
}
function eyePatch(parent:THREE.Object3D,key:string,x:number,y:number,w:number,h:number,offset:number,tone:Tone,almond=false){
  const patch=add(parent,key,()=>{
    const positions=[x,y,faceFront(x,y)+offset+.001],indices:number[]=[],uv=[.5,.5];
    const segments=32;
    for(let ring=1;ring<=3;ring++)for(let j=0;j<segments;j++){
      const a=j/segments*Math.PI*2;const u=Math.cos(a)*w/2*ring/3;
      const v=Math.sin(a)*h/2*ring/3*(almond&&Math.sin(a)<0?.76:1);
      positions.push(x+u,y+v,faceFront(x+u,y+v)+offset+.001*(1-ring/3));uv.push(u/w+.5,v/h+.5);
      if(ring===1)indices.push(0,1+j,1+(j+1)%segments);
      else{const previous=1+(ring-2)*segments,current=previous+segments,n=(j+1)%segments;indices.push(previous+j,current+j,previous+n,current+j,current+n,previous+n);}
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
  },tone);
  patch.receiveShadow=false;return patch;
}
function shapeMesh(parent:THREE.Object3D,key:string,shape:THREE.Shape,tone:Tone,depth=.02,bevel=.005){
  const object=add(parent,key,()=>new THREE.ExtrudeGeometry(shape,{depth,steps:1,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,curveSegments:9}),tone);return object;
}
function roundedRect(x:number,y:number,w:number,h:number,r:number){
  const path=new THREE.Shape();path.moveTo(x+r,y);path.lineTo(x+w-r,y);path.quadraticCurveTo(x+w,y,x+w,y+r);path.lineTo(x+w,y+h-r);path.quadraticCurveTo(x+w,y+h,x+w-r,y+h);path.lineTo(x+r,y+h);path.quadraticCurveTo(x,y+h,x,y+h-r);path.lineTo(x,y+r);path.quadraticCurveTo(x,y,x+r,y);return path;
}
function curve(parent:THREE.Object3D,key:string,points:THREE.Vector3[],radius:number,tone:Tone){
  return add(parent,key,()=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),14,radius,5,false),tone);
}
let jacketMaterial:THREE.MeshStandardMaterial|undefined;
function plaid(){
  if(jacketMaterial)return jacketMaterial;
  const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const c=canvas.getContext('2d')!;
  c.fillStyle='#2d4262';c.fillRect(0,0,128,128);
  c.fillStyle='rgba(16,28,45,.12)';for(let i=0;i<128;i+=32){c.fillRect(i,0,9,128);c.fillRect(0,i,128,9);}
  c.fillStyle='rgba(140,162,186,.075)';for(let i=12;i<128;i+=32){c.fillRect(i,0,2,128);c.fillRect(0,i,128,2);}
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.anisotropy=2;
  jacketMaterial=new THREE.MeshStandardMaterial({map:texture,roughness:.88});return jacketMaterial;
}
function jacket(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,r=.015){const part=box(parent,x,y,z,w,h,d,'navy',r);part.material=plaid();return part;}
function makeHeadVolume(parent:THREE.Group){
  // Horizontal superellipse sections create a continuous forehead, cheeks and tapered chin.
  const skinVolume=add(parent,'head-v5-continuous-cheeks',()=>{
    const positions:number[]=[],indices:number[]=[],uv:number[]=[];const sides=40;
    headSections.forEach(([y,width,front,back],ring)=>{
      for(let j=0;j<sides;j++){
        const a=j/sides*Math.PI*2,sine=Math.sin(a),cosine=Math.cos(a);
        positions.push(Math.sign(sine)*Math.pow(Math.abs(sine),.62)*width,y,Math.sign(cosine)*Math.pow(Math.abs(cosine),.62)*(cosine>=0?front:back));uv.push(j/sides,ring/(headSections.length-1));
        if(ring<headSections.length-1){const a=ring*sides+j,b=ring*sides+(j+1)%sides,c=b+sides,d=a+sides;indices.push(a,b,d,b,c,d);}
      }
    });
    for(let j=1;j<sides-1;j++){indices.push(0,j,j+1);const top=(headSections.length-1)*sides;indices.push(top,top+j+1,top+j);}
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
  },'skin');
  // Fine shadow-map bands on curved cheeks are avoided; direct light still shades the volume.
  skinVolume.receiveShadow=false;
  for(const s of [-1,1]){
    oval(parent,s*.474,.315,-.005,.155,.225,.19,'skin');
    oval(parent,s*.491,.32,.093,.085,.145,.022,'ear');
    oval(parent,s*.490,.302,.105,.042,.085,.015,'skinLight');
  }
  oval(parent,0,.355,.326,.077,.155,.07,'skin');
  oval(parent,0,.282,.363,.126,.091,.100,'skinLight');
  for(const s of [-1,1]){
    const outer=roundedRect(-.193,-.099,.386,.198,.027),inner=roundedRect(-.173,-.079,.346,.158,.018);outer.holes.push(new THREE.Path(inner.getPoints(12)));
    const frame=shapeMesh(parent,'v9-wide-spectacle-frame',outer,'frame',.022,0);frame.position.set(s*.216,.414,.346);frame.rotation.y=-s*.065;
    curve(parent,`v5-temple/${s}`,[new THREE.Vector3(s*.407,.45,.340),new THREE.Vector3(s*.465,.461,.16),new THREE.Vector3(s*.462,.40,-.09)],.014,'frame');
  }
  box(parent,0,.440,.356,.063,.022,.023,'frame',.008);
  // One fitted scalp volume keeps the short side and rear hair continuous.
  const hair=add(parent,'v9-swept-hair-volume',()=>{
    const positions:number[]=[],indices:number[]=[],uv:number[]=[];const sides=128,rings=40;
    for(let ring=0;ring<=rings;ring++)for(let j=0;j<=sides;j++){
      const a=j/sides*Math.PI*2,front=Math.cos(a),base=.14+.54*Math.pow(Math.max(0,(front+1)/2),2.3)+.008*Math.sin(a*7)*Math.max(0,front),t=ring/rings;
      const y=THREE.MathUtils.lerp(base,.867,t);
      let profile=headSections[headSections.length-1];
      for(let k=1;k<headSections.length;k++){if(y<=headSections[k][0]){const lo=headSections[k-1],hi=headSections[k],mix=(y-lo[0])/(hi[0]-lo[0]);profile=lo.map((v,n)=>THREE.MathUtils.lerp(v,hi[n],mix));break;}}
      const sine=Math.sin(a),cosine=Math.cos(a);
      const frontWeight=Math.pow(Math.max(0,(cosine+1)/2),1.4);
      const lift=.105*t+.085*Math.sin(Math.PI*t)*frontWeight*(1-.32*sine)+.065*Math.pow(Math.sin(Math.PI*t),1.6)*frontWeight*(.5+.5*Math.cos(a*8+t*2));
      const flow=a+t*.65;
      const groove=(.003*Math.sin(flow*35)+.012*Math.sin(flow*9)-.012*Math.exp(-Math.pow((flow-.75)/.14,2)))*Math.sin(Math.PI*t);
      positions.push(Math.sign(sine)*Math.pow(Math.abs(sine),.62)*(profile[1]+.025+groove),y+lift,Math.sign(cosine)*Math.pow(Math.abs(cosine),.62)*((cosine>=0?profile[2]:profile[3])+.026+groove));uv.push(j/sides,t);
      if(ring<rings&&j<sides){const stride=sides+1,p=ring*stride+j,q=p+1;indices.push(p,q,p+stride,q,q+stride,p+stride);}
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
  },'hair');
  // Fine directional surface relief belongs to one continuous scalp, not separate locks.
  const size=128,normalData=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const u=x/size,v=y/size,flow=u*2*Math.PI+v*.65;
    const slope=.32*Math.cos(flow*55)+.12*Math.cos(flow*113+Math.sin(v*8));
    const normal=new THREE.Vector3(-slope,-slope*.12,1).normalize(),i=(y*size+x)*4;
    normalData[i]=Math.round((normal.x*.5+.5)*255);normalData[i+1]=Math.round((normal.y*.5+.5)*255);normalData[i+2]=Math.round((normal.z*.5+.5)*255);normalData[i+3]=255;
  }
  const normalMap=new THREE.DataTexture(normalData,size,size,THREE.RGBAFormat);normalMap.wrapS=normalMap.wrapT=THREE.RepeatWrapping;normalMap.magFilter=THREE.LinearFilter;normalMap.minFilter=THREE.LinearMipmapLinearFilter;normalMap.generateMipmaps=true;normalMap.needsUpdate=true;
  hair.material=new THREE.MeshStandardMaterial({color:'#252a2c',roughness:.74,normalMap,normalScale:new THREE.Vector2(.15,.15)});
  hair.receiveShadow=false;
}


function fitMouthToFace(object:THREE.Mesh,offset:number){
  const geometry=object.geometry.clone(),position=geometry.getAttribute('position');
  for(let i=0;i<position.count;i++)position.setZ(i,faceFront(position.getX(i),position.getY(i))+offset+position.getZ(i));
  geometry.computeVertexNormals();object.geometry=geometry;object.position.z=0;object.receiveShadow=false;
}

function expressionGeometry(expression:JackExpression, natural=false):THREE.Group {
  const group=new THREE.Group();group.name=`expression-${expression}`;
  const isClosed=expression==='delight';
  for(const s of [-1,1]){
    const x=s*.214;
    if(isClosed){
      curve(group,`closed-eye/${s}`,[new THREE.Vector3(x-.081,.407,faceFront(x-.081,.407)+.008),new THREE.Vector3(x,.454,faceFront(x,.454)+.008),new THREE.Vector3(x+.081,.407,faceFront(x+.081,.407)+.008)],.012,'hair');
    }else{
      const aperture=natural?.68:1;
      const eyeY=expression==='sad'?.402:.418;
      eyePatch(group,`v5-socket/${expression}/${s}`,x,eyeY,.200,.173*aperture,.001,'#e3ad82',true);
      eyePatch(group,`v5-eye-white/${expression}/${s}`,x,eyeY,.174,.140*aperture,.004,'#f2eadd',true);
      eyePatch(group,`v5-iris/${expression}/${s}`,x+.006,eyeY-.003,natural?.079:.102,.119*aperture,.007,'#3c3028');
      eyePatch(group,`v5-pupil/${expression}/${s}`,x+.008,eyeY-.003,natural?.049:.078,.107*aperture,.010,'#232527');
      eyePatch(group,`v5-highlight/${expression}/${s}`,x-.014,eyeY+.039*aperture,natural?.021:.026,.031*aperture,.013,'#fffdf4');
      const eyelid=[[-.092,0],[-.060,.054],[.005,.073],[.065,.051],[.092,0]].map(([u,v])=>new THREE.Vector3(x+u,eyeY+v*aperture,faceFront(x+u,eyeY+v*aperture)+.007));
      curve(group,`v5-upper-lid/${expression}/${s}`,eyelid,.0055,'#785944');
      if(expression==='sad'){
        const lid=box(group,x,.487,faceFront(x,.487)+.005,.182,.033,.012,'skin',.008);lid.rotation.z=-s*.10;
      }

    }
    const browY=expression==='joy'||isClosed?.586:.560;
    const brow=box(group,x,browY,faceFront(x,browY)+.013,.225,natural?.029:.040,.027,'hair',.011);
    brow.rotation.z=expression==='angry'?s*.34:expression==='sad'?-s*.26:s*.035;
  }
  if(expression==='angry'||expression==='sad'){
    const height=expression==='sad'?.159:.155;
    curve(group,`frown/${expression}`,[new THREE.Vector3(-.105,height-.025,faceFront(-.105,height-.025)+.006),new THREE.Vector3(0,height+.01,faceFront(0,height+.01)+.006),new THREE.Vector3(.105,height-.025,faceFront(.105,height-.025)+.006)],.009,'mouth');
  }else{
    const width=expression==='smile'?.23:expression==='joy'?.30:.34;
    const depth=expression==='smile'?.062:expression==='joy'?.105:.125;
    const mouth=new THREE.Shape();mouth.moveTo(-width/2,.173);mouth.quadraticCurveTo(0,.143,width/2,.173);mouth.quadraticCurveTo(width*.36,.173-depth,0,.171-depth);mouth.quadraticCurveTo(-width*.36,.173-depth,-width/2,.173);
    const open=shapeMesh(group,`smile-mouth/${expression}`,mouth,'mouth',.006,0);fitMouthToFace(open,.003);
    const teeth=new THREE.Shape();teeth.moveTo(-width*.44,.169);teeth.quadraticCurveTo(0,.146,width*.44,.169);teeth.lineTo(width*.36,.145);teeth.quadraticCurveTo(0,.124,-width*.36,.145);teeth.closePath();
    const tooth=shapeMesh(group,`teeth/${expression}`,teeth,'#fff7e7',.004,0);fitMouthToFace(tooth,.010);
    if(expression!=='smile'){oval(group,0,.18-depth,faceFront(0,.18-depth)+.015,width*.48,.025,.008,'#bd7968');}
  }
  return batchModel(group);
}
function hand(parent:THREE.Group,side:number){
  box(parent,0,-.315,.015,.17,.19,.125,'skin',.027);
  for(let i=0;i<4;i++){
    const x=-.061+i*.041;const finger=box(parent,x,-.427+Math.abs(i-1.5)*.006,.028,.037,.085,.092,'skinLight',.012);finger.rotation.x=-.14;
  }
  const thumb=box(parent,-side*.098,-.32,.055,.058,.12,.08,'skinLight',.017);thumb.rotation.z=-side*.32;
}
export function buildJack(natural=false){
  const group=new THREE.Group();group.name='Jack-reference-sculpt';
  const torso=new THREE.Group();torso.name='Jack-jacket';group.add(torso);
  box(torso,0,.79,0,.62,.17,.34,'pants',.023);
  jacket(torso,0,1.065,-.035,.70,.55,.355,natural?.108:.04);
  box(torso,0,1.067,.157,.264,.53,.04,'tee',.012);
  box(torso,0,.827,.18,.25,.035,.02,'#b3b5b4',.005);
  for(const side of [-1,1]){
    jacket(torso,side*.235,1.045,.179,.205,.58,.055,.01);
    const collar=jacket(torso,side*.139,1.331,.195,.17,.15,.045,.01);collar.rotation.z=-side*.38;
    jacket(torso,side*.235,1.123,.222,.163,.16,.042,.008);
    jacket(torso,side*.235,1.202,.248,.17,.043,.025,.006);
    box(torso,side*.235,1.199,.266,.018,.015,.008,'metal',.002);
  }
  for(let i=0;i<4;i++)box(torso,-.127,.87+i*.105,.219,.018,.015,.009,'metal',.002);
  jacket(torso,0,1.258,-.226,.65,.12,.024,.006);
  box(torso,0,1.412,0,.24,.22,.23,'skin',.04);
  const head=new THREE.Group();head.name='Jack-head-pivot';head.position.y=1.43;group.add(head);
  const headStatic=new THREE.Group();headStatic.name='Jack-head-sculpt';head.add(headStatic);makeHeadVolume(headStatic);batchModel(headStatic);headStatic.scale.set(.96,1.14,.97);
  const expressions=new Map<JackExpression,THREE.Group>();
  for(const expression of ['smile','joy','angry','sad','delight'] as const){const facial=expressionGeometry(expression,natural);facial.scale.set(.96,1.14,.97);facial.visible=expression==='smile';head.add(facial);expressions.set(expression,facial);}
  const leftArm=new THREE.Group(),rightArm=new THREE.Group(),leftForearm=new THREE.Group(),rightForearm=new THREE.Group();
  [leftArm,rightArm].forEach((arm,i)=>{
    const side=i===0?-1:1;arm.name=side<0?'left-shoulder':'right-shoulder';arm.position.set(side*.405,1.30,-.018);group.add(arm);
    const upper=new THREE.Group();arm.add(upper);
    if(natural){
      const shoulder=oval(upper,-side*.046,-.042,0,.298,.236,.28,'navy');
      shoulder.material=plaid();
    }
    jacket(upper,0,-.13,0,.245,.29,.29,natural?.09:.028);batchModel(upper);
    const forearm=i===0?leftForearm:rightForearm;forearm.name=side<0?'left-elbow':'right-elbow';forearm.position.y=-.28;arm.add(forearm);
    jacket(forearm,0,-.115,0,.224,.255,.275,natural?.083:.021);jacket(forearm,0,-.235,.008,.245,.073,.286,.015);hand(forearm,side);batchModel(forearm);
  });
  const leftLeg=new THREE.Group(),rightLeg=new THREE.Group(),leftShin=new THREE.Group(),rightShin=new THREE.Group();
  [leftLeg,rightLeg].forEach((leg,i)=>{
    const side=i===0?-1:1;leg.name=side<0?'left-hip':'right-hip';leg.position.set(side*.171,.78,0);group.add(leg);
    const thigh=new THREE.Group();leg.add(thigh);box(thigh,0,-.16,0,.28,.33,.31,'pants',natural?.09:.021);box(thigh,side*.139,-.15,.005,.008,.27,.20,'pantsDark',.002);batchModel(thigh);
    const shin=i===0?leftShin:rightShin;shin.name=side<0?'left-knee':'right-knee';shin.position.y=-.32;leg.add(shin);
    box(shin,0,-.15,.005,.256,.30,.283,'pants',natural?.081:.018);box(shin,0,-.292,.018,.28,.068,.30,'pantsDark',.012);
    box(shin,0,-.365,.075,.305,.15,.445,'white',natural?.049:.026);box(shin,0,-.433,.083,.325,.054,.463,'sole',.009);
    box(shin,0,-.413,.09,.321,.024,.46,'white',.005);box(shin,0,-.267,.023,.19,.105,.055,'white',.008);
    for(let k=0;k<4;k++)box(shin,0,-.278,.087+k*.045,.224,.019,.022,'#dedfdb',.003);
    box(shin,side*.151,-.354,.02,.009,.078,.12,'sole',.003);batchModel(shin);
  });
  batchModel(torso);
  const joints=[head,leftArm,rightArm,leftForearm,rightForearm,leftLeg,rightLeg,leftShin,rightShin];
  function setExpression(expression:JackExpression){for(const [name,face]of expressions)face.visible=name===expression;group.userData.expression=expression;}
  function resetPose(){
    for(const joint of joints)joint.rotation.set(0,0,0);
    leftArm.rotation.z=-.10;rightArm.rotation.z=.10;leftForearm.rotation.x=-.06;rightForearm.rotation.x=-.06;
    setExpression('smile');
  }
  function setWalking(phase:number,strength=1){
    const weight=THREE.MathUtils.clamp(strength,0,1);const swing=Math.sin(phase)*weight;
    leftLeg.rotation.x=.48*swing;rightLeg.rotation.x=-.48*swing;
    leftShin.rotation.x=Math.max(0,-Math.sin(phase))*.58*weight;rightShin.rotation.x=Math.max(0,Math.sin(phase))*.58*weight;
    leftArm.rotation.x=-.32*swing;rightArm.rotation.x=.32*swing;
    leftArm.rotation.z=-.10;rightArm.rotation.z=.10;
    leftForearm.rotation.x=-.12-Math.max(0,swing)*.15;rightForearm.rotation.x=-.12-Math.max(0,-swing)*.15;
  }
  resetPose();
  return {group,head,leftArm,rightArm,leftForearm,rightForearm,leftLeg,rightLeg,leftShin,rightShin,setExpression,resetPose,setWalking};
}
