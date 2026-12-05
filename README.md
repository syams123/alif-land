# Alif Land · Sprint 01
React 19 + TypeScript + Vite 7. Versi 0.1.0. Syams Digital.

## Jalankan
Node.js 22 atau 24. Ekstrak ZIP, buka terminal pada folder alif-land.
```
npm ci
npm run dev
```
Buka URL yang ditampilkan terminal. Untuk build produksi:
```
npm run build
npm run preview
```
PWA hanya aktif pada build produksi melalui HTTPS atau localhost. Setelah kunjungan pertama selesai dan cache terpasang, splash dan welcome dapat dibuka offline. Instal melalui menu browser Android atau Safari iOS > Bagikan > Tambahkan ke Layar Utama (jika tersedia).

## GitHub Pages
Buat repository baru alif-land. Unggah isi folder termasuk .github, tanpa node_modules. Di Settings > Pages pilih GitHub Actions. Push ke main atau jalankan workflow Deploy Alif Land. Alternatif: unggah isi dist ke branch hosting terpisah dan aktifkan Pages dari root branch tersebut.
Base relatif sudah disiapkan untuk repository project page.

## Ruang lingkup
Splash dengan artwork asli, animasi masuk dan kilau bintang, progress yang menunggu decode gambar dan durasi intro 2,4 detik, sambutan otomatis, replay, tampilan adaptif, ikon, manifest, service worker. Persentase menggambarkan tahapan intro, bukan jumlah byte download. Logo dan maskot masih satu ilustrasi, bukan sprite terpisah. Belum ada mini-game, APK, IPA, suara, maupun peta dunia.

## Smoke test
Setelah build: pip install playwright; playwright install chromium; python tests/smoke.py.
