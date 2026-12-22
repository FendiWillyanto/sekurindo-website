# QA — revisi 22 Desember 2026

## Perubahan yang diterapkan
- Artikel blog diarahkan ke `pages/blog-detail.html?id=<article-id>` dan konten ditampilkan pada halaman terpisah; renderer modal artikel dihapus.
- Logo Pertamina EP Cepu yang sama tetapi salah diberi label PP Construction Investment dihapus dari daftar klien. Logo Pertamina EP Cepu yang benar dan Pertamina Patra Logistik tetap ada.
- Form kontak mengirim JSON ke `/api/contact`; fungsi Vercel Node.js meneruskan permintaan ke Marketing melalui Resend. Form ditambah pilihan layanan dan kota/lokasi.
- Preview dan PDF ISO 14001:2015 serta ISO 45001:2018 diganti menggunakan dua sertifikat yang diberikan pada 22 Desember 2026.
- Tidak ada halaman/modul Karir atau recruitment pada source ZIP yang diperiksa. Fitur tersebut tidak dibuat ulang atau ditampilkan.
- Perapian kode dibatasi pada komponen yang terdampak agar tidak mengubah desain keseluruhan.

## Pemeriksaan lokal
- `node --check` lulus untuk `site.js`, `blog-detail.js`, `animations.bundle.js`, `motion-source/animations.js`, dan `api/contact.mjs`.
- Uji endpoint API: GET menghasilkan 405 (sesuai endpoint POST-only); POST tanpa konfigurasi Resend menghasilkan 503 (sesuai karena environment variable belum disediakan).
- Kedua PDF sertifikat berhasil dibuat dan memiliki signature PDF `%PDF-1.4`.
- Pemeriksaan referensi aset: logo duplikat tidak lagi direferensikan; file detail blog baru tersedia.

## Belum dapat diverifikasi dari ZIP lokal
- Pengiriman email nyata belum diuji karena `RESEND_API_KEY` dan `RESEND_FROM_EMAIL` hanya dapat disediakan pada Vercel.
- Tidak ada database dalam project. Form saat ini meneruskan pesan langsung ke email Marketing melalui Resend, bukan menyimpan lead ke database.
- Halaman Karir lama di domain/situs terpisah tidak ada di source ZIP ini sehingga tidak dapat diubah dari paket ini.
- Pengujian visual lintas browser/perangkat dan deployment production masih perlu dilakukan setelah deploy.

---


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

## v1.3.3 — Sertifikasi & Akreditasi
- Sintaks site.js, api/contact.mjs dan animations.bundle.js lolos node --check.
- 346 referensi href/src lokal HTML diperiksa: tidak ada file hilang. Empat aset WebP diverifikasi dapat dibaca.
- Uji logika dialog dengan DOM mock Node: 6 siklus (ISO dan UKAS bergantian), termasuk URL gambar, download PDF untuk ISO, penyembunyian dan penghapusan URL download untuk UKAS, close/backdrop, dan fokus kembali ke pembuka: lulus.
- Urutan empat kartu, judul, dan atribut image-only pada beranda serta halaman sertifikasi diverifikasi dari HTML.
- Pengujian browser headless tidak dapat dijalankan karena executable Chromium tidak tersedia di lingkungan ini. Tampilan responsif dan perilaku keyboard native belum terverifikasi di browser aktual; disarankan cek sebelum promosi ke production.
- Tidak ada perubahan aktual pada Vercel/GitHub/DNS, tidak mengirim email, serta tidak memverifikasi secara independen keabsahan klaim akreditasi atau izin merek.

## v1.3.4 — Normalisasi logo ISO 14001
- Perubahan terfokus pada HTML beranda dan CSS logo: bingkai tetap persegi putih, diameter emblem ISO 14001 diperbesar menjadi hampir 100% area dalam, latar persegi abu-abu disembunyikan dengan clip bundar. Tidak mengubah file logo asli.
- Uji statis referensi lokal, sintaks JavaScript, dan integritas arsip dilakukan. Browser headless tidak tersedia; tampilan aktual perlu dicek di Chrome sebelum deployment produksi.

## v1.3.5 — Perapian halaman detail Blog
- `node --check assets/js/blog-detail.js`: lulus.
- Referensi stylesheet `blog-detail-refinements.css` pada `pages/blog-detail.html`: tersedia dan cocok.
- CSS baru membatasi lebar editorial, menyelaraskan judul dan gambar, memperbaiki tipografi/spacing, serta menyediakan breakpoint mobile.
- Browser screenshot otomatis tidak berhasil dijalankan pada lingkungan ini; hasil visual tetap perlu diperiksa di Chrome desktop dan HP setelah deploy/staging.
- Perubahan ini khusus halaman detail artikel, tidak mengubah halaman listing Blog.


## AUD-07 verification (22 December 2026)

| Check | Result | Notes |
|---|---|---|
| Header CTA on homepage | PASS (static) | Target is `pages/kontak.html#contact-form`. |
| Header CTA on internal pages | PASS (static) | Targets `kontak.html#contact-form`. |
| Header CTA on contact page | PASS (code inspection) | Same-document click is prevented from navigating/reloading; History API updates the hash and the form is focused. |
| Direct `#contact-form` URL | PASS (code inspection) | On load, the page scrolls to and focuses the form. |
| Form values | PASS (code inspection) | Handler does not reset or mutate form controls; reset remains only in successful submit handling. |
| JavaScript syntax | PASS | `node --check assets/js/site.js`. |
| Real browser interaction/video | NOT RUN | Browser automation was not available in this environment; perform the three acceptance scenarios on staging and capture evidence before marking AUD-07 Complete. |


## AUD-07 follow-up (22 December 2026)

- Header CTA handling now uses a capture-phase delegated listener for `a[data-contact-form-trigger][href]`, so the same-document contact CTA is intercepted before other click handlers.
- Same-document contact CTA updates the hash with the History API, scrolls to the form, and moves focus without document navigation.
- Homepage CTA remains a normal navigation to the contact page anchor because the homepage does not contain the form.
- Script cache version bumped to `v=141` on all HTML pages.
- `node --check assets/js/site.js`: PASS.
- Browser interaction / Network evidence: NOT RUN in this environment; manual verification remains required before marking AUD-07 Complete.
- See `AUD-07-TEST-PLAN.md` for acceptance test steps.
