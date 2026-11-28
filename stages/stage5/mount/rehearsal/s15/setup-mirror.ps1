# Rehearsal scaffold for s15 mount: copy the read-only s15 probe into the mirror, then wire the
# mounted root devices and the film-style pose table. Does not touch film/ live files or the
# probe source. Run once from repo root.
$ErrorActionPreference = 'Stop'
$repo = 'D:\myhyperframes\accelerando'
$probe = Join-Path $repo 'stages\stage5\probes\s15'
$mirror = Join-Path $repo 'stages\stage5\mount\rehearsal\s15\film-mirror'

if (Test-Path $mirror) { Remove-Item $mirror -Recurse -Force }
New-Item -ItemType Directory -Path $mirror -Force | Out-Null

# Copy probe tree, dropping render caches and prior stills.
robocopy $probe $mirror /E /XD .hyperframes stills /NFL /NDL /NJH /NJS | Out-Null

# Mounted root devices (six-key contract, adopted daylight body).
Copy-Item (Join-Path $repo 'film\devices\prompt-typing.js') (Join-Path $mirror 'film\devices\prompt-typing.js') -Force
Copy-Item (Join-Path $repo 'film\devices\voxel-world.js')  (Join-Path $mirror 'modules\island.js') -Force

Write-Host 's15 rehearsal mirror scaffolded.'
Get-ChildItem $mirror -Recurse -File | ForEach-Object { $_.FullName.Substring($mirror.Length + 1) }
