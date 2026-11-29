# Build single-layer isolation roots under stills/layers/roots for per-layer still capture.
# Each root junctions the shared film/assets/layers mirrors; path.js is copied (file junction
# is not supported on NTFS). This is a still-capture convenience only; it ships no runtime code.
$ErrorActionPreference = 'Stop'
$slice = 'D:\myhyperframes\accelerando\stages\\stage5\\runtime\\slice-s12'
$roots = Join-Path $slice 'stills\layers\roots'

$layers = @('void', 'world', 'beam', 'gate', 'hud')

foreach ($name in $layers) {
  $root = Join-Path $roots $name
  New-Item -ItemType Directory -Path $root -Force | Out-Null

  foreach ($link in @('film', 'assets', 'layers')) {
    $linkPath = Join-Path $root $link
    if (Test-Path $linkPath) { Remove-Item $linkPath -Force -Recurse }
    New-Item -ItemType Junction -Path $linkPath -Target (Join-Path $slice $link) | Out-Null
  }
  Copy-Item (Join-Path $slice 'path.js') (Join-Path $root 'path.js') -Force

  $html = @"
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>still-$name</title>
    <script src="/assets/lib/gsap.min.js"></script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { overflow: hidden; background: #000; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; }
      .clip { position: absolute; inset: 0; }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="still-$name"
      data-start="0"
      data-duration="4.8"
      data-width="1080"
      data-height="1920"
      data-fps="30"
    >
      <div
        id="layer-$name"
        class="clip"
        data-composition-id="layer-$name"
        data-composition-src="layers/$name.html"
        data-start="0"
        data-duration="4.8"
        data-track-index="0"
        data-width="1080"
        data-height="1920"
      ></div>
    </div>
    <script type="module">
      const tl = gsap.timeline({ paused: true });
      tl.to({}, { duration: 4.8 }, 0);
      window.__timelines = window.__timelines || {};
      window.__timelines["still-$name"] = tl;
    </script>
  </body>
</html>
"@
  Set-Content -Path (Join-Path $root 'index.html') -Value $html -Encoding UTF8
}

Write-Host "isolation roots built at $roots"
Get-ChildItem $roots -Directory | ForEach-Object { $_.Name }
