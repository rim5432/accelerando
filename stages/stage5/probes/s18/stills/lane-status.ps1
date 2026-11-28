# s18 pass: lane status via pwsh 7 (lane.ps1 is UTF-8 no BOM; PS 5.1 misreads it).
Set-Location 'D:\myhyperframes\accelerando'
. .\tools\env.ps1
& pwsh -NoProfile -File .\stages\stage5\snapshots\lane.ps1 status
