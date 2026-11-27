. 'D:\myhyperframes\accelerando\tools\env.ps1'
$py = $env:PY
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16\stills'
& $py (Join-Path $probe 'extent-measure.py') --files (Join-Path $probe 'sheet\at-0.4s.png'),(Join-Path $probe 'sheet\at-4.2s.png')
exit $LASTEXITCODE
