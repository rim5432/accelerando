"""Executables, resolved the one way on this machine.

Windows' `shutil.which` tries the bare name before the extensions in PATHEXT, and
Node ships a POSIX shim named `npx` beside the real `npx.cmd`. So the bare name is
found first, `subprocess` hands it to CreateProcess, and the shim is not a program
there: `OSError: [Errno 22] WinError 193`. Every script under this folder that
shells out resolves through here, once, rather than repeating the idiom and
re-discovering the trap.
"""

import os
import shutil


def executable(name: str) -> str:
    """The path of `name`, preferring a form CreateProcess can run on Windows."""
    if os.name == "nt":
        for candidate in (f"{name}.cmd", f"{name}.exe", name):
            path = shutil.which(candidate)
            if path:
                return path
    path = shutil.which(name)
    if not path:
        raise SystemExit(f"{name} was not found on PATH.")
    return path
