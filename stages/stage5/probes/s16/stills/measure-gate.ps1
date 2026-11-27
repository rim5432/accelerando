# T7.3 gate measurement: pre-gate f150 + gate f151…f159. Saves JSON lines to stills/gate-measure.json.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$dir = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16\stills\gate-frames'
$py = $env:PY

$names = @(
  'at-5s.png', 'at-5.033s.png', 'at-5.067s.png', 'at-5.1s.png', 'at-5.133s.png',
  'at-5.167s.png', 'at-5.2s.png', 'at-5.233s.png', 'at-5.267s.png', 'at-5.3s.png'
)
$labels = @('f150-pre', 'f151', 'f152', 'f153', 'f154', 'f155', 'f156', 'f157', 'f158', 'f159')
$files = ($names | ForEach-Object { Join-Path $dir $_ }) -join ','

$out = & $py (Join-Path $dir '..\gate-measure.py') --files $files --labels ($labels -join ',')
$out | Tee-Object -FilePath (Join-Path $dir '..\gate-measure.json')
exit $LASTEXITCODE
