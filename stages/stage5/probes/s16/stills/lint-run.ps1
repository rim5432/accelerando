# Lint runner for the s16 probe (tuning harness). CLI called via cached bin straight from
# node to avoid the npm workspace prefix conflict; no HYPERFRAMES_RENDER_LOCK override.
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$cli = 'C:\Users\35247\.npm-cache\_npx\110f701c48e68d66\node_modules\hyperframes\bin\hyperframes.mjs'
$probe = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16'
node $cli lint $probe
exit $LASTEXITCODE
