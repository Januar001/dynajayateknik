# Website Resmi CV Dyna Jaya Teknik (`https://dynajayateknik.web.id/`)

Website profil perusahaan & pemesanan jasa **Bengkel Bubut dan Bengkel Milling** untuk **CV Dyna Jaya Teknik** (Buduran, Sidoarjo — Melayani Pengiriman Seluruh Indonesia).

---

## Cara Upload ke Hosting (`dynajayateknik.web.id`)
Upload seluruh isi folder ini ke `public_html` di cPanel/hosting Anda, **termasuk file tersembunyi `.htaccess`**:
- `index.html`
- `.htaccess` *(redirect otomatis HTTPS + kompresi GZIP + cache cepat untuk SEO)*
- `robots.txt` & `sitemap.xml` *(Google Image Sitemap 32+ foto hasil kerja)*
- `site.webmanifest`
- Folder `css/`, `js/`, dan `assets/`

---

## 3 Langkah Wajib Setelah Upload Agar Cepat Muncul di Halaman 1 Google
1. **Daftarkan ke Google Search Console (`search.google.com/search-console`):**
   - Tambahkan properti `https://dynajayateknik.web.id/` (verifikasi DNS TXT atau upload file HTML verifikasi ke `public_html`).
   - Buka menu **Sitemaps** -> masukkan `sitemap.xml` -> klik **Submit**.
   - Buka menu **URL Inspection** -> ketik `https://dynajayateknik.web.id/` -> klik **Request Indexing**.
2. **Tautkan Website ke Profil Google Business / Google Maps Anda:**
   - Buka profil **Bengkel Bubut dan Bengkel Milling Sidoarjo - CV Dyna Jaya Teknik** di Google Business Profile.
   - Isi kolom **Situs Web (Website)** dengan `https://dynajayateknik.web.id/`. Ini memberikan sinyal Local SEO paling kuat agar muncul di paket peta (*Google Maps Pack*) saat orang mencari *"bengkel bubut sidoarjo"* atau *"bengkel bubut buduran"*.
3. **Minta Ulasan Pelanggan dengan Kata Kunci Layanan:**
   - Saat pesanan selesai, kirim tautan Google Maps Anda (`https://share.google/6yA0aMo5Yoc7D6NAG`) ke pelanggan dan minta testimoni singkat (misal menyebut *bubut presisi*, *milling*, *bushing bronze*, atau *pengiriman cepat*).

---

## Cara Mengubah Kontak atau Menambah Foto/Video
Buka file `js/site-config.js` untuk mengubah nomor WhatsApp (`6281233369897`), jam operasional, atau menambah foto/video baru di array `workshopGallery`.
