# Archive the six v2 frames into stills/v2 with phase names, then measure all.
Set-Location 'D:\myhyperframes\accelerando'
$src = '.\stages\stage5\probes\s18\.hyperframes\artifacts\snapshots\152ea232-668a-4bc6-8fee-2ca0e4d9604b'
$dst = '.\stages\stage5\probes\s18\stills\v2'
$map = @{
  'frame-00-at-0.6s.png'  = 'equation-0.6.png'
  'frame-01-at-1.8s.png'  = 'scatter-1.8.png'
  'frame-02-at-2.7s.png'  = 'cloud-2.7.png'
  'frame-03-at-4.2s.png'  = 'orb-4.2.png'
  'frame-04-at-4.567s.png'= 'burst-4.567.png'
  'frame-05-at-6.4s.png'  = 'terrain-6.4.png'
}
foreach ($k in $map.Keys) { Copy-Item (Join-Path $src $k) (Join-Path $dst $map[$k]) -Force }
Get-ChildItem $dst -File | Select-Object Name, Length | Format-Table -AutoSize | Out-String | Write-Host
