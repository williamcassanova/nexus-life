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

async function load(save){const source=save===null?"localStorage.removeItem('nexus-life-save')":"localStorage.setItem('nexus-life-save',"+JSON.stringify(JSON.stringify(save))+")";const {identifier}=await cmd('Page.addScriptToEvaluateOnNewDocument',{source});await cmd('Page.navigate',{url:game});await until("!!document.querySelector('#desktop')");await cmd('Page.removeScriptToEvaluateOnNewDocument',{identifier})}
async function launch(id){await tap('#startbtn');const el='#startmenu [data-open='+JSON.stringify(id)+']';await evaluate("document.querySelector('#appsearch').value='';document.querySelector('#appsearch').dispatchEvent(new Event('input'))");await tap(el);await until(`document.querySelector(${JSON.stringify('.window[data-id='+JSON.stringify(id)+']')})?.classList.contains('foreground-window')`)}
async function check(sel){const r=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(sel)}),r=e.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right,bottom:r.bottom,w:r.width,h:r.height,iw:innerWidth,ih:innerHeight}})()`);assert.ok(r.w>0&&r.h>0&&r.x>=-.5&&r.y>=-.5&&r.right<=r.iw+.5&&r.bottom<=r.ih+.5,sel+' '+JSON.stringify(r))}


await load(null);
const seed=await evaluate("(()=>{const s=JSON.parse(localStorage.getItem('nexus-life-save'));s.owned.push('Code Studio');s.workspace.files.push({id:s.workspace.next++,name:'Website Uji',app:'Code Studio',content:'<h1>Uji Hosting</h1><script>window.bad=1</script>',css:'h1{color:blue}',folder:null,day:1});return s})()");
await load(seed);await launch('Hosting');
await evaluate("document.querySelector('#domain-name').value='tokoku';document.querySelector('#domain-title').value='Toko Uji'");await tap('#domain-form [type=submit]');
const site=await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).virtualWeb.sites[0]");
await evaluate("document.querySelector('#source-"+site.id+"').selectedIndex=1");await tap('#body-Hosting [data-act="publish:'+site.id+'"]');await tap('#body-Hosting [data-act="visit:'+site.id+'"]');
assert.ok(await evaluate("(()=>{const f=document.querySelector('#hosted-page');return f.hasAttribute('sandbox')&&f.srcdoc.includes('Uji Hosting')&&!f.srcdoc.includes('<script')})()"));
await tap('#body-Browser [data-act=star]');await tap('#body-Browser [data-act=bookmarks]');assert.ok(await evaluate("document.querySelector('#results').textContent.includes('tokoku.nexus')"));console.log('PASS domain registration, publish, safe browser preview and bookmark');
await launch('Forum');await evaluate("document.querySelector('#thread-title').value='Diskusi Uji';document.querySelector('#thread-body').value='Belajar website'");await tap('#thread-form [type=submit]');
await launch('Mail');await tap('#body-Mail [data-tab=compose]');await evaluate("document.querySelector('#mail-to').value='mama';document.querySelector('#mail-subject').value='Uji pesan';document.querySelector('#mail-body').value='Halo Mama'");await tap('#virtual-mail [type=submit]');assert.ok(await evaluate("document.querySelector('#body-Mail').textContent.includes('Menunggu balasan')"));
await evaluate("window.confirm=()=>true");await tap('#next-day');await tap('#body-Mail [data-tab=inbox]');assert.ok(await evaluate("document.querySelector('#body-Mail').textContent.includes('Re: Uji pesan')"));
await launch('Forum');assert.ok(await evaluate("document.querySelector('#body-Forum').textContent.includes('NPC')"));
assert.equal(await evaluate("JSON.parse(localStorage.getItem('nexus-life-save')).virtualWeb.sites[0].fees"),300);
console.log('PASS scheduled NPC forum replies, mail and hosting billing');assert.deepEqual(errors,[]);await cmd('Emulation.clearDeviceMetricsOverride');await cmd('Emulation.setTouchEmulationEnabled',{enabled:false});ws.close();
