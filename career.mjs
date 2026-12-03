import {canWork,useEnergy} from './desktop-mode.mjs';
import {initCivilization} from './civilization.mjs';
import {initSociety} from './society.mjs';
import {clock} from './personal.mjs';
import {projectQuality} from './creator.mjs';
export const tracks={
admin:{label:'Administrasi',role:'Staf administrasi',skill:'Administrasi',pay:2200,app:null,questions:[{q:'Dua entri memiliki ID yang sama. Apa yang sebaiknya dilakukan?',a:['Periksa duplikasi sebelum memperbarui data','Hapus seluruh tabel','Abaikan semua ID'],correct:0},{q:'Laporan harian perlu berisi apa?',a:['Judul saja','Data yang relevan dan ringkasan','Informasi acak'],correct:1}]},
design:{label:'Desain',role:'Desainer junior',skill:'Desain',pay:3300,app:'Design Pro',questions:[{q:'Judul poster sulit dibaca. Perbaikan utama?',a:['Tambah hiasan','Perjelas kontras dan hierarki','Perkecil seluruh teks'],correct:1},{q:'Apa yang perlu diperiksa sebelum menyerahkan desain?',a:['Informasi, ejaan, dan keterbacaan','Jumlah warna sebanyak mungkin','Ukuran file saja'],correct:0}]},
tech:{label:'Teknologi',role:'Staf web junior',skill:'Teknologi',pay:4000,app:'Code Studio',questions:[{q:'Elemen HTML yang cocok untuk judul utama?',a:['span','div','h1'],correct:2},{q:'Apa fungsi CSS?',a:['Mengatur tampilan halaman','Menyimpan seluruh data perusahaan','Mengganti isi semua dokumen'],correct:0}]},
service:{label:'Layanan',role:'Staf layanan',skill:'Komunikasi',pay:2600,app:null,questions:[{q:'Pelanggan belum memahami layanan. Apa respons yang tepat?',a:['Abaikan','Jelaskan dengan jelas dan sopan','Ganti topik'],correct:1},{q:'Apa isi ringkasan pesanan?',a:['Barang, jumlah, dan status','Nama acak','Hanya warna'],correct:0}]}
};
const keys=Object.keys(tracks),levels=['Junior','Madya','Senior','Koordinator'];
export function initCareer(s){return s.career??={version:1,lastDay:0,next:1,skills:{admin:10,design:10,tech:10,service:10},vacancies:[],application:null,employment:null,course:null,history:[],earnings:0,completed:0}}
function log(s,text){const c=initCareer(s);c.history.unshift({day:s.day,text});c.history=c.history.slice(0,40)}
const employer=(s,id)=>initCivilization(s).companies.find(f=>f.id===id&&!f.player);
export function officeFor(f){return f.city==='harbor'?'harbor-office':f.city==='hill'?'hill-office':'office'}
export function portfolio(s,track){const t=tracks[track];if(!t?.app)return [];return (s.workspace?.files||[]).filter(f=>f.app===t.app).map(f=>({id:f.id,name:f.name,quality:projectQuality(f)})).sort((a,b)=>b.quality-a.quality)}
export function dailyCareer(s){const c=initCareer(s);if(c.lastDay>=s.day)return false;c.lastDay=s.day;
c.vacancies=c.vacancies.filter(v=>v.expires>=s.day);
if(c.application&&(!c.vacancies.some(v=>v.id===c.application.id)||!employer(s,c.application.firm)))c.application=null;
if(c.employment&&!employer(s,c.employment.firm)){log(s,'Kontrak kerja berakhir karena perubahan kepemilikan perusahaan.');c.employment=null;}
const firms=initCivilization(s).companies.filter(f=>!f.player);
for(let i=0;i<keys.length;i++){const key=keys[i],t=tracks[key];const choices=firms.filter(f=>f.sector===i&&f.cash>=t.pay*2&&!c.vacancies.some(v=>v.firm===f.id&&v.track===key));if(!choices.length)continue;const f=choices[s.day%choices.length],minSkill=t.app?20:10;const competitors=initSociety(s).people.filter(n=>!n.wealthy&&n.skill>=minSkill&&n.profession%4===i).length;c.vacancies.push({id:c.next++,firm:f.id,track:key,site:officeFor(f),pay:t.pay,minSkill,expires:s.day+2,competitors,status:'open'});}
c.vacancies=c.vacancies.slice(-24);return true}
export function applyCareer(s,id){const c=initCareer(s),v=c.vacancies.find(v=>v.id===id&&v.status==='open'),t=v&&tracks[v.track];if(c.employment||c.application||!v||v.expires<s.day||!employer(s,v.firm)||c.skills[v.track]<v.minSkill||t.app&&(!s.owned.includes(t.app)||!portfolio(s,v.track).some(f=>f.quality>=2)))return false;c.application={id:v.id,firm:v.firm,track:v.track,index:0,correct:0};v.status='interview';log(s,'Melamar '+t.role);return true}
export function interviewQuestion(s){const a=initCareer(s).application;return a?tracks[a.track]?.questions[a.index]:null}
export function interview(s,answer){const c=initCareer(s),a=c.application,v=a&&c.vacancies.find(v=>v.id===a.id),q=interviewQuestion(s);if(!a||!v||!q||!Number.isInteger(answer)||answer<0||answer>=q.a.length||v.expires<s.day)return {ok:false};a.correct+=Number(answer===q.correct);a.index++;if(a.index<tracks[a.track].questions.length)return {ok:true,done:false};const f=employer(s,v.firm),passed=a.correct===tracks[a.track].questions.length&&!!f&&f.cash>=v.pay;c.application=null;v.status=passed?'hired':'closed';if(!passed){log(s,'Wawancara belum berhasil. Coba lowongan lain.');return {ok:true,done:true,hired:false}}c.employment={firm:f.id,track:v.track,site:v.site,pay:v.pay,level:0,joined:s.day,shifts:0,lastShift:0,earned:0};log(s,'Diterima bekerja di '+f.name);return {ok:true,done:true,hired:true}}
export function cancelApplication(s){const c=initCareer(s),a=c.application;if(!a)return false;const v=c.vacancies.find(v=>v.id===a.id);if(v)v.status='closed';c.application=null;return true}
export function resign(s){const c=initCareer(s);if(!c.employment)return false;c.employment=null;log(s,'Mengakhiri kontrak kerja');return true}
export function workShift(s,site,answer){const c=initCareer(s),e=c.employment,f=e&&employer(s,e.firm);if(!e||!f||(!s.desktopOnly&&(site!==e.site||s.hour<8||s.hour>=16))||e.lastShift===s.day||!canWork(s,12)||f.cash<e.pay)return false;const q=shiftQuestion(s);if(!q||answer!==q.correct)return false;f.cash-=e.pay;f.costs+=e.pay;s.cash+=e.pay;useEnergy(s,12);s.jobs++;s.rep++;c.completed++;c.earnings+=e.pay;e.earned+=e.pay;e.shifts++;e.lastShift=s.day;c.skills[e.track]=Math.min(100,c.skills[e.track]+2);log(s,'Shift selesai · '+f.name+' · Rp'+e.pay);return true}
export function shiftQuestion(s){const e=initCareer(s).employment;return e?tracks[e.track].questions[(s.day+e.shifts)%2]:null}
export function promote(s){const c=initCareer(s),e=c.employment;if(!e||!employer(s,e.firm)||e.level>=3||e.shifts<(e.level+1)*5||c.skills[e.track]<25+e.level*15)return false;e.level++;e.pay=Math.round(tracks[e.track].pay*(1+e.level*.25));log(s,'Promosi ke '+levels[e.level]);return true}
export function levelName(level){return levels[level]||levels[0]}
export function startCourse(s,track){const c=initCareer(s);if(!Object.hasOwn(tracks,track)||c.course||c.skills[track]>=100||!canWork(s,4))return false;useEnergy(s,4);c.course={track,ready:clock(s)+30};log(s,'Memulai kursus '+tracks[track].label);return true}
export function finishCourse(s,answer){const c=initCareer(s),x=c.course;if(!x||clock(s)<x.ready||answer!==tracks[x.track].questions[0].correct)return false;c.skills[x.track]=Math.min(100,c.skills[x.track]+10);c.course=null;log(s,'Menyelesaikan kursus '+tracks[x.track].label);return true}
