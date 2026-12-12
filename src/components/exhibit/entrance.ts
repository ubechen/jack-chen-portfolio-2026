import * as THREE from 'three';
import { exhibits } from './data';
import { plaque } from './models';
export const entranceFurniture = [{x:-4,z:5.7,yaw:Math.PI/4,w:2.8,d:1.1},{x:2.9,z:5.7,yaw:-Math.PI/4,w:1.65,d:.65}];
export async function buildEntrance() {
  const group=new THREE.Group();group.name='Reception and exhibit directory';
  const rows:THREE.Object3D[]=[];
  const geometry=new THREE.BoxGeometry(1,1,1);
  const materials=new Map<string,THREE.MeshStandardMaterial>();
  function box(parent:THREE.Object3D,x:number,y:number,z:number,w:number,h:number,d:number,color:string){if(!materials.has(color))materials.set(color,new THREE.MeshStandardMaterial({color,roughness:.65}));const mesh=new THREE.Mesh(geometry,materials.get(color));mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;}
  const desk=new THREE.Group();desk.position.set(-4,0,5.7);desk.rotation.y=Math.PI/4;group.add(desk);
  box(desk,0,.52,0,2.6,1.04,.95,'#dfd5c3');box(desk,0,1.08,0,2.8,.12,1.1,'#fcf8ed');
  box(desk,0,.18,.49,2.45,.035,.02,'#efbc56');
  const sign=plaque('WELCOME',1.45);sign.position.set(0,.65,.51);desk.add(sign);
  box(desk,.65,1.35,-.1,.55,.4,.05,'#23394e');box(desk,.65,1.14,-.05,.35,.03,.3,'#53697b');box(desk,-.7,1.18,.15,.55,.08,.35,'#e5b750');
  // The whole reception counter is an accessible information hit target.
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.95,12),new THREE.MeshStandardMaterial({color:'#ac8845',metalness:.6,roughness:.3}));stem.position.set(1.05,1.62,-.25);desk.add(stem);
  const globe=new THREE.Mesh(new THREE.SphereGeometry(.28,24,16),new THREE.MeshStandardMaterial({color:'#fff4ce',emissive:'#ffdc83',emissiveIntensity:.8,roughness:.3}));globe.position.set(1.05,2.18,-.25);desk.add(globe);
  const icon=document.createElement('canvas');icon.width=icon.height=128;const ic=icon.getContext('2d')!;ic.fillStyle='#19334f';ic.font='bold 100px Georgia';ic.textAlign='center';ic.fillText('i',64,100);const iconTexture=new THREE.CanvasTexture(icon);const info=new THREE.Sprite(new THREE.SpriteMaterial({map:iconTexture,depthTest:true}));info.position.copy(globe.position).add(new THREE.Vector3(0,0,.29));info.scale.set(.33,.33,1);desk.add(info);
  const card=plaque('Jack Chen',.65);card.rotation.x=-Math.PI/2;card.position.set(-.35,1.145,.12);desk.add(card);
  const exchange=plaque('LET’S CONNECT',1.1);exchange.position.set(.45,1.38,.2);desk.add(exchange);
  desk.traverse(object=>{object.userData.target='information';});
  const kiosk=new THREE.Group();kiosk.position.set(2.9,0,5.7);kiosk.rotation.y=-Math.PI/4;group.add(kiosk);
  box(kiosk,0,.07,0,1.65,.14,.65,'#dfd5c3');box(kiosk,0,.55,-.18,.44,.96,.35,'#c0cbd0');
  box(kiosk,0,1.75,0,1.5,2.5,.22,'#24394f');box(kiosk,0,1.75,.12,1.39,2.38,.025,'#faf7f0');
  function panel(canvas:HTMLCanvasElement,y:number,h:number){const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;const mesh=new THREE.Mesh(new THREE.PlaneGeometry(1.31,h),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));mesh.position.set(0,y,.14);kiosk.add(mesh);return mesh;}
  const title=document.createElement('canvas');title.width=768;title.height=170;const t=title.getContext('2d')!;t.fillStyle='#faf7f0';t.fillRect(0,0,768,170);t.fillStyle='#ba8425';t.font='500 28px Poppins, sans-serif';t.fillText('EXPLORE THE GALLERY',34,43);t.fillStyle='#1b3049';t.font='bold 56px sans-serif';t.fillText('選一件作品，出發',34,119);panel(title,2.73,.3);
  await Promise.all(exhibits.map(async(exhibit,index)=>{
    const canvas=document.createElement('canvas');canvas.width=768;canvas.height=150;const c=canvas.getContext('2d')!;c.fillStyle='#fff';c.fillRect(0,0,768,150);
    try{const image=new Image();image.src=exhibit.thumbnail;await image.decode();const scale=Math.min(155/image.width,114/image.height);c.drawImage(image,24+(155-image.width*scale)/2,18+(114-image.height*scale)/2,image.width*scale,image.height*scale);}catch{c.fillStyle='#e4dfd4';c.fillRect(24,18,155,114);}
    c.fillStyle='#213750';c.font='600 37px Poppins, sans-serif';const names=['MoldMage','Wifundity AMR','AI PC','Drone System','Angleasy','Wi-Thrive','BabyFlow'];c.fillText(names[index],205,68);c.font='26px sans-serif';c.fillStyle='#65707a';c.fillText('點選前往展台',205,112);c.fillStyle='#bc8626';c.font='44px sans-serif';c.fillText('›',700,90);c.fillStyle='#e2ddd3';c.fillRect(0,148,768,2);
    const mesh=panel(canvas,2.43-index*.275,.255);mesh.userData.target=exhibit.id;mesh.name=`Directory ${exhibit.id}`;rows.push(mesh);
  }));
  kiosk.traverse(object=>{if(!object.userData.target)object.userData.target='directory';});
  return {group,rows,kiosk,desk};
}
