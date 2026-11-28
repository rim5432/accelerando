# s14-direct rehearsal stills: arrive f1584, hold f1686, tail f1710. Through the stage5 lane; do not run two renders at once.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$proj = 'D:\myhyperframes\accelerando\stages/stage5/mount/rehearsal/s14-direct'
$out = Join-Path $proj 'stills'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$times = '0.5333,3.9333,4.7333'
& npx --yes hyperframes@0.9.94 snapshot $proj --at $times --no-end --json --keep -o $out
exit $LASTEXITCODE
