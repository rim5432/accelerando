# SHA-256 mirror verification: probe copy vs committed root blob. Writes mirror-sha256.txt.
$ErrorActionPreference = 'Stop'
$root = 'D:\myhyperframes\accelerando'
$p = Join-Path $root 'stages\stage5\probes\s16'

$pairs = @(
  @('film\timing.js', 'film\timing.js'),
  @('film\systems\tokens.js', 'film\systems\tokens.js'),
  @('film\systems\camera.js', 'film\systems\camera.js'),
  @('film\systems\change.js', 'film\systems\change.js'),
  @('film\systems\curve.js', 'film\systems\curve.js'),
  @('film\systems\journey.js', 'film\systems\journey.js'),
  @('assets\lib\three.module.js', 'assets\lib\three.module.js'),
  @('assets\lib\three.core.js', 'assets\lib\three.core.js'),
  @('assets\lib\gsap.min.js', 'assets\lib\gsap.min.js'),
  @('stages\stage5\probes\head\modules\island.js', 'modules\island.js')
)

$lines = @()
$lines += "# s16 probe mirror · SHA-256 vs committed root blob · 2026-11-28"
$lines += ""
foreach ($pair in $pairs) {
  $a = Join-Path $root $pair[0]
  $b = Join-Path $p $pair[1]
  $ha = (Get-FileHash $a -Algorithm SHA256).Hash
  $hb = (Get-FileHash $b -Algorithm SHA256).Hash
  $size = (Get-Item $b).Length
  $match = if ($ha -eq $hb) { 'MATCH' } else { 'DIFF' }
  $lines += ("{0,-40} {1,8} B  {2,-5} {3}" -f $pair[1], $size, $match, $hb)
}
$head = (Get-FileHash (Join-Path $root 'stages\stage5\probes\head\modules\island.js') -Algorithm SHA256).Hash
$s15 = (Get-FileHash (Join-Path $root 'stages\stage5\probes\s15\modules\island.js') -Algorithm SHA256).Hash
$lines += ""
$lines += ("head island == s15 island: {0}" -f ($head -eq $s15))
$lines += ("island.js SHA-256: {0}" -f $head)

$out = Join-Path $p 'stills\mirror-sha256.txt'
$lines | Set-Content -Path $out -Encoding utf8
$lines | ForEach-Object { Write-Host $_ }
