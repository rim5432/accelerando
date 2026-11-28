# s16 rehearsal stills: arrive f1892 (t0.133), hold f1968 (t2.667), g01 white window f2042 (t5.133).
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$cli = 'C:\Users\35247\.npm-cache\_npx\110f701c48e68d66\node_modules\hyperframes\bin\hyperframes.mjs'
$proj = 'D:\myhyperframes\accelerando\stages\stage5\mount\rehearsal\s16'
$out = Join-Path $proj 'stills'
New-Item -ItemType Directory -Path $out -Force | Out-Null
node $cli snapshot $proj --at 0.133,2.667,5.133 --no-end --json --keep -o $out
exit $LASTEXITCODE
