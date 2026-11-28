$repo = "D:\myhyperframes\accelerando"
$src = Join-Path $repo "stages\stage5\mount\rehearsal\s18\.hyperframes\artifacts\snapshots\f978adea-ee6f-4d41-96c0-6a1481c14a1f"
$dst = Join-Path $repo "stages\stage5\mount\rehearsal\s18\stills"
New-Item -ItemType Directory -Path $dst -Force | Out-Null
$map = @{
  "frame-00-at-0.6s.png"   = "equation-0.6.png"
  "frame-01-at-2.7s.png"  = "cloud-2.7.png"
  "frame-02-at-4.2s.png"   = "orb-4.2.png"
  "frame-03-at-4.567s.png" = "burst-4.567.png"
  "frame-04-at-6.4s.png"   = "terrain-6.4.png"
}
foreach ($k in $map.Keys) {
  Copy-Item (Join-Path $src $k) (Join-Path $dst $map[$k]) -Force
}
Get-ChildItem $dst | Select-Object Name, Length
