# SpendWise — Windows setup helper
Write-Host "SpendWise Setup" -ForegroundColor Cyan
Write-Host ""

$npm = Get-Command npm -ErrorAction SilentlyContinue
if (-not $npm) {
  $candidates = @(
    "$env:ProgramFiles\nodejs\npm.cmd",
    "$env:LOCALAPPDATA\Programs\nodejs\npm.cmd"
  )
  foreach ($c in $candidates) {
    if (Test-Path $c) { $npm = @{ Source = $c }; break }
  }
}

if (-not $npm) {
  Write-Host "ERROR: npm not found." -ForegroundColor Red
  Write-Host "Install Node.js LTS from https://nodejs.org/ then reopen PowerShell."
  exit 1
}

$npmCmd = $npm.Source
$root = $PSScriptRoot

Write-Host "Installing backend dependencies..."
Set-Location "$root\backend"
& $npmCmd install
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Installing frontend dependencies..."
Set-Location "$root\frontend"
& $npmCmd install
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Set-Location $root
Write-Host ""
Write-Host "Done! Start the app in TWO terminals:" -ForegroundColor Green
Write-Host "  Terminal 1: cd backend; npm run dev"
Write-Host "  Terminal 2: cd frontend; npm run dev"
Write-Host "  Browser:    http://localhost:5173"
Write-Host ""
Write-Host "Ensure MongoDB is running (or set MONGODB_URI in backend\.env)"
