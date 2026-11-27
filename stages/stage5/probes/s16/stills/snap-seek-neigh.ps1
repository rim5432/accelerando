# Seek purity B: walk the neighbour frames first, then land on the same mid gate frame.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$cli = 'C:\Users\35247\.npm-cache\_npx\110f701c48e68d66\node_modules\hyperframes\bin\hyperframes.mjs'
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16'
$out = Join-Path $probe 'stills\seek-neigh'
New-Item -ItemType Directory -Path $out -Force | Out-Null
node $cli snapshot $probe --at '5.0,5.0333333,5.0666667,5.1,5.1333333,5.1666667' --no-end --json --keep -o $out
exit $LASTEXITCODE
