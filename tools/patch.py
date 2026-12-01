#!/usr/bin/env python
"""Patch a rendered film: render one span, splice it back, and read the seams.

The renderer has no frame cache and no resume: every `hyperframes render` captures
its span from the first frame. A small fix therefore costs only the span it touches
if the span is rendered alone and spliced into the master.

    python tools/patch.py patch --master tmp/acc.mp4 --from-frame 848 --to-frame 976

`--master latest` reads `film/masters/CURRENT`, so the master the tree calls current never has to
be typed from memory.

The chain:
  1. render [from, to) at the master's size and rate into a patch mp4;
  2. trim the master's head and tail by frame number and concat head + patch + tail
     in one filter pass (frames are exact; the video is encoded once more);
  3. keep the master's audio untouched and mux it back;
  4. read frames either side of both seams against the master and report a diff.

Nothing here is a decision: the fix itself belongs to the stage that owns the node.
"""

import argparse
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FFBIN = os.path.join(os.environ.get("LOCALAPPDATA", ""), "ffbin")
EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
NODE_DIR = r"C:\Program Files\nodejs"
TMP_ROOT = r"D:\myhyperframes\tmp"


def tool(name):
    """ffmpeg/ffprobe are not on PATH; they live in ffbin."""
    for cand in (os.path.join(FFBIN, name + ".exe"), shutil.which(name)):
        if cand and os.path.exists(cand):
            return cand
    raise SystemExit("cannot find %s (looked in %s and PATH)" % (name, FFBIN))


def run(cmd, cwd=None, check=True, quiet=False, env=None):
    if not quiet:
        print("  $ " + " ".join('"%s"' % c if " " in c else c for c in cmd))
    p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8",
                       errors="replace", env=env)
    if check and p.returncode != 0:
        sys.stderr.write(p.stdout[-2000:] + p.stderr[-3000:])
        raise SystemExit("command failed (%d)" % p.returncode)
    return p


def probe(path):
    p = run([tool("ffprobe"), "-v", "error", "-select_streams", "v:0", "-count_frames",
             "-show_entries", "stream=width,height,r_frame_rate,nb_read_frames",
             "-show_entries", "format=duration",
             "-of", "json", path], quiet=True)
    data = json.loads(p.stdout)
    st = data["streams"][0]
    num, den = st["r_frame_rate"].split("/")
    fps = float(num) / float(den)
    frames = int(st.get("nb_read_frames") or 0)
    dur = float(data["format"]["duration"])
    return {"width": int(st["width"]), "height": int(st["height"]), "fps": fps,
            "frames": frames, "duration": dur}


def node_bounds():
    """The clock's node edges, so a cut inside a shot can be called out."""
    path = os.path.join(ROOT, "film", "timing.js")
    if not os.path.exists(path):
        return []
    text = open(path, encoding="utf-8").read()
    out = []
    for m in re.finditer(r'\{ slot: (\d+), id: "(s\d+)", kind: .*?f0: (\d+), f1: (\d+)', text, re.S):
        out.append((int(m.group(3)), int(m.group(4)), m.group(2)))
    return out


def env_for_render():
    env = dict(os.environ)
    path = env.get("PATH", "")
    if os.path.isdir(FFBIN):
        path = FFBIN + os.sep + path
    if os.path.isdir(NODE_DIR):
        path = NODE_DIR + os.sep + path
    env["PATH"] = path
    if os.path.isdir(TMP_ROOT):
        env["TEMP"] = env["TMP"] = TMP_ROOT
    if os.path.exists(EDGE):
        env["HYPERFRAMES_BROWSER_PATH"] = EDGE
    # The CLI asks HYPERFRAMES_FFMPEG_PATH before it walks PATH, and the npx
    # wrapper's child does not see the PATH we prepend: name both binaries.
    for name, key in (("ffmpeg", "HYPERFRAMES_FFMPEG_PATH"), ("ffprobe", "HYPERFRAMES_FFPROBE_PATH")):
        cand = os.path.join(FFBIN, name + ".exe")
        if os.path.exists(cand):
            env[key] = cand
    # The CLI's slot is per user account: a render in another tree parks this one.
    # The queue is kept, and the tool says so before it happens.
    try:
        s = socket.create_connection(("127.0.0.1", 7890), timeout=0.5)
        s.close()
        env["HTTPS_PROXY"] = env["HTTP_PROXY"] = "http://127.0.0.1:7890"
        env["NODE_USE_ENV_PROXY"] = "1"
    except OSError:
        pass
    return env


def run_stream(cmd, cwd=None, env=None):
    """A render says why it is parked only on its own output; echo it as it comes."""
    print("  $ " + " ".join('"%s"' % c if " " in c else c for c in cmd))
    p = subprocess.Popen(cmd, cwd=cwd, env=env, stdout=subprocess.PIPE,
                         stderr=subprocess.STDOUT, text=True, encoding="utf-8",
                         errors="replace", bufsize=1)
    tail = []
    for line in p.stdout:
        line = line.rstrip()
        if not line:
            continue
        print("    " + line)
        tail.append(line)
        del tail[:-60]
    rc = p.wait()
    if rc != 0:
        print("\n".join(tail[-25:]))
        raise SystemExit("render failed (%d)" % rc)


def slot_note():
    """The CLI's slot is per user account; say whether this render will wait."""
    path = slot_lock_path()
    holder = None
    if os.path.exists(path):
        try:
            holder = json.load(open(path, encoding="utf-8")).get("pid")
        except (OSError, ValueError):
            holder = None
    if isinstance(holder, int) and holder > 0 and not pid_alive(holder):
        print("render slot: stale lock from pid %d, which is gone - the render clears it first" % holder)
        return
    owner = live_render_lock()
    busy = other_render_pid()
    pid = owner or busy
    if pid:
        print("render slot: busy (pid %d) - this render queues behind it; "
              "--no-wait fails instead of waiting" % pid)
    else:
        print("render slot: free")


def pid_alive(pid):
    """A pid named by a lock file; tasklist answers where OpenProcess is intercepted."""
    if os.name == "nt":
        p = subprocess.run(["tasklist", "/FI", "PID eq %d" % pid, "/NH"],
                           capture_output=True, text=True, errors="replace")
        return str(pid) in (p.stdout or "")
    try:
        os.kill(pid, 0)
        return True
    except OSError:
        return False


def live_render_lock():
    """The CLI holds a lock while it renders; a second render in the same tree waits."""
    for name in ("render-outputs-lock", "video-state-lock"):
        d = os.path.join(ROOT, ".hyperframes", name)
        if not os.path.isdir(d):
            continue
        for entry in os.listdir(d):
            if not entry.startswith("owner.pid"):
                continue
            p = os.path.join(d, entry)
            try:
                pid = int(open(p, encoding="utf-8").read().strip())
            except (OSError, ValueError):
                continue
            if pid <= 0:
                continue
            if pid_alive(pid):
                return pid


def other_render_pid():
    """Two CLIs in one tree share Edge's profile and wedge; the tree renders one at a time."""
    if os.name != "nt":
        return None
    query = ("Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" | "
             "Where-Object { $_.CommandLine -like '*hyperframes.mjs*render*' } | "
             "ForEach-Object { $_.ProcessId }")
    p = subprocess.run(["powershell", "-NoProfile", "-Command", query],
                       capture_output=True, text=True, errors="replace")
    for line in p.stdout.split():
        if line.strip().isdigit():
            return int(line)
    return None


def slot_lock_path():
    shared = os.environ.get("HYPERFRAMES_RENDER_LOCK_DIR")
    if shared:
        return os.path.join(shared, "render.lock")
    return os.path.join(os.path.expanduser("~"), ".cache", "hyperframes", "locks", "render.lock")


def clear_stale_slot():
    """A killed render leaves its pid in the slot; waiting on it costs the next render minutes."""
    path = slot_lock_path()
    if not os.path.exists(path):
        return
    try:
        holder = json.load(open(path, encoding="utf-8"))
    except (OSError, ValueError):
        return
    pid = holder.get("pid")
    if not isinstance(pid, int) or pid <= 0 or pid_alive(pid):
        return
    try:
        os.remove(path)
        print("render slot: stale lock from pid %d, which is gone - cleared" % pid)
    except OSError:
        pass


def render_patch(frames_from, frames_to, fps, out, workers, quality, no_wait):
    clear_stale_slot()
    if no_wait:
        print("render slot: --no-wait, the render starts only if the slot is free")
    start = frames_from / fps
    end = frames_to / fps
    npx = None
    for cand in (os.path.join(NODE_DIR, "npx.cmd"), shutil.which("npx.cmd"), shutil.which("npx")):
        if cand and os.path.exists(cand):
            npx = cand
            break
    if not npx:
        raise SystemExit("npx not found; run this on the machine that renders")
    head = [npx]
    if npx.lower().endswith(".cmd") or npx.lower().endswith(".bat"):
        head = [os.environ.get("COMSPEC", "cmd.exe"), "/c", npx]
    cmd = head + ["--yes", "hyperframes@0.9.94", "render", "-o", out,
                  "--start", "%.6f" % start, "--end", "%.6f" % end,
                  "-w", str(workers), "--quality", quality]
    if no_wait:
        cmd.append("--no-wait")
    print("render %d frames (%.3f-%.3f s)" % (frames_to - frames_from, start, end))
    began = time.time()
    run_stream(cmd, cwd=ROOT, env=env_for_render())
    if not os.path.exists(out):
        raise SystemExit("render wrote no file: " + out)
    print("render took %d s" % round(time.time() - began))
    info = probe(out)
    want = frames_to - frames_from
    if abs(info["frames"] - want) > 1:
        print("warning: patch holds %d frames, expected %d" % (info["frames"], want))
    return info


def splice(master, patch, frames_from, frames_to, total, fps, out, crf):
    """One filter pass: master[0:from] + patch[0:to-from] + master[to:total]."""
    filt = (
        "[0:v]trim=start_frame=0:end_frame=%d,setpts=PTS-STARTPTS[h];"
        "[1:v]trim=start_frame=0:end_frame=%d,setpts=PTS-STARTPTS[p];"
        "[0:v]trim=start_frame=%d:end_frame=%d,setpts=PTS-STARTPTS[t];"
        "[h][p][t]concat=n=3:v=1:a=0[v]"
        % (frames_from, frames_to - frames_from, frames_to, total)
    )
    cmd = [tool("ffmpeg"), "-y", "-i", master, "-i", patch,
           "-filter_complex", filt, "-map", "[v]",
           "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-pix_fmt", "yuv420p",
           "-map", "0:a:0?", "-c:a", "copy", "-movflags", "+faststart", out]
    run(cmd)


def grab(path, frame, out_png):
    run([tool("ffmpeg"), "-y", "-v", "error", "-i", path,
         "-vf", "select=eq(n\\,%d)" % frame, "-frames:v", "1", "-update", "1",
         out_png], quiet=True)
    if not os.path.exists(out_png):
        raise SystemExit("no frame %d in %s" % (frame, path))
    return out_png


def read_rgb(path):
    from PIL import Image
    import numpy as np
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.int16)


def diff(a, b):
    import numpy as np
    d = np.abs(a - b)
    return {"mean": round(float(d.mean()), 2),
            "p99": int(np.percentile(d, 99)),
            "max": int(d.max())}


def seam_check(final, master, frames_from, frames_to, total, workdir):
    """Frames just outside both seams must read the same as the master's own."""
    os.makedirs(workdir, exist_ok=True)
    rows = {}
    for tag, f in (("head_before", frames_from - 1), ("head_first", frames_from),
                   ("tail_last", frames_to - 1), ("tail_after", frames_to)):
        if not 0 <= f < total:
            continue
        a = read_rgb(grab(final, f, os.path.join(workdir, "final_%s_%d.png" % (tag, f))))
        b = read_rgb(grab(master, f, os.path.join(workdir, "master_%s_%d.png" % (tag, f))))
        rows[tag] = {"frame": f, "final_vs_master": diff(a, b)}
    return rows


def newest_source():
    """The youngest file the frame is drawn from, so a stale patch can be called stale."""
    newest = 0.0
    for base in (os.path.join(ROOT, "film"),):
        for dirpath, dirs, names in os.walk(base):
            # a master in film/masters is an output, not a source: its mtime would read as fresh
            dirs[:] = [d for d in dirs if d != "masters"]
            for name in names:
                p = os.path.join(dirpath, name)
                newest = max(newest, os.path.getmtime(p))
    for name in ("index.html",):
        p = os.path.join(ROOT, name)
        if os.path.exists(p):
            newest = max(newest, os.path.getmtime(p))
    return newest


def resolve_master(path):
    """`latest` is the file film/masters/CURRENT names, resolved into one absolute path."""
    if path not in ("latest", "current"):
        return path
    cur = os.path.join(ROOT, "film", "masters", "CURRENT")
    if not os.path.exists(cur):
        raise SystemExit("no film/masters/CURRENT: write the current master's file name there")
    with open(cur, encoding="utf-8") as f:
        name = f.read().strip()
    master = os.path.join(ROOT, "film", "masters", name)
    print("master: " + master)
    return master


def main():
    ap = argparse.ArgumentParser(description="Render a span and splice it into a master film.")
    ap.add_argument("command", choices=["patch", "render", "splice", "check"])
    ap.add_argument("--master", required=True, help="the film to patch; `latest` reads film/masters/CURRENT")
    ap.add_argument("--from-frame", type=int, required=True, help="first frame of the new span")
    ap.add_argument("--to-frame", type=int, required=True, help="first frame after the new span")
    ap.add_argument("--out", help="output mp4 (default: <tmp>/<master>_patch<from>-<to>.mp4)")
    ap.add_argument("--patch", help="use an already rendered patch instead of rendering")
    ap.add_argument("--workers", type=int, default=4)
    ap.add_argument("--quality", default="looks")
    ap.add_argument("--no-wait", dest="no_wait", action="store_true",
                    help="fail fast when another render holds the account's slot")
    ap.add_argument("--crf", type=int, default=14, help="the splice pass; 14 keeps a second generation quiet")
    ap.add_argument("--no-check", action="store_true")
    ap.add_argument("--keep-work", action="store_true")
    ap.add_argument("--force", action="store_true", help="render again even if the patch is on disk")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    args.master = resolve_master(args.master)
    if not os.path.exists(args.master):
        raise SystemExit("no such master: " + args.master)
    info = probe(args.master)
    fps, total = info["fps"], info["frames"]
    if not (0 <= args.from_frame < args.to_frame <= total):
        raise SystemExit("range %d-%d does not sit inside 0-%d" % (args.from_frame, args.to_frame, total))

    stem = os.path.splitext(os.path.basename(args.master))[0]
    out = args.out or os.path.join(TMP_ROOT, "%s_patch%d-%d.mp4" % (stem, args.from_frame, args.to_frame))
    work = os.path.splitext(out)[0] + ".work"
    patch = args.patch or os.path.join(work, "patch.mp4")

    edges = node_bounds()
    for f in (args.from_frame, args.to_frame):
        for f0, f1, sid in edges:
            if f0 < f < f1:
                print("note: frame %d is inside %s (%d-%d); a cut there may show" % (f, sid, f0, f1))
                break

    plan = {"master": args.master, "out": out, "from": args.from_frame, "to": args.to_frame,
            "frames": args.to_frame - args.from_frame, "fps": fps, "size": [info["width"], info["height"]],
            "patch": patch, "crf": args.crf, "render": args.patch is None}
    print(json.dumps(plan, indent=2))
    if plan["render"]:
        slot_note()
    if args.dry_run:
        return 0

    os.makedirs(work, exist_ok=True)

    if args.command in ("patch", "render") and args.patch is None:
        reuse = os.path.exists(patch) and not args.force
        if reuse and os.path.getmtime(patch) < newest_source():
            print("the patch predates a film source; rendering it again")
            reuse = False
        if reuse:
            print("reusing the patch on disk (--force renders it again): " + patch)
            if args.command == "render":
                return 0
        else:
            render_patch(args.from_frame, args.to_frame, fps, patch, args.workers, args.quality, args.no_wait)
    if args.command == "render":
        print("patch: " + patch)
        return 0

    if not os.path.exists(patch):
        raise SystemExit("no patch at %s; render it first" % patch)
    splice(args.master, patch, args.from_frame, args.to_frame, total, fps, out, args.crf)
    spliced = probe(out)
    print("spliced: %d frames, %.3f s" % (spliced["frames"], spliced["duration"]))
    if abs(spliced["frames"] - total) > 1:
        raise SystemExit("spliced film holds %d frames, master had %d" % (spliced["frames"], total))

    result = {"out": out, "frames": spliced["frames"], "duration": round(spliced["duration"], 3)}
    if not args.no_check:
        seams = seam_check(out, args.master, args.from_frame, args.to_frame, total, os.path.join(work, "seams"))
        result["seams"] = seams
        for tag, row in seams.items():
            m = row["final_vs_master"]
            flag = "ok" if (m["mean"] <= 4.0 and m["p99"] <= 25) else "WARN"
            print("  %-12s frame %-4d mean %5.2f p99 %3d max %3d  %s"
                  % (tag, row["frame"], m["mean"], m["p99"], m["max"], flag))
    print(json.dumps(result))
    return 0


if __name__ == "__main__":
    sys.exit(main())
