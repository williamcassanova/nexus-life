import assert from 'node:assert/strict';
import {createNavigation,advanceAgent} from '../navigation.mjs';
import {blocked} from '../movement.mjs';
import {WORLD,expansion} from '../geography.mjs';
import {regionalSites} from '../regions.mjs';
const b={minX:0,maxX:500,minY:0,maxY:500},o=[{x:250,y:250,w:60,h:200}],nav=createNavigation(o,b);
assert.equal(nav.clear({x:100,y:250},{x:400,y:250}),false);
const p=nav.route({x:100,y:250},{x:400,y:250});assert.ok(p.length>=2&&p.length<20);assert.deepEqual(p.at(-1),{x:400,y:250});let prev={x:100,y:250};for(const q of p){assert.ok(nav.clear(prev,q));prev=q}
const a={x:100,y:250,path:p.slice()};for(let i=0;i<1000&&a.path.length;i++){advanceAgent(a,nav,4);assert.ok(!blocked(a,o))}assert.ok(Math.hypot(a.x-400,a.y-250)<3);assert.equal(a.path.length,0);
const big=createNavigation([...expansion,...regionalSites].filter(p=>p.kind!=='field'),WORLD);
const t=performance.now(),long=big.route({x:440,y:420},{x:5100,y:915});assert.ok(long.length);assert.deepEqual(long.at(-1),{x:5100,y:915});assert.ok(big.gridSize<25000);
let last={x:440,y:420};for(const q of long){assert.ok(big.clear(last,q));last=q}console.log('PASS navigation: collision-safe route, NPC arrival and cross-city path; '+Math.round(performance.now()-t)+' ms route on test device');
