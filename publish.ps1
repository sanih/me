# Push this folder to https://github.com/sanih/me (GitHub Pages).
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (-not (Test-Path .git)) { git init -b main; git remote add origin https://github.com/sanih/me.git }
git add -A
if (-not (git diff --cached --quiet 2>$null)) { git commit -m "Update portfolio site" }
git push origin main
Write-Host "Live: https://sanih.github.io/me/"