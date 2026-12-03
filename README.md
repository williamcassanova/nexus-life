# NEXUS LIFE — Your Life, Your Rules

Game web sandbox ringan berbahasa Indonesia. Mulai dengan Rp20.000 virtual, jelajahi lingkungan rumah, gunakan komputer virtual bergaya Windows, cari pekerjaan, buat konten, upgrade PC, chat dengan keluarga/teman, dan bangun portofolio aset.

## Fitur playable v0.1
- Dunia 2D top-down berbasis Canvas dengan karakter dan lima NPC, jalan, rumah, kafe, taman, bank, toko komputer, dan kantor properti.
- Gerak: WASD / tombol panah, ketuk lokasi tujuan, **E** untuk berinteraksi, tombol arah layar HP.
- Desktop virtual: jendela bisa digeser, dikecilkan, ditutup; Start menu, taskbar, File Explorer.
- Browser lokal NexusSearch yang merujuk ke aplikasi game (bukan akses internet sungguhan).
- NexWork dengan 6 jenis pekerjaan, energi, syarat aplikasi, penghasilan virtual.
- Nexus Store: software gratis & premium dengan pembelian menggunakan mata uang game.
- Nexus Bank, Messenger dengan balasan kontekstual sederhana, Social dengan monetisasi virtual, leaderboard NPC, EstateHub dengan pendapatan harian, toko PC dengan upgrade bertahap.
- Waktu virtual, autosave localStorage, ekspor/impor save JSON.

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang dicetak Vite (biasanya `http://localhost:5173`). Dari perangkat lain pada Wi-Fi yang sama: `http://IP-TERMUX:5173` jika jaringan mengizinkan.

Build statis:

```bash
npm run build
npm run preview
```

## Catatan
- Semua saldo, trading, transaksi, pasar, aset, nama karakter dan NPC adalah fiksi; tidak ada uang sungguhan.
- **v0.1 adalah vertical slice**, bukan keseluruhan visi final. Dunia menggunakan ilustrasi 2D Canvas untuk performa ringan, belum karakter 3D atau manusia fotorealistis. NPC berperilaku sederhana, belum memiliki AI percakapan generatif. Belum ada transaksi saham atau kepemilikan negara yang berjalan penuh.
- Tidak ada backend. Leaderboard hanyalah NPC dan karakter pemain lokal, bukan leaderboard multiplayer global.
- Data tersimpan di browser/perangkat masing-masing; ekspor save untuk backup.
- Desain Windows-inspired, tanpa menggunakan aset sistem operasi Microsoft.

## Roadmap
1. NPC dengan rute, kegiatan harian, memori sosial, dan reputasi.
2. Rumah 3D ringan / karakter stylized dan interior PC yang dapat dieksplorasi.
3. Website sosial mini dengan video simulatif, pelanggan, dan pekerjaan yang lebih interaktif.
4. Produksi barang, perusahaan, pajak, pekerja dan harga pasar dinamis.
5. Perumahan kos, kota/desa fiktif, peta regional dan ekonomi saling terkait.
6. Pengujian browser Android/iOS/Desktop dan optimasi performa.
