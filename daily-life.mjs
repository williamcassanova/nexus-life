import {goods,initPersonal,clock} from './personal.mjs';
export const recipes=[
{id:'ricebowl',name:'Nasi sayur',ingredients:{rice:1,vegetable:1},output:'meal',count:2},
{id:'fruitplate',name:'Piring buah',ingredients:{fruit:2},output:'fruitplate',count:1},
{id:'soup',name:'Sup sayur',ingredients:{vegetable:2},output:'soup',count:2}];
export const themes={classic:{label:'Hangat',wall:0xd8dfdc,accent:0x456f91},sage:{label:'Sage',wall:0xc5d7c1,accent:0x678570},blue:{label:'Biru lembut',wall:0xc9dbea,accent:0x537ca9}};
export function initLife(s){const p=initPersonal(s);p.life??={version:1,condition:100,lastClock:clock(s),themes:{},journal:[],cooked:0,purchases:0};return p.life}
function record(s,text){const l=initLife(s);l.journal.unshift({day:s.day,hour:s.hour,text});l.journal=l.journal.slice(0,30)}
export function buyLocal(s,id,qty=1){const p=initPersonal(s),g=goods.find(g=>g.id===id);if(!g||!['food','drink','ingredient'].includes(g.kind)||!Number.isSafeInteger(qty)||qty<1||qty>10||s.cash<g.price*qty)return false;s.cash-=g.price*qty;p.inventory[id]=(p.inventory[id]||0)+qty;initLife(s).purchases+=qty;record(s,'Belanja '+g.name+' × '+qty);return true}
export function canCook(s,id){const r=recipes.find(r=>r.id===id),p=initPersonal(s);return !!r&&Object.entries(r.ingredients).every(([k,n])=>(p.inventory[k]||0)>=n)}
export function cook(s,id){if(!canCook(s,id))return false;const r=recipes.find(r=>r.id===id),p=initPersonal(s);for(const [k,n] of Object.entries(r.ingredients))p.inventory[k]-=n;p.inventory[r.output]=(p.inventory[r.output]||0)+r.count;initLife(s).cooked+=r.count;record(s,'Memasak '+r.name);return true}
export function advanceLife(s){const p=initPersonal(s),l=initLife(s),now=clock(s),dt=Math.max(0,now-l.lastClock);l.lastClock=now;if(p.food<20||p.water<20||s.energy<15)l.condition=Math.max(60,l.condition-dt/180);else l.condition=Math.min(100,l.condition+dt/240);return l}
export function restLife(s){const l=initLife(s);l.condition=Math.min(100,l.condition+20);record(s,'Istirahat di rumah');return l}
export function setHomeTheme(s,id){const l=initLife(s),p=initPersonal(s);if(!Object.hasOwn(themes,id))return false;l.themes[p.home]=id;record(s,'Mengubah suasana rumah');return true}
export function homeTheme(s){const p=initPersonal(s),l=initLife(s);return themes[l.themes[p.home]]||themes.classic}
