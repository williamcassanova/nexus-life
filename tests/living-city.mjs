import assert from 'node:assert/strict';
import {initSociety} from '../society.mjs';
import {initAutonomy} from '../autonomy.mjs';
import {initMinds} from '../minds.mjs';
import {buyLot,buildLot,regionalBuildings} from '../regions.mjs';
import {workplace,scheduleAgent,updateOccupancy,indoorCast,constructionSites,cityTraffic} from '../living-city.mjs';
const s={day:1,hour:9,cash:100000},pop=initSociety(s).people;initMinds(s);initAutonomy(s);
const n=pop.find(n=>n.id==='npc1');s.autonomy.profiles[n.id].city='nexus';n.mind.activity='Bekerja';const shop={id:'shop',x:760,y:250,w:120,h:90,kind:'shop',action:'shop'},points=[shop];
assert.equal(workplace(s,n,points),shop);const agent={id:n.id,name:n.name,path:[]};const target=scheduleAgent(s,n,agent,points);Object.assign(agent,target);updateOccupancy(agent,12,points);assert.equal(agent.inside,null);updateOccupancy(agent,14,points);assert.equal(agent.inside,'shop');assert.ok(indoorCast(s,shop,[agent]).some(x=>x.id===n.id));assert.equal(scheduleAgent(s,n,agent,points),null);assert.equal(agent.inside,'shop');n.mind.activity='Istirahat';scheduleAgent(s,n,agent,[{id:'res1',kind:'home',x:200,y:200,w:100,h:80}]);assert.equal(agent.inside,null);assert.equal(indoorCast(s,null,[]).length,0);
assert.ok(buyLot(s,'h1'));assert.ok(buildLot(s,'h1','warehouse'));assert.equal(constructionSites(s).length,1);assert.equal(constructionSites(s)[0].stage,1);s.hour=22;assert.equal(constructionSites(s)[0].stage,2);s.day=2;assert.equal(constructionSites(s).length,0);assert.equal(regionalBuildings(s).length,1);
for(let t=0;t<10000;t+=37){const cars=cityTraffic(t);assert.equal(cars.length,8);assert.ok(cars.every(c=>Number.isFinite(c.yaw)&&c.x>0&&c.x<6400&&c.y>0&&c.y<1960));}
assert.ok(Array.from({length:100},(_,i)=>cityTraffic(i*100)).flat().some(c=>c.stopped));console.log('PASS living city: occupancy, indoor cast, construction and traffic routes');
