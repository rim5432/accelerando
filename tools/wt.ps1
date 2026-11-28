# wt.ps1 — a four-line entry for PowerShell; all logic is in wt.py.
# Kept so existing `.\tools\wt.ps1 ...` commands do not break.
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$Args)

$py = if ($env:PY) { $env:PY } else { 'python' }
& $py (Join-Path $PSScriptRoot 'wt.py') @Args
exit $LASTEXITCODE
