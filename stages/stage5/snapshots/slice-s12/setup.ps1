# Slice-s12 scaffold: copy read-only inputs into the slice's own film mirror and assets.
# Does NOT touch film/ live files or probes/s12/ source. Run once from repo root.
$ErrorActionPreference = 'Stop'
$repo = 'D:\myhyperframes\accelerando'
$slice = Join-Path $repo 'stages\\stage5\\runtime\\slice-s12'

$dirs = @(
  'film\systems', 'film\devices', 'layers',
  'assets\lib', 'assets\fonts', 'renders', 'stills\layers'
)
foreach ($d in $dirs) { New-Item -ItemType Directory -Path (Join-Path $slice $d) -Force | Out-Null }

# Root committed systems (mount reads the committed clock; slice keeps these byte copies).
$rootSystems = @(
  'tokens.js', 'layer.js', 'change.js', 'journey.js', 'curve.js',
  'post.js', 'void.js', 'beam.js', 'hud.js', 'camera.js'
)
foreach ($f in $rootSystems) {
  Copy-Item (Join-Path $repo "film\systems\$f") (Join-Path $slice "film\systems\$f")
}
Copy-Item (Join-Path $repo 'film\timing.js') (Join-Path $slice 'film\timing.js')
Copy-Item (Join-Path $repo 'film\notes.js')   (Join-Path $slice 'film\notes.js')

# Probe-local device mirror (s12 tuned geometry; drift recorded in slice-s12.md).
Copy-Item (Join-Path $repo 'stages\stage5\probes\s12\film\devices\paper-figure.js') `
  (Join-Path $slice 'film\devices\paper-figure.js')

# Probe-owned closed-form camera path (C23 stand-in; re-homed at the mount batch).
Copy-Item (Join-Path $repo 'stages\stage5\probes\s12\path.js') (Join-Path $slice 'path.js')

# Third-party libs and the HUD face.
Copy-Item (Join-Path $repo 'assets\lib\gsap.min.js')      (Join-Path $slice 'assets\lib\gsap.min.js')
Copy-Item (Join-Path $repo 'assets\lib\three.module.js')    (Join-Path $slice 'assets\lib\three.module.js')
Copy-Item (Join-Path $repo 'assets\lib\three.core.js')      (Join-Path $slice 'assets\lib\three.core.js')
Copy-Item (Join-Path $repo 'assets\fonts\film-latin.woff2') (Join-Path $slice 'assets\fonts\film-latin.woff2')

Write-Host 'slice-s12 scaffold copied.'
Get-ChildItem $slice -Recurse -File | ForEach-Object { $_.FullName.Substring($slice.Length + 1) }
