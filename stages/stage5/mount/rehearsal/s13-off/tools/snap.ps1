# s13-off rehearsal stills: arrive f1424, hold f1486, leave f1560. Through the stage5 lane; do not run two renders at once.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$proj = 'D:\myhyperframes\accelerando\stages/stage5/mount/rehearsal/s13-off'
$out = Join-Path $proj 'stills'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$times = '0.5333,1.9333,5.0667'
& npx --yes hyperframes@0.9.94 snapshot $proj --at $times --no-end --json --keep -o $out
exit $LASTEXITCODE
