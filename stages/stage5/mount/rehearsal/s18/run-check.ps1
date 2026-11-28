# Lane-wrapped check on the s18 rehearsal mirror: surface module/runtime errors.
$ErrorActionPreference = "Stop"
$repo = "D:\myhyperframes\accelerando"
. (Join-Path $repo "tools\env.ps1")
$proj = $PSScriptRoot
$lane = Join-Path $repo "stages\stage5\snapshots\lane.ps1"
& $lane run -Agent mount-s18 -Purpose "s18 rehearsal check" -Command "npx --yes hyperframes@0.9.94 check `"$proj`" --at 0.6,2.7,4.2,4.567,6.4 --json"
