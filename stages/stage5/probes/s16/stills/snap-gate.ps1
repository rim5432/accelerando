# T7.3 gate frames: pre-gate f150 t=5.0000, then gate f151…f159 t=5.0333…5.3000.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$cli = 'C:\Users\35247\.npm-cache\_npx\110f701c48e68d66\node_modules\hyperframes\bin\hyperframes.mjs'
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16'
$out = Join-Path $probe 'stills\gate-frames'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$at = '5.0,5.0333333,5.0666667,5.1,5.1333333,5.1666667,5.2,5.2333333,5.2666667,5.3'
node $cli snapshot $probe --at $at --no-end --json --keep -o $out
exit $LASTEXITCODE
