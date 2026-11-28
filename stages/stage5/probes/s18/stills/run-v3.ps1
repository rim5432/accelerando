# s18 pass · v3 candidate: seatDown 2.8, t6.4 only. Probe-local helper.
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1

$f = '.\stages\stage5\probes\s18\modules\terrain-seat.js'
Write-Host "size after edit: $((Get-Item $f).Length)"
Select-String -Path $f -Pattern 'seatDown' | ForEach-Object { $_.Line.Trim() }

$pwsh = (Get-Command pwsh -ErrorAction Stop).Source
$cmd = "& '$($env:PY)' stages\stage5\snapshots\snapshot.py --line s18-v3of --at 6.4 --project stages\stage5\probes\s18"
Write-Host "cmd: $cmd"
& $pwsh -NoProfile -File .\stages\stage5\snapshots\lane.ps1 run -Agent s18 -Purpose 'v3 candidate seatDown 2.8, t6.4' -Command $cmd
Write-Host "lane exit: $LASTEXITCODE"
exit $LASTEXITCODE
