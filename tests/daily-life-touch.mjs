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

await cmd('Page.navigate',{url:game});await until("!!document.querySelector('#interact')");await reloadWithSave(null);await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
await until("!!localStorage.getItem('nexus-life-save')");
let seed=await evaluate("(()=>{const s=JSON.parse(localStorage.getItem('nexus-life-save'));s.cash=300000;s.preferences.quality='canvas';s.personal.inventory.rice=2;s.personal.inventory.vegetable=2;return s})()");
await reloadWithSave(seed);await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
await tap('#menubtn');await tap('#phonebtn');await tap('#phone-panel [data-tab=life]');await tap('#phone-panel [data-do="theme:sage"]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).personal.life.themes.house"),'sage');await tap('#phone-close');
await tap('#interact');await until("document.querySelector('#interact').textContent.includes('Keluar rumah')");
await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'a'}))");await wait(1000);await evaluate("window.dispatchEvent(new KeyboardEvent('keyup',{key:'a'}))");
// Tap the kitchen approach in the Canvas room, with the same coordinate conversion as the game.
await evaluate("(()=>{const k=Math.min(innerWidth/560,innerHeight/400);document.querySelector('#scene').dispatchEvent(new PointerEvent('pointerdown',{clientX:(innerWidth-560*k)/2+260*k,clientY:(innerHeight-400*k)/2+100*k,bubbles:true}))})()");
await until("document.querySelector('#interact').textContent.includes('Gunakan dapur')",30000);
await tap('#interact');await tap('#travel-panel [data-cook=ricebowl]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).personal.inventory.meal"),4);await tap('#life-close');console.log('PASS kitchen cooking and home theme touch');
seed=await evaluate("(()=>{const s=JSON.parse(localStorage.getItem('nexus-life-save'));s.position={x:1810,y:443};return s})()");await reloadWithSave(seed);await until("document.querySelector('#interact')?.textContent.includes('Minimarket')");await tap('#interact');await until("document.querySelector('#interact').textContent.includes('Keluar rumah')");
await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))");await until("document.querySelector('#interact').textContent.includes('Gunakan layanan')",30000);await evaluate("window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))");await tap('#interact');const cash=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).cash");await tap('#travel-panel [data-buy=rice]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).cash"),cash-1200);await tap('#life-close');console.log('PASS direct retail purchase');
await tap('#menubtn');await tap('#phonebtn');await tap('#phone-panel [data-tab=house]');await tap('#phone-panel [data-do="homebuy:hill-home"]');await tap('#phone-panel [data-do="move:hill-home"]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).personal.home"),'hill-home');await tap('#phone-close');console.log('PASS purchase and select intercity home');
assert.deepEqual(errors,[]);await evaluate("localStorage.removeItem('nexus-life-save')");await cmd('Emulation.clearDeviceMetricsOverride');await cmd('Emulation.setTouchEmulationEnabled',{enabled:false});ws.close();
