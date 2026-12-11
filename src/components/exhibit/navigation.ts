import { entranceFurniture } from './entrance';
import type { ExhibitId } from './data';
export type Point = {x:number;z:number};
export const layout:Record<ExhibitId,{x:number;z:number;yaw:number;w:number;d:number}>={
 'moldmage':{x:-4.2,z:0,yaw:Math.PI/4,w:4.4,d:1.6},
 'amr-robot':{x:4.2,z:-1,yaw:-Math.PI/4,w:3.9,d:2.6},
 'ai-pc':{x:-4.2,z:-7,yaw:Math.PI/4,w:3.8,d:2.5},
 drone:{x:4.2,z:-8,yaw:-Math.PI/4,w:3,d:2.1},
 angleasy:{x:-4.2,z:-14,yaw:Math.PI/4,w:3,d:2.1},
 'esg-board-game':{x:4.2,z:-15,yaw:-Math.PI/4,w:3.8,d:2.6},
 babyflow:{x:-4.2,z:-22,yaw:Math.PI/4,w:3.2,d:2.4},
};
export const loungeLayout={x:4.1,z:-23,yaw:-Math.PI/4,w:5.9,d:4.8};
export const walkingBounds={minX:-6.35,maxX:6.35,minZ:-28.2,maxZ:10};
// The physical mold sits on a side table beside the main screen.
const moldSide={x:layout.moldmage.x+2.65*Math.cos(layout.moldmage.yaw)+.25*Math.sin(layout.moldmage.yaw),z:layout.moldmage.z-2.65*Math.sin(layout.moldmage.yaw)+.25*Math.cos(layout.moldmage.yaw),yaw:layout.moldmage.yaw,w:1.25,d:1.25};
export const obstacles=[...Object.values(layout),moldSide,loungeLayout,...entranceFurniture];
export function walkable(p:Point,radius=.42){
 if(p.x < walkingBounds.minX || p.x > walkingBounds.maxX || p.z < walkingBounds.minZ || p.z > walkingBounds.maxZ)return false;
 return obstacles.every(b=>{const dx=p.x-b.x,dz=p.z-b.z;const x=dx*Math.cos(b.yaw)-dz*Math.sin(b.yaw),z=dx*Math.sin(b.yaw)+dz*Math.cos(b.yaw);return Math.abs(x)>b.w/2+radius||Math.abs(z)>b.d/2+radius;});
}
export function clearSegment(a:Point,b:Point,radius=.42){const steps=Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/.12);for(let i=0;i<=steps;i++){const t=steps?i/steps:0;if(!walkable({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t},radius))return false;}return true;}
/** Grid A* with visibility simplification: every retained segment stays outside display footprints. */
export function walkingPath(start:Point,end:Point):Point[]{
 if(clearSegment(start,end))return [start,end];
 const cell=.4;const nodes:Point[]=[];const nx=32,nz=96;
 for(let z=0;z<nz;z++)for(let x=0;x<nx;x++)nodes.push({x:-6.2+x*cell,z:-28+z*cell});
 const nearest=(p:Point)=>{let best=-1,dist=Infinity;nodes.forEach((n,i)=>{const d=Math.hypot(n.x-p.x,n.z-p.z);if(d<dist&&walkable(n)&&clearSegment(p,n)){best=i;dist=d;}});return best;};
 const s=nearest(start),goal=nearest(end);if(s<0||goal<0)throw new Error('No safe exhibit approach');
 const open=new Set([s]),cost=new Map([[s,0]]),from=new Map<number,number>();
 const heuristic=(i:number)=>Math.hypot(nodes[i].x-end.x,nodes[i].z-end.z);
 while(open.size){let current=-1,best=Infinity;for(const i of open){const score=cost.get(i)!+heuristic(i);if(score<best){current=i;best=score;}}
  if(current===goal){const path:Point[]=[end];let i=goal;while(i!==s){path.unshift(nodes[i]);i=from.get(i)!;}path.unshift(start);const simple:Point[]=[path[0]];let at=0;while(at<path.length-1){let next=path.length-1;while(next>at+1&&!clearSegment(path[at],path[next]))next--;simple.push(path[next]);at=next;}return simple;}
  open.delete(current);const x=current%nx,z=Math.floor(current/nx);
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const xx=x+dx,zz=z+dz;if(xx<0||xx>=nx||zz<0||zz>=nz)continue;const n=zz*nx+xx;if(!clearSegment(nodes[current],nodes[n]))continue;const c=cost.get(current)!+Math.hypot(dx,dz)*cell;if(c<(cost.get(n)??Infinity)){cost.set(n,c);from.set(n,current);open.add(n);}}
 }
 throw new Error('Exhibit route is blocked');
}
export function slideMove(position:Point,dx:number,dz:number):Point{
 let p={...position};const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.1));for(let i=0;i<count;i++){const next={x:p.x+dx/count,z:p.z+dz/count};if(walkable(next))p=next;else{if(walkable({x:next.x,z:p.z}))p.x=next.x;if(walkable({x:p.x,z:next.z}))p.z=next.z;}}return p;
}
