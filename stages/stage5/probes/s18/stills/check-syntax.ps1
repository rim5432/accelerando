Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1
$py = $env:PY
node --version
foreach ($f in @('stages\stage5\probes\s18\path.js','stages\stage5\probes\s18\modules\terrain-seat.js')) {
  Write-Host "--- $f"
  node --check $f 2>&1 | Out-String | Write-Host
  Write-Host "exit=$LASTEXITCODE"
}
# index.html import call still closed
Select-String -Path 'stages\stage5\probes\s18\index.html' -Pattern 'seatTerrain' | ForEach-Object { "$($_.LineNumber): $($_.Line.Trim())" }
