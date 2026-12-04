# Website Resmi CV Dyna Jaya Teknik (`dynajayateknik.web.id`)

Website profil perusahaan & pemesanan jasa **Bengkel Bubut dan Bengkel Milling** untuk **CV Dyna Jaya Teknik** (Buduran, Sidoarjo — Melayani Pengiriman Seluruh Indonesia).

## Cara Mengubah Nomor WhatsApp & Menambah Foto/Video Asli Google Maps
Semua pengaturan ada di satu file: `js/site-config.js`.

1. **Ubah Nomor WhatsApp / Email:**
```js
whatsappNumber: "6281234567890", // Format 628xxx tanpa tanda + atau spasi
phoneDisplay: "+62 812-3456-7890",
email: "info@dynajayateknik.web.id",
```

2. **Tambahkan Foto & Video Asli dari Google Maps:**
   - Buat folder `assets/galeri/` lalu masukkan file `.jpg`/`.png` dan `.mp4` Anda.
   - Daftarkan di array `workshopGallery` pada `js/site-config.js`:
```js
{
  type: "video", // atau "photo"
  category: "video", // atau "photo"
  title: "Bubut As Stainless 2 Meter",
  subtitle: "Workshop Buduran, Sidoarjo",
  duration: "0:24",
  thumb: "assets/galeri/cover-video-1.jpg",
  videoSrc: "assets/galeri/video-bubut-1.mp4"
}
```
Website otomatis menampilkan foto di galeri & lightbox, serta memutar video MP4 langsung di modal pemutar video.

## Cara Upload ke Hosting (`dynajayateknik.web.id`)
Upload seluruh isi folder ini (`index.html`, `robots.txt`, `sitemap.xml`, folder `css/`, `js/`, `assets/`) langsung ke `public_html` di cPanel/hosting Anda.
