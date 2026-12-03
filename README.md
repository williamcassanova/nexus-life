# NEXUS LIFE — Your Life, Your Rules

Game web sandbox ringan berbahasa Indonesia. Mulai dengan Rp20.000 virtual, jelajahi lingkungan rumah, gunakan komputer virtual bergaya Windows, cari pekerjaan, buat konten, upgrade PC, chat dengan keluarga/teman, dan bangun portofolio aset.

## Fitur playable v0.2
- Dunia 3D stylized berbasis Three.js, kamera isometrik, lima NPC berpatroli dengan animasi langkah, interior rumah, furnitur, peta lingkungan, dan pencahayaan siang/malam; fallback Canvas 2D untuk perangkat tanpa WebGL.
- Gerak: WASD / tombol panah, ketuk lokasi tujuan, **E** untuk berinteraksi, tombol arah layar HP.
- Desktop virtual: jendela bisa digeser, dikecilkan, diperbesar, ditutup; Start menu, taskbar, File Explorer.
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
- **v0.2 adalah vertical slice**, bukan keseluruhan visi final. Karakter 3D stylized dibuat dari geometri ringan, bukan manusia fotorealistis. NPC berjalan pada rute sederhana; belum ada simulasi aktivitas otonom penuh, navigasi bebas hambatan atau AI percakapan generatif. Belum ada transaksi saham atau kepemilikan negara yang berjalan penuh.
- Tidak ada backend. Leaderboard hanyalah NPC dan karakter pemain lokal, bukan leaderboard multiplayer global.
- Data tersimpan di browser/perangkat masing-masing; ekspor save untuk backup.
- Desain Windows-inspired, tanpa menggunakan aset sistem operasi Microsoft.

## Roadmap
1. NPC dengan rute, kegiatan harian, memori sosial, dan reputasi.
2. Perluas interior, variasi karakter, collision dan pathfinding.
3. Website sosial mini dengan video simulatif, pelanggan, dan pekerjaan yang lebih interaktif.
4. Produksi barang, perusahaan, pajak, pekerja dan harga pasar dinamis.
5. Perumahan kos, kota/desa fiktif, peta regional dan ekonomi saling terkait.
6. Pengujian browser Android/iOS/Desktop dan optimasi performa.

## Smoke test Chromium
Dengan Chromium yang sudah dibuka menggunakan remote debugging port 9337 dan dev server berjalan, jalankan `node tests/smoke.mjs`. Tes memakai profil browser khusus karena menghapus save pada origin game.

## v0.3 — Living Internet

- NexusSearch merangking situs berdasarkan kata kunci; 15 situs virtual.
- ViewTube, ClipTok, InstaLife dan StreamLive memiliki kanal, konten, pengikut, tayangan, komentar NPC dan pendapatan terpisah.
- NexMarket: pembelian persediaan, penjualan kepada NPC, riwayat transaksi.
- Nexus Business: daftar usaha, kontrak klien, perekrutan dan biaya gaji.
- Nexus Daily, Nexus Mail, Market Lab (grafik fiktif edukatif, tanpa transaksi pasar).
- Nilai inventaris dan modal usaha masuk ke kekayaan bersih; leaderboard NPC berubah mengikuti hari simulasi.
- Semua konten dan transaksi hanya ada di game. Konten multimedia masih berupa metadata simulatif, bukan video/live aktual.
- Smoke test mencakup pencarian, posting, jual beli, perusahaan, dan kotak masuk.

## v0.4 — Third-person & Nexus OS redesign
- Kamera 3D perspektif dari belakang karakter, dengan rotasi drag dan kontrol gerak relatif terhadap kamera. Tap tanah untuk berjalan; kamera direset saat berpindah interior.
- Penyesuaian jarak kamera terhadap dinding/bangunan, fog, dan framing layar portrait/landscape.
- Desktop Windows-inspired dengan ikon SVG orisinal, taskbar terang, pencarian, system tray, pinned apps, Start menu dan titlebar.
- Dekorasi emoji di antarmuka desktop/aplikasi dibersihkan; ikon aplikasi diganti SVG.
- Fallback Canvas 2D tetap tersedia ketika WebGL tidak didukung.
- Smoke test Chromium lulus untuk alur gameplay dan ikon desktop. GPU headless Termux tidak berhasil mengaktifkan WebGL pada pengujian v0.4; visual kamera 3D perlu diperiksa pada browser yang mendukung WebGL.

## v0.5 — Living World controls
- Joystick sentuh analog, tombol lari, WASD + Shift, kamera third-person tetap bisa digeser.
- Gerakan pemain mengikuti delta waktu dengan batas substep. Collision berbentuk lingkaran terhadap bangunan dan furnitur utama; sliding dan pemulihan posisi save yang berada di dalam objek.
- Model manusia low-poly dengan detail wajah, pakaian, sendi siku/lutut, animasi jalan, lari, idle dan rotasi yang diperhalus.
- Papan nama bangunan, detail lingkungan dan ruang kerja.
- Uji collision: node tests/movement.mjs (8 assertion). Smoke Chromium v0.5 berhasil dengan WebGL 3D.
- Batas versi: belum semua objek dekoratif mempunyai collider; tap-to-move belum memakai pathfinding, NPC masih memakai rute sederhana, Safari dan FPS perangkat nyata belum diverifikasi.

## v0.6 — Autonomous Society
- 135 penduduk simulasi, 45 kelompok rumah tangga, 10 profesi; penghasilan, pengeluaran, saldo, aset, jadwal, energi, dan kontak masing-masing.
- Ekonomi NPC berubah setiap hari game; ringkasan harian dan direktori melalui Nexus Society.
- Lima NPC 3D mengikuti tujuan berdasarkan jam dan profesi, dengan collision dasar.
- Chat kontekstual berdasarkan pekerjaan, waktu dan tingkat hubungan. Hubungan bersifat opsional.
- Leaderboard dihitung dari aset dan saldo seluruh penduduk, termasuk pemain.
- Model masyarakat masih agregat: bukan ekonomi tertutup dengan transaksi NPC berpasangan; belum semua NPC dirender atau memiliki rumah fisik tersendiri.
- Uji unit: node tests/society.mjs dan node tests/movement.mjs.

## v0.7 — Business Empire
- EstateHub supports property portfolios, room occupancy, actual NPC tenants, adjustable rent, daily rental transfers, maintenance, and resale.
- Nexus Industry supports four production types, named businesses, materials, batch production, inventory, sales to NPCs, named staff, wages, and a transaction ledger.
- Existing properties migrate to the new portfolio. Old automatic asset payouts are replaced by the new property model.
- NPC purchases and rents debit NPC balances; wages credit NPC balances. Non-rental regional assets still use simulated operating revenue.
- Engine tests: tests/empire.mjs, tests/society.mjs, tests/movement.mjs.
- Browser interface and Safari performance need further validation. Existing service company and new manufacturing businesses are separate; territorial assets are fictional concessions.

## v0.8 — Expanded World
- Peta berukuran 3200×1960 unit, empat kali luas area awal, dengan 4 distrik dan 31 titik lokasi.
- Perumahan, minimarket, desa, kebun, pusat bisnis, kompleks properti, industri dan 8 kendaraan lalu lintas otomatis.
- Interior layanan bersama untuk lokasi bisnis; dekati meja layanan untuk membuka aplikasi terkait.
- Peta interaktif dengan pilihan tujuan dan pathfinding grid sederhana untuk pemain.
- Kendaraan hanya lalu lintas dekoratif, belum dapat dikendarai atau memiliki collision. Tidak semua bangunan dapat dimasuki, lokasi usaha merupakan hub bersama dan belum model properti individual.
- 69 assertion unit lulus; build lulus. Pengujian visual dan browser versi 0.8 belum dilakukan.

## v0.9 — Personal Life
- Smartphone overlay for shopping, inventory, package tracking, chat, private homes, and garage.
- Meals, drinks, basic needs, and six-hour sleep; deliveries become collectible after 30 simulated minutes at the active home.
- Three purchasable private residences and the free starter home, with active residence mapped to its physical building.
- Four jacket colors and three optional room decorations, visible in the 3D renderer.
- Two purchasable vehicles and basic arcade vehicle movement outside buildings.
- Vehicle movement uses the existing simplified collision system, not realistic driving physics. Residential interiors reuse one layout; 3D vehicle and decor visuals have not been checked directly on Safari.
- Personal-life and vehicle unit tests, plus Chromium smoke coverage for shopping, inventory, packages, chat, and residence listings.

## v1.0 — Quality update
- Four graphics presets, render frame caps, adjustable pixel ratio and view distance, optional shadows, filmic tone mapping and continuous daylight.
- Static outdoor geometry instancing to reduce draw calls, live FPS/draw-call monitor.
- Optional synthesized ambience, footsteps, birds and engine audio, volume control.
- World and desktop settings, persistent preferences, basic save validation and storage failure warning.
- Visual assets remain stylized procedural models. Real-device FPS, RAM, audio and WebGL visual quality are not yet benchmarked on iOS; browser regression results should be checked separately.

## v1.1 — Immersive Life
- Timed interaction state machine for opening doors, sitting at the PC, standing, sleeping and collecting parcels.
- Hinged 3D doors, animated joint poses, room parcel models and temporary carried parcel.
- Ready orders can be collected physically near the package spot in the active home; smartphone collection remains available.
- Additional room furnishings and details.
- 11 interaction assertions plus previous engine tests. Chromium smoke passes in Canvas fallback; WebGL smoke reached PC and existing apps, but complete 3D visual and Safari validation remain outstanding.

## v1.2 — Human Intelligence
- Local rule-based NPC decision engine for 135 residents, six personality traits, five goals, needs, mood, social bonds and career progress.
- Decisions update with simulated game hours; conversations retain up to 12 recent memories per NPC.
- Opportunities app: optional NPC project offers, accept/decline/complete, energy cost and actual payment from NPC balance.
- Desktop and phone chat share the same reply engine. NPC world movement reacts to selected activities.
- No external AI, LLM or paid API. Dialogue is intent/template based; not unrestricted natural-language intelligence. Physical NPC coverage is still limited.
- Unit checks: tests/minds.mjs plus existing regression suites. Browser integration and visual verification remain outstanding for v1.2.

## v1.3 — Living Civilization
- 24 independently operating NPC companies in four sectors and four districts.
- Daily production, inventory, actual purchases from NPC balances, supply/demand pricing, capacity expansion and district development indicators.
- Nexus Economy app: market history, business directory, acquisition, company cash transfers, dynamic paid shifts and district statistics.
- Acquired companies continue to operate autonomously; their cash and inventory are included in the player's net worth.
- Existing saves migrate without resetting progress. Initial company capital is deducted from their NPC owners' balances.
- This is a simplified fictional economic simulation, not a closed macroeconomic model. Existing player manufacturing businesses remain separate. District growth is statistical, not physical construction.
- Unit regression and browser smoke checks passed; browser checks ran in Canvas fallback. Safari and full 3D visual verification remain outstanding.

## v1.4 — Dynamic World
- District economic levels unlock up to three new buildings each, subject to available non-overlapping plots. Generated buildings persist in the save and participate in collision, map and service interactions.
- Acquired companies can occupy generated offices, with the company name on the map and 3D signage; offices require sufficient district development.
- 17 physical NPC agents instead of five, with additional district-local destinations and distance-based rendering.
- Deterministic clear/cloudy/rainy weather changes every three in-game hours, animated rain overlay, weather-dependent lighting and nighttime street lamps.
- 183 unit assertions and browser smoke suite passed in Canvas fallback. Full 3D appearance and Safari performance are not verified. New buildings have shared service interiors and NPC navigation remains simplified.

## v1.5 — Clean Interface
- Compact HUD, one collapsible world menu, contextual interaction button, translucent joystick, clean-view toggle.
- Map has a close button and updates the player marker without rebuilding the whole panel. Safe-area-aware controls for portrait and landscape.
- Responsive desktop windows, scrollable app grids, non-overlapping taskbar clock, SVG window controls, smartphone and settings layout.
- Built-in emoji literals removed from all application JS/HTML; interface uses SVG icons and text. Existing save text is cleaned at presentation where applicable.
- Source audit and Chromium gameplay regression passed. Layout bounds checked at 320x568, 390x844, 844x390 and 1280x720 for world, menu, map, phone, settings, desktop and chat.
- Testing used Canvas fallback in Chromium, not a real iPhone/Safari. No graphics/model upgrade in this release; the requested UI overhaul takes priority.

## v1.6 — Desktop usability
- Reworked window focus, stacking, minimize/restore/close, and compact mobile mode; taskbar remains above windows. Show Desktop button gives direct access to app icons.
- Taskbar buttons are updated without recreating them on every focus; application routing and button handlers are explicit.
- Hardware shop accessible from Start, desktop and virtual search. Social links open their actual virtual platforms.
- Files and all five premium apps have a local virtual document editor with create/edit/save/delete. These are text-based workspaces, not actual video renderers, code execution environments or AI models.
- Chromium touch emulation tested all 29 apps for open/minimize/restore/maximize/close, file creation/save, and social navigation. Existing gameplay regression passed in 2D fallback.
- No real Safari device testing, exhaustive testing of every in-app action, or new 3D art in this release.

## v1.7 — Visual refinement
- Procedural tiled grass, asphalt, wood and tile textures; facade details and drifting clouds.
- Shared capsule geometry, refined stylized human features, clothing details, articulated ankles and revised gait.
- Four distinct service interior layouts (retail, cafe, office, business) with matching collision and Canvas fallback layout.
- Existing compact emoji-free UI and desktop controls retained.
- Visual unit checks and Three.js scene-logic checks with a mock renderer passed. Headless Chromium GPU process crashed even with SwiftShader, so actual WebGL rendering, appearance, FPS and Safari remain unverified. The game still supports Canvas fallback. Assets are stylized rather than photorealistic.

## v1.8 — Interactive Computer
- NexusSearch supports six tabs, per-tab back/forward navigation, and saved search history.
- NexWork has six interactive question-based tasks. Incorrect answers do not award virtual money; correct answers consume energy and pay the player.
- File Explorer supports nested folders, creating/editing/deleting files, moving files, and renaming/deleting empty folders. Existing workspace documents migrate in place.
- Design Pro has a template poster editor with live title, subtitle, layout, shape and color controls.
- Code Studio previews a restricted static HTML subset in a sandboxed iframe; no JavaScript, external resources or active forms.
- Notifications displays recent virtual activity and mail, not real push notifications.
- Unit suites, integrated gameplay regression, and six new mobile touch-emulation flows passed. Chromium loaded the 3D canvas in the regression run; full Safari and real-device visual/performance verification are still outstanding.

## v1.9 — Digital Career
- Freelancer contracts with software requirements, document delivery, simulated deadlines and payment from NPC company balances.
- Channel sponsorship offers, digital product sales to NPC customers, startup prototype and capacity upgrades, creator rankings and simulated reviews.
- All new payments and businesses use virtual currency. Document checks are basic length/type checks, not professional quality assessment. Sponsor completion checks new channel activity rather than semantic relevance. Startup prototypes are not deployed publicly.
- Existing save migration, daily simulation and net-worth integration. Unit and mobile touch integration checks passed.

## v2.0 — Living World Expansion
- Continuous 6400 x 1960 world, twice the previous map area, with Nexus City, Port Meridian and Bukit Aruna.
- 12 new fixed locations, four connecting roads, eight additional physical NPCs, three terminals and fare-based virtual intercity travel.
- Regions app offers six purchasable plots. Build a resting house, warehouse or branch of an acquired company; construction completes the next game day and appears physically on the map.
- Intercity supply orders debit player cash and credit supplier balances, consume supplier stock, arrive the next day and sell to NPC customers in the destination region.
- Weekly career/wealth records for existing NPCs. No new population created; 25 physical agents represent the existing population. Houses are rest facilities rather than replacement primary residences; transport uses time advancement and relocation rather than a ride animation.
- Unit, scene-logic, and mobile touch tests passed. Full 3D visuals and Safari performance still require device testing.

## v2.1 — Enterprise Manager
- Manage acquired NPC firms in one app: four staff roles, up to eight staff per firm, wages paid to NPC accounts, production operators and manager-controlled production/maintenance policies.
- Production machines, warehouse racks and delivery vehicles purchased from company cash and included in company assets. Machines wear with production and can be serviced.
- Dispatch company stock to completed regional branches; deliveries consume fleet capacity, arrive the following day, and regional sales credit company cash.
- Thirty-day operational reports, staffing costs, capital purchases and logistics transaction history. Reports use a simplified operational surplus, not full accrual accounting.
- Management requires an acquired NPC firm. Legacy player-founded factories and service businesses retain separate systems. Logistics/sales staff are recorded and paid but do not yet independently affect output or demand; NPC managers automate production and servicing only. Delivery vehicles are capacity records, not new animated world vehicles.
- Existing save migration, unit checks, scene-logic and mobile touch workflow tests.

## v2.2 — Autonomous Society
- Existing residents have household membership, city of residence, adult age, education level, course enrollment and bounded personal histories.
- Household migration costs are debited from NPC balances; physical NPC agents relocate to their assigned city when required.
- NPCs can take five-day courses, gain skills, change careers and establish new firms funded from their own cash. New firms compete in the existing common market.
- Population grows through adult newcomers each seventh game day, capped at 180 residents. Company growth is capped at 48 firms; visible NPC agents remain 25.
- Civilization app offers census, searchable paginated resident profiles, household members, company directory and event timeline. Nexus Daily now reports simulation events.
- Household membership represents shared housing, not simulated biological genealogy. Ages are static, migration is simplified, and no birth/death simulation or separate local market per city is implemented.
- 29 autonomy assertions, 100-day autonomy/company simulation, mobile touch integration, and regression checks.

## v2.3 — Navigation and stability
- Cached collision grid and A-star navigation with diagonal movement, obstacle checks, route smoothing and exact reachable destinations.
- NPC path planning staggered at 120 ms intervals; agents move along planned paths with frame-time-adjusted speed. Rebuild navigation when physical buildings change.
- World interaction scans avoid sorting all actors and buildings each frame. Map clicks use the SVG coordinate transform, including on portrait screens.
- Opening world menus and maps pauses movement; keyboard input respects overlays, focus loss clears movement, and hidden pages save progress.
- Intercity travel displays a route/arrival panel after committing the fare, destination and elapsed game time. It is not a fully animated vehicle ride.
- Navigation tests, cross-city mobile touch tests, and gameplay smoke regression passed. Test save seeding now runs at page initialization to avoid visibility-save races. Actual Safari FPS and 3D rendering are not verified.

## v2.4 — Living City
- Physical NPCs choose local venues from activity, city and assigned branch roles. They follow navigation paths to entrances, enter after arrival and emerge when their destination changes.
- Service rooms show up to four occupants from physical arrivals and scheduled local residents. Staff use simple working gestures; occupants are visual representations, not independently simulated shop transactions.
- Eight road vehicles follow defined routes through the three cities, including short stops at intersections. They are decorative traffic, not a full traffic or passenger AI system.
- Owned car boarding and disembarking use a short pose and vehicle transition. Regional projects show foundation and structure stages before completion.
- All unit suites, ten mock-renderer scene scenarios, regional touch integration and gameplay smoke checks passed. Actual WebGL appearance and Safari FPS remain unverified; the latest browser regression used Canvas fallback.

## v2.5 — Personal Life
- Home kitchen with three recipes, ingredient inventory, and direct local purchases at markets and food counters. Cooking consumes virtual ingredients and advances the game clock by 20 minutes.
- Abstract character condition and activity journal, plus rest recovery; this is a game statistic, not a real health model.
- Two additional purchasable primary residences in Port Meridian and Bukit Aruna. Selecting a residence changes the active home and package destination; moving requires collecting existing orders.
- Three per-home interior color themes, two extra jackets, smartphone activity page and contextual face-to-face NPC dialogue with saved conversation history.
- Existing saves migrate without resetting progress. Interior geometry is still shared between primary houses; decoration items remain shared inventory. Cooking is menu-based, not a fully animated simulation. NPC dialogue remains rule-based.
- Daily-life unit tests, all prior unit suites, ten mock-renderer scene checks, and mobile touch tests for cooking, local shopping and intercity home selection passed. Real Safari rendering and FPS remain unverified.

## v2.6 — Creator Studio
- Editable title-card video timeline with up to 12 scenes, durations, captions, background colors, fade/slide motions and playback.
- Independently positioned poster objects, file search and project duplication.
- HTML/CSS preview restricted to an allowlisted static subset in a sandboxed iframe.
- Saved projects can be published to fictional creator platforms with persistent thumbnails and rule-based audience scores. No real media encoding or online uploads.

## v2.7 — Professional Career
- Career Center offers four career tracks, company vacancies, two-question interviews, skill courses and project portfolios.
- Accepted employees must visit the designated shared office and complete a task during the game workday. Each successful shift advances game time by an hour, consumes virtual energy and transfers pay from the NPC firm's cash to the player.
- Promotion requires completed shifts and skill milestones; four levels with increasing virtual pay. An acquisition of the employer ends the employment on the next simulated day.
- Competition figures estimate eligible NPCs, not individual simulated interviews. Portfolios and quizzes use simple rule-based scoring. Workplaces reuse existing office interiors.
- Career unit tests, mobile touch workflows for application, academy and office salary, all previous unit suites, and gameplay regression passed. Latest browser tests used Canvas fallback, not verified Safari/WebGL rendering.

## v3.0 — Nexus OS / Desktop-only
- Launch directly into the virtual laptop. No character exploration, world renderer, travel, physical needs or mandatory rest. Jobs and employment are accessible remotely from apps.
- Existing economy, NPC, business, creative editor and career saves are retained. Legacy pending personal delivery orders are refunded once during migration; previously owned personal assets remain recorded.
- Compact default desktop, categorized searchable Start menu, configurable shortcuts, three wallpapers, two UI densities, pinned taskbar apps and dedicated SVG icons for all 35 apps.
- Next-day control advances the fictional economy. Existing job and contract rules remain, except physical location, work-hour and energy requirements in desktop mode.
- Build no longer includes Three.js. Old world source and unit tests are retained for compatibility, not used by the production entry point.
- All 25 unit/logic suites passed. Browser touch tests opened, maximized, minimized, restored and closed all 35 apps; 20 consecutive jobs without rest, remote salary payment and four viewport sizes passed. Real Safari verification remains outstanding.
- Production transfer size is approximately 67 kB gzip (HTML, CSS and JS).

## v3.1 — System utilities
- Five new built-in apps: Task Manager, Terminal, Notepad, Calculator and Downloads.
- Terminal provides an allowlisted simulation of file, arithmetic and app commands; it never invokes a real shell. Calculator uses a restricted arithmetic parser.
- Notepad shares documents with File Explorer; Explorer supports name/recent sorting. Store offers a persistent simulated download queue, completion and cancellation refunds.
- Task Manager displays simulated resource usage and can close virtual apps. Dark/light appearance, three icon sizes and desktop/taskbar context-menu pinning.
- All 26 logic suites and 40 application window touch tests passed; four viewport sizes passed. Utility integration tests passed, including download/refund and theme controls.
- Hardware readings and downloads are fictional. Actual Safari and real-device long-press behavior remain unverified. No arbitrary device-resolution changes or real executable installation.

## v3.2 — Virtual Internet
- Nexus Hosting provides up to eight unique local .nexus domains, daily virtual hosting fees and website snapshots published from Code Studio. Pages render inside a restricted sandbox, without external requests or script execution.
- Site visit counts and optional digital product purchases are simulated daily; purchases transfer NPC balances to the player. Hosting suspends when the virtual balance cannot cover its fee.
- Browser searches include published sites, direct domain navigation and persistent bookmarks.
- Nexus Community supports discussion threads, player replies and rule-based NPC replies on the following game day.
- Nexus Mail supports composing messages to fictional residents, sent mail, and next-day rule-based replies alongside the existing inbox.
- All 28 unit/logic suites and targeted virtual internet touch workflows passed. There are 42 app icons. Websites and emails exist only in this local simulation; no external domain registration, real hosting, SMTP, or real multiplayer. Real Safari testing remains outstanding.
