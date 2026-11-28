# DOF on/off control capture for s15: four plateau frames (fly A, crane B, pullback B, nadir C)
# with the island device's soft curve on, then forced off, copied under still/dof-on and dof-off.
$ErrorActionPreference = 'Stop'
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1

$mirror = 'stages\stage5\mount\rehearsal\s15\film-mirror'
$still  = 'stages\stage5\mount\rehearsal\s15\still'
$index  = Join-Path $mirror 'index.html'

# label -> local t (s) -> film frame
$want = [ordered]@{
  'fly-f1764'      = 1.2
  'crane-f1829'    = 3.367
  'pullback-f1844' = 3.867
  'nadir-f1887'    = 5.333
}
$times = ($want.Values -join ',')

function Capture-Phase($tag, $off) {
  $dir = Join-Path $still "dof-$tag"
  New-Item -ItemType Directory -Path $dir -Force | Out-Null
  $run = & npx --yes hyperframes@0.9.94 snapshot $mirror --at $times --no-end --json
  $text = ($run -join "`n")
  $start = $text.IndexOf('{')
  if ($start -lt 0) { throw "no JSON from snapshot ($tag): $text" }
  $env = $text.Substring($start) | ConvertFrom-Json
  if (-not $env.ok) { throw "snapshot not ok ($tag): $text" }
  foreach ($frame in $env.frames) {
    $key = ($want.Keys | Where-Object { [math]::Abs($want[$_] - [double]$frame.time) -lt 0.01 }) | Select-Object -First 1
    if (-not $key) { continue }
    Copy-Item $frame.path (Join-Path $dir ($key + '.png')) -Force
    Write-Host ("{0}/{1}  t={2}" -f $tag, $key, $frame.time)
  }
}

# Phase on: no flag override.
Capture-Phase 'on' $false

# Phase off: inject the DOF-off flag, capture, restore.
$src = Get-Content $index -Raw
$marker = 'const SLOT_START = 1728;'
if (-not $src.Contains($marker)) { throw 'SLOT_START marker not found' }
$patched = $src.Replace($marker, ($marker + "`n      window.__DOF_OFF = true;"))
Set-Content $index $patched -NoNewline
try {
  Capture-Phase 'off' $true
} finally {
  Set-Content $index $src -NoNewline
  Write-Host 'index.html restored'
}
