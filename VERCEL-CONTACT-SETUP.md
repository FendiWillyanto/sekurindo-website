# Sekurindo v1.3.1 — Aktifkan pengiriman formulir
Form menggunakan POST JSON ke /api/contact (Vercel Node.js Function), lalu Resend mengirim email langsung ke marketing@sekurindo.co.id. Form tidak membuka aplikasi email pengunjung. Tidak memakai akun atau API key GWS. Link alamat email eksplisit tetap mailto untuk pengunjung yang memilih mengirim email manual.

1. Buka https://resend.com/domains dan tambahkan domain/subdomain pengirim milik Sekurindo; misalnya notify.sekurindo.com jika DNS dikelola sendiri. Pastikan administrator menyetujui konfigurasi. Tambahkan hanya record verifikasi pengiriman yang Resend minta, tanpa mengganti MX root, SPF lama, atau nameserver secara sembarangan.
2. Setelah Verified, buat API key Sending access, dibatasi ke domain tersebut: https://resend.com/api-keys.
3. Di project sekurindo-website (bukan GWS), Vercel → Settings → Environment Variables. Tambahkan:
   - RESEND_API_KEY = API key baru dari Resend (rahasia).
   - RESEND_FROM_EMAIL = alamat pengirim di domain terverifikasi, contoh Sekurindo Website <website@notify.sekurindo.com>.
   - Pilih Preview dan Production sesuai pengujian. Jangan taruh key di GitHub atau kode browser.
4. Redeploy branch setelah menyimpan environment variables. Framework Other, root directory repository, tanpa build command. Pertahankan cleanUrls.
5. Buka preview /api/contact di browser: GET harus menjawab 405 JSON. Ini normal karena endpoint hanya menerima POST.
6. Buka halaman Kontak Kami, masukkan data uji, klik Kirim Pesan. Pastikan Resend menerima permintaan dan status Delivered serta email asli diterima di mailbox marketing@sekurindo.co.id. Status frontend sukses berarti provider menerima pesan, bukan jaminan pesan masuk inbox.
7. Sebelum production, atur rate limiting di Vercel Firewall untuk POST /api/contact sesuai plan; honeypot, validasi, dan pemeriksaan Origin di source bukan pengganti rate limiting. Pastikan mailbox tujuan masih aktif.
8. Preview dengan Python http.server hanya menampilkan frontend; tidak menjalankan Vercel Function. Gunakan deployment Vercel untuk uji end-to-end.

Dokumentasi:
- https://vercel.com/docs/functions/runtimes/node-js
- https://vercel.com/docs/environment-variables
- https://resend.com/docs/api-reference/emails/send-email

Tidak ada API key, perubahan DNS, atau deploy yang disertakan otomatis dalam ZIP.
