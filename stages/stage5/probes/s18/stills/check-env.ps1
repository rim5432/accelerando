Set-Location 'D:\myhyperframes\accelerando'
$hf = Get-ChildItem 'node_modules\hyperframes' -ErrorAction SilentlyContinue | Select-Object -First 1
Write-Host "local hyperframes: $($hf.FullName)"
$bin = Get-ChildItem 'node_modules\.bin' -Filter 'hyperframes*' -ErrorAction SilentlyContinue
$bin | ForEach-Object { Write-Host $_.Name }
Write-Host "lock dir exists: $(Test-Path '.\stages\stage5\.lane')"
Get-ChildItem 'stages\stage5\probes\s18\.hyperframes\artifacts\snapshots' -Directory | Measure-Object | ForEach-Object { Write-Host "prior snapshot dirs: $($_.Count)" }
