# accelerando · Windows environment for HyperFrames check/render/preview, for Git Bash and other sh.
# Dot-source this before any HyperFrames command:
#   . ./tools/env.sh
# The same values live in tools/env.ps1 (PowerShell). Change both together.
# Nothing here is persisted machine-wide; every session sets its own env.

# ffmpeg/ffprobe are not on PATH; they live in ffbin.
export PATH="/c/Users/35247/AppData/Local/ffbin:$PATH"

# C: is small. Every render copies the whole project into %TEMP%, and a failed one leaves
# its hf-render-span-* folder behind. Keep transient work on D:. Node on Windows reads
# TEMP/TMP, not TMPDIR, so set the Windows form as well.
if [ -d '/d/' ]; then
  mkdir -p '/d/myhyperframes/tmp'
  export TEMP='D:\myhyperframes\tmp'
  export TMP="$TEMP"
  export TMPDIR='/d/myhyperframes/tmp'
fi

# No Chrome / chrome-headless-shell exists on this machine. Without this var the
# CLI tries to download Chrome and hangs when the download host is unreachable.
# Point it at the installed Edge instead (supported: "a Chrome or Edge").
export HYPERFRAMES_BROWSER_PATH='C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

# The interpreter with OpenCV, which the snapshot sheet needs; the one on PATH may not have it.
PY='/c/Users/35247/AppData/Local/Programs/Python/Python312/python.exe'
if [ -f "$PY" ]; then export PY; else export PY="$(command -v python)"; fi

# The local proxy. Node's fetch ignores proxy variables below 24 and honours them only with
# NODE_USE_ENV_PROXY=1; the CLI's catalog/add/share fail on DNS without it.
if (exec 3<>/dev/tcp/127.0.0.1/7890) 2>/dev/null; then
  export HTTPS_PROXY='http://127.0.0.1:7890'
  export HTTP_PROXY="$HTTPS_PROXY"
  export NODE_USE_ENV_PROXY=1
  exec 3<&-
fi

# The toolchain's node is the one at Program Files; put it first, as env.ps1 does.
if [ -x '/c/Program Files/nodejs/node.exe' ]; then
  export PATH="/c/Program Files/nodejs:$PATH"
fi
