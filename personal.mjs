export const goods=[
{id:'rice',name:'Beras',price:1200,kind:'ingredient'},
{id:'vegetable',name:'Sayuran',price:1000,kind:'ingredient'},
{id:'fruitplate',name:'Piring buah',price:4000,kind:'food',nutrition:40},
{id:'soup',name:'Sup sayur',price:2500,kind:'food',nutrition:30},
{id:'navy',name:'Jaket navy',price:7500,kind:'clothes',color:0x354b66},
{id:'gold',name:'Jaket mustard',price:7500,kind:'clothes',color:0xbe9a4d},
{id:'meal',name:'Nasi dan lauk',price:3500,kind:'food',nutrition:35},
{id:'fruit',name:'Buah segar',price:2000,kind:'food',nutrition:20},
{id:'water',name:'Air minum',price:1000,kind:'drink',hydration:35},
{id:'blue',name:'Jaket biru',price:6500,kind:'clothes',color:0x4b75b7},
{id:'green',name:'Jaket hijau',price:6500,kind:'clothes',color:0x43846b},
{id:'red',name:'Jaket merah',price:6500,kind:'clothes',color:0xa54b52},
{id:'cream',name:'Jaket krem',price:8500,kind:'clothes',color:0xb79b76},
{id:'rug',name:'Karpet baru',price:12000,kind:'decor',color:0x9a665c},
{id:'lamp',name:'Lampu meja',price:15000,kind:'decor'},
{id:'plant',name:'Tanaman hias',price:9000,kind:'decor'}
];
export const vehicles=[{id:'usedcar',name:'Mobil kompak bekas',price:8000000,color:0x7898ae},{id:'citycar',name:'Mobil kota',price:75000000,color:0xa75e55}];
export const residences=[{id:'house',name:'Rumah awal',price:0},{id:'res1',name:'Rumah Harapan A',price:85000000},{id:'res3',name:'Rumah Harapan C',price:145000000},{id:'village3',name:'Rumah Sukamaju',price:45000000},{id:'harbor-home',name:'Rumah Meridian',price:160000},{id:'hill-home',name:'Rumah Aruna',price:120000}];
export const clock=s=>((s.day||1)-1)*1440+(s.hour||0)*60+(s.minute||0);
export function initPersonal(s){if(s.personal?.version===1){s.personal.vehicles??=[];s.personal.vehicle??=null;return s.personal;}s.personal={version:1,food:100,water:100,inventory:{meal:2,water:2,blue:1},orders:[],next:1,home:'house',homes:['house'],outfit:'blue',decor:[],vehicles:[],vehicle:null,lastClock:clock(s)};return s.personal}
export function advancePersonal(s){const p=initPersonal(s),now=clock(s),dt=Math.max(0,now-p.lastClock);p.food=Math.max(0,p.food-dt/75);p.water=Math.max(0,p.water-dt/60);p.lastClock=now;return p}
export function orderItem(s,id,quantity=1){const p=initPersonal(s),g=goods.find(x=>x.id===id);if(!g||!Number.isSafeInteger(quantity)||quantity<1||quantity>10||p.orders.length>=50||s.cash<g.price*quantity)return false;s.cash-=g.price*quantity;p.orders.push({id:p.next++,item:id,quantity,paid:g.price*quantity,ready:clock(s)+30,home:p.home});return true}
export function collectOrder(s,id,atHome){const p=initPersonal(s),i=p.orders.findIndex(o=>o.id===id);if(!atHome||i<0||p.orders[i].ready>clock(s)||p.orders[i].home!==p.home)return false;const o=p.orders.splice(i,1)[0];p.inventory[o.item]=(p.inventory[o.item]||0)+o.quantity;return o}
export function useItem(s,id){const p=initPersonal(s),g=goods.find(x=>x.id===id);if(!g||!(p.inventory[id]>0)||g.kind==='ingredient')return false;if(g.kind==='food'){p.food=Math.min(100,p.food+g.nutrition);p.inventory[id]--}else if(g.kind==='drink'){p.water=Math.min(100,p.water+g.hydration);p.inventory[id]--}else if(g.kind==='clothes')p.outfit=id;else if(g.kind==='decor'){if(!p.decor.includes(id))p.decor.push(id);else p.decor=p.decor.filter(x=>x!==id)}return true}
export function buyResidence(s,id){const p=initPersonal(s),h=residences.find(x=>x.id===id);if(!h||p.homes.includes(id)||s.cash<h.price)return false;s.cash-=h.price;p.homes.push(id);return true}
export function moveResidence(s,id){const p=initPersonal(s);if(!p.homes.includes(id)||p.orders.length)return false;p.home=id;return true}
export function buyVehicle(s,id){const p=initPersonal(s),v=vehicles.find(v=>v.id===id);if(!v||p.vehicles.includes(id)||s.cash<v.price)return false;s.cash-=v.price;p.vehicles.push(id);return true}
export function selectVehicle(s,id){const p=initPersonal(s);if(!p.vehicles.includes(id))return false;p.vehicle=id;return true}
export function personalWorth(s){const p=initPersonal(s);return residences.filter(h=>p.homes.includes(h.id)).reduce((n,h)=>n+h.price,0)+p.orders.reduce((n,o)=>n+o.paid,0)+vehicles.filter(v=>p.vehicles.includes(v.id)).reduce((n,v)=>n+v.price,0)}
