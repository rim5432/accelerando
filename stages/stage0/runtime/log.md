# Stage 0 · Log

One row per finished line or task, in order, newest last: what ran, what it produced, and where.
Results only. Why a thing was run is in [`../design/rationale.md`](../design/rationale.md), and the
order of the work is in the Git history. A row is written after the run, never before.

| ID | Date | Line | What ran | Result | Where |
|---|---|---|---|---|---|
| L1 | 2026-11-26 | T1.1 | Toolchain read | hyperframes 0.9.94 · node v24.16.0 · ffmpeg 7.1, essentials build by gyan.dev · browser: Edge, `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | [`toolchain.txt`](toolchain.txt) |
| L2 | 2026-11-26 | T1.2 | `npm run check` on the scaffold | ok · 0 errors · 1 warning: layout `sweep_static`, nothing on screen moved under seek · 1 info: audio `audio_none` · 1 file scanned | `.hyperframes/artifacts/checks/6c53cb5a-ed3b-4780-ae0e-4766fd867746.json` |
| L3 | 2026-11-26 | T1.3, render | `npm run render` on the scaffold, to 1 s | h264 · 1920 × 1080 · 30 fps · 30 frames · 1.000 s · 20,079 bytes | `renders/scaffold-1s.mp4` |
| L4 | 2026-11-26 | T1.3, snapshot; T1.4 | `stages/stage0/snapshots/snapshot.py --line T1.3 --at 0.5,1` | 2 stills, at 0.5 s and 1 s: the scaffold's `Title` centred on black, the same at both · browser GPU: hardware, AMD Radeon 780M (D3D11) · the sheet 960 × 270, 2 tiles; the script printed the row it owed this log | [`snapshots/T1.3.jpg`](snapshots/T1.3.jpg) |
