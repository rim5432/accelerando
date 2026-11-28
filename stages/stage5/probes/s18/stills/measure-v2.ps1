Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1
$py = $env:PY
if (-not $py) { $py = 'C:\Users\35247\AppData\Local\Programs\Python\Python312\python.exe' }
$dst = '.\stages\stage5\probes\s18\stills\v2'
$files = @(
  'equation-0.6.png','scatter-1.8.png','cloud-2.7.png','orb-4.2.png','burst-4.567.png','terrain-6.4.png'
) | ForEach-Object { Join-Path $dst $_ }
$list = ($files -join ',')
Write-Host '=== measure.py (self: +top/bottom/centroid) ==='
& $py '.\stages\stage5\probes\s18\stills\measure.py' --files $list
Write-Host '=== frame.py parity ==='
& $py '.\stages\stage5\snapshots\frame.py' measure --threshold 96 --share 0.25 --files $list
