import assert from 'node:assert/strict';
import {blocked,slide,safePosition,obstaclesFor,routeTo} from '../movement.mjs';
const b={minX:0,maxX:500,minY:0,maxY:500},walls=[{x:200,y:200,w:60,h:60}];
assert.equal(blocked({x:200,y:200},walls),true);
assert.equal(blocked({x:150,y:150},walls),false);
assert.equal(blocked({x:164,y:200},walls),true);
assert.equal(slide({x:100,y:200},200,0,walls,b).x,160);
assert.ok(Math.abs(slide({x:160,y:200},20,50,walls,b).y-250)<.001);
assert.equal(slide({x:20,y:20},-200,-200,walls,b).x,0);
assert.equal(blocked(safePosition({x:200,y:200},walls,b),walls),false);
assert.equal(obstaclesFor([{id:'park'},{id:'house'}],false).length,1);
console.log('PASS: 8 collision and movement assertions');

const path=routeTo({x:100,y:200},{x:300,y:200},walls,b);assert.ok(path.length>0);assert.ok(path.every(p=>!blocked(p,walls)));assert.ok(path.some(p=>p.y!==200));console.log('PASS 3 pathfinding assertions');
