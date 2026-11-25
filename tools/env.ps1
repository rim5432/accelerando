# accelerando · Windows environment for HyperFrames check/render/preview.
# Dot-source this before any HyperFrames command:
#   . .\tools\env.ps1
# Nothing here is persisted machine-wide; every session sets its own env.

# ffmpeg/ffprobe are not on PATH; they live in ffbin.
$ffbin = 'C:\Users\35247\AppData\Local\ffbin'
if (Test-Path $ffbin) { $env:Path = "$ffbin;$env:Path" }

# No Chrome / chrome-headless-shell exists on this machine. Without this var the
# CLI tries to download Chrome and hangs when the download host is unreachable.
# Point it at the installed Edge instead (supported: "a Chrome or Edge").
$env:HYPERFRAMES_BROWSER_PATH = 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
