#!/usr/bin/env bash
#
# Deploy KRAMA ke VM krama-web.
#
# ATURAN UTAMA SKRIP INI: tidak pernah menulis, menimpa, atau menyentuh
# konfigurasi nginx. Blok SSL di /etc/nginx/sites-enabled/krama adalah milik
# certbot sepenuhnya. Pada 25 Agustus 2026 blok `listen 443` di file itu
# hilang padahal sertifikatnya masih ada, sehingga https://kramain.com mati
# total sementara http masih jalan — akibatnya setiap tautan https (hasil
# Google, share WhatsApp, link di halaman Kontak) berujung halaman error.
# Karena itu langkah "konfigurasi nginx" sengaja TIDAK ada di sini, dan di
# akhir skrip ada pemeriksaan yang menggagalkan deploy kalau blok SSL sampai
# berubah.
#
# Jalankan DI DALAM VM:
#   sudo bash /var/www/krama/deploy/deploy.sh

set -euo pipefail

APP_DIR=/var/www/krama
SERVICE=krama
VHOST=/etc/nginx/sites-enabled/krama
DOMAIN=kramain.com
BRANCH=main

step() { echo; echo "==> $*"; }
fail() { echo; echo "!! GAGAL: $*" >&2; exit 1; }

[ "$(id -u)" -eq 0 ] || fail "jalankan dengan sudo: sudo bash $0"

step "1/7 Periksa asumsi"
[ -d "$APP_DIR/.git" ] || fail "$APP_DIR bukan git clone. Skrip ini men-deploy dengan git pull; lihat deploy/README.md bagian 'Kalau VM belum berupa git clone'."
systemctl cat "$SERVICE" >/dev/null 2>&1 || fail "service '$SERVICE' tidak ditemukan"
[ -f "$VHOST" ] || fail "vhost $VHOST tidak ada"
command -v curl >/dev/null || fail "curl belum terpasang (apt install curl)"
OWNER=$(stat -c %U "$APP_DIR")
echo "    app: $APP_DIR (pemilik: $OWNER)   service: $SERVICE"

# Semua perintah build dijalankan sebagai pemilik folder, bukan root, supaya
# node_modules dan .next tidak berubah jadi milik root — itu bikin deploy
# berikutnya gagal dengan error permission yang membingungkan.
#
# HOME sengaja dipaksa ke $APP_DIR, bukan diambil dari /etc/passwd: cache npm
# yang sudah ada memang tinggal di /var/www/krama/.npm, dan user `krama` adalah
# user layanan yang home-nya belum tentu ada. Kalau HOME salah, `npm ci` gagal
# saat menulis cache.
as_owner() { sudo -u "$OWNER" env HOME="$APP_DIR" bash -lc "cd '$APP_DIR' && $*"; }

step "2/7 Catat kondisi SSL sebelum deploy"
SSL_BEFORE=$(grep -c 'listen.*443' "$VHOST" || true)
echo "    baris 'listen ... 443' di vhost: $SSL_BEFORE"
if [ "$SSL_BEFORE" -eq 0 ]; then
  echo "    PERINGATAN: vhost belum punya blok 443 — HTTPS sedang mati."
  echo "    Perbaiki dengan: sudo certbot --nginx -d $DOMAIN -d www.$DOMAIN"
  echo "    lalu pilih opsi 1 (reinstall existing certificate)."
fi

step "3/7 Ambil kode terbaru dari GitHub"
as_owner "git fetch --prune origin"
# --ff-only sengaja dipilih: kalau ada perubahan lokal di VM yang belum
# di-push, deploy berhenti dengan jelas alih-alih menghapusnya diam-diam.
as_owner "git merge --ff-only 'origin/$BRANCH'" \
  || fail "tidak bisa fast-forward ke origin/$BRANCH — ada perubahan lokal di VM. Periksa dengan: sudo -u $OWNER git -C $APP_DIR status"
echo "    sekarang di: $(as_owner 'git log --oneline -1')"

step "4/7 Pasang dependency"
as_owner "npm ci"

step "5/7 Build"
as_owner "npm run build"

step "6/7 Restart service"
systemctl restart "$SERVICE"
sleep 3
systemctl is-active --quiet "$SERVICE" || fail "service '$SERVICE' tidak aktif setelah restart. Lihat: journalctl -u $SERVICE -n 50 --no-pager"
echo "    $SERVICE aktif"

step "7/7 Verifikasi"
# Port diambil dari vhost, bukan ditebak, supaya tetap benar kalau suatu saat
# port aplikasinya diubah.
PORT=$(grep -oP 'proxy_pass\s+https?://127\.0\.0\.1:\K[0-9]+' "$VHOST" | head -1 || true)
PORT=${PORT:-3000}
curl -fsS -o /dev/null --max-time 20 "http://127.0.0.1:$PORT/" || fail "aplikasi tidak menjawab di port $PORT"
echo "    aplikasi menjawab di 127.0.0.1:$PORT"

SSL_AFTER=$(grep -c 'listen.*443' "$VHOST" || true)
[ "$SSL_AFTER" -eq "$SSL_BEFORE" ] || fail "konfigurasi SSL di $VHOST BERUBAH selama deploy (sebelum: $SSL_BEFORE, sesudah: $SSL_AFTER). Ada yang menimpa vhost."
echo "    blok SSL utuh (tetap $SSL_AFTER baris)"

if [ "$SSL_AFTER" -gt 0 ]; then
  curl -fsS -o /dev/null --max-time 25 "https://$DOMAIN/" || fail "https://$DOMAIN tidak bisa diakses padahal blok SSL ada"
  echo "    https://$DOMAIN menjawab 200"
fi

echo
echo "==> SELESAI — deploy sukses, HTTPS utuh."
