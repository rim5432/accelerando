Set-Location 'D:\myhyperframes\accelerando'
Get-ChildItem 'stages\stage5\probes\s18' -Recurse -File |
  Where-Object { $_.LastWriteTime -gt (Get-Date '2026-11-28 14:40:00') } |
  Select-Object @{n='Rel';e={$_.FullName.Replace((Get-Location).Path + '\','')}}, Length, LastWriteTime |
  Sort-Object Rel | Format-Table -AutoSize | Out-String | Write-Host
