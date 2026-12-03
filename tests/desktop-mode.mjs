import assert from 'node:assert/strict';
import fs from 'node:fs';
import {migrateDesktop,groups,canWork,useEnergy} from '../desktop-mode.mjs';
import {hasIcon,icon} from '../icons.js';
import {beginTask,submitTask} from '../computer.mjs';
import {initCareer,dailyCareer,applyCareer,interview,workShift,shiftQuestion} from '../career.mjs';
const s={day:1,hour:23,minute:0,cash:20000,energy:0,owned:['Browser','Files'],personal:{orders:[{paid:2000},{paid:1000}]},jobs:0,rep:0};
migrateDesktop(s);assert.equal(s.cash,23000);assert.equal(s.personal.orders.length,0);migrateDesktop(s);assert.equal(s.cash,23000);s.energy=0;assert.ok(canWork(s,100));useEnergy(s,100);assert.equal(s.energy,0);
const jobs=[{name:'Survei',energy:6,pay:1700}];assert.ok(beginTask(s,jobs,0));assert.equal(submitTask(s,jobs,0).pay,1700);assert.equal(s.energy,0);
const c=initCareer(s);dailyCareer(s);assert.ok(applyCareer(s,c.vacancies.find(v=>v.track==='admin').id));interview(s,0);assert.ok(interview(s,1).hired);assert.ok(workShift(s,null,shiftQuestion(s).correct));assert.equal(workShift(s,null,shiftQuestion(s).correct),false);assert.equal(s.energy,0);
const ids=Object.values(groups).flat();assert.equal(new Set(ids).size,ids.length);for(const id of [...ids,'apps','calendar','start','search','desktop','close','maximize','minus']){assert.ok(hasIcon(id),id+' missing dedicated icon');assert.ok(icon(id).includes('<svg'))}
const src=fs.readFileSync('src.js','utf8');assert.ok(!src.includes('world3d.js'));assert.ok(!src.includes('id="world"'));assert.ok(!src.includes('requestAnimationFrame'));assert.ok(!src.includes('advancePersonal(state)'));console.log('PASS desktop migration, no energy limits, remote shift and '+ids.length+' dedicated application icons');
