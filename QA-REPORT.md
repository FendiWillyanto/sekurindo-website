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
