import assert from 'node:assert/strict';
const endpoint=process.env.CDP_URL||'http://127.0.0.1:9337';
const game=process.env.GAME_URL||'http://127.0.0.1:5173';
const tabs=await (await fetch(endpoint+'/json')).json();
const tab=tabs.find(t=>t.type==='page');
const ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise(r=>ws.addEventListener('open',r,{once:true}));let seq=0;const pending=new Map(),errors=[];ws.addEventListener('message',e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const [resolve,reject]=pending.get(m.id);pending.delete(m.id);m.error?reject(Error(m.error.message)):resolve(m.result)}if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+' '+(m.params.exceptionDetails.exception?.description||''))});
const cmd=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,[resolve,reject]);ws.send(JSON.stringify({id,method,params}))});
const wait=ms=>new Promise(r=>setTimeout(r,ms));async function evaluate(expression){const r=await cmd('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value}
async function until(expression,timeout=15000){const start=Date.now();while(Date.now()-start<timeout){if(await evaluate(expression))return;await wait(250)}throw Error('Timeout: '+expression)}
async function click(sel){await until(`!!document.querySelector(${JSON.stringify(sel)})`);await evaluate(`document.querySelector(${JSON.stringify(sel)}).click()`)}

await cmd('Runtime.enable');await cmd('Page.enable');
await cmd('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
await cmd('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:2});
async function tap(sel){await until(`!!document.querySelector(${JSON.stringify(sel)})`);const p=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});e.scrollIntoView({block:'nearest',inline:'nearest'});const r=e.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;return{x,y,hit:e.contains(document.elementFromPoint(x,y)),actual:document.elementFromPoint(x,y)?.outerHTML.slice(0,150)}})()`);assert.ok(p.hit,sel+' obstructed: '+JSON.stringify(p));await cmd('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:p.x,y:p.y}]});await cmd('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await wait(100)}
async function reloadWithSave(save){const source=save===null?"localStorage.removeItem('nexus-life-save')":"localStorage.setItem('nexus-life-save',"+JSON.stringify(JSON.stringify(save))+")";const {identifier}=await cmd('Page.addScriptToEvaluateOnNewDocument',{source});await cmd('Page.reload');await until("!!document.querySelector('#interact')");await cmd('Page.removeScriptToEvaluateOnNewDocument',{identifier})}
await cmd('Page.navigate',{url:game});await until("!!document.querySelector('#interact')");
await reloadWithSave(null);await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
await until("!!localStorage.getItem('nexus-life-save')");
const seeded=await evaluate("(()=>{const s=JSON.parse(localStorage.getItem('nexus-life-save'));s.cash=1000000;s.owned.push('Design Pro','Video Studio','Code Studio','Business Suite','AI Lab');s.preferences.quality='canvas';return s})()");
await reloadWithSave(seeded);await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
await tap('#interact');await until("document.querySelector('#interact').textContent.includes('Keluar rumah')");
await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))");await until("document.querySelector('#interact').textContent.includes('Gunakan komputer')",30000);await evaluate("window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))");await tap('#interact');await until("!document.querySelector('#desktop').classList.contains('hidden')");



async function launch(id){await tap('#startbtn');await tap('#startmenu [data-open='+JSON.stringify(id)+']');await until(`document.querySelector(${JSON.stringify('.window[data-id='+JSON.stringify(id)+']')})?.classList.contains('foreground-window')`)}


await launch('Career Center');
const v=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).career.vacancies.find(v=>v.track==='admin')");
assert.ok(v);
await tap('#body-Career-Center [data-act="apply:'+v.id+'"]');await tap('#body-Career-Center [data-act="answer:0"]');await tap('#body-Career-Center [data-act="answer:1"]');
assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).career.employment.track"),'admin');assert.equal(await evaluate("document.querySelectorAll('#body-Career-Center [data-act^=shift]').length"),0);
console.log('PASS application, interview, employment and workplace requirement');
await tap('#body-Career-Center [data-tab=training]');await tap('#body-Career-Center [data-act="course:admin"]');await tap('#body-Career-Center [data-act=study]');await tap('#body-Career-Center [data-act="finish-course:0"]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).career.skills.admin"),20);console.log('PASS virtual academy');
const saved=await evaluate("(()=>{const s=JSON.parse(localStorage.getItem('nexus-life-save'));s.position={x:1860,y:1308};s.hour=9;s.minute=0;return s})()");
await reloadWithSave(saved);await until("document.querySelector('#interact')?.textContent.includes('Nexus Business Center')");
await tap('#interact');await until("document.querySelector('#interact').textContent.includes('Keluar rumah')");
await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))");await until("document.querySelector('#interact').textContent.includes('Gunakan layanan')",30000);await evaluate("window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))");await tap('#interact');
await until("document.querySelector('#body-Career-Center')?.textContent.includes('Tugas shift')");
const cash=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).cash");const day=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).day");await tap('#body-Career-Center [data-act="shift:'+day%2+'"]');
assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).cash"),cash+v.pay);
assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).career.employment.shifts"),1);
assert.equal(await evaluate("document.querySelectorAll('#body-Career-Center [data-act^=shift]').length"),0);console.log('PASS physical office shift and salary');
assert.deepEqual(errors,[]);await evaluate("localStorage.removeItem('nexus-life-save')");await cmd('Emulation.clearDeviceMetricsOverride');await cmd('Emulation.setTouchEmulationEnabled',{enabled:false});ws.close();
