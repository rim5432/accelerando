# Seek purity diff: fresh seek vs neighbour-walk seek, same gate mid-frame f155 (t 5.1667).
. 'D:\myhyperframes\accelerando\tools\env.ps1'
$py = $env:PY
$snap = 'D:\myhyperframes\accelerando\stages\stage5\snapshots\frame.py'
$alone = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16\stills\seek-alone\at-5.167s.png'
$neigh = 'D:\myhyperframes\accelerando\stages\stage5\probes\s16\stills\seek-neigh\at-5.167s.png'
& $py $snap diff --a $alone --b $neigh
exit $LASTEXITCODE
