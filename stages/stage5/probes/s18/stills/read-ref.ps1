Set-Location 'D:\myhyperframes\accelerando'
$csv = Import-Csv '.\reference\03_motion\frames.csv'
$csv | Select-Object -First 1 | Format-List
foreach ($f in 1955,2150,2195,2235,2300) {
  $row = $csv | Where-Object { $_.frame -eq $f -or $_.Frame -eq $f -or $_.f -eq $f } | Select-Object -First 1
  if ($row) { Write-Host "=== f$f ==="; $row | Format-List | Out-String | Write-Host }
}
