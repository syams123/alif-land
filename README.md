# Alif Land · Sprint 05 v0.5.0 — Magic Playground
React + TypeScript + Vite PWA. Syams Digital.
## Fitur
Splash Sprint 01, peta 3D bergambar, 8 mini-game pengenalan, mewarnai bintang, koleksi 8 bintang yang tersimpan lokal, bantuan Mubarak, efek suara sintetis, animasi, dan mode offline setelah cache selesai. Tidak ada iklan, login, atau pengiriman data. Istana Hijaiyah memiliki 29 huruf (termasuk hamzah), kartu belajar, kuis acak 5 soal, latihan dengar dengan petunjuk teks, dan progres lokal. Rumah Pelangi memiliki 97 lembar gambar natural dengan area warna terdeteksi: 13 kendaraan, 11 hewan, 8 bangunan, 10 tanaman, 9 keluarga, 7 keajaiban dunia modern, 10 pemandangan dan 29 huruf Hijaiyah. Palet 24 warna dan pilihan warna bebas, isi warna per bagian, krayon bebas, penghapus warna isian, undo/redo, galeri lokal, export PNG 1000×700. 68 gambar baru hasil generasi ilustrasi hitam putih; 29 huruf Arab dirender dari font Noto Sans Arabic untuk ketepatan bentuk. Area tertutup diberi warna sentuhan, detail terbuka dapat diwarnai dengan krayon. Karya Sprint 04 lama masih tersedia di Galeri Karyaku (label karya lama). Simpan karya sebelum keluar. Magic Playground menambah empat permainan dengan 3 level masing-masing: Sekolah Alif (memory, 3/4/6 pasangan), Taman Balon (5/8/10 balon warna), Pulau Puzzle (2×2, 3×3, 4×4), Kebun Angka (menghitung, tambah, kurang). 12 medali level tersimpan lokal; satu bintang peta per lokasi, tidak ada timer yang menghukum atau kehilangan nyawa. Rumah Mubarak dan Kampung Saleh masih berupa prototipe. Suara Arab memakai speech synthesis perangkat dan memerlukan voice Arab yang tersedia; bukan rekaman guru dan tidak menjamin makhraj atau akses offline.
## Update GitHub Pages tanpa Node.js di laptop
1. Ekstrak ZIP. Buka folder alif-land.
2. Buka https://github.com/syams123/alif-land/upload/main.
3. Unggah folder src dan public serta package.json, package-lock.json, README.md, TEST-RESULTS.txt (jangan unggah folder alif-land sebagai pembungkus).
4. Commit changes. Pertahankan workflow GitHub Pages yang sudah aktif; jangan membuat workflow kedua.
5. Buka tab Actions; tunggu build/deploy hijau. Buka https://syams123.github.io/alif-land/ dan refresh setelah deployment.
## Pengembangan lokal
Node.js 22 atau 24: npm ci, npm run dev. Build: npm run build; npm run preview.
PWA aktif pada build produksi melalui HTTPS atau localhost. Instal melalui menu browser Android atau Safari iOS > Bagikan > Tambahkan ke Layar Utama (jika tersedia). Ini bukan APK atau IPA native.
## Pengujian
Setelah build: pip install playwright; playwright install chromium; python tests/smoke.py.

## Sprint 05.1
- Portrait splash fills the browser viewport, landscape art retained.
- Original music starts after tapping Mulai; mute from map.
- Studio Suara: choose a letter, record, stop and audition. Download each clip and index.json into public/audio/hijaiyah to share with all players. Local recordings are private.
- All 97 art masks reprocessed; background fill requires explicit mode; old works migrated by overlap.
- Progress works locally. To enable optional online anonymous login and ranking, create a Firebase web project, enable Anonymous Authentication, create Firestore and publish firestore.rules. Add the four public web configuration fields in .env.local for local builds or GitHub Actions repository Variables (Settings > Secrets and variables > Actions > Variables), matching .env.example. Re-run workflow. Parent must opt in. No real name required. Anonymous accounts persist in the same browser only; clearing browser data can lose access. Ranking is client-derived, not cheat-proof. Drawings and recorded voices remain local unless explicitly exported.
