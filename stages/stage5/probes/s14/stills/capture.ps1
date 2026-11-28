# s14 reconcile capture helper. Probe-local; writes no film file.
#   .\stills\capture.ps1 -Line s14-v5 -Purpose 'after anchors' -Times 2.933,3.933,4.733,5.0,5.333
param(
  [Parameter(Mandatory)][string]$Line,
  [Parameter(Mandatory)][string]$Purpose,
  [Parameter(Mandatory)][string]$Times
)
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1

$pwsh = (Get-Command pwsh -ErrorAction Stop).Source
$cmd = "& '$($env:PY)' stages\stage5\snapshots\snapshot.py --line $Line --at $Times --project stages\stage5\probes\s14"
Write-Host "cmd: $cmd"
& $pwsh -NoProfile -File .\stages\stage5\snapshots\lane.ps1 run -Agent s14 -Purpose $Purpose -Command $cmd
Write-Host "lane exit: $LASTEXITCODE"
exit $LASTEXITCODE
