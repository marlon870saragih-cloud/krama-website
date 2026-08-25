# Deploy KRAMA dari Windows.
#
# Alurnya: push ke GitHub, lalu suruh VM menarik kode itu dan build sendiri.
# Skrip ini tidak pernah menyentuh nginx — lihat deploy/deploy.sh.
#
# Jalankan dari folder proyek:  .\deploy\deploy.ps1

$ErrorActionPreference = "Stop"

$VM      = "krama-web"
$ZONE    = "asia-southeast2-a"
$PROJECT = "krama-prod-2026"
$BRANCH  = "main"

Set-Location (Split-Path $PSScriptRoot -Parent)

Write-Host ""
Write-Host "==> 1/3 Periksa working tree" -ForegroundColor Cyan
$dirty = git status --porcelain
if ($dirty) {
    Write-Host $dirty
    throw "Masih ada perubahan yang belum di-commit. Commit dulu, lalu jalankan ulang."
}
Write-Host "    bersih: $(git log --oneline -1)"

Write-Host ""
Write-Host "==> 2/3 Push ke GitHub" -ForegroundColor Cyan
git push origin $BRANCH
if ($LASTEXITCODE -ne 0) { throw "git push gagal" }

Write-Host ""
Write-Host "==> 3/3 Deploy di VM (build berjalan di sana, sabar)" -ForegroundColor Cyan
gcloud compute ssh $VM --zone $ZONE --project $PROJECT --command "sudo bash /var/www/krama/deploy/deploy.sh"
if ($LASTEXITCODE -ne 0) { throw "deploy di VM gagal - baca pesan di atas" }

Write-Host ""
Write-Host "BERHASIL -> https://kramain.com" -ForegroundColor Green
