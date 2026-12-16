import * as THREE from 'three';
import { obstacles } from './navigation';

// Bake broad skylight shadows and contact occlusion once, in floor coordinates.
export function limestone(canvas: HTMLCanvasElement, night: boolean) {
  const c = canvas.getContext('2d')!;
  c.save();
  c.scale(canvas.width / 18, canvas.height / 94);
  c.translate(9, 81);
  const wash=c.createLinearGradient(-9,0,9,0);
  wash.addColorStop(0,night?'#777b80':'#aea59a');
  wash.addColorStop(.6,night?'#85898e':'#a09d97');
  wash.addColorStop(1,night?'#737980':'#8a9097');
  c.fillStyle=wash;
  c.fillRect(-9,-81,18,94);
  for(const item of obstacles) {
    c.save();
    c.translate(item.x,item.z);
    c.rotate(-item.yaw);
    c.scale(item.w,item.d);
    const shade=c.createRadialGradient(0,0,.24,0,0,.91);
    shade.addColorStop(0,'#111829da');
    shade.addColorStop(.56,'#15203166');
    shade.addColorStop(1,'#17223700');
    c.fillStyle=shade;
    c.fillRect(-1,-1,2,2);
    c.restore();
  }
  c.restore();
}

// Intersect the reflected eye ray with a simplified glass hall, no second camera.
export function polishedFloor(m: THREE.MeshStandardMaterial) {
  const night = {value:0};
  m.roughness=.43;
  m.onBeforeCompile = shader => {
    shader.uniforms.afterDark=night;
    shader.vertexShader='varying vec3 floorPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nfloorPos=(modelMatrix*vec4(position,1.)).xyz;');
    shader.fragmentShader='varying vec3 floorPos; uniform float afterDark;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 ray=normalize(floorPos-cameraPosition);
      ray.y=max(-ray.y,.025);
      float wall=(8.-sign(ray.x)*floorPos.x)/max(abs(ray.x),.001);
      float roof=7.5/ray.y;
      vec3 hit=floorPos+ray*min(wall,roof);
      float fade=1.-smoothstep(18.,55.,min(wall,roof));
      float glass=smoothstep(.3,3.4,hit.y);
      float lamp=1.-smoothstep(.02,.43,abs(abs(hit.x)-2.65));
      float grain=fract(52.982*fract(dot(floorPos.xz,vec2(67.11,5.837))))-.5;
      outgoingLight*=1.+grain*.028;
      outgoingLight+=fade*(glass*mix(vec3(.12,.17,.23),vec3(.025,.053,.095),afterDark)
        + lamp*smoothstep(-2.,2.,wall-roof)*vec3(.095,.07,.04))*(1.-.75*ray.y);
      #include <opaque_fragment>`);
  };
  return night;
}

// Soft cloud banks on the dome, sampled from a seamless multi-scale noise atlas.
export function skyTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=1024; canvas.height=512;
  const c=canvas.getContext('2d')!;
  let seed=391;
  c.fillStyle='#777';c.fillRect(0,0,1024,512);
  const layer=document.createElement('canvas');
  for(let n=16;n<=512;n*=2){
    layer.width=n;layer.height=n/2;
    const l=layer.getContext('2d')!;
    for(let y=0;y<n/2;y++)for(let x=0;x<n;x++){
      seed=seed*16807%2147483647;
      l.fillStyle='hsl(0 0% '+(seed/2147483647*100)+'%)';
      l.fillRect(x,y,1,1);
    }
    c.globalAlpha=10/n;
    c.drawImage(layer,0,0,1024,512);
  }
  const data=c.getImageData(0,0,1024,512);
  for(let i=0;i<data.data.length;i+=4){
    const x=i/4%1024, y=Math.floor(i/4096);
    const h=Math.max(0,Math.min(1,(256-y)/110));
    const cloud=THREE.MathUtils.smoothstep(data.data[i],125,178)*Math.min(1,x/36,(1023-x)/36,h*6);
    const glow=Math.exp(-((x-700)**2/16000+(y-235)**2/1300));
    data.data[i]=247-205*Math.sqrt(h)+cloud*130+glow*140;
    data.data[i+1]=202-105*h+cloud*72+glow*75;
    data.data[i+2]=169-13*h+cloud*43+glow*26;
  }
  c.putImageData(data,0,0);
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}

// Only change the preview's own batched meshes. The base gallery caches materials.
export function finishProduct(root: THREE.Group) {
  const finishes=new Map<THREE.MeshStandardMaterial,THREE.MeshStandardMaterial>();
  root.traverse(o=>{
    if(!(o instanceof THREE.Mesh)) return;
    const src=o.material;
    if(src instanceof THREE.MeshBasicMaterial && src.map && !src.transparent && o.geometry instanceof THREE.PlaneGeometry) {
      const screen=src.clone();
      screen.onBeforeCompile=shader=>{
        shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
          float glint=1.-smoothstep(.0,.19,abs(vMapUv.x-.33*vMapUv.y-.57));
          outgoingLight+=vec3(.038,.049,.065)*glint;
          #include <opaque_fragment>`);
      };
      o.material=screen;
    }
    if(!(src instanceof THREE.MeshStandardMaterial)||src.map||src.transparent||src.emissive.getHex())return;
    if(!finishes.has(src)){
      const m=src.clone();
      const {r,g,b}=m.color;
      const neutral=Math.max(r,g,b)-Math.min(r,g,b)<.14;
      const metal=neutral && g>.065 && g<.52;
      if(neutral || m.metalness>.1){
        m.roughness=metal?.32:.4;
        m.metalness=metal?.48:.09;
        m.onBeforeCompile=shader=>{
          shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
            vec3 reflected=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
            float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);
            float strip=smoothstep(.76,.96,abs(reflected.x)) * smoothstep(-.32,.42,reflected.y);
            outgoingLight+=vec3(.77,.87,1.)*(strip*.18+rim*.095);
            #include <opaque_fragment>`);
        };
      }
      finishes.set(src,m);
    }
    o.material=finishes.get(src)!;
  });
}

export { buildStudioJack } from './studioJack';
