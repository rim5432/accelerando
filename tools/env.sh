# accelerando · Windows environment for HyperFrames check/render/preview, for Git Bash and other sh.
# Dot-source this before any HyperFrames command:
#   . ./tools/env.sh
# The same two values live in tools/env.ps1 (PowerShell). Change both together.
# Nothing here is persisted machine-wide; every session sets its own env.

# ffmpeg/ffprobe are not on PATH; they live in ffbin.
export PATH="/c/Users/35247/AppData/Local/ffbin:$PATH"

# No Chrome / chrome-headless-shell exists on this machine. Without this var the
# CLI tries to download Chrome and hangs when the download host is unreachable.
# Point it at the installed Edge instead (supported: "a Chrome or Edge").
export HYPERFRAMES_BROWSER_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
