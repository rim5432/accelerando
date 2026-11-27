. 'D:\myhyperframes\accelerando\tools\env.ps1'
$py = $env:PY
$snap = 'D:\myhyperframes\accelerando\stages\stage5\snapshots\frame.py'
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16\stills'
& $py $snap diff --a (Join-Path $probe 'verify\at-0.4s.png') --b (Join-Path $probe 'sheet\at-0.4s.png')
& $py $snap diff --a (Join-Path $probe 'verify\at-5.167s.png') --b (Join-Path $probe 'gate-frames\at-5.167s.png')
exit $LASTEXITCODE
