# Deployment Sekurindo — branding dan animasi

1. Pastikan folder lokal merupakan clone repo Sekurindo (bukan GWS). Jalankan git remote -v, git branch --show-current, git status.
2. Backup perubahan lokal; ekstrak isi ZIP ke folder clone yang benar, pertahankan .git. Jangan taruh file ZIP atau folder ZIP kedua di dalam repo.
3. Preview: python -m http.server 8000, lalu buka http://localhost:8000.
4. Cek git status dan git diff --stat. Commit dan push ke branch production yang memang dipakai project Sekurindo di Vercel.
5. Buka project sekurindo-website, cek Deployments sampai Ready. Framework Other, tidak perlu build command, output folder existing (root).
6. Pastikan preview sudah benar, kemudian cek Domains untuk sekurindo.com dan www.sekurindo.com.
7. DNS: gunakan nilai yang ditampilkan Vercel. Jangan mengubah nameserver atau domain GWS maupun sekurindo.co.id.
8. DNS awal sekurindo.com menunjukkan MX @ -> sekurindo.com dan CNAME mail -> sekurindo.com, sehingga perubahan A @ berpotensi mengganggu email. Konfirmasi layanan email dengan administrator dan pindahkan target mail ke hostname server yang benar jika masih diperlukan, sebelum cutover A @. Simpan backup DNS, termasuk FTP dan TXT SPF.
9. Pastikan domain valid, HTTPS aktif, website dapat diakses, dan tes email jika layanan email masih aktif.

Tidak ada konfigurasi DNS atau deployment eksternal yang diubah oleh paket ini.

## v1.3.1
Sebelum uji form kontak di preview/production, ikuti VERCEL-CONTACT-SETUP.md. DNS dan domain masing-masing tetap terpisah.
