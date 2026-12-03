import {districts,roads,WORLD} from './geography.mjs';
import {initCivilization} from './civilization.mjs';
import {initSociety} from './society.mjs';
const plots=[
[[175,155],[420,115],[990,125],[1280,145],[1450,365],[120,850]],
[[1800,80],[2050,105],[2490,810],[2730,850],[3010,870],[3010,105]],
[[170,1050],[450,1080],[800,1040],[1160,1060],[1400,1130],[1450,1900]],
[[1850,1030],[2050,1050],[2550,1030],[2850,1050],[3150,1160],[2700,1900]]
];
const rand=n=>{const x=Math.sin(n*39.734+17.43)*43758.5453;return x-Math.floor(x)};
const overlaps=(a,b,pad=14)=>Math.abs(a.x-b.x)<(a.w+b.w)/2+pad&&Math.abs(a.y-b.y)<(a.h+b.h)/2+pad;
export function initWorld(s){s.dynamicWorld??={version:1,lastDay:s.day,buildings:[],weather:null};return s.dynamicWorld}
export function weatherAt(day,hour){const block=Math.floor(hour/3),v=rand(day*97+block*13);return v<.20?{kind:'rain',label:'Hujan',strength:.6+v}:v<.43?{kind:'cloud',label:'Berawan',strength:.4}:{kind:'clear',label:'Cerah',strength:0}}
export function updateWorld(s,base){const w=initWorld(s),c=initCivilization(s);w.weather=weatherAt(s.day,s.hour);for(let di=0;di<districts.length;di++){const level=c.districts[di].level,existing=w.buildings.filter(p=>p.district===di);const count=Math.min(3,Math.floor((level-1)/2));for(let i=existing.length;i<count;i++){const plot=plots[di].find(([x,y])=>{const p={x,y,w:100,h:78};return x-50>WORLD.minX&&x+50<WORLD.maxX&&y-39>WORLD.minY&&y+39<WORLD.maxY&&![...base,...w.buildings,...roads].some(b=>overlaps(p,b))});if(!plot)break;const [x,y]=plot;const kind=di===1||di===2?'home':'office';w.buildings.push({id:'growth-'+di+'-'+i,label:(kind==='home'?'Hunian':'Gedung usaha')+' '+(i+1),x,y,w:100,h:78,kind,district:di,action:kind==='office'?'economy':null,day:s.day});}}
w.lastDay=s.day;return w}
export function companySite(s,base){const c=initCivilization(s),w=initWorld(s);for(const p of w.buildings){delete p.firmId;delete p.ownerLabel;}const offices=w.buildings.filter(p=>p.kind==='office');const owned=c.companies.filter(f=>f.player);for(let i=0;i<Math.min(offices.length,owned.length);i++){offices[i].firmId=owned[i].id;offices[i].ownerLabel=owned[i].name;}return w.buildings}
export function extraWalkers(s,base){const pop=initSociety(s).people;const chosen=pop.filter(n=>n.id.startsWith('npc')).slice(0,12);return chosen.map((n,i)=>{const d=districts[i%4],sites=base.filter(p=>p.x>=d.x&&p.x<d.x+d.w&&p.y>=d.y&&p.y<d.y+d.h&&p.kind!=='field');const p=sites[Math.floor(i/4)%Math.max(1,sites.length)];return{id:n.id,name:n.name,x:p?p.x:p?.x||d.x+100,y:p?p.y+p.h/2+40:d.y+100,district:i%4,extra:true}})}
export function localDestination(n,citizen,base,h){if(!n.extra)return null;const d=districts[n.district],sites=base.filter(p=>p.x>=d.x&&p.x<d.x+d.w&&p.y>=d.y&&p.y<d.y+d.h);const task=citizen.mind?.activity||'';let picks=sites.filter(p=>task.includes('Istirahat')?p.kind==='home':task.includes('Makan')?p.action==='food'||p.action==='market'||p.id==='cafe':task.includes('Bertemu')?p.kind==='field'||p.id==='park':p.kind==='office'||p.kind==='factory'||p.action==='market'||p.id==='shop');if(!picks.length)picks=sites;const p=picks[(Number(n.id.slice(3))+Math.floor(h/4))%picks.length];return p?[p.x,p.y+p.h/2+35]:[d.x+200,d.y+200]}
