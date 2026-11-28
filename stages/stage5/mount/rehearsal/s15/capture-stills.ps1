# Capture s15 rehearsal stills: arrive / hold / leave + four-state sequence, through the lane.
$ErrorActionPreference = 'Stop'
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1

$mirror = 'stages\stage5\mount\rehearsal\s15\film-mirror'
$out = 'stages\stage5\mount\rehearsal\s15\still'
New-Item -ItemType Directory -Path $out -Force | Out-Null

# time -> output stem
$want = [ordered]@{
  '0'      = 'arrive-f1728'
  '1.2'    = 'state-fly-f1764'
  '3.367'  = 'state-crane-f1829'
  '3.867'  = 'state-pullback-f1844'
  '3.9'    = 'hold-f1845'
  '4.333'  = 'state-reveal-f1858'
  '4.8'    = 'leave-f1872'
}

$times = ($want.Keys -join ',')
$run = & npx --yes hyperframes@0.9.94 snapshot $mirror --at $times --no-end --json
$text = ($run -join "`n")
$start = $text.IndexOf('{')
if ($start -lt 0) { throw "no JSON from snapshot: $text" }
$env = $text.Substring($start) | ConvertFrom-Json
if (-not $env.ok) { throw "snapshot not ok: $text" }

foreach ($frame in $env.frames) {
  $key = ($want.Keys | Where-Object { [math]::Abs([double]$_ - [double]$frame.time) -lt 0.01 }) | Select-Object -First 1
  if (-not $key) { continue }
  $dest = Join-Path $out ($want[$key] + '.png')
  Copy-Item $frame.path $dest -Force
  Write-Host ("{0}  t={1}  ->  {2}" -f $want[$key], $frame.time, $dest)
}

Get-ChildItem $out -Filter *.png | Select-Object Name, Length
