# s18 pass · v2 still capture at six instants. Probe-local helper; writes no film file.
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1

$pwsh = (Get-Command pwsh -ErrorAction Stop).Source
Write-Host "pwsh: $pwsh"
$cmd = "& '$($env:PY)' stages\stage5\snapshots\snapshot.py --line s18-v2of --at 0.6,1.8,2.7,4.2,4.567,6.4 --project stages\stage5\probes\s18"
Write-Host "cmd: $cmd"
& $pwsh -NoProfile -File .\stages\stage5\snapshots\lane.ps1 run -Agent s18 -Purpose 'six instants 0.6/1.8/2.7/4.2/4.567/6.4' -Command $cmd
Write-Host "lane exit: $LASTEXITCODE"
exit $LASTEXITCODE
