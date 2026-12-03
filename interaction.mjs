export const spots={chair:{x:392,y:112},bed:{x:124,y:92},parcel:{x:490,y:300},exit:{x:435,y:370}};
const smooth=t=>t*t*(3-2*t);
export function progress(start,now,duration){return smooth(Math.max(0,Math.min(1,(now-start)/duration)))}
export function poseAt(kind,t){t=Math.max(0,Math.min(1,t));const wave=Math.sin(t*Math.PI);if(kind==='sit')return{height:.66-.16*t,tilt:0,leg:-1.35*t,knee:1.35*t,arm:-.55*t,elbow:-.9*t,reach:0};if(kind==='sleep')return{height:.66+.16*t,tilt:-Math.PI/2*t,leg:0,knee:0,arm:-.15*t,elbow:0,reach:0};if(kind==='parcel')return{height:.66-.17*wave,tilt:.35*wave,leg:-.35*wave,knee:.65*wave,arm:-.85*wave,elbow:-.35*wave,reach:wave};if(kind==='door')return{height:.66,tilt:0,leg:0,knee:0,arm:-.8*wave,elbow:-.5*wave,reach:wave};if(kind==='board')return poseAt('sit',t);if(kind==='unboard')return poseAt('stand',t);if(kind==='stand')return poseAt('sit',1-t);return{height:.66,tilt:0,leg:0,knee:0,arm:0,elbow:0,reach:0}}
export function readyParcels(personal,now){return personal.orders.filter(o=>o.home===personal.home&&o.ready<=now)}
export function nearestSpot(pos,spot,radius){return Math.hypot(pos.x-spot.x,pos.y-spot.y)<radius}
