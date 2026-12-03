import {canWork,useEnergy} from './desktop-mode.mjs';
import {initSociety} from './society.mjs';
import {districts} from './geography.mjs';
export const sectors=[
{name:'Pangan',good:'Paket pangan',base:4000,cost:1800},
{name:'Percetakan',good:'Produk cetak',base:6000,cost:2700},
{name:'Teknologi',good:'Aksesori digital',base:16000,cost:8500},
{name:'Jasa',good:'Layanan harian',base:8000,cost:3100}
];
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rng=n=>{const x=Math.sin(n*78.233+3.1415)*43758.5453;return x-Math.floor(x)};
export function initCivilization(s){if(s.civilization?.version===1)return s.civilization;const pop=initSociety(s).people.filter(n=>!n.wealthy&&n.id!=='mama');const firms=[];for(let i=0;i<24;i++){const n=pop[(i*5+2)%pop.length],sector=i%4,base=sectors[sector];const capital=Math.min(n.cash,12000+Math.round(rng(i+18)*50000));n.cash-=capital;firms.push({id:'firm'+i,name:['Bumi','Harapan','Nusa','Karya','Cahaya','Sentra'][i%6]+' '+base.name+' '+(Math.floor(i/6)+1),owner:n.id,sector,district:i%4,cash:capital,stock:0,capacity:5+i%7,assets:0,sales:0,costs:0,lastProfit:0,lastSold:0,employees:[],player:false});}
s.civilization={version:1,lastDay:s.day,companies:firms,markets:sectors.map(x=>({price:x.base,demand:0,supply:0,sold:0,history:[],remaining:0})),districts:districts.map(d=>({name:d.name,level:1,development:0,commerce:0})),events:[],jobs:[],nextJob:1};return s.civilization}
export function firmValue(f){return Math.max(0,f.cash+f.assets+f.stock*sectors[f.sector].cost)}
export function portfolioWorth(s){return initCivilization(s).companies.filter(f=>f.player).reduce((a,f)=>a+firmValue(f),0)}
export function npcBusinessWorth(s,id){return initCivilization(s).companies.filter(f=>!f.player&&f.owner===id).reduce((a,f)=>a+firmValue(f),0)}
function event(c,day,text){c.events.unshift({day,text});c.events=c.events.slice(0,40)}
function production(f){const unit=sectors[f.sector].cost;const count=Math.min(f.productionLimit??f.capacity,Math.floor(f.cash/unit),Math.max(0,(f.stockLimit??f.capacity*3)-f.stock));const cost=count*unit;f.cash-=cost;f.stock+=count;f.costs+=cost;return cost}
export function dailyCivilization(s){const c=initCivilization(s);if(c.lastDay>=s.day)return false;const people=initSociety(s).people;for(let day=c.lastDay+1;day<=s.day;day++){const active=people.filter(n=>!n.wealthy);for(let i=0;i<sectors.length;i++){const sector=sectors[i],m=c.markets[i],firms=c.companies.filter(f=>f.sector===i);let demand=Math.round(active.length*(.20+rng(day*41+i)*.28));const costs=new Map();for(const f of firms){costs.set(f.id,production(f));f.lastSold=0;}const supply=firms.reduce((a,f)=>a+f.stock,0);m.price=Math.round(clamp(m.price*(1+clamp((demand-supply)/Math.max(1,supply)*.08,-.12,.12)),sector.cost*1.12,sector.base*2.4));m.demand=demand;m.supply=supply;m.sold=0;
const buyers=active.filter(n=>n.cash>=m.price);for(let j=0;j<buyers.length&&demand>0;j++){const n=buyers[(j+day*7)%buyers.length],available=firms.filter(f=>f.stock>0).sort((a,b)=>a.lastSold-b.lastSold||b.capacity-a.capacity);if(!available.length)break;if(n.cash<m.price)continue;const f=available[0];n.cash-=m.price;f.cash+=m.price;f.stock--;f.sales+=m.price;f.lastSold++;m.sold++;demand--;}
m.remaining=demand;m.history.push({day,price:m.price,sold:m.sold});m.history=m.history.slice(-30);
for(const f of firms){f.lastProfit=f.lastSold*m.price-costs.get(f.id);if(f.cash>sector.cost*f.capacity*8&&f.capacity<25&&rng(day*97+Number(f.id.slice(4)))>.7){const upgrade=sector.cost*3;f.cash-=upgrade;f.assets+=upgrade;f.capacity++;event(c,day,f.name+' menambah kapasitas produksi.')}c.districts[f.district].commerce+=f.lastSold*m.price;}
}
for(const d of c.districts){d.development+=Math.min(5,d.commerce/250000);d.level=Math.min(10,1+Math.floor(d.development/20));d.commerce=0}
c.jobs=c.jobs.filter(j=>j.status==='open'&&j.expires>=day).slice(-20);for(let i=0;i<4;i++){const f=c.companies[(day*7+i*5)%c.companies.length],pay=1200+f.capacity*180;if(f.cash>=pay&&!f.player)c.jobs.push({id:c.nextJob++,firm:f.id,title:['Bantu stok','Desain katalog','Pendataan barang','Administrasi'][i],pay,expires:day+2,status:'open'});}
}c.lastDay=s.day;return true}
export function acquisitionPrice(f){return Math.max(1000,Math.ceil(firmValue(f)*1.15))}
export function acquire(s,id){const c=initCivilization(s),f=c.companies.find(f=>f.id===id);if(!f||f.player)return false;const owner=initSociety(s).people.find(n=>n.id===f.owner),price=acquisitionPrice(f);if(!owner||s.cash<price)return false;s.cash-=price;owner.cash+=price;f.player=true;f.owner=null;event(c,s.day,f.name+' diakuisisi pemain.');return true}
export function withdraw(s,id,amount){const f=initCivilization(s).companies.find(f=>f.id===id&&f.player);if(!f||!Number.isSafeInteger(amount)||amount<1||amount>f.cash)return false;f.cash-=amount;s.cash+=amount;return true}
export function fund(s,id,amount){const f=initCivilization(s).companies.find(f=>f.id===id&&f.player);if(!f||!Number.isSafeInteger(amount)||amount<1||amount>s.cash)return false;s.cash-=amount;f.cash+=amount;return true}
export function completeShift(s,id){const c=initCivilization(s),j=c.jobs.find(j=>j.id===id&&j.status==='open'),f=j&&c.companies.find(f=>f.id===j.firm&&!f.player);if(!j||!f||j.expires<s.day||!canWork(s,10)||f.cash<j.pay)return false;f.cash-=j.pay;f.costs+=j.pay;s.cash+=j.pay;useEnergy(s,10);s.jobs++;s.rep++;j.status='done';return true}
