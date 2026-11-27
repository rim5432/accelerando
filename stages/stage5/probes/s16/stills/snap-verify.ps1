# Post-mirror-refresh regression pair: one world hold frame, one gate frame.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$cli = 'C:\Users\35247\.npm-cache\_npx\110f701c48e68d66\node_modules\hyperframes\bin\hyperframes.mjs'
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16'
$out = Join-Path $probe 'stills\verify'
New-Item -ItemType Directory -Path $out -Force | Out-Null
node $cli snapshot $probe --at '0.4,5.167' --no-end --json --keep -o $out
exit $LASTEXITCODE
