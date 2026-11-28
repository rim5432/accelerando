Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1
$src = '.\stages\stage5\probes\s18\.hyperframes\artifacts\snapshots\0569f00d-c9ba-41dc-ade9-fda3d0c0dd29'
$dst = '.\stages\stage5\probes\s18\stills\v3'
New-Item -ItemType Directory -Path $dst -Force | Out-Null
Copy-Item (Join-Path $src 'frame-00-at-6.4s.png') (Join-Path $dst 'terrain-6.4.png') -Force
$f = Join-Path $dst 'terrain-6.4.png'
Write-Host '=== v3 measure.py ==='
& $env:PY '.\stages\stage5\probes\s18\stills\measure.py' --files $f
Write-Host '=== v3 frame.py parity ==='
& $env:PY '.\stages\stage5\snapshots\frame.py' measure --threshold 96 --share 0.25 --files $f
