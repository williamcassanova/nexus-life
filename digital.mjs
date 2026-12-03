import {canWork,useEnergy} from './desktop-mode.mjs';
import {initCivilization} from './civilization.mjs';
import {initSociety} from './society.mjs';
import {initWorkspace} from './workspace.mjs';
import {initInternet} from './internet.js';
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
export const specialties=[
{app:'Design Pro',label:'Desain poster',pay:6500},
{app:'Video Studio',label:'Storyboard video',pay:9500},
{app:'Code Studio',label:'Landing page',pay:14000},
{app:'Business Suite',label:'Rencana bisnis',pay:18000}];
export function initDigital(s){return s.digital??={version:1,next:1,lastDay:0,contracts:[],sponsors:[],products:[],reviews:[],creatorStats:[],professional:0,startup:null,earnings:0}}
const firm=(s,id)=>initCivilization(s).companies.find(f=>f.id===id&&!f.player);
const citizen=(s,id)=>initSociety(s).people.find(n=>n.id===id);
function log(d,day,customer,score,kind){d.reviews.unshift({day,customer,score,kind});d.reviews=d.reviews.slice(0,50)}
export function dailyDigital(s){const d=initDigital(s);if(d.lastDay>=s.day)return false;d.lastDay=s.day;const c=initCivilization(s),w=initInternet(s),clients=c.companies.filter(f=>!f.player);
for(const x of [...d.contracts,...d.sponsors])if(['open','active'].includes(x.status)&&x.deadline<s.day)x.status='expired';
d.contracts=d.contracts.filter(x=>x.status==='active'||x.deadline>=s.day-10).slice(-40);d.sponsors=d.sponsors.filter(x=>x.status==='active'||x.deadline>=s.day-10).slice(-30);
for(let i=0;i<4&&clients.length;i++){const f=clients[(s.day*5+i*3)%clients.length],type=specialties[i],pay=Math.min(type.pay+Math.round(d.professional*20),Math.floor(f.cash*.25));if(pay>=1000&&!d.contracts.some(x=>x.client===f.id&&x.app===type.app&&['open','active'].includes(x.status)))d.contracts.push({id:d.next++,client:f.id,app:type.app,title:type.label+' untuk '+f.name,pay,deadline:s.day+3,status:'open',acceptedDay:null});}
for(const [channel,stats] of Object.entries(w.channels)){if(stats.followers<80||!clients.length||d.sponsors.some(x=>x.channel===channel&&['open','active'].includes(x.status)))continue;const f=clients[(s.day+channel.length)%clients.length],pay=Math.min(15000+stats.followers*5,Math.floor(f.cash*.12));if(pay>=1000)d.sponsors.push({id:d.next++,channel,client:f.id,title:'Promosi '+f.name,pay:Math.floor(pay),deadline:s.day+3,status:'open',postBaseline:0});}
const pop=initSociety(s).people.filter(n=>!n.wealthy);
for(const p of d.products.filter(p=>p.active)){for(let i=0;i<Math.min(3,1+Math.floor(d.professional/20));i++){const n=pop[(s.day*13+p.id*7+i*19)%pop.length];if(!n||n.cash<p.price||p.buyers.includes(n.id))continue;n.cash-=p.price;s.cash+=p.price;p.sales++;p.revenue+=p.price;p.buyers.push(n.id);d.earnings+=p.price;log(d,s.day,n.name,p.quality,'Produk digital');}}
if(d.startup){const st=d.startup;let sales=0;for(let i=0;i<Math.min(st.level,5);i++){const n=pop[(s.day*17+i*23)%pop.length];if(n&&n.cash>=st.price){n.cash-=st.price;st.cash+=st.price;st.revenue+=st.price;st.customers++;sales++;}}st.lastSales=sales;}
d.creatorStats=pop.slice(0,12).map((n,i)=>({id:n.id,name:n.name,followers:60+i*38+s.day*(3+i%5),posts:2+Math.floor(s.day/(1+i%3))}));return true}
export function acceptDigital(s,kind,id){const d=initDigital(s),list=kind==='contract'?d.contracts:kind==='sponsor'?d.sponsors:[],x=list.find(x=>x.id===id);if(!x||x.status!=='open'||x.deadline<s.day||!firm(s,x.client)||kind==='contract'&&!s.owned.includes(x.app))return false;x.status='active';x.acceptedDay=s.day;if(kind==='sponsor')x.postBaseline=initInternet(s).channels[x.channel].views;return true}
export function deliverContract(s,id,fileId){const d=initDigital(s),x=d.contracts.find(x=>x.id===id&&x.status==='active'),f=x&&firm(s,x.client),doc=initWorkspace(s).files.find(y=>y.id===fileId);if(!x||!f||x.deadline<s.day||!doc||doc.app!==x.app||doc.day<x.acceptedDay||doc.content.trim().length<20||!canWork(s,8)||f.cash<x.pay||d.contracts.some(y=>y.status==='done'&&y.file===fileId))return false;f.cash-=x.pay;s.cash+=x.pay;useEnergy(s,8);s.jobs++;s.rep++;d.earnings+=x.pay;d.professional=clamp(d.professional+3,0,100);x.status='done';x.file=fileId;log(d,s.day,f.name,doc.content.length>=80?5:4,'Kontrak');return true}
export function deliverSponsor(s,id){const d=initDigital(s),x=d.sponsors.find(x=>x.id===id&&x.status==='active'),f=x&&firm(s,x.client);if(!x||!f||x.deadline<s.day||f.cash<x.pay||initInternet(s).channels[x.channel].views<=x.postBaseline)return false;f.cash-=x.pay;s.cash+=x.pay;d.earnings+=x.pay;x.status='done';d.professional=clamp(d.professional+2,0,100);log(d,s.day,f.name,4,'Sponsor');return true}
export function publishProduct(s,fileId,name,price){const d=initDigital(s),doc=initWorkspace(s).files.find(f=>f.id===fileId),title=String(name).trim().slice(0,60);if(!doc||!title||doc.content.trim().length<20||!Number.isSafeInteger(price)||price<500||price>10000||d.products.length>=20||d.products.some(p=>p.file===fileId))return false;d.products.push({id:d.next++,file:fileId,title,price,quality:doc.content.length>=80?5:4,active:true,buyers:[],sales:0,revenue:0});return true}
export function foundStartup(s,name,fileId){const d=initDigital(s),doc=initWorkspace(s).files.find(f=>f.id===fileId&&f.app==='Code Studio');if(d.startup||!doc||doc.content.trim().length<20||!String(name).trim()||s.cash<15000)return false;s.cash-=15000;d.startup={name:String(name).trim().slice(0,45),file:fileId,cash:10000,assets:5000,level:1,price:1500,customers:0,revenue:0,lastSales:0};return true}
export function startupAction(s,op){const st=initDigital(s).startup;if(!st)return false;if(op==='upgrade'&&st.level<5&&st.cash>=10000){st.cash-=10000;st.assets+=10000;st.level++;return true}if(op==='withdraw'&&st.cash>0){s.cash+=st.cash;st.cash=0;return true}return false}
export function digitalWorth(s){const st=initDigital(s).startup;return st?st.cash+st.assets:0}
