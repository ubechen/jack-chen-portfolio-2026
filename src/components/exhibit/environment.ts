import * as THREE from 'three';

/** Instanced neighbourhood with brief, bounded ambient animation bursts. */
export async function buildEnvironment(panorama?: THREE.Texture) {
  const group=new THREE.Group();group.name='Gallery neighbourhood';
  const boxes=new Map<string,THREE.Matrix4[]>(),trees:THREE.Matrix4[]=[],clouds:THREE.Matrix4[]=[];
  const transform=new THREE.Object3D();
  let seed=8128;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  function box(x:number,y:number,z:number,w:number,h:number,d:number,color:string){
    transform.position.set(x,y,z);transform.rotation.set(0,0,0);transform.scale.set(w,h,d);transform.updateMatrix();
    if(!boxes.has(color))boxes.set(color,[]);boxes.get(color)!.push(transform.matrix.clone());
  }
  function canopy(x:number,y:number,z:number,w:number,h:number,d:number){transform.position.set(x,y,z);transform.rotation.set(0,random()*Math.PI,0);transform.scale.set(w,h,d);transform.updateMatrix();trees.push(transform.matrix.clone());}
  function tree(x:number,z:number,size=1){
    box(x,1.4*size,z,.25*size,2.8*size,.25*size,'#847260');
    canopy(x,3.5*size,z,1.25*size,1.55*size,1.25*size);
    canopy(x-.7*size,3*size,z+.25*size,.9*size,1.1*size,.9*size);
    canopy(x+.65*size,3.25*size,z-.3*size,.95*size,1.2*size,.95*size);
  }
  // Ground sits below the gallery floor; the entrance continues into a small plaza.
  box(0,-.15,-15,160,.12,190,'#b5c8a0');
  box(0,-.06,16,18,.12,10,'#e4dfd4');
  for(const side of [-1,1]){
    box(side*10,-.06,-31,3,.1,88,'#e4dfd4');
    box(side*15,-.07,-26,6,.1,98,'#89969e');
    box(side*19,-.04,-26,2,.15,98,'#dedbd2');
    for(let z=-69;z<=17;z+=6)box(side*15,-.008,z,.12,.015,2.2,'#ede6cd');
  }
  box(0,-.07,24,76,.1,6,'#89969e');
  box(0,-.04,28.3,76,.15,2.2,'#dedbd2');
  for(let x=-35;x<=35;x+=6)box(x,-.008,24,2.2,.015,.12,'#ede6cd');
  // Crossings connect opposite sidewalks; bars run across the walking direction.
  for(const x of [0,29])for(let z=21.4;z<27;z+=.9)box(x,.005,z,3.2,.02,.48,'#eae9df');
  for(const side of [-1,1])for(const z of [-5,-29,-53]){
    for(let x=12.4;x<18;x+=.9)box(side*x,.005,z,.48,.02,3.2,'#eae9df');
    box(side*11,-.035,z,2,.06,3.4,'#e4dfd4');
  }
  // Warm, low-rise facades, with windows facing the gallery and street.
  function house(x:number,z:number,w:number,h:number,d:number,tone:string){
    box(x,h/2,z,w,h,d,tone);box(x,h+.15,z,w+.3,.3,d+.3,'#a7b2b8');
    box(x,.18,z,w+.12,.36,d+.12,'#d8d4c9');
    for(let y=1.7;y<h-.7;y+=2.5){
      for(let dx=-w/2+.9;dx<w/2-.6;dx+=1.6){
        // Reserve the ground-floor doorway plus clearance on both sides.
        if(y>2 || Math.abs(dx)>=1.2)box(x+dx,y,z-d/2-.035,.85,1.25,.08,'#adc9d3');
        box(x+dx,y,z+d/2+.035,.85,1.25,.08,'#adc9d3');
      }
      for(let dz=-d/2+.9;dz<d/2-.6;dz+=1.8){
        box(x-w/2-.035,y,z+dz,.08,1.25,1,'#adc9d3');
        box(x+w/2+.035,y,z+dz,.08,1.25,1,'#adc9d3');
      }
    }
    box(x,.95,z-d/2-.05,1.15,1.9,.1,'#7f969f');
  }
  for(const side of [-1,1])for(let i=0;i<8;i++){
    const z=12-i*12,h=4.8+(i%3)*1.5;
    house(side*(25+(i%2)*2),z,8,h,7,['#e8dfcf','#d4dedb','#e4d5c7'][i%3]);
    tree(side*11,z-2,.85+random()*.25);
    tree(side*20,z+4,1+random()*.2);
  }
  for(const x of [-28,-14,0,14,28]){house(x,36,9,5.6+(Math.abs(x)%3),7,'#e3dcd0');tree(x+5.7,31,1);}
  const wheelGeometry=new THREE.CylinderGeometry(.28,.28,.18,20);
  const wheelMaterial=new THREE.MeshStandardMaterial({color:'#3c4850',roughness:.9});
  const wheelMatrices:THREE.Matrix4[]=[];
  function streetWheel(parent:THREE.Object3D,x:number,z:number,alongX:boolean,instance=false){
    const wheel=new THREE.Mesh(wheelGeometry,wheelMaterial);wheel.position.set(x,.28,z);wheel.rotation[alongX?'x':'z']=Math.PI/2;
    if(instance){wheel.updateMatrix();wheelMatrices.push(wheel.matrix.clone());}else parent.add(wheel);
  }
  // Stationary street vehicles; no animation loop or extra dynamic shadows.
  function car(x:number,z:number,color:string,alongX=false){
    box(x,.58,z,alongX?3.5:1.65,.65,alongX?1.65:3.5,color);
    box(x,1.12,z,alongX?1.95:1.45,.65,alongX?1.45:1.95,'#667f8f');
    box(x,1.47,z,alongX?2:1.48,.12,alongX?1.48:2,color);
    for(const side of [-1,1])for(const end of [-1,1])streetWheel(group,x+(alongX?end*1.05:side*.82),z+(alongX?side*.82:end*1.05),alongX,true);
  }
  car(14,8,'#e8ded0');car(-16,-15,'#769aae');car(14,-42,'#b37a64');car(-20,24,'#95aeb6',true);
  const passingCar=new THREE.Group();passingCar.name='Passing street car';
  const carGeometry=new THREE.BoxGeometry(1,1,1);
  const carBody=new THREE.MeshStandardMaterial({color:'#e3be72',roughness:.65}),carWindow=new THREE.MeshStandardMaterial({color:'#667f8f',roughness:.35});
  function carPart(x:number,y:number,z:number,w:number,h:number,d:number,material:THREE.Material){const m=new THREE.Mesh(carGeometry,material);m.position.set(x,y,z);m.scale.set(w,h,d);passingCar.add(m);}
  carPart(0,.58,0,3.5,.65,1.65,carBody);carPart(0,1.12,0,1.95,.65,1.45,carWindow);carPart(0,1.47,0,2,.12,1.48,carBody);
  for(const side of [-1,1])for(const end of [-1,1])streetWheel(passingCar,end*1.05,side*.82,true);
  const streetWheels=new THREE.InstancedMesh(wheelGeometry,wheelMaterial,wheelMatrices.length);streetWheels.name='Round street vehicle wheels';wheelMatrices.forEach((m,i)=>streetWheels.setMatrixAt(i,m));group.add(streetWheels);
  passingCar.position.set(-42,0,25.5);group.add(passingCar);
  const streetBulbs:THREE.MeshStandardMaterial[]=[];
  for(const side of [-1,1])for(const z of [13,-7,-27,-47]){
    box(side*19,2.35,z,.12,4.7,.12,'#a0adb5');box(side*18.65,4.7,z,.8,.1,.25,'#a0adb5');
    box(side*18.35,4.62,z,.5,.06,.3,'#fff1ce');
  }
  const unit=new THREE.BoxGeometry(1,1,1);
  const windowMaterials:THREE.MeshStandardMaterial[]=[];
  for(const [color,matrices]of boxes){
    const material=new THREE.MeshStandardMaterial({color,roughness:.85});
    if(color==='#adc9d3')windowMaterials.push(material);
    if(color==='#fff1ce')streetBulbs.push(material);
    const mesh=new THREE.InstancedMesh(unit,material,matrices.length);matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));mesh.receiveShadow=false;group.add(mesh);
  }
  const foliage=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshStandardMaterial({color:'#819e6f',roughness:1}),trees.length);trees.forEach((m,i)=>foliage.setMatrixAt(i,m));group.add(foliage);

  // Transparent glazing: thin mullions do the framing; the view through stays clear.
  // Small sky reflection probes are precomputed once; glass has no live reflection pass.
  async function reflectionProbe(night:boolean){
    const faces=await Promise.all(Array.from({length:6},async(_,face)=>{
      const canvas=document.createElement('canvas');canvas.width=canvas.height=128;const c=canvas.getContext('2d')!;
      const gradient=c.createLinearGradient(0,0,0,128);gradient.addColorStop(0,night?'#1f3658':'#93c9eb');gradient.addColorStop(.56,night?'#526781':'#e7f4fc');gradient.addColorStop(1,night?'#344458':'#b9c8d1');c.fillStyle=gradient;c.fillRect(0,0,128,128);
      c.fillStyle=night?'#e4c99140':'#ffffff90';c.beginPath();c.ellipse(38+face*7,30,50,13,-.28,0,Math.PI*2);c.fill();const image=new Image();image.src=canvas.toDataURL();await image.decode();return image;
    }));
    const texture=new THREE.CubeTexture(faces);texture.colorSpace=THREE.SRGBColorSpace;texture.needsUpdate=true;return texture;
  }
  const [dayReflection,nightReflection]=await Promise.all([reflectionProbe(false),reflectionProbe(true)]);
  const glassMaterial=new THREE.MeshPhysicalMaterial({color:'#c2dce8',metalness:.12,roughness:.16,envMap:dayReflection,envMapIntensity:.75,transparent:true,opacity:.27,side:THREE.DoubleSide,depthWrite:false,clearcoat:1,clearcoatRoughness:.12});
  for(const side of [-1,1]){
    const wall=new THREE.Mesh(new THREE.PlaneGeometry(88,6.4),glassMaterial);wall.rotation.y=Math.PI/2;wall.position.set(side*8.04,3.3,-33);group.add(wall);
    const roof=new THREE.Mesh(new THREE.PlaneGeometry(Math.hypot(8,1.9),88),glassMaterial);roof.rotation.set(-Math.PI/2,side*Math.atan(1.9/8),0);roof.position.set(side*4,7.65,-33);group.add(roof);
  }
  const entranceClerestory=new THREE.Mesh(new THREE.PlaneGeometry(15.8,1.8),glassMaterial);entranceClerestory.position.set(0,5.65,10.8);group.add(entranceClerestory);
  const gableShape=new THREE.Shape();gableShape.moveTo(-8,6.55);gableShape.lineTo(-8,6.7);gableShape.lineTo(0,8.6);gableShape.lineTo(8,6.7);gableShape.lineTo(8,6.55);gableShape.closePath();
  const entranceGable=new THREE.Mesh(new THREE.ShapeGeometry(gableShape),glassMaterial);entranceGable.position.z=10.8;group.add(entranceGable);
  // Soft sky streaks make the glazing readable even against an almost uniform sky.
  const sheenCanvas=document.createElement('canvas');sheenCanvas.width=256;sheenCanvas.height=128;
  const sheenContext=sheenCanvas.getContext('2d')!,sheenGradient=sheenContext.createLinearGradient(0,0,256,128);
  sheenGradient.addColorStop(0,'#ffffff00');sheenGradient.addColorStop(.32,'#ffffff00');sheenGradient.addColorStop(.46,'#ffffff75');sheenGradient.addColorStop(.54,'#ffffff30');sheenGradient.addColorStop(.72,'#ffffff00');sheenGradient.addColorStop(1,'#ffffff00');
  sheenContext.fillStyle=sheenGradient;sheenContext.fillRect(0,0,256,128);
  const sheenTexture=new THREE.CanvasTexture(sheenCanvas);
  const sheenMaterial=new THREE.MeshBasicMaterial({map:sheenTexture,transparent:true,opacity:.3,side:THREE.DoubleSide,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
  const sheen=new THREE.InstancedMesh(new THREE.PlaneGeometry(Math.hypot(8,1.9)-.08,9.92),sheenMaterial,18);
  let sheenIndex=0;
  for(const side of [-1,1])for(let z=5;z>=-75;z-=10){transform.position.set(side*4,7.64,z);transform.rotation.set(-Math.PI/2,side*Math.atan(1.9/8),0);transform.scale.set(1,1,1);transform.updateMatrix();sheen.setMatrixAt(sheenIndex++,transform.matrix);}
  sheen.name='Soft glazing reflections';group.add(sheen);
  // A gradient skydome gives the transparent roof a real sky, in every direction.
  const skyGeometry=new THREE.SphereGeometry(160,32,16),skyColors=new Float32Array(skyGeometry.attributes.position.count*3);
  skyGeometry.setAttribute('color',new THREE.BufferAttribute(skyColors,3));
  const sky=new THREE.Mesh(skyGeometry,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.BackSide,fog:false,depthWrite:false,toneMapped:false}));sky.renderOrder=-10;group.add(sky);
  const cloudMaterial=new THREE.MeshBasicMaterial({color:'#fbfdff',fog:false});
  for(let i=0;i<18;i++){
    const angle=i/18*Math.PI*2,x=Math.cos(angle)*75,z=Math.sin(angle)*75,y=16+(i%4)*9;
    for(let k=0;k<5;k++){transform.position.set(x+(k-2)*5,y+(k===2?2:0),z);transform.rotation.set(0,0,0);transform.scale.set(6,2.3+(k%2),3.8);transform.updateMatrix();clouds.push(transform.matrix.clone());}
  }
  const cloudMesh=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),cloudMaterial,clouds.length);clouds.forEach((m,i)=>cloudMesh.setMatrixAt(i,m));group.add(cloudMesh);
  const points:number[]=[];for(let i=0;i<700;i++){const a=random()*Math.PI*2,y=.08+random()*.92,r=Math.sqrt(1-y*y);points.push(Math.cos(a)*r*145,y*145,Math.sin(a)*r*145);}
  const starGeometry=new THREE.BufferGeometry();starGeometry.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  const starMaterial=new THREE.PointsMaterial({color:'#eef4ff',size:.35,sizeAttenuation:true,transparent:true,opacity:.85,fog:false,depthWrite:false});
  const stars=new THREE.Points(starGeometry,starMaterial);group.add(stars);
  const moon=new THREE.Mesh(new THREE.SphereGeometry(3,24,16),new THREE.MeshBasicMaterial({color:'#fff2ce',fog:false}));moon.position.set(-24,48,38);group.add(moon);
  function setPhase(night:boolean){
    sheenMaterial.opacity=night?.24:.34;
    glassMaterial.envMap=night?nightReflection:dayReflection;glassMaterial.opacity=night?.34:.27;glassMaterial.envMapIntensity=night?1.1:1.0;glassMaterial.needsUpdate=true;
    const top=new THREE.Color(night?'#071327':'#429cda'),horizon=new THREE.Color(night?'#263952':'#c8e8fa'),color=new THREE.Color();
    for(let i=0;i<skyColors.length/3;i++){const t=THREE.MathUtils.clamp(skyGeometry.attributes.position.getY(i)/130,0,1);color.copy(horizon).lerp(top,night?t:Math.sqrt(t));color.toArray(skyColors,i*3);}
    skyGeometry.attributes.color.needsUpdate=true;cloudMesh.visible=!night;stars.visible=moon.visible=night;
    if(panorama){
      sky.material.vertexColors=night;
      sky.material.map=night?null:panorama;
      sky.material.needsUpdate=true;
      cloudMesh.visible=false;
      foliage.material.color.set('#42634b');
      glassMaterial.opacity=night?.28:.14;
      sheenMaterial.opacity=.1;
    }
    windowMaterials.forEach(m=>{m.color.set(night?'#d8b981':'#adc9d3');m.emissive.set('#ffd295');m.emissiveIntensity=night?.65:0;});
    streetBulbs.forEach(m=>{m.emissive.set('#ffdc9b');m.emissiveIntensity=night?1.5:0;});
  }
  let motionStart:number|null=null,cloudStart=0;
  function beginMotion(now:number){if(motionStart!==null)return;motionStart=now;cloudStart=cloudMesh.rotation.y;}
  function update(now:number,reduced:boolean){
    if(motionStart===null)return false;
    if(reduced){motionStart=null;passingCar.position.x=-42;return false;}
    const t=Math.min(1,(now-motionStart)/9000),ease=t*t*(3-2*t);
    passingCar.position.x=-42+84*ease;cloudMesh.rotation.y=cloudStart+.035*ease;
    if(t===1){motionStart=null;return false;}return true;
  }
  setPhase(false);
  return {group,setPhase,beginMotion,update,dispose(){panorama?.dispose();starGeometry.dispose();starMaterial.dispose();dayReflection.dispose();nightReflection.dispose();}};
}
