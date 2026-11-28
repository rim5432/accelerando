# s14-ab rehearsal stills: hold f1686. Through the stage5 lane; do not run two renders at once.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$proj = 'D:\myhyperframes\accelerando\stages/stage5/mount/rehearsal/s14-ab'
$out = Join-Path $proj 'stills'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$times = '3.9333'
& npx --yes hyperframes@0.9.94 snapshot $proj --at $times --no-end --json --keep -o $out
exit $LASTEXITCODE
