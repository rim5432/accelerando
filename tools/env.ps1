# accelerando · Windows environment for HyperFrames check/render/preview.
# Dot-source this before any HyperFrames command:
#   . .\tools\env.ps1
# Nothing here is persisted machine-wide; every session sets its own env.

# ffmpeg/ffprobe are not on PATH; they live in ffbin.
$ffbin = 'C:\Users\35247\AppData\Local\ffbin'
if (Test-Path $ffbin) { $env:Path = "$ffbin;$env:Path" }

# C: is small. Every render copies the whole project into %TEMP%, and a failed one leaves
# its hf-render-span-* folder behind. Keep transient work on D:, and delete what you leave
# (Get-ChildItem $env:TEMP -Directory -Filter 'hf-render-span-*' | Remove-Item -Recurse).
$tmp = 'D:\myhyperframes\tmp'
if (Test-Path 'D:\') {
  New-Item -ItemType Directory -Path $tmp -Force | Out-Null
  $env:TEMP = $tmp
  $env:TMP = $tmp
}

# No Chrome / chrome-headless-shell exists on this machine. Without this var the
# CLI tries to download Chrome and hangs when the download host is unreachable.
# Point it at the installed Edge instead (supported: "a Chrome or Edge").
$env:HYPERFRAMES_BROWSER_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

# The interpreters on this machine do not share their packages: the one on PATH has no
# OpenCV, which the snapshot sheet (stages/stage0/snapshots/snapshot.py) needs to tile and
# label its frames. 3.12 is the one that has it; the scripts that need it are run with $PY.
$py = 'C:\Users\35247\AppData\Local\Programs\Python\Python312\python.exe'
if (Test-Path $py) { $env:PY = $py } else { $env:PY = (Get-Command python).Source }

# The network is reached through a local proxy, and only one half of this machine's tooling
# knows that. Node's fetch ignores proxy variables below 24 and honours them only with
# NODE_USE_ENV_PROXY=1, and the node on PATH can be an older sandbox build: the CLI's own
# `catalog`, `add` and `share` then fail on DNS while PowerShell and gh work. The toolchain's
# node is the one at Program Files, so it goes first only when the proxy answers.
$proxy = 'http://127.0.0.1:7890'
$probe = New-Object Net.Sockets.TcpClient
$proxyUp = $false
try { $probe.Connect('127.0.0.1', 7890); $proxyUp = $true } catch { } finally { $probe.Dispose() }
if ($proxyUp) {
  $env:HTTPS_PROXY = $proxy
  $env:HTTP_PROXY = $proxy
  $env:NODE_USE_ENV_PROXY = '1'
}
$nodeDir = 'C:\Program Files\nodejs'
if (Test-Path (Join-Path $nodeDir 'node.exe')) { $env:Path = "$nodeDir;$env:Path" }


