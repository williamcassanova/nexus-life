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
for(const [width,height] of [[320,568],[390,844],[844,390],[1280,720]]){
 await cmd('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:true});
 await cmd('Page.navigate',{url:game});await until("!!document.querySelector('#menubtn')");
 await evaluate("localStorage.removeItem('nexus-life-save')");await cmd('Page.reload');
 await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
 const check=async selectors=>{const result=await evaluate(`(()=>{const out=[];for(const sel of ${JSON.stringify(selectors)}){const e=document.querySelector(sel);if(!e)return [sel+' missing'];const r=e.getBoundingClientRect();if(r.width<1||r.height<1||r.left<-.5||r.top<-.5||r.right>innerWidth+.5||r.bottom>innerHeight+.5)out.push(sel+': '+JSON.stringify(r.toJSON()));}return out})()`);assert.deepEqual(result,[],width+'x'+height)};
 await check(['.game-hud','#menubtn','#joystick','#world-actions','#interact']);
 assert.equal(await evaluate("document.querySelector('#worldmenu').classList.contains('hidden')"),true);
 await click('#menubtn');await check(['#worldmenu','#menu-close','#hidehud']);await click('#hidehud');assert.equal(await evaluate("document.querySelector('#world').classList.contains('clean-view')"),true);
 await click('#menubtn');await click('#hidehud');await click('#menubtn');await click('#mapbtn');await check(['#mapPanel','[data-map-close]']);await click('[data-map-close]');
 await click('#menubtn');await click('#phonebtn');await check(['#phone-panel','.phone-nav','#phone-close']);await click('#phone-close');
 await click('#menubtn');await click('#qualitybtn');await check(['.q-card','#q-cancel']);await click('#q-cancel');
 await click('#interact');await until("document.querySelector('#interact')?.textContent.includes('Keluar rumah')");
 await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))");await until("document.querySelector('#interact').textContent.includes('Gunakan komputer')",30000);await evaluate("window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))");await click('#interact');await until("!document.querySelector('#desktop').classList.contains('hidden')");
 await check(['.taskbar','#startbtn','#tasksearch','#homebtn','.systemtray','.window[data-id="Browser"]']);
 await click('#startbtn');await check(['#startmenu','.startsearch','.startfoot']);await click('#startbtn');
 await click('#desktop-icons [data-open="Messages"]');await check(['.window[data-id="Messages"]','.chathead','#chat-form','#chat-text']);
 assert.equal(await evaluate("!/[\\p{Extended_Pictographic}]/u.test(document.querySelector('#desktop').innerText)"),true);
 const src=await evaluate("document.querySelector('#scene3d')?'3d':'2d'");
 console.log('PASS viewport '+width+'x'+height+' world/menu/map/phone/settings/desktop/chat ('+src+')');
}
assert.deepEqual(errors,[]);await evaluate("localStorage.removeItem('nexus-life-save');localStorage.removeItem('nexus-life-ui-test')");await cmd('Emulation.clearDeviceMetricsOverride');ws.close();
