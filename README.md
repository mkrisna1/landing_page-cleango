# CleanGo Landing Page

Landing page publik untuk mengunduh aplikasi Android CleanGo dan membuka portal admin yang sudah tersedia.

```powershell
cd 'C:\coding\s3\PBL\landing page'
npm ci
npm run dev
```

Preview pengembangan tersedia di `http://127.0.0.1:3122/`.

Jalankan `npm run build` untuk menghasilkan situs statis di folder `out/`. Publikasikan isi folder tersebut ke layanan hosting statis. Situs yang sudah dibangun hanya membutuhkan hosting file HTML, CSS, dan JavaScript.

Tombol unduh mengarah ke APK Android resmi. Tombol Masuk Admin membuka portal di `https://cleango.my.id/login`. Kedua alamat dapat diganti melalui `CLEANGO_APP_DOWNLOAD_URL` dan `CLEANGO_ADMIN_URL` di `.env.local` sebelum build.
