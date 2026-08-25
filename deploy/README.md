# Deploy KRAMA

Situs live: **https://kramain.com** — VM `krama-web` (project `krama-prod-2026`,
zone `asia-southeast2-a`), nginx mem-proxy Next.js lewat `krama.service`,
aplikasi di `/var/www/krama`.

## Cara deploy

Ada dua jalur yang hasilnya sama. Pilih salah satu — jangan tertukar mesinnya,
karena `.ps1` hanya jalan di PowerShell dan `.sh` hanya jalan di bash VM.

### Jalur A — satu perintah dari Windows

Buka **PowerShell di Windows**, di folder proyek:

    .\deploy\deploy.ps1

Skrip itu memeriksa working tree bersih, push ke GitHub, lalu menyuruh VM
menarik kode dan build sendiri. Tidak perlu membuka PuTTY.

### Jalur B — dua langkah, kalau lebih suka lewat PuTTY

Pertama **di Windows**, kirim kodenya ke GitHub:

    git push origin main

Lalu **di VM** (PuTTY), tarik dan deploy:

    sudo bash /var/www/krama/deploy/deploy.sh

Jangan menjalankan `deploy.ps1` di dalam VM. Bash akan menelan backslash-nya
dan memberi pesan membingungkan seperti `.deploydeploy.ps1: command not found`.

## Kenapa skrip ini tidak menyentuh nginx

Pada 25 Agustus 2026 `https://kramain.com` mati sementara `http://` normal.
Gejalanya menyesatkan: mengetik alamat di browser berhasil (browser diam-diam
turun ke http), tapi mengklik tautan gagal — dan hampir semua tautan ke situs
memakai skema https, karena `site.url` di `lib/site.ts` bernilai
`https://kramain.com` dan nilai itu ikut ke canonical, `og:url`, `sitemap.xml`,
serta link "Website" di halaman Kontak.

Penyebabnya bukan sertifikat: sertifikat Let's Encrypt sudah ada dan masih
berlaku. Yang hilang adalah blok `listen 443` di `/etc/nginx/sites-enabled/krama`,
sehingga tidak ada proses yang mendengarkan di port 443 (koneksi dibalas TCP
RST, bukan timeout — timeout berarti firewall, RST berarti tidak ada listener).
Firewall VPC-nya sendiri sudah benar: rule `allow-https` tcp:443 menyasar tag
`https-server`, dan VM memang membawa tag itu.

Dugaan terkuat: proses deploy sebelumnya menulis ulang vhost dengan blok
HTTP-only, menghapus hasil kerja certbot. Pola itu terlihat jelas di skrip
proyek sebelah (`landing-umkm/krama-affiliate/deploy/02-nginx.sh`) yang memakai
`cat > "$AVAIL"` dengan komentar "HTTP dulu, SSL menyusul lewat certbot".

Karena itu `deploy.sh` di sini sengaja tidak punya langkah konfigurasi nginx
sama sekali, dan sebagai pengaman ia menghitung baris `listen ... 443` sebelum
dan sesudah deploy lalu menggagalkan proses kalau jumlahnya berubah.

## Kalau HTTPS terlanjur mati lagi

    sudo certbot --nginx -d kramain.com -d www.kramain.com

Pilih **opsi 1 — reinstall existing certificate**. Opsi 2 menerbitkan
sertifikat baru yang tidak perlu dan memakan jatah rate limit Let's Encrypt.

Jangan menambal dengan mengubah `site.url` di `lib/site.ts` menjadi `http://` —
itu menurunkan situs ke koneksi tanpa enkripsi dan merusak canonical/SEO.

## Kalau VM belum berupa git clone

`deploy.sh` berhenti dengan pesan jelas kalau `/var/www/krama/.git` tidak ada.
Untuk mengubahnya menjadi clone tanpa mengganggu situs yang sedang jalan,
kerjakan manual sekali di VM: clone repo ke folder baru, pindahkan `.env` atau
berkas lokal lain kalau ada, build, lalu tukar foldernya dan restart
`krama.service`. Jangan menghapus vhost nginx dalam proses ini.

## Catatan

- `git merge --ff-only` sengaja dipakai, bukan `reset --hard`: kalau ada
  perubahan lokal di VM yang belum di-push, deploy berhenti alih-alih
  menghapusnya diam-diam.
- Build dijalankan sebagai pemilik `/var/www/krama`, bukan root, supaya
  `node_modules` dan `.next` tidak berpindah kepemilikan ke root.
- Perintah `gcloud` untuk situs ini wajib memakai `--project krama-prod-2026`.
  Project default di gcloud berisi VM lain (`tribuana-vm`, untuk
  tribuanagency.com).

## Kondisi VM yang sudah terverifikasi (25 Agustus 2026)

    /var/www/krama        git clone, pemilik krama:krama, sudah ada node_modules + .next + .npm
    krama.service         Type=simple, User=krama, WorkingDirectory=/var/www/krama
                          Environment=NODE_ENV=production, PORT=3000
                          ExecStart=/usr/bin/npm run start
                          ProtectSystem=strict, ReadWritePaths=/var/www/krama

Unit-nya diperketat (`ProtectSystem=strict`, `ProtectHome=true`), jadi aplikasi
hanya boleh menulis ke `/var/www/krama`. Kalau suatu saat aplikasi perlu menulis
ke lokasi lain, tambahkan ke `ReadWritePaths` — jangan melonggarkan
`ProtectSystem`.

VM-nya e2-small (RAM 2 GB). `next build` muat, tapi tidak lapang. Kalau suatu
saat build gagal dengan pesan kehabisan memori, tambahkan swap di VM sebelum
memperbesar mesin.
