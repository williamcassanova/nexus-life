import {canWork,useEnergy} from './desktop-mode.mjs';
const MAX_TABS=6;
export function initComputer(s){s.computer??={version:1,next:2,active:1,tabs:[{id:1,pages:[''],index:0}],history:[],task:null};return s.computer}
export function currentTab(c){return c.tabs.find(t=>t.id===c.active)||c.tabs[0]}
export function navigate(c,query,day){const t=currentTab(c),q=String(query).trim().slice(0,100);if(t.pages[t.index]===q)return;t.pages=t.pages.slice(0,t.index+1);t.pages.push(q);t.pages=t.pages.slice(-30);t.index=t.pages.length-1;if(q)c.history=[{query:q,day},...c.history.filter(h=>h.query!==q)].slice(0,50)}
export function newTab(c){if(c.tabs.length>=MAX_TABS)return false;const t={id:c.next++,pages:[''],index:0};c.tabs.push(t);c.active=t.id;return true}
export function closeTab(c,id){if(c.tabs.length<=1)return false;const i=c.tabs.findIndex(t=>t.id===id);if(i<0)return false;c.tabs.splice(i,1);if(c.active===id)c.active=c.tabs[Math.max(0,i-1)].id;return true}
export function switchTab(c,id){if(!c.tabs.some(t=>t.id===id))return false;c.active=id;return true}
export function travel(c,delta){const t=currentTab(c);t.index=Math.max(0,Math.min(t.pages.length-1,t.index+delta))}
const tasks=[
[{q:'Klien meminta survei yang mudah dipahami. Pilih pertanyaan netral.',a:['Apa pengalaman Anda menggunakan produk ini?','Produk ini pasti bagus, bukan?','Mengapa Anda tidak menyukai produk ini?'],correct:0}],
[{q:'Ada data ganda: Budi, Sari, Budi. Berapa nama unik?',a:['3','2','1'],correct:1}],
[{q:'Poster memiliki judul, detail, dan ajakan. Apa yang perlu paling mudah dibaca?',a:['Hiasan','Judul dan informasi utama','Teks dekoratif kecil'],correct:1}],
[{q:'Video 30 detik perlu alur jelas. Urutan terbaik?',a:['Penutup, isi, pembuka','Isi, penutup, pembuka','Pembuka, isi, penutup'],correct:2}],
[{q:'Landing page toko memerlukan tombol yang jelas. Pilih label terbaik.',a:['Lihat katalog','Klik ini entah apa','...'],correct:0}],
[{q:'Pendapatan Rp80.000 dan biaya Rp30.000. Berapa laba?',a:['Rp110.000','Rp50.000','Rp30.000'],correct:1}]];
export function beginTask(s,jobs,index){const c=initComputer(s),j=jobs[index];if(!j||!tasks[index]||(j.app&&!s.owned.includes(j.app))||!canWork(s,j.energy))return false;c.task={index,day:s.day};return true}
export function taskQuestion(s){const t=initComputer(s).task;return t?tasks[t.index]?.[0]:null}
export function submitTask(s,jobs,answer){const c=initComputer(s),t=c.task;if(!t)return {ok:false,reason:'Pilih pekerjaan terlebih dahulu.'};const j=jobs[t.index],q=taskQuestion(s);if(!j||!q||!Number.isInteger(answer))return {ok:false,reason:'Pilih jawaban.'};if(answer!==q.correct)return {ok:false,reason:'Jawaban belum tepat. Coba lagi.'};if(!canWork(s,j.energy)||(j.app&&!s.owned.includes(j.app)))return {ok:false,reason:'Software atau persyaratan tugas tidak mencukupi.'};c.task=null;useEnergy(s,j.energy);s.jobs++;return {ok:true,pay:j.pay,name:j.name}}
