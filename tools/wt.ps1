#Requires -Version 5.1
<#
  wt — code worktrees for the stage build.

  A stage's code is worked in D:\myhyperframes\wt\stage<N> on branch stage/<N>. Its records stay
  in the main tree and are committed there. A stage branch carries code and evidence only; the
  pre-commit hook refuses a stage record or a generated table on it.

  Commands:
    wt.ps1 init                 install the hook, set wt.trunk, make the worktree root
    wt.ps1 new <N>              worktree + branch stage/<N> from trunk
    wt.ps1 list                 worktrees, branches, unlanded commits, dirty count
    wt.ps1 sync <N>             reset a clean sandbox to trunk (refuses unlanded work)
    wt.ps1 land <N> -Subject …  squash the code, regenerate the table, commit code + record on trunk
    wt.ps1 rm <N>               remove the worktree and its branch (refuses unlanded work)
    wt.ps1 doctor               worktrees, render lock, disk, hook
#>
[CmdletBinding()]
param(
    [Parameter(Position = 0)]
    [ValidateSet('init', 'new', 'list', 'sync', 'land', 'rm', 'doctor')]
    [string]$Command = 'list',

    [Parameter(Position = 1)]
    [string]$Stage,

    [string]$Subject,
    [string]$Body,
    [switch]$Check,
    [switch]$Force
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

function ConvertTo-ArgString {
    param([string[]]$Arguments)
    $quoted = foreach ($a in $Arguments) {
        if ($a -match '[\s"]') {
            '"' + ($a -replace '"', '\"') + '"'
        } else {
            $a
        }
    }
    return ($quoted -join ' ')
}

function Invoke-Native {
    param(
        [string]$Exe,
        [string[]]$Arguments
    )
    if ($Exe -eq 'npm') {
        $npmCmd = Get-Command 'npm.cmd' -ErrorAction SilentlyContinue
        if ($npmCmd) { $Exe = $npmCmd.Source }
    }
    $outFile = [IO.Path]::GetTempFileName()
    $errFile = [IO.Path]::GetTempFileName()
    try {
        try {
            $p = Start-Process -FilePath $Exe `
                -ArgumentList (ConvertTo-ArgString $Arguments) `
                -NoNewWindow -Wait -PassThru `
                -RedirectStandardOutput $outFile `
                -RedirectStandardError $errFile
        } catch {
            throw "wt: could not run '$Exe' with '$($Arguments -join ' ')': $($_.Exception.Message)"
        }
        $out = if (Test-Path $outFile) { (Get-Content -Raw $outFile) } else { '' }
        $err = if (Test-Path $errFile) { (Get-Content -Raw $errFile) } else { '' }
        if ($null -eq $out) { $out = '' }
        if ($null -eq $err) { $err = '' }
        $text = if ($p.ExitCode -eq 0) { $out.TrimEnd() } else { ($out + $err).TrimEnd() }
        return [pscustomobject]@{ Code = $p.ExitCode; Output = $text }
    } finally {
        Remove-Item $outFile, $errFile -Force -ErrorAction SilentlyContinue
    }
}

function Invoke-Git {
    param(
        [string]$Repo,
        [Parameter(ValueFromRemainingArguments = $true)]
        [string[]]$GitArgs
    )
    $r = Invoke-Native 'git' (@('-C', $Repo) + $GitArgs)
    if ($r.Code -ne 0) {
        throw $r.Output
    }
    return $r.Output
}

function Get-MainRepo {
    $r = Invoke-Native 'git' @('-C', $PSScriptRoot, 'worktree', 'list', '--porcelain')
    if ($r.Code -ne 0) {
        throw $r.Output
    }
    $lines = $r.Output -split "`r?`n"
    foreach ($line in $lines) {
        if ($line -like 'worktree *') {
            $path = $line.Substring('worktree '.Length).Trim()
            return (Resolve-Path $path).Path
        }
    }
    throw 'wt: no main worktree found'
}

$Main = Get-MainRepo
$Trunk = ''
$r = Invoke-Native 'git' @('-C', $Main, 'config', '--get', 'wt.trunk')
if ($r.Code -eq 0 -and $r.Output) {
    $Trunk = $r.Output.Trim()
}
if (-not $Trunk) {
    $r = Invoke-Native 'git' @('-C', $Main, 'rev-parse', '--abbrev-ref', 'HEAD')
    $branch = $r.Output.Trim()
    if ($branch -notlike 'stage/*') {
        $Trunk = $branch
    } else {
        $Trunk = 'agents-reference-docs'
    }
}
$WtRoot = Join-Path (Split-Path $Main -Parent) 'wt'

function Get-GitDir {
    $r = Invoke-Native 'git' @('-C', $Main, 'rev-parse', '--git-common-dir')
    if ($r.Code -ne 0) { throw $r.Output }
    $dir = $r.Output.Trim()
    if (-not [IO.Path]::IsPathRooted($dir)) {
        $dir = Join-Path $Main $dir
    }
    return (Resolve-Path $dir).Path
}

function Get-RenderLock {
    $path = Join-Path $env:USERPROFILE '.cache\hyperframes\locks\render.lock'
    if (-not (Test-Path $path)) { return $null }
    try {
        return (Get-Content -Raw $path | ConvertFrom-Json)
    } catch {
        return $null
    }
}

function Assert-NoRenderIn {
    param([string]$Path)
    $lock = Get-RenderLock
    if ($lock -and $lock.project -and ([string]$lock.project -like "$Path*")) {
        throw "wt: a render holds $Path (pid $($lock.pid)); wait for it or stop it first"
    }
}

function Get-StageInfo {
    param([string]$Number)
    if ($Number -notmatch '^\d+$') {
        throw 'wt: a stage number is required (new 3, land 4, ...)'
    }
    $n = [int]$Number
    [pscustomobject]@{
        Number = $n
        Name   = "stage$n"
        Path   = (Join-Path $WtRoot "stage$n")
        Branch = "stage/$n"
    }
}

function Initialize-Tree {
    if (-not (Test-Path $WtRoot)) {
        New-Item -ItemType Directory -Path $WtRoot | Out-Null
    }
    $configured = Invoke-Native 'git' @('-C', $Main, 'config', '--get', 'wt.trunk')
    if ($configured.Code -ne 0 -or -not $configured.Output) {
        Invoke-Git $Main 'config' 'wt.trunk' $Trunk | Out-Null
    }

    $hooks = Join-Path (Get-GitDir) 'hooks'
    if (-not (Test-Path $hooks)) {
        New-Item -ItemType Directory -Path $hooks | Out-Null
    }
    $source = Join-Path $PSScriptRoot 'git-hooks\pre-commit'
    $target = Join-Path $hooks 'pre-commit'
    if (Test-Path $target) {
        $old = Get-Content -Raw $target
        if ($old -notmatch 'wt: a stage branch carries code') {
            Copy-Item $target "$target.bak-$(Get-Date -Format 'yyyyMMddHHmmss')"
        }
    }
    Copy-Item $source $target -Force
}

function Show-List {
    $r = Invoke-Native 'git' @('-C', $Main, 'worktree', 'list')
    $r.Output | Write-Host
    if (-not (Test-Path $WtRoot)) {
        return
    }
    $dirs = Get-ChildItem $WtRoot -Directory -ErrorAction SilentlyContinue |
        Where-Object { $_.Name -match '^stage\d+$' }
    if (-not $dirs) {
        return
    }
    Write-Host ''
    foreach ($dir in $dirs) {
        $n = $dir.Name -replace '^stage', ''
        $ahead = (Invoke-Native 'git' @('-C', $dir.FullName, 'rev-list', '--count', "$Trunk..stage/$n")).Output
        $dirty = @((Invoke-Native 'git' @('-C', $dir.FullName, 'status', '--porcelain')).Output -split "`r?`n" | Where-Object { $_ })
        '{0,-10} {1,-9} ahead {2,-3} dirty {3}' -f $dir.Name, "stage/$n", $ahead, $dirty.Count
    }
}

function New-Worktree {
    $info = Get-StageInfo $Stage
    if (Test-Path $info.Path) {
        throw "wt: $($info.Path) already exists"
    }
    $existing = (Invoke-Native 'git' @('-C', $Main, 'branch', '--list', $info.Branch)).Output
    if ($existing) {
        throw "wt: branch $($info.Branch) already exists; remove it first"
    }
    Initialize-Tree
    Invoke-Git $Main 'worktree' 'add' $info.Path '-b' $info.Branch $Trunk | Out-Host
    Write-Host ''
    Write-Host "worktree  $($info.Path)"
    Write-Host "branch    $($info.Branch) from $Trunk"
    Write-Host "records   $Main\stages\$($info.Name)  (read there, write there at land)"
    Write-Host 'code      the worktree, under film\ and stages\stage<N>\probes'
}

function Sync-Worktree {
    $info = Get-StageInfo $Stage
    if (-not (Test-Path $info.Path)) {
        throw "wt: no worktree at $($info.Path)"
    }
    Assert-NoRenderIn $info.Path
    $dirty = @((Invoke-Git $info.Path 'status' '--porcelain') -split "`r?`n" | Where-Object { $_ })
    if ($dirty.Count) {
        throw "wt: the worktree is dirty; commit or discard first:`n$($dirty -join "`n")"
    }
    $ahead = [int](Invoke-Git $info.Path 'rev-list' '--count' "$Trunk..$($info.Branch)")
    if ($ahead -gt 0) {
        throw "wt: $($info.Branch) has $ahead unlanded commit(s); land first"
    }
    Invoke-Git $info.Path 'reset' '--hard' $Trunk | Out-Host
    Write-Host "synced $($info.Name) to $Trunk"
}

function Get-AllowedTrunkPath {
    param([string]$Path, [int]$Number)
    if ($Path -like "stages/stage$Number/design/*") { return $true }
    if ($Path -like "stages/stage$Number/runtime/*.md") { return $true }
    if ($Path -eq 'film/timing.js') { return $true }
    if ($Path -eq 'tools/clock/timing.json') { return $true }
    return $false
}

function Get-TrunkChanges {
    $r = Invoke-Native 'git' @('-C', $Main, 'status', '--porcelain')
    $lines = @($r.Output -split "`r?`n" | Where-Object { $_ })
    $changes = @()
    foreach ($line in $lines) {
        if ($line -match '^\?\?') { continue }
        $path = $line.Substring(3).Trim()
        if ($path -match ' -> ') {
            $path = ($path -split ' -> ')[1].Trim()
        }
        if ($path.Length -ge 2 -and $path.StartsWith('"') -and $path.EndsWith('"')) {
            $path = $path.Substring(1, $path.Length - 2)
        }
        $changes += $path
    }
    return $changes
}

function Land-Worktree {
    $info = Get-StageInfo $Stage
    if (-not (Test-Path $info.Path)) {
        throw "wt: no worktree at $($info.Path)"
    }
    Assert-NoRenderIn $info.Path
    if (-not $Subject) {
        throw 'wt: land needs -Subject "stage3/T3.3: ..."'
    }

    $dirty = @((Invoke-Git $info.Path 'status' '--porcelain') -split "`r?`n" | Where-Object { $_ })
    if ($dirty.Count) {
        throw "wt: the worktree is dirty; commit first:`n$($dirty -join "`n")"
    }
    $ahead = [int](Invoke-Git $info.Path 'rev-list' '--count' "$Trunk..$($info.Branch)")
    if ($ahead -eq 0) {
        throw "wt: nothing to land on $($info.Branch)"
    }

    $staged = @((Invoke-Git $Main 'diff' '--cached' '--name-only') -split "`r?`n" | Where-Object { $_ })
    if ($staged.Count) {
        throw "wt: trunk has staged changes; commit them first:`n$($staged -join "`n")"
    }

    $bad = @()
    foreach ($path in (Get-TrunkChanges)) {
        if (-not (Get-AllowedTrunkPath $path $info.Number)) {
            $bad += $path
        }
    }
    if ($bad.Count) {
        throw "wt: trunk has uncommitted work outside $($info.Name)'s records:`n  $($bad -join "`n  ")"
    }

    $lockPath = Join-Path (Get-GitDir) 'wt-land.lock'
    $lock = $null
    $writer = $null
    try {
        try {
            $lock = [IO.File]::Open(
                $lockPath,
                [IO.FileMode]::CreateNew,
                [IO.FileAccess]::Write,
                [IO.FileShare]::None
            )
        } catch {
            throw "wt: another land holds $lockPath"
        }
        $writer = New-Object IO.StreamWriter($lock)
        $writer.WriteLine("pid=$PID stage=$($info.Number) at=$(Get-Date -Format o)")
        $writer.Flush()

        Push-Location $Main
        try {
            . (Join-Path $Main 'tools\env.ps1')
            $stageCheck = Invoke-Native $env:PY @('tools\stage_check.py')
            $stageCheck.Output | Write-Host
            Write-Host ''
        } finally {
            Pop-Location
        }

        Invoke-Git $Main 'merge' '--squash' $info.Branch | Out-Host

        Push-Location $Main
        try {
            . (Join-Path $Main 'tools\env.ps1')
            $gen = Invoke-Native $env:PY @('tools\clock\generate.py')
            if ($gen.Code -ne 0) {
                throw "wt: clock generation failed:`n$($gen.Output)"
            }
            $gen.Output | Write-Host

            $generated = @(
                'STORYBOARD.md',
                'frame.md',
                'film/timing.js',
                'tools/clock/timing.json',
                'stages/stage3/design/plan.md',
                'stages/stage4/design/plan.md',
                'stages/stage5/design/plan.md'
            )
            Invoke-Git $Main 'add' '-u' '--' @generated | Out-Null
            Invoke-Git $Main 'add' '-u' '--' "stages/$($info.Name)" | Out-Null

            if ($Check) {
                $npm = Invoke-Native 'npm' @('run', 'check')
                $npm.Output | Write-Host
                if ($npm.Code -ne 0) {
                    throw 'wt: npm run check failed; the merge is staged, fix and commit by hand'
                }
            }
        } finally {
            Pop-Location
        }

        $msgFile = Join-Path ([IO.Path]::GetTempPath()) ('wt-commit-' + [guid]::NewGuid().ToString('N') + '.txt')
        $msg = if ($Body) { "$Subject`n`n$Body" } else { $Subject }
        [IO.File]::WriteAllText($msgFile, $msg)
        try {
            Invoke-Git $Main 'commit' '-F' $msgFile | Out-Host
        } finally {
            Remove-Item $msgFile -Force -ErrorAction SilentlyContinue
        }

        $head = (Invoke-Native 'git' @('-C', $Main, 'rev-parse', 'HEAD')).Output.Trim()
        Invoke-Git $info.Path 'reset' '--hard' $head | Out-Null
        Write-Host "landed $($info.Branch) as $head"
        Write-Host 'sandbox reset to trunk'
    } finally {
        if ($writer) { $writer.Dispose() }
        if ($lock) { $lock.Dispose() }
        if (Test-Path $lockPath) {
            Remove-Item $lockPath -Force -ErrorAction SilentlyContinue
        }
    }
}

function Remove-Worktree {
    $info = Get-StageInfo $Stage
    if (-not (Test-Path $info.Path)) {
        throw "wt: no worktree at $($info.Path)"
    }
    Assert-NoRenderIn $info.Path
    $dirty = @((Invoke-Git $info.Path 'status' '--porcelain') -split "`r?`n" | Where-Object { $_ })
    if ($dirty.Count -and -not $Force) {
        throw "wt: the worktree is dirty; commit, or pass -Force:`n$($dirty -join "`n")"
    }
    $ahead = [int](Invoke-Git $info.Path 'rev-list' '--count' "$Trunk..$($info.Branch)")
    if ($ahead -gt 0 -and -not $Force) {
        throw "wt: $($info.Branch) has $ahead unlanded commit(s); land first, or pass -Force"
    }

    $removeArgs = @('worktree', 'remove', $info.Path)
    if ($Force) { $removeArgs += '--force' }
    Invoke-Git $Main @removeArgs | Out-Host

    if ($Force) {
        Invoke-Git $Main 'branch' '-D' $info.Branch | Out-Host
    } else {
        Invoke-Git $Main 'branch' '-d' $info.Branch | Out-Host
    }
    Write-Host "removed $($info.Name)"
}

function Show-Doctor {
    Show-List
    Write-Host ''
    $renderLock = Join-Path $env:USERPROFILE '.cache\hyperframes\locks\render.lock'
    if (Test-Path $renderLock) {
        Write-Host 'render lock: held'
        Get-Content $renderLock -Raw | Write-Host
    } else {
        Write-Host 'render lock: free'
    }
    $drive = Get-PSDrive -Name D -ErrorAction SilentlyContinue
    if ($drive) {
        Write-Host ('D: free {0:N1} GB' -f ($drive.Free / 1GB))
    }
    $hook = Join-Path (Get-GitDir) 'hooks\pre-commit'
    if (Test-Path $hook) {
        Write-Host "hook: $hook"
    } else {
        Write-Host 'hook: missing (run tools\wt.ps1 init)'
    }
}

switch ($Command) {
    'init' {
        Initialize-Tree
        Write-Host "wt: trunk=$Trunk"
        Write-Host "wt: root=$WtRoot"
        break
    }
    'new' { New-Worktree; break }
    'list' { Show-List; break }
    'sync' { Sync-Worktree; break }
    'land' { Land-Worktree; break }
    'rm' { Remove-Worktree; break }
    'doctor' { Show-Doctor; break }
    default { Show-List }
}
