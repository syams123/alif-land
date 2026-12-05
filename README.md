# Alif Land · Sprint 02 v0.2.0
React + TypeScript + Vite PWA. Syams Digital.
## Fitur
Splash Sprint 01, peta 3D bergambar, 8 mini-game pengenalan, mewarnai bintang, koleksi 8 bintang yang tersimpan lokal, bantuan Mubarak, efek suara sintetis, animasi, dan mode offline setelah cache selesai. Tidak ada iklan, login, atau pengiriman data. Mini-game adalah prototipe satu pertanyaan per lokasi, bukan kurikulum lengkap.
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
