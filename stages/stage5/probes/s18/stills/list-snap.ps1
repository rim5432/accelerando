Set-Location 'D:\myhyperframes\accelerando'
Get-ChildItem 'stages\stage5\probes\s18\index.html','stages\stage5\probes\s18\path.js','stages\stage5\probes\s18\modules\terrain-seat.js' |
  Select-Object Name, Length | Format-Table -AutoSize | Out-String | Write-Host
