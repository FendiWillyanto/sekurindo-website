# SEKURINDO — Website Company Profile

Website company profile Sekurindo dalam bentuk website statis HTML, CSS, dan JavaScript. Paket ini tidak menyertakan CMS, panel admin, login, HR, maupun fitur recruitment.

## Deploy ke Vercel
Website tidak memerlukan proses build.

1. Ekstrak ZIP.
2. Upload folder project ke GitHub.
3. Import repository tersebut di Vercel.
4. Atur:
   - Framework Preset: **Other**
   - Root Directory: **./** (folder yang berisi `index.html` dan `vercel.json`)
   - Build Command: **kosongkan**
   - Output Directory: **.**
5. Klik **Deploy**.

## Halaman publik
- `index.html` — Beranda
- `pages/bidang-keamanan.html` — Bidang Keamanan
- `pages/bidang-kebersihan.html` — Bidang Kebersihan
- `pages/sumber-daya-manusia.html` — Sumber Daya Manusia
- `pages/sertifikasi.html` — Sertifikasi
- `pages/blog.html` — Blog
- `pages/kontak.html` — Kontak
- `404.html` — Halaman tidak ditemukan

## Fitur yang tidak disertakan
Paket ini hanya untuk website publik. Halaman CMS/admin, login, registrasi, dashboard HR, recruitment, lowongan, dan portal pelamar tidak disertakan. URL lama untuk fitur tersebut tidak tersedia pada paket ini.

## Catatan teknis
- Website menggunakan file statis dan dapat di-host di Vercel tanpa backend.
- Form kontak mengirim data melalui `POST /api/contact` ke fungsi Vercel, lalu meneruskan pesan ke marketing@sekurindo.co.id melalui Resend. Pengiriman membutuhkan `RESEND_API_KEY` dan `RESEND_FROM_EMAIL` di Environment Variables Vercel.
- Artikel blog awal ditampilkan dari data bawaan JavaScript/localStorage. Setiap artikel memiliki halaman detail dengan URL unik berbasis ID. Pengelolaan artikel lintas perangkat memerlukan CMS atau backend terpisah.
- Tidak ada akun admin, akun HR, atau autentikasi pengguna pada paket ini.

## Struktur folder
- `assets/css/` — Stylesheet website
- `assets/js/` — JavaScript website
- `assets/images/` — Logo, foto, galeri, aset layanan, dan logo klien
- `assets/documents/` — Company profile dan sertifikat ISO
- `pages/` — Halaman publik

## Update branding dan motion
- Tab browser beranda: PT. SEKURINDO, dengan favicon perisai dari aset logo asli. Halaman lain menggunakan judul halaman dan nama perusahaan.
- GSAP + ScrollTrigger untuk hero dan animasi reveal saat scroll, Motion untuk interaksi tombol, Lenis untuk smooth wheel scroll desktop.
- Aset foto, isi konten, logo header/footer, dan struktur halaman awal dipertahankan.
- Touch scroll mobile tetap native. Reduced motion dihormati. Tidak ada CDN animasi.
- File bundle sudah siap di assets/js/animations.bundle.js; Vercel tetap menggunakan konfigurasi statis semula.
- Untuk mengubah kode animasi saja: cd motion-source, npm ci, npm run build.
- Preview tanpa instalasi dependensi: jalankan `python -m http.server 8000` pada root project dan buka http://localhost:8000.
- Form kontak v1.3.1 memakai Vercel API + Resend; konfigurasi diperlukan (lihat VERCEL-CONTACT-SETUP.md).

## v1.3 — Glass refinement (foto tetap jelas)
- Frosted glass pada sticky navbar, submenu, form kontak, serta tampilan translucent pada kartu layanan, nilai perusahaan, blog, sertifikasi, dan informasi kantor.
- Palet navy, kuning, putih, foto, logo, konten, URL, serta konfigurasi Vercel tetap dipertahankan.
- Efek blur hanya pada navbar, tanpa panel glass di hero, company banner atau CTA foto. Hero dan banner kembali ke layout asli dengan overlay kontras bawaan. Fallback background dan preferensi reduced motion tetap tersedia.
- Paket ini sudah berisi seluruh source dan bundle; cukup replace isi folder repository yang benar seperti panduan deploy.


## v1.3.1 — QA feedback
- Listing kekuatan kami: paragraf utuh dan teks miring tidak terpisah.
- Foto satpam detail keamanan disembunyikan untuk viewport <=767px saja.
- Ikon email SVG lebih besar; sertifikat dirender dari PDF asli pada skala 3x untuk modal dan kartu. Logo ISO beranda asli tetap (560×152 px) dengan ukuran display terkendali; sumber logo resolusi lebih tinggi belum tersedia.
- Kartu blog sejajar, featured image dan copy proporsional.
- Sertifikat dibuka dalam dialog native, PDF asli dapat diunduh.
- Form kontak memakai /api/contact dan Resend; lihat panduan pengaturan. Tidak ada API key di repository.

## v1.3.2 — Standar ISO Home
- Mengganti strip logo raster beresolusi rendah dengan tiga kartu teks responsif dan ikon perisai SVG dekoratif (bukan logo resmi ISO).
- Setiap kartu membuka modal sertifikat asli, dengan opsi unduh PDF. Tombol Lihat Selengkapnya tetap menuju halaman Sertifikasi.
- Foto, konten, form/API Resend, animasi, serta seluruh perbaikan QA v1.3.1 tetap.

## v1.3.3 — Sertifikasi & Akreditasi
- Beranda: empat kartu dengan aset gambar yang diberikan pemilik proyek; urutan ISO 9001:2015, ISO 14001:2015, ISO 45001:2018, UKAS.
- Desktop ≥1200 px: empat kolom; tablet dan mobile: dua kolom.
- Halaman Sertifikasi & Akreditasi juga memuat empat kartu. Ketiga sertifikat ISO menggunakan PDF dan preview HD lama; UKAS membuka gambar tanpa tombol unduh PDF.
- Konfigurasi Vercel, API kontak, bundle animasi, foto, dan halaman lain dipertahankan. Situs statis tidak membutuhkan build baru.
- Logo UKAS/LRQA dan logo sertifikasi yang diberikan perlu dipastikan status, ruang lingkup, dan izin penggunaannya oleh perusahaan sebelum publikasi. UKAS adalah akreditasi untuk lembaga sertifikasi, bukan sertifikat ISO tambahan.

## v1.3.4 — Normalisasi logo ISO 14001
- Bingkai putih seragam dan logo ISO 14001 diperbesar dengan clipping melingkar CSS agar sebanding dengan ISO 45001. File gambar asli dipertahankan utuh.
- Cache-busting stylesheet beranda diperbarui. Dialog sertifikat/PDF, UKAS dan pengaturan deployment tetap.


## Revisi 22 Desember 2026
- Artikel blog dibuka pada halaman detail tersendiri, bukan modal.
- Logo Pertamina EP Cepu yang terduplikasi dan salah label telah dihapus; logo Pertamina Patra Logistik tetap dipertahankan sebagai entitas berbeda.
- Form kontak mengirim pesan ke Marketing melalui Vercel Function dan Resend, dengan pilihan layanan serta kota/lokasi proyek.
- Sertifikat ISO 14001:2015 dan ISO 45001:2018 diperbarui menggunakan dokumen yang diberikan pada 22 Desember 2026.
- Paket website publik ini tidak memuat halaman atau modul Karir/rekrutmen; tidak ada section Karir aktif pada source yang diterima.
- Refactoring dibatasi pada kode yang terkait revisi agar tampilan dan fungsi lain tidak berubah tanpa dasar.
