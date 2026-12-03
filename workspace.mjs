export const studioTypes={
'Design Pro':{kind:'Desain',hint:'Judul, warna, tipografi dan konsep poster',sample:'Poster promosi\nJudul: Produk lokal\nWarna: biru dan putih'},
'Video Studio':{kind:'Storyboard',hint:'Urutan adegan, durasi dan narasi',sample:'Adegan 1 — pembuka\nAdegan 2 — isi\nAdegan 3 — penutup'},
'Code Studio':{kind:'Kode',hint:'Tulis HTML, CSS atau pseudocode. Kode disimpan sebagai teks, tidak dijalankan.',sample:'<h1>Website bisnis</h1>\n<p>Selamat datang.</p>'},
'Business Suite':{kind:'Rencana bisnis',hint:'Produk, pelanggan, biaya dan target',sample:'Produk:\nTarget pelanggan:\nBiaya:\nRencana penjualan:'},
'AI Lab':{kind:'Eksperimen lokal',hint:'Catat hipotesis, data dan hasil eksperimen. Tidak memakai API AI.',sample:'Hipotesis:\nData:\nHasil:'}};
export function initWorkspace(s){s.workspace??={version:1,next:1,files:[]};return s.workspace}
export function createFile(s,app,name,content=''){const w=initWorkspace(s);if(!Object.hasOwn(studioTypes,app)&&app!=='Files')return false;if(w.files.length>=100||!name.trim())return false;const f={id:w.next++,app,name:name.trim().slice(0,60),content:String(content).slice(0,12000),day:s.day};w.files.push(f);return f}
export function updateFile(s,id,name,content){const f=initWorkspace(s).files.find(f=>f.id===id);if(!f||!name.trim())return false;f.name=name.trim().slice(0,60);f.content=String(content).slice(0,12000);f.day=s.day;return true}
export function deleteFile(s,id){const w=initWorkspace(s),i=w.files.findIndex(f=>f.id===id);if(i<0)return false;w.files.splice(i,1);return true}
