# Capture per-layer isolated stills + full-stack stills at hold 2.767 s and arrive 0.600 s.
$ErrorActionPreference = 'Stop'
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1

$slice = 'stages\\stage5\\runtime\\slice-s12'
$out = Join-Path $slice 'stills\layers'
New-Item -ItemType Directory -Path $out -Force | Out-Null

$layers = @('world', 'beam', 'gate', 'hud')
foreach ($name in $layers) {
  $root = Join-Path $slice "stills\layers\roots\$name"
  Write-Host "== snapshot $name =="
  $run = & npx --yes hyperframes@0.9.94 snapshot $root --at 2.767,0.600 --no-end --json
  $text = ($run -join "`n")
  $start = $text.IndexOf('{')
  $env = $null
  if ($start -ge 0) { $env = $text.Substring($start) | ConvertFrom-Json }
  if (-not $env -or -not $env.ok) { throw "snapshot failed for $name" }
  $hold = $env.frames | Where-Object { $_.time -eq 2.767 }
  $arr = $env.frames | Where-Object { $_.time -eq 0.6 }
  Copy-Item $hold.path (Join-Path $out "$name-hold.png") -Force
  Copy-Item $arr.path  (Join-Path $out "$name-arrive.png") -Force
}

# Void already captured once; recapture into canonical names for a clean set.
$run = & npx --yes hyperframes@0.9.94 snapshot (Join-Path $slice 'stills\layers\roots\void') --at 2.767,0.600 --no-end --json
$text = ($run -join "`n"); $start = $text.IndexOf('{'); $env = $text.Substring($start) | ConvertFrom-Json
Copy-Item ($env.frames | Where-Object { $_.time -eq 2.767 }).path (Join-Path $out 'void-hold.png') -Force
Copy-Item ($env.frames | Where-Object { $_.time -eq 0.6 }).path  (Join-Path $out 'void-arrive.png') -Force

# Full stack from the slice root.
$run = & npx --yes hyperframes@0.9.94 snapshot $slice --at 2.767,0.600 --no-end --json
$text = ($run -join "`n"); $start = $text.IndexOf('{'); $env = $text.Substring($start) | ConvertFrom-Json
Copy-Item ($env.frames | Where-Object { $_.time -eq 2.767 }).path (Join-Path $out 'full-hold.png') -Force
Copy-Item ($env.frames | Where-Object { $_.time -eq 0.6 }).path  (Join-Path $out 'full-arrive.png') -Force

Get-ChildItem $out -Filter *.png | Select-Object Name, Length
