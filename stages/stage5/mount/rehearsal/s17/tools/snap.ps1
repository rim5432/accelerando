# s17 rehearsal stills: swing mids f2070/2113/2156; acceptance f2085/2134/2177; g02 dip f2202.
. 'D:\\myhyperframes\\accelerando\\tools\\env.ps1'
$cli = 'C:\\Users\\35247\\.npm-cache\\_npx\\110f701c48e68d66\\node_modules\\hyperframes\\bin\\hyperframes.mjs'
$proj = 'D:\\myhyperframes\\accelerando\\stages\\stage5\\mount\\rehearsal\\s17'
$out = Join-Path $proj 'stills'
New-Item -ItemType Directory -Path $out -Force | Out-Null
node $cli snapshot $proj --at 0.733,1.233,2.167,2.867,3.6,4.3,5.133 --no-end --json --keep -o $out
exit $LASTEXITCODE
