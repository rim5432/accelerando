# Rehearsal s18 · build the minimal film mirror under mount/rehearsal/s18.
# Copies only committed blobs; this script writes no source beyond what the Write tools create.
$ErrorActionPreference = "Stop"
# $PSScriptRoot = .../stages/stage5/mount/rehearsal/s18 → repo five parents up.
$here = $PSScriptRoot
$repo = $here
for ($i = 0; $i -lt 5; $i++) { $repo = Split-Path -Parent $repo }
$dirs = @("assets/lib", "film/devices", "film/systems", "layers", "modules")
foreach ($d in $dirs) { New-Item -ItemType Directory -Path (Join-Path $here $d) -Force | Out-Null }

Copy-Item "$repo\assets\lib\three.module.js" "$here\assets\lib\" -Force
Copy-Item "$repo\assets\lib\three.core.js" "$here\assets\lib\" -Force
Copy-Item "$repo\assets\lib\gsap.min.js" "$here\assets\lib\" -Force
Copy-Item "$repo\stages\stage5\probes\s18\modules\terrain-seat.js" "$here\modules\" -Force
Copy-Item "$repo\film\devices\finale-cloud.js" "$here\film\devices\" -Force
Copy-Item "$repo\film\systems\layer.js" "$here\film\systems\" -Force
Copy-Item "$repo\film\systems\post.js" "$here\film\systems\" -Force
Copy-Item "$repo\film\systems\curve.js" "$here\film\systems\" -Force
Copy-Item "$repo\film\systems\tokens.js" "$here\film\systems\" -Force
# The mounted six-key device (root edited by this slot).
Copy-Item "$repo\film\devices\equation-flow.js" "$here\film\devices\" -Force

Write-Host "rehearsal mirror staged at $here"
