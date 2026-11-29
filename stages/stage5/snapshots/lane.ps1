# Stage 5's one lane (glossary: one measurement run, fixed flags, one render at a time).
#
#   .\stages\stage5\snapshots\lane.ps1 status
#   .\stages\stage5\snapshots\lane.ps1 run -Agent s11 -Purpose "draft render, 160 f" -Command "npx hyperframes render ..."
#   .\stages\stage5\snapshots\lane.ps1 acquire -Agent s11 -Purpose "stills"   # then release when done
#   .\stages\stage5\snapshots\lane.ps1 release -Agent s11
#
# `run` is the safe form: it takes the lock, runs the command, and gives the lock back even when
# the command fails. A lock left by a killed agent goes stale after -StaleMin minutes and the next
# waiter clears it. The lock is a directory at work/stage5/.lane — the bench shelf, not the stage
# folder: a stage folder holds records only (`C47`). Its creation is the one atomic
# step, so two agents cannot both hold it.
param(
  [Parameter(Position = 0)][ValidateSet('status', 'acquire', 'release', 'run', 'queue')][string]$Action = 'status',
  [string]$Agent = 'anon',
  [string]$Purpose = '',
  [string]$Command = '',
  [int]$TimeoutMin = 180,
  [int]$StaleMin = 45
)

$ErrorActionPreference = 'Stop'
# The lock lives beside the stage's runtime/, not inside it: runtime/ is a record, and every file
# there must be named by a log row (tools/stage_check.py · T).
$lock = Join-Path (Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $PSScriptRoot))) 'work\stage5\.lane'
$owner = Join-Path $lock 'owner.json'

function Read-Owner {
  if (Test-Path $owner) { return (Get-Content $owner -Raw | ConvertFrom-Json) }
  return $null
}

function Show-Owner($o) {
  if ($null -eq $o) { return 'free' }
  $age = ((Get-Date) - [datetime]$o.since).TotalMinutes
  return ("held by {0} · {1} · {2:N1} min · {3}" -f $o.agent, $o.purpose, $age, $o.since)
}

function Take-Lock {
  $deadline = (Get-Date).AddMinutes($TimeoutMin)
  while ($true) {
    try {
      New-Item -ItemType Directory -Path $lock -ErrorAction Stop | Out-Null
      @{
        agent   = $Agent
        purpose = $Purpose
        since   = (Get-Date).ToString('o')
        hostpid = $PID
      } | ConvertTo-Json | Set-Content -Path $owner -Encoding utf8
      Write-Host ("lane: acquired by {0} — {1}" -f $Agent, $Purpose)
      return
    } catch {
      if (Test-Path $lock) {
        $o = Read-Owner
        $age = if ($null -ne $o) { ((Get-Date) - [datetime]$o.since).TotalMinutes } else { ((Get-Date) - (Get-Item $lock).LastWriteTime).TotalMinutes }
        if ($age -gt $StaleMin) {
          Write-Host ("lane: {0:N1} min stale, taken from {1}" -f $age, (Show-Owner $o))
          Remove-Item $lock -Recurse -Force -ErrorAction SilentlyContinue
          continue
        }
        Write-Host ("lane: waiting — {0}" -f (Show-Owner $o))
      }
      if ((Get-Date) -gt $deadline) {
        Write-Host ("lane: {0} waited {1} min and gave up — {2}" -f $Agent, $TimeoutMin, (Show-Owner (Read-Owner)))
        exit 2
      }
      Start-Sleep -Seconds (Get-Random -Minimum 4 -Maximum 10)
    }
  }
}

function Give-Lock {
  if (-not (Test-Path $lock)) { Write-Host 'lane: already free'; return }
  $o = Read-Owner
  if ($null -ne $o -and $o.agent -ne $Agent) {
    Write-Host ("lane: not {0}'s to give — {1}" -f $Agent, (Show-Owner $o))
    return
  }
  Remove-Item $lock -Recurse -Force
  Write-Host ("lane: released by {0}" -f $Agent)
}

switch ($Action) {
  'status' {
    Write-Host ("lane: {0}" -f (Show-Owner (Read-Owner)))
    if (Test-Path $lock) { exit 0 } else { exit 0 }
  }
  'queue' {
    # Who is waiting, by their heartbeat files: informational only.
    $q = Get-ChildItem -Path (Join-Path (Split-Path -Parent $PSScriptRoot) 'runtime') -Filter '.lane-wait-*' -Force -ErrorAction SilentlyContinue
    if ($null -eq $q) { Write-Host 'lane: no waiters' } else { $q | ForEach-Object { Write-Host ("queued: " + $_.Name) } }
  }
  'acquire' { Take-Lock }
  'release' { Give-Lock }
  'run' {
    if (-not $Command) { Write-Host 'lane: run needs -Command'; exit 2 }
    Take-Lock
    $code = 0
    try {
      $full = "& { $Command }"
      Invoke-Expression $full
      if ($LASTEXITCODE -ne $null) { $code = $LASTEXITCODE }
    } catch {
      Write-Host ("lane: command failed — " + $_.Exception.Message)
      $code = 1
    } finally {
      Give-Lock
    }
    exit $code
  }
}
