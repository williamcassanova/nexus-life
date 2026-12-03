import {serviceFurniture,serviceKind} from './visual.mjs';
export const PLAYER_RADIUS=10;
export const furniture=[{x:260,y:45,w:100,h:40},{x:124,y:92,w:116,h:72},{x:392,y:56,w:120,h:50},{x:392,y:112,w:28,h:35},{x:92,y:264,w:120,h:52},{x:192,y:288,w:50,h:34},{x:512,y:26,w:26,h:44},{x:44,y:356,w:24,h:24}];
export const obstaclesFor=(points,indoors,venue=null)=>indoors?(venue?serviceFurniture[serviceKind(venue.action)]:furniture):points.filter(p=>p.id!=='park'&&p.kind!=='field');
export function blocked(p,obstacles,radius=PLAYER_RADIUS){return obstacles.some(o=>{const x=Math.max(o.x-o.w/2,Math.min(p.x,o.x+o.w/2)),y=Math.max(o.y-o.h/2,Math.min(p.y,o.y+o.h/2));return (p.x-x)**2+(p.y-y)**2<radius**2})}
export function slide(from,dx,dy,obstacles,bounds,radius=PLAYER_RADIUS){const clamp=p=>({x:Math.max(bounds.minX,Math.min(bounds.maxX,p.x)),y:Math.max(bounds.minY,Math.min(bounds.maxY,p.y))});let p=clamp(from);const steps=Math.max(1,Math.ceil(Math.hypot(dx,dy)/5));for(let i=0;i<steps;i++){const a=clamp({x:p.x+dx/steps,y:p.y});if(!blocked(a,obstacles,radius))p=a;const b=clamp({x:p.x,y:p.y+dy/steps});if(!blocked(b,obstacles,radius))p=b}return p}
export function safePosition(pos,obstacles,bounds){if(!blocked(pos,obstacles))return pos;for(let r=15;r<=240;r+=15)for(let a=0;a<16;a++){const p={x:pos.x+Math.cos(a*Math.PI/8)*r,y:pos.y+Math.sin(a*Math.PI/8)*r};if(p.x>=bounds.minX&&p.x<=bounds.maxX&&p.y>=bounds.minY&&p.y<=bounds.maxY&&!blocked(p,obstacles))return p}return pos}
// Grid-based route search; only invoked when a destination is selected.
export function routeTo(start,goal,obstacles,bounds,cell=25){
const cols=Math.floor((bounds.maxX-bounds.minX)/cell)+1,rows=Math.floor((bounds.maxY-bounds.minY)/cell)+1;
const point=i=>({x:bounds.minX+(i%cols)*cell,y:bounds.minY+Math.floor(i/cols)*cell});
const nearest=p=>{let best=-1,d=Infinity;const x=Math.round((p.x-bounds.minX)/cell),y=Math.round((p.y-bounds.minY)/cell);for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const a=x+dx,b=y+dy;if(a<0||a>=cols||b<0||b>=rows)continue;const i=b*cols+a,q=point(i),r=Math.hypot(q.x-p.x,q.y-p.y);if(r<d&&!blocked(q,obstacles)){d=r;best=i}}return best};
const a=nearest(start),b=nearest(goal);if(a<0||b<0)return [];
const prev=new Int32Array(cols*rows).fill(-1),queue=new Int32Array(cols*rows);prev[a]=a;let head=0,tail=1;queue[0]=a;
while(head<tail&&prev[b]<0){const i=queue[head++],x=i%cols,y=Math.floor(i/cols);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=cols||ny>=rows)continue;const j=ny*cols+nx;if(prev[j]>=0||blocked(point(j),obstacles))continue;const p=point(i),q=point(j);if(blocked({x:(p.x+q.x)/2,y:(p.y+q.y)/2},obstacles))continue;prev[j]=i;queue[tail++]=j}}
if(prev[b]<0)return [];const path=[];for(let i=b;i!==a;i=prev[i])path.push(point(i));path.reverse();path.unshift(point(a));return path;
}
