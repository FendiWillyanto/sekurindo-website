# Catatan Revisi Sekurindo — 22 Desember 2026

## Dikerjakan
1. Blog: kartu artikel kini menuju `pages/blog-detail.html?id=<id>`; artikel dibaca pada halaman tersendiri. Modal artikel dan CSS terkait dihapus.
2. Partner: entri yang memakai file logo Pertamina EP Cepu tetapi berlabel PP Construction Investment dihapus. Entri Pertamina EP Cepu yang benar tetap ada. Pertamina Patra Logistik tetap dipertahankan karena merupakan nama entitas berbeda.
3. Form Marketing: submit menggunakan Vercel Node.js Function dan Resend untuk mengirim langsung ke `marketing@sekurindo.co.id`; tidak membuka aplikasi email pengunjung. Form mengirim informasi layanan dan kota/lokasi proyek jika diisi.
4. Sertifikat: preview PNG/WebP dan PDF ISO 14001:2015 serta ISO 45001:2018 diperbarui dari gambar sertifikat terbaru yang diberikan.
5. Karir: tidak ditemukan halaman, menu, atau modul Karir/rekrutmen pada source ZIP ini. README menjelaskan bahwa paket hanya berisi website publik. Situs lama `.co.id` perlu ditangani terpisah jika masih aktif.
6. Refactoring: penghapusan renderer/modal blog lama dan CSS/selector yang sudah tidak dipakai. Identitas visual utama dipertahankan.

## Konfigurasi yang masih diperlukan
- Tambahkan `RESEND_API_KEY` dan `RESEND_FROM_EMAIL` pada Environment Variables project Vercel, lalu redeploy.
- Uji pengiriman dengan data uji dan pastikan email benar-benar diterima Marketing.
- Belum ada database lead pada project ini; opsi yang diimplementasikan adalah pengiriman langsung ke email Marketing.

## Catatan verifikasi
Pemeriksaan sintaks JavaScript dan respons dasar endpoint API telah dilakukan. Pengiriman email, rendering lintas perangkat, dan deployment produksi belum dapat diuji dari ZIP lokal.

## v1.3.5 — Perapian halaman detail Blog
- Menyatukan lebar kolom editorial agar judul, gambar utama, dan area baca memiliki hirarki visual yang lebih konsisten.
- Memperbaiki jarak antarbagian, ukuran judul, metadata tanggal, rasio gambar 16:9 desktop, keterbacaan paragraf, dan tampilan mobile.
- Tombol kembali ke Blog dibuat lebih jelas dan konsisten pada bagian atas maupun akhir artikel.
- Tidak mengubah isi artikel, identitas visual utama, data blog, atau struktur URL detail.
- Menambahkan `loading="eager"`, `decoding="async"`, dan `fetchpriority="high"` pada gambar utama artikel.


## AUD-07 — Header contact CTA preserves form state

- Header CTA links from non-contact pages now point directly to the contact form anchor (`#contact-form`).
- On the contact page, same-document anchor clicks are intercepted with `preventDefault()` and use the History API plus smooth scrolling; no document navigation/reload occurs.
- The contact form receives programmatic focus without changing any input values.
- Direct visits with `#contact-form` are handled on page load.
- Added `tabindex="-1"` to the form to make the form itself focusable.
- Bumped the `site.js` cache version to `v=136`.
