import * as T from 'three';
import { batchModel } from './models';
import type { JackExpression } from './jack-types';

type Ring = [number,number,number,number?];
const V=T.Vector3;
function surface(rows:Ring[],segments=24,shape?:(v:T.Vector3,a:number,t:number)=>void) {
  const xyz:number[]=[],uv:number[]=[],idx:number[]=[];
  rows.forEach(([y,w,d,z=0],i)=>{
    for(let j=0;j<=segments;j++){
      const u=j/segments,a=(u-.5)*2*Math.PI,t=i/(rows.length-1);
      const v=new V(w*Math.sin(a),y,z+d*Math.cos(a));
      shape?.(v,a,t);
      xyz.push(...v.toArray()); uv.push(u,t);
      const k=i*(segments+1)+j;
      if(i && j)idx.push(k-segments-2,k-segments-1,k,k-segments-2,k,k-1);
    }
  });
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx);g.computeVertexNormals();
  return g;
}
function fabric(denim:boolean){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const c=canvas.getContext('2d')!;
  c.fillStyle=denim?'#30343b':'#253e60';c.fillRect(0,0,256,256);
  for(let i=-256;i<512;i+=3){
    c.fillStyle='#ffffff0a';c.fillRect(0,i,256,1);
    c.strokeStyle='#060d1950';c.beginPath();c.moveTo(i,0);c.lineTo(i+256,256);c.stroke();
    if(!denim && i%48===0){
      c.fillStyle='#7693b62b';c.fillRect(i,0,4,256);c.fillRect(0,i,256,4);
    }
  }
  const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
  return new T.MeshStandardMaterial({map,roughness:.94});
}
export function buildStudioJack(){
  const group=new T.Group(); group.name='Jack • studio';
  const cloth=fabric(false),pants=fabric(true);
  const mat=(color:string,roughness=.7)=>new T.MeshStandardMaterial({color,roughness});
  const skin=mat('#dc9b75'),frame=mat('#171b20',.34),white=mat('#f2eee4'),sole=mat('#bab8b4');
  skin.emissive.set('#391c13');
  function mesh(parent:T.Object3D,g:T.BufferGeometry,m:T.Material){
    const obj=new T.Mesh(g,m);obj.castShadow=true;parent.add(obj);return obj;
  }
  function oval(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
    const o=mesh(parent,new T.SphereGeometry(1,16,12),m);
    o.scale.set(w,h,d);o.position.set(x,y,z);return o;
  }
  function line(parent:T.Object3D,m:T.Material,points:number[][],r:number,closed=false){
    const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)),closed);
    return mesh(parent,new T.TubeGeometry(curve,closed?40:12,r,6,closed),m);
  }
  function bone(parent:T.Object3D,name:string,x:number,y:number){
    const b=new T.Bone();b.name=name;b.position.set(x,y,0);parent.add(b);return b;
  }
  const body=new T.Group();body.name='Jack-jacket';group.add(body);
  mesh(body,surface([[.738,.01,.01],[.75,.227,.148],[.82,.224,.139],[.87,.216,.14],[.94,.207,.13],[1.08,.219,.146],[1.19,.241,.152],[1.27,.263,.128],[1.315,.238,.109],[1.356,.103,.091],[1.36,.01,.01]],40,(v,a)=>{
    v.z+=.005*Math.sin(a*13+v.y*25);
  }),cloth);
  mesh(body,surface([[1.28,.105,.085],[1.37,.084,.078],[1.46,.085,.084]]),skin);
  const tee=mat('#a5acb2');
  mesh(body,surface([[.762,.057,.012,.144],[.94,.049,.012,.131],[1.19,.06,.013,.151],[1.308,.087,.017,.104],[1.334,.08,.008,.085]]),tee);
  for(const s of [-1,1]){
    line(body,cloth,[[s*.087,1.36,.044],[s*.117,1.315,.094],[s*.081,1.23,.15]],.023);
    line(body,cloth,[[s*.06,.76,.145],[s*.052,.95,.134],[s*.068,1.19,.148],[s*.093,1.29,.106]],.009);
    line(body,mat('#526581'),[[s*.089,1.173,.15],[s*.145,1.17,.128],[s*.19,1.17,.097]],.004);
  }
  mesh(body,surface([[.658,.083,.084],[.701,.176,.116],[.763,.216,.133],[.81,.203,.122]]),pants);
  batchModel(body);
  const head=bone(group,'neck',0,1.385);
  const skull=new T.Group();head.add(skull);
  // Keep all facial features in the same local space as the animated head.
  head.scale.set(.94,1.04,.98);
  const face=surface([
    [0,.018,.024,.071],[.012,.054,.063,.064],[.039,.083,.093,.038],
    [.075,.109,.118,.013],[.115,.128,.131,.002],[.151,.137,.137],
    [.19,.137,.135],[.23,.135,.135],[.273,.13,.122],[.315,.096,.093],[.34,.001,.001]
  ],64,(v,a)=>{
    if(Math.cos(a)>0){
      v.z+=.015*Math.sin(2*a)**2;
      v.z+=.009*Math.exp(-((v.y-.14)**2/.001+((Math.abs(v.x)-.073)**2)/.0007));
    }
  });
  const colors:number[]=[];
  const pos=face.attributes.position;
  for(let i=0;i<pos.count;i++){
    const y=pos.getY(i),x=Math.abs(pos.getX(i));
    const blush=Math.exp(-((y-.12)**2/.001+(x-.081)**2/.001));
    const shade=.8+.2*T.MathUtils.smoothstep(y,.025,.13);
    colors.push(shade,shade*(1-.18*blush),shade*(1-.14*blush));
  }
  face.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  const complexion=skin.clone();complexion.vertexColors=true;
  mesh(skull,face,complexion);
  oval(skull,skin,0,.145,.134,.015,.045,.015);
  oval(skull,skin,0,.117,.145,.022,.015,.019);
  const iris=mat('#402d21'),ear=mat('#b67055'),hair=mat('#282222');
  const eyes=new T.Group();head.add(eyes);
  const brows:T.Mesh[]=[];
  for(const s of [-1,1]){
    oval(skull,skin,s*.13,.132,0,.021,.04,.022);
    oval(skull,ear,s*.137,.134,.015,.01,.022,.007);
    const x=s*.055;
    oval(eyes,white,x,0,.131,.027,.012,.009);
    oval(eyes,iris,x,0,.139,.011,.011,.004);
    oval(eyes,frame,x,0,.142,.006,.007,.002);
    oval(eyes,white,x-.003,.004,.144,.0025,.0025,.001);
    const brow=line(head,hair,[[-s*.035,0,.004],[0,.006,0],[s*.035,0,-.018]],.0044);
    brow.position.set(x,.207,.131);brows.push(brow);
    const rim=Array.from({length:32},(_,i)=>{
      const a=i*Math.PI/16,round=(n:number)=>Math.sign(n)*Math.abs(n)**.46;
      const dx=.05*round(Math.sin(a));
      return [x+dx,.171+.029*round(Math.cos(a)),.155-s*dx*.15];
    });
    line(skull,frame,rim,.0042,true);
    line(skull,frame,[[s*.104,.18,.148],[s*.135,.18,.085],[s*.14,.163,-.007]],.004);
  }
  eyes.position.y=.17;batchModel(eyes);
  line(skull,frame,[[-.009,.179,.156],[0,.181,.158],[.009,.179,.156]],.004);
  const lip=mat('#813d34');
  const mouth=line(head,lip,[[-.045,.009,-.007],[-.027,.001,-.002],[0,0,0],[.027,.001,-.002],[.045,.009,-.007]],.004);
  mouth.position.set(0,.07,.134);
  const teeth=oval(head,white,0,.075,.134,.032,.004,.003);
  // Swept crown with a fitted nape. The UV follows the sweep across the scalp.
  const cap=surface(Array.from({length:26},()=>[0,0,0] as Ring),96,(v,a,t)=>{
    const front=Math.cos(a),f=T.MathUtils.smoothstep(front,.34,.86);
    const base=.053+.13*T.MathUtils.smoothstep(front,-.85,.4)+.083*f+.006*f*Math.sin(4*a+.3);
    const angle=(1-t)*Math.acos((base-.218)/.176);
    const wave=Math.sin((a+t*.73)*24)*.0012*(1-t);
    const r=Math.pow(Math.sin(angle),.78);
    v.set((.148+wave)*Math.sin(a)*r-.012*t,
      .218+(.163+wave)*Math.cos(angle)+.018*f*Math.sin(t*Math.PI)+.012*Math.sin(a)*r*f,
      (.166+wave)*front*r-.009+.026*f*Math.sin(t*Math.PI)-.017*f*(1-t)**6);
  });
  const strands=document.createElement('canvas');strands.width=512;strands.height=128;
  const c=strands.getContext('2d')!;c.fillStyle='#231f1e';c.fillRect(0,0,512,128);
  for(let i=-80;i<520;i++){
    c.strokeStyle='rgba(137,120,103,'+(.095+.085*Math.sin(i*17))+')';
    c.beginPath();c.moveTo(i,128);c.quadraticCurveTo(i+19,60,i+62,0);c.stroke();
  }
  const map=new T.CanvasTexture(strands);map.colorSpace=T.SRGBColorSpace;
  mesh(skull,cap,new T.MeshStandardMaterial({map,roughness:.58,side:T.DoubleSide}));
  batchModel(skull);

  // A continuous cloth skin blends both sides of each elbow and knee.
  function limb(s:number,arm:boolean){
    const name=(s<0?'left':'right');
    const upper=bone(group,name+(arm?' shoulder':' hip'),s*(arm?.239:.105),arm?1.285:.78);
    const pivot=arm?.28:.32;
    const lower=bone(upper,name+(arm?' elbow':' knee'),0,-pivot);
    const rows:Ring[]=arm?
      [[-.544,.056,.057],[-.537,.066,.067],[-.494,.064,.066],[-.48,.071,.073],[-.39,.076,.08],[-.33,.073,.072],[-.302,.077,.08],[-.28,.073,.075],[-.25,.081,.082],[-.21,.084,.082],[-.1,.09,.095],[-.03,.095,.106],[.025,.08,.089],[.055,.048,.05],[.067,.001,.001]]:
      [[-.673,.075,.08],[-.658,.081,.089],[-.625,.078,.084],[-.599,.082,.08],[-.48,.09,.101,-.008],[-.38,.086,.091],[-.35,.09,.099],[-.32,.092,.104],[-.29,.096,.101],[-.24,.098,.11],[-.12,.109,.127],[0,.114,.136],[.056,.102,.115],[.082,.01,.01]];
    const geo=surface(rows,24,(v,a)=>{
      if(arm){ v.x*=.91; v.z*=.94; }
      const fold=.0035*Math.sin(v.y*115+Math.sin(a*3)*1.7)*Math.exp(-(((v.y+pivot)/.125)**2));
      v.x+=fold*Math.sin(a); v.z+=fold*Math.cos(a);
    });
    const ids:number[]=[],weights:number[]=[];
    for(let i=0;i<geo.attributes.position.count;i++){
      const w=T.MathUtils.smoothstep(geo.attributes.position.getY(i),-pivot-.085,-pivot+.085);
      ids.push(0,1,0,0);weights.push(w,1-w,0,0);
    }
    geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(ids,4));
    geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
    const sleeve=new T.SkinnedMesh(geo,arm?cloth:pants);
    upper.add(sleeve);group.updateMatrixWorld(true);
    sleeve.bind(new T.Skeleton([upper,lower]));
    sleeve.castShadow=true;sleeve.frustumCulled=false;
    const end=new T.Group();lower.add(end);
    if(arm){
      oval(end,skin,0,-.303,.011,.052,.082,.035);
      for(let i=0;i<4;i++)oval(end,skin,(i-1.5)*.023,-.373+.007*Math.abs(i-1),.02,.012,.052-.004*Math.abs(i-1),.014);
      oval(end,skin,-s*.048,-.313,.033,.017,.047,.019).rotation.z=-s*.45;
    }else{
      mesh(end,surface([[-.459,.001,.001,.055],[-.457,.088,.166,.055],[-.429,.092,.168,.055]]),sole);
      mesh(end,surface([[-.429,.092,.168,.055],[-.405,.09,.163,.055],[-.383,.082,.147,.045],[-.348,.079,.096,.005],[-.31,.078,.088],[-.30,.01,.01]]),white);
      for(let i=0;i<4;i++)line(end,sole,[[-.047,-.338-i*.012,.068+i*.021],[0,-.328-i*.012,.085+i*.021],[.047,-.338-i*.012,.068+i*.021]],.005);
    }
    batchModel(end);
    return [upper,lower];
  }
  const [leftArm,leftForearm]=limb(-1,true),[rightArm,rightForearm]=limb(1,true);
  const [leftLeg,leftShin]=limb(-1,false),[rightLeg,rightShin]=limb(1,false);
  function setExpression(e:JackExpression){
    group.userData.expression=e;
    eyes.scale.y=e==='delight'?.15:e==='angry'?.68:1;
    brows.forEach((b,i)=>b.rotation.z=(i?1:-1)*(e==='angry'?.32:e==='sad'?-.34:0));
    teeth.visible=e==='joy'||e==='delight';
    mouth.scale.y=e==='angry'||e==='sad'?-1:teeth.visible?1.45:1;
  }
  function resetPose(){
    for(const b of [head,leftArm,rightArm,leftForearm,rightForearm,leftLeg,rightLeg,leftShin,rightShin])b.rotation.set(0,0,0);
    leftArm.rotation.z=-.09;rightArm.rotation.z=.09;
    leftForearm.rotation.x=rightForearm.rotation.x=-.1;setExpression('smile');
  }
  function setWalking(phase:number,strength=1){
    const swing=Math.sin(phase)*strength;
    leftLeg.rotation.x=.46*swing;rightLeg.rotation.x=-.46*swing;
    leftShin.rotation.x=Math.max(0,-swing)*.62;rightShin.rotation.x=Math.max(0,swing)*.62;
    leftArm.rotation.set(-.34*swing,0,-.09);rightArm.rotation.set(.34*swing,0,.09);
    leftForearm.rotation.x=-.21-.11*swing;rightForearm.rotation.x=-.21+.11*swing;
  }
  group.scale.setScalar(1.22);
  resetPose();
  return {group,head,leftArm,rightArm,leftForearm,rightForearm,leftLeg,rightLeg,leftShin,rightShin,setExpression,resetPose,setWalking};
}
