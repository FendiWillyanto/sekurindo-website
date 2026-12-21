# QA — branding dan animasi

Pengujian lokal via Chromium headless, HTTP server statis:
- Desktop 1440x900: 9 dokumen HTML, termasuk kedua file 404, berhasil memuat bundle animasi; tidak ada error JavaScript, response lokal 4xx, gambar selesai dimuat yang rusak, atau overflow horizontal yang terdeteksi.
- Mobile 390x844: 9 dokumen HTML berhasil dengan pemeriksaan yang sama; menu mobile dapat dibuka/ditutup, touch scroll native.
- Blog: modal artikel dapat dibuka dan ditutup pada kedua viewport.
- Desktop: smooth wheel scrolling bekerja.
- Reduced motion: scroll smoothing dinonaktifkan, judul tetap terlihat.
- 318 referensi lokal href/src pada dokumen HTML diperiksa, 0 file hilang.
- Sintaks bundle JavaScript lolos node --check.

Batas pengujian: bukan uji perangkat fisik, koneksi produksi Vercel, pengiriman email, semua link eksternal, maupun seluruh kombinasi interaksi. Form kontak tetap mailto. DNS dan domain belum diubah oleh paket ini.

## v1.2 — Glass regression
- Chromium desktop 1440×900 dan mobile 390×844, masing-masing 9 dokumen: bundle siap, tidak ada JavaScript error atau response lokal 4xx, tidak ada overflow horizontal dan gambar selesai dimuat yang rusak.
- Menu mobile, blog modal, desktop wheel scrolling, dan reduced-motion diuji kembali: lulus.
- Inspeksi visual hero desktop/mobile dan kartu beranda: teks terbaca, tidak terpotong.
- 327 referensi href/src lokal diperiksa, tidak ada file hilang.
- Semua aset foto, logo, favicon dan dokumen identik byte-per-byte dengan v1.1.
- Pengujian lokal tidak menjamin kondisi perangkat fisik, layanan pihak ketiga, DNS atau deployment produksi.

## v1.3 — Glass tanpa menutupi foto
- Hero, company banner dan CTA foto kembali identik dengan markup v1.1; tidak ada wrapper glass di atas foto. Overlay kontras bawaan tetap.
- Blur hanya pada sticky navbar. Glass pada kartu, panel teks non-foto, form, dan tombol tetap.
- Pengujian Chromium lokal 9 halaman × 2 viewport (1440×900 dan 390×844), menu mobile, blog modal, wheel dan reduced motion lulus tanpa error JS, 4xx lokal, gambar selesai dimuat rusak atau overflow horizontal terdeteksi.
- 327 referensi lokal valid. Foto/logo/dokumen identik byte per byte dengan v1.2.
- Uji ini tidak meliputi jaringan eksternal, perangkat fisik, Vercel production dan DNS.

## v1.3.1 — Feedback mobile, blog, sertifikat dan kontak
- Chromium lokal pada 1440×900, 390×844, 768×1024: masing-masing 9 dokumen, reduced motion; tidak ada overflow horizontal, error JS atau response lokal 4xx tak terduga. Kesalahan API simulasi 503 memang disengaja. Sumber eksternal tidak diuji.
- Listing beranda: 8 baris teks utuh dengan italic inline, terlihat rapi dalam inspeksi screenshot mobile.
- Foto rkz1726.webp hanya disembunyikan <=767px; desktop/tablet tetap tampil. Diperbaiki juga overflow grid logo klien pada tablet.
- Tiga kartu blog desktop/tablet memiliki tinggi identik; gambar sama tinggi dan CTA sejajar. Featured image dan konten proporsional. Modal blog lolos buka/tutup.
- Tiga sertifikat: modal native dengan preview dari PDF asli pada skala 3×, penutupan Escape dan pemulihan fokus, URL PDF unduh, tidak membuka tab baru. Inspeksi visual mobile lulus. File logo ISO home asli 560×152 tetap, sehingga ketajaman di atas resolusi sumber tidak dapat dijamin; tampilan dibatasi agar tidak diperbesar berlebihan.
- Ikon mail vektor diperbesar. Foto, logo raster asli, PDF dan bundle motion versi v1.3 tidak dimodifikasi.
- Form: pengujian browser dengan mock HTTP 503/200 lulus (pesan error mempertahankan isian; sukses mereset form). Backend Node lulus 9 pemeriksaan termasuk method, origin, field wajib, honeypot, batas ukuran, env kosong, sukses provider mock, penolakan provider dan error jaringan.
- Motion normal smoke test untuk Home, Blog, Sertifikasi desktop 1440 dan mobile 390 lulus; animasi tetap siap dan modal berfungsi.
- 336 referensi src/href lokal statis valid.
- Belum diuji pada perangkat fisik, deployment Vercel sesungguhnya, pengiriman email asli, DNS, atau konfigurasi rate limit. Setup env Resend dan verifikasi mailbox wajib sebelum produksi.

## v1.3.2 — ISO Home
- Chromium lokal, Home pada 1440×900, 768×1024, 390×844, 320×640: tidak ada overflow dokumen, angka standar tidak terpotong, kartu sejajar pada layout tiga kolom. Pada <=350px kartu satu kolom.
- Semua tiga kartu diuji pada empat viewport: modal tampil dengan judul cocok, pratinjau HD dimuat, PDF asli HTTP 200, Escape menutup dialog serta fokus kembali ke kartu. Tidak ada error JavaScript yang terdeteksi.
- Modal halaman Sertifikasi diuji kembali pada desktop dan berfungsi. Inspeksi visual screenshot desktop dan mobile 390px lulus.
- Pengujian terfokus memakai reduced motion; tidak menguji ulang semua halaman, deployment produksi, status legal sertifikasi, ataupun pengiriman email nyata.
