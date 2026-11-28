Set-Location 'D:\myhyperframes\accelerando'
$f = '.\stages\stage5\probes\s18\modules\terrain-seat.js'
$h = Get-FileHash $f -Algorithm SHA256
$len = (Get-Item $f).Length
Write-Host "size=$len"
Write-Host "sha256=$($h.Hash)"
Select-String -Path $f -Pattern 'seatDown|scaleX|scaleY' | ForEach-Object { $_.Line.Trim() }
