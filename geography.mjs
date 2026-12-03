export const WORLD={width:6400,height:1960,minX:20,maxX:6380,minY:30,maxY:1930};
export const districts=[{name:'Central',x:0,y:0,w:1600,h:980},{name:'Harapan Residence',x:1600,y:0,w:1600,h:980},{name:'Sukamaju Village',x:0,y:980,w:1600,h:980},{name:'Nexus Business Park',x:1600,y:980,w:1600,h:980}];
export const roads=[{x:1600,y:510,w:3200,h:120},{x:610,y:980,w:130,h:1960},{x:2200,y:980,w:130,h:1960},{x:1600,y:1450,w:3200,h:120},{x:1600,y:980,w:100,h:1960}];
const site=(id,label,x,y,w,h,kind,action=null)=>({id,label,x,y,w,h,kind,action});
export const expansion=[
site('market','Minimarket',1810,350,180,130,'shop','market'),site('food','Kantin Harapan',1990,690,140,110,'shop','food'),site('clinic','Klinik Harapan',2500,330,180,140,'public'),site('school','Sekolah Harapan',2850,300,260,180,'public'),
site('res1','Rumah warga A',1770,160,130,100,'home'),site('res2','Rumah warga B',1960,160,130,100,'home'),site('res3','Rumah warga C',2420,160,130,100,'home'),site('res4','Rumah warga D',2630,160,130,100,'home'),site('res5','Rumah warga E',2840,690,140,110,'home'),site('res6','Rumah warga F',3030,690,140,110,'home'),
site('station','Terminal kota',1880,820,220,110,'public','station'),site('villagehall','Balai desa',320,1220,180,140,'public'),site('farm','Kebun Sukamaju',950,1190,380,200,'field','farm'),site('village1','Rumah desa A',170,1660,140,120,'home'),site('village2','Rumah desa B',380,1660,140,120,'home'),site('village3','Rumah desa C',850,1700,140,120,'home'),site('village4','Rumah desa D',1080,1700,140,120,'home'),site('vmarket','Pasar desa',1360,1280,180,110,'shop','market'),site('vpark','Lapangan desa',1320,1760,220,160,'field','park'),
site('factory','Nexus Industry',2520,1260,260,180,'factory','industry'),site('office','Nexus Business Center',1860,1200,200,160,'office','company'),site('warehouse','Gudang kota',2870,1260,200,150,'factory'),site('kos','Kompleks properti',1920,1710,220,160,'office','owned'),site('mall','Nexus Mall',2510,1740,250,190,'shop','market'),site('hotel','Hotel Nexus',2910,1740,200,160,'office'),
];
export const districtAt=(x,y)=>x>=4800?'Bukit Aruna':x>=3200?'Port Meridian':districts.find(d=>x>=d.x&&x<d.x+d.w&&y>=d.y&&y<d.y+d.h)?.name||'Nexus';
export const walkable=p=>p.kind==='field'||p.id==='park';
export function entrance(p){return{x:p.x,y:p.y+p.h/2+28}}
export function trafficAt(t){const wrap=(n,m)=>((n%m)+m)%m;return Array.from({length:8},(_,i)=>{const horizontal=i<6,dir=i%2?1:-1,base=wrap(t*(.65+i*.055)+i*523,horizontal?3160:1920);return horizontal?{x:dir>0?20+base:3180-base,y:(i<3?510:1450)+dir*27,yaw:dir*Math.PI/2}:{x:2200+dir*28,y:dir>0?20+base:1940-base,yaw:dir>0?0:Math.PI}})}
