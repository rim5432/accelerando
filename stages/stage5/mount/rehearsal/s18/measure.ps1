$repo = "D:\myhyperframes\accelerando"
$dir = Join-Path $repo "stages\stage5\mount\rehearsal\s18\.hyperframes\artifacts\snapshots\f978adea-ee6f-4d41-96c0-6a1481c14a1f"
$files = @(
  "frame-00-at-0.6s.png",
  "frame-01-at-2.7s.png",
  "frame-02-at-4.2s.png",
  "frame-03-at-4.567s.png",
  "frame-04-at-6.4s.png"
) | ForEach-Object { Join-Path $dir $_ }
$csv = $files -join ","
& python (Join-Path $repo "stages\stage5\snapshots\frame.py") measure --threshold 96 --share 0.25 --files $csv
