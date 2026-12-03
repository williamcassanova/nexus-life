import assert from 'node:assert/strict';
import {seeded,surfaces,gait,serviceKind,serviceFurniture} from '../visual.mjs';
import {obstaclesFor} from '../movement.mjs';
const a=seeded(42),b=seeded(42);for(let i=0;i<10;i++)assert.equal(a(),b());
assert.equal(Object.keys(surfaces).length,5);assert.equal(serviceKind('market'),'retail');assert.equal(serviceKind('food'),'cafe');assert.equal(serviceKind('bank'),'office');assert.equal(serviceKind('industry'),'business');assert.equal(obstaclesFor([],true,{action:'market'}),serviceFurniture.retail);assert.equal(obstaclesFor([],true,{action:'food'}),serviceFurniture.cafe);assert.ok(Math.abs(gait(Math.PI/2,true).hip)>Math.abs(gait(Math.PI/2).hip));assert.ok(gait(Math.PI).knee>0);assert.ok(Object.values(gait(1)).every(Number.isFinite));console.log('PASS 20 visual and interior assertions');
