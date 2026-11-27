# Lane wrapper: take the one GPU lane, run a snapshot batch, release even on failure.
#   .\stills\lane-run.ps1 -Batch .\stills\snap-sheet.ps1 -Purpose "T7.3 sheet stills"
param(
  [Parameter(Mandatory = $true)][string]$Batch,
  [Parameter(Mandatory = $true)][string]$Purpose
)
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$pwsh = 'C:\Users\35247\AppData\Local\Doubao\User Data\sandbox_runtime\bases\fa694f517e5995233c80a9a8db5212c2\pwsh\pwsh.exe'
$lane = 'D:\myhyperframes\accelerando\stages\stage5\snapshots\lane.ps1'
$resolved = (Resolve-Path $Batch).Path
& $pwsh -NoProfile -File $lane run -Agent s16 -Purpose $Purpose -Command "& '$resolved'"
exit $LASTEXITCODE
