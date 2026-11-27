# Compose the T7.3 four-grid sheet into stage5/runtime/snapshots/T7.3.jpg (the only runtime file).
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$py = $env:PY
$snap = 'D:\myhyperframes\accelerando\stages\stage5\snapshots\frame.py'
$sheet = 'D:\myhyperframes\accelerando\stages\stage5\runtime\snapshots\T7.3.jpg'
$dir = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16\stills\sheet'
$files = (Join-Path $dir 'at-0.4s.png'), (Join-Path $dir 'at-4.2s.png'), (Join-Path $dir 'at-5.1s.png'), (Join-Path $dir 'at-5.3s.png') -join ','
$labels = 't0.40-f012-hold,t4.20-f126-hold,t5.10-f153-gate,t5.30-f159-gate-end'
& $py $snap sheet --files $files --labels $labels --out $sheet --cols 4 --scale 0.25
exit $LASTEXITCODE
