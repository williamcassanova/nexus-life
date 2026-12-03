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
await cmd('Page.navigate',{url:game});await until("!!document.querySelector('#interact')");
await evaluate("localStorage.removeItem('nexus-life-save')");await cmd('Page.reload');await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
await until("!!localStorage.getItem('nexus-life-save')");await evaluate("(()=>{const s=JSON.parse(localStorage.getItem('nexus-life-save'));s.cash=1000000;s.owned.push('Design Pro','Video Studio','Code Studio','Business Suite','AI Lab');s.preferences.quality='canvas';localStorage.setItem('nexus-life-save',JSON.stringify(s))})()");
await cmd('Page.reload');await until("document.querySelector('#interact')?.textContent.includes('Masuk rumah')");
await tap('#interact');await until("document.querySelector('#interact').textContent.includes('Keluar rumah')");
await evaluate("window.dispatchEvent(new KeyboardEvent('keydown',{key:'w'}))");await until("document.querySelector('#interact').textContent.includes('Gunakan komputer')",30000);await evaluate("window.dispatchEvent(new KeyboardEvent('keyup',{key:'w'}))");await tap('#interact');await until("!document.querySelector('#desktop').classList.contains('hidden')");


async function launch(id){await tap('#startbtn');await tap('#startmenu [data-open='+JSON.stringify(id)+']');await until(`document.querySelector(${JSON.stringify('.window[data-id='+JSON.stringify(id)+']')})?.classList.contains('foreground-window')`)}
await launch('Digital Career');await until("document.querySelector('#body-Digital-Career').textContent.includes('Kontrak freelancer')");
const contract=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).digital.contracts[0]");
await tap('#body-Digital-Career [data-act="accept-contract:'+contract.id+'"]');
await tap('#body-Digital-Career [data-act="app:'+contract.app+'"]');
const body='#body-'+contract.app.replaceAll(' ','-');
await tap(body+' [data-act=new]');
await evaluate(`(()=>{const el=document.querySelector(${JSON.stringify(body)});const title=el.querySelector('[name=title]');if(title){title.value='Poster kontrak profesional';el.querySelector('[name=subtitle]').value='Informasi produk untuk pelanggan'}else el.querySelector('#file-content').value='Dokumen hasil pekerjaan dengan informasi yang lengkap.'})()`);
await tap(body+' #studio-form button[type=submit]');
await launch('Digital Career');
const file=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).workspace.files.at(-1).id");
await evaluate(`document.querySelector('#delivery-${contract.id}').value=${JSON.stringify(String(file))}`);
const balance=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).cash");
await tap('#body-Digital-Career [data-act="deliver:'+contract.id+'"]');
assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).cash"),balance+contract.pay);
console.log('PASS virtual contract delivery and payment');
await tap('#body-Digital-Career [data-tab=products]');
await evaluate(`document.querySelector('#product-file').value=${JSON.stringify(String(file))};document.querySelector('#product-name').value='Template test'`);
await tap('#digital-product button[type=submit]');
assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).digital.products.length"),1);
await tap('#body-Digital-Career [data-tab=sponsors]');assert.ok(await evaluate("document.querySelector('#body-Digital-Career').textContent.includes('Peringkat kreator')"));
await tap('#body-Digital-Career [data-tab=reviews]');assert.ok(await evaluate("document.querySelector('#body-Digital-Career').textContent.includes('Kontrak')"));
await tap('#body-Digital-Career [data-tab=startup]');assert.ok(await evaluate("!!document.querySelector('#digital-startup')"));
console.log('PASS mobile digital career navigation, product and reviews');
assert.deepEqual(errors,[]);await evaluate("localStorage.removeItem('nexus-life-save')");await cmd('Emulation.clearDeviceMetricsOverride');await cmd('Emulation.setTouchEmulationEnabled',{enabled:false});ws.close();
