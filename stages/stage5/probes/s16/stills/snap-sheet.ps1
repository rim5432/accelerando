# T7.3 sheet stills: t 0.4 / 4.2 / 5.10 / 5.30. Snapshot batch, run inside the lane wrapper.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$cli = 'C:\Users\35247\.npm-cache\_npx\110f701c48e68d66\node_modules\hyperframes\bin\hyperframes.mjs'
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16'
$out = Join-Path $probe 'stills\sheet'
New-Item -ItemType Directory -Path $out -Force | Out-Null
node $cli snapshot $probe --at '0.4,4.2,5.1,5.3' --no-end --json --keep -o $out
exit $LASTEXITCODE
