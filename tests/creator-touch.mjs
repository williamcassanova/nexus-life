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

await launch('Video Studio');await tap('#body-Video-Studio [data-act=new]');
await tap('#video-add');assert.equal(await evaluate("document.querySelectorAll('#video-clips .clip-editor').length"),4);
await evaluate("(()=>{const e=document.querySelector('#video-clips [data-clip=\x220\x22] [data-field=title]');e.value='Intro uji';e.dispatchEvent(new Event('input',{bubbles:true}))})()");
await tap('#video-play');await wait(350);assert.ok(await evaluate("Number(document.querySelector('#video-seek').value)>0"));
await tap('#video-play');await tap('#body-Video-Studio #studio-form [type=submit]');
const vid=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).workspace.files.find(f=>f.app==='Video Studio')");assert.equal(vid.timeline.length,4);assert.equal(vid.timeline[0].title,'Intro uji');console.log('PASS timeline create, play and save');
await launch('Design Pro');await tap('#body-Design-Pro [data-act=new]');
await evaluate("(()=>{const e=document.querySelector('#body-Design-Pro [name=textX]');e.value=70;e.dispatchEvent(new Event('input',{bubbles:true}))})()");
assert.equal(await evaluate("document.querySelector('#design-preview .poster-copy').style.left"),'70%');await tap('#body-Design-Pro #studio-form [type=submit]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).workspace.files.find(f=>f.app==='Design Pro').design.position.textX"),70);console.log('PASS poster positioning and save');
await launch('Code Studio');await tap('#body-Code-Studio [data-act=new]');await evaluate("document.querySelector('#file-content').value='<h1 class=card>Uji</h1><script>alert(1)</script>';document.querySelector('#file-css').value='.card{color:blue;padding:8px;background-image:url(https://example.com/test)}'");await tap('#body-Code-Studio [data-act=preview]');assert.ok(await evaluate("(()=>{const f=document.querySelector('#html-preview');return f.hasAttribute('sandbox')&&f.srcdoc.includes('.card{color:blue;padding:8px}')&&!f.srcdoc.includes('<script')&&!f.srcdoc.includes('example.com')})()"));await tap('#body-Code-Studio #studio-form [type=submit]');console.log('PASS sandbox HTML and CSS preview');
await launch('Files');await evaluate("document.querySelector('#file-query').value='Video'");await tap('#file-search [type=submit]');const fileButton=await evaluate("document.querySelector('#body-Files [data-act^=select]').dataset.act");await tap('#body-Files [data-act='+JSON.stringify(fileButton)+']');await tap('#body-Files [data-act=duplicate]');assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).workspace.files.filter(f=>f.app==='Video Studio').length"),2);console.log('PASS file search and duplicate');
await launch('ViewTube');await evaluate(`document.querySelector('#post-title').value='Video uji';document.querySelector('#post-project').value=${JSON.stringify(String(vid.id))}`);await tap('#creator-form [type=submit]');const post=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).web.posts[0]");assert.equal(post.project,vid.name);assert.ok(post.quality>0);assert.equal(post.thumbnail.title,'Intro uji');assert.ok(await evaluate("document.querySelector('#body-ViewTube .post-preview').textContent.includes('Intro uji')"));console.log('PASS virtual project publishing and quality score');
assert.deepEqual(errors,[]);await evaluate("localStorage.removeItem('nexus-life-save')");await cmd('Emulation.clearDeviceMetricsOverride');await cmd('Emulation.setTouchEmulationEnabled',{enabled:false});ws.close();
