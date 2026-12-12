/** Only 3D resolution is reduced; HTML text and controls stay at native resolution. */
export function nextRenderScale(current:number,frameTimes:readonly number[]):number {
 if(frameTimes.length<8)return current;
 const average=frameTimes.reduce((total,ms)=>total+ms,0)/frameTimes.length;
 if(average<=25)return current;
 return current>.8?.8:current>.65?.65:current;
}
