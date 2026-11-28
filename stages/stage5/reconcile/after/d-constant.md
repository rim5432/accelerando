# Cross lane (d) · the dolly constant, 15.4008 against the rig's 15.5

**Question.** Every stage 5 probe lays its camera out on a dolly anchor of `15.4008` station units at zoom 1 (two modules spell it `15.401`), and each `path.js` calls it "the rig's station distance". The rig's own constant is `15.5` (`film/systems/camera.js` L15: `const DISTANCE = 15.5; // from the station: six units of the curve's run across the frame's width`). One of the two numbers is quoted by the other and is wrong.

## Inventory (read only; no probe file was changed by this lane)

| File | Line | Constant | Value |
|---|---|---|---|
| `probes/head/path.js` | 26 | `DOLLY_AT_1` | 15.4008 |
| `probes/s11/path.js` | 22 | `DOLLY_AT_1` | 15.4008 |
| `probes/s12/path.js` | 18 | `DOLLY_AT_1` | 15.4008 |
| `probes/s13/path.js` | 7 | `D` (hold distance) | 15.4008 |
| `probes/s14/path.js` | 27 | `DOLLY_AT_1` | 15.401 |
| `probes/s15/path.js` | 26 | `DOLLY_AT_1` | 15.4008 |
| `probes/s16/path.js` | 22 | `DOLLY_AT_1` | 15.4008 |
| `probes/s17/path.js` | 37 | `DOLLY_AT_1` | 15.401 |
| `probes/s18/path.js` | 28 | `DOLLY_AT_1` | 15.401 |
| `film/systems/camera.js` | 15 | `DISTANCE` | 15.5 |

Two spellings sit inside the probes (`15.4008` in six files, `15.401` in three), so the probe side is not even self-consistent; the gap to the rig is 0.0992 u, 0.64 %.

## Ruling

**The rig's `15.5` is the one law; the probes' `15.4008` (and its `15.401` spelling) is a stand-in, 0.64 % under it.** Two reasons:

1. The rig is the thing that will be mounted and rendered; a probe that quotes a *different* number while calling it "the rig's station distance" is a record defect, not an alternative design. `camera.js` derives the frame height and the whole camera solve from that constant (`FRAME_HEIGHT`, L22; the aim solve, L381–383), so 15.5 is load-bearing in the film in a way 15.4008 is not.
2. But it does **not** move any number this round. At 15.5 the same physical set reads as 0.64 % smaller in frame — on a 99.8 % band that is 0.6 pp, inside the 1–2 pp band tolerance the reconcile already uses — and the mount batch re-bases every device on the rig's solve anyway (`C24`, `C23`). Re-laying nine probes and re-accepting eight slots' bands to chase 0.6 pp while those bands are being tuned would trade a real, accepted measurement set for a nominally cleaner constant.

So: **probes stand at 15.4008 for this round; the mount reads 15.5 / zoom; the 0.0992 gap is a named stand-in paid at the mount, and the two probe spellings are unified to `15.4008` in the same pass that aligns them.** Any band compared across the two numbers is compared at the same skew, so the comparison stays valid; a slot whose band lands within 1 pp of its edge must be re-read at 15.5 before its number is called final.

## What the mount does

- Reads `DISTANCE = 15.5` from `film/systems/camera.js` for every pose (`d = 15.5 / zoom` at the anchor).
- Books the 0.64 % as a camera-line scale, not a world-scale change: the set's geometry does not move, only how much of the frame it fills.
- If a slot's after-band is within 1 pp of its reference band, the mount re-measures it at 15.5 first; otherwise the probe number stands.

## Record text (for the recorder pass — not written to `design/` by this lane)

> | C28 | 2026-11-28 | stand-in | Nine stage 5 probes lay out on a dolly anchor of 15.4008 (three of them 15.401) and each `path.js` calls it "the rig's station distance", while `film/systems/camera.js` L15 holds `DISTANCE = 15.5`; the probe side is also split between two spellings | Align the probes to 15.5 now, re-laying nine cameras and re-accepting eight slots' band numbers for a 0.64 % change; or record the gap as a named stand-in paid at the mount, keeping this round's accepted measurements | **Recorded as a stand-in, paid at the mount.** Label: **unintended** (a wrong quote inside our own probe record, not a design alternative). Owner: **T2.2–T9.2** (each slot's camera line). Pays: the mount batch, **not this stage's reconcile**. Inventory: `head` 26, `s11` 22, `s12` 18, `s13` 7 (`D`), `s14` 27, `s15` 26, `s16` 22, `s17` 37, `s18` 28 — all `15.4008` except `s14` / `s17` / `s18` at `15.401`. Gap 0.0992 u = 0.64 %; at 15.5 the same set reads 0.64 % smaller, 0.6 pp on a 99.8 % band, inside the reconcile's 1–2 pp tolerance. Any band within 1 pp of its edge is re-read at 15.5 before its number is final. The two spellings unify to `15.4008` in the pass that aligns them | [`../../film/systems/camera.js`](../../film/systems/camera.js) · L15, L22, L381–383; [`../delta.md`](../delta.md) · the band columns |

> | C28 | `camera.js`'s `DISTANCE` is load-bearing — the frame height (L22) and the aim solve (L381–383) are written against it — while 15.4008 only appears as a quoted anchor in probe paths. A probe may stand at its own distance, but not while naming that distance the rig's; the honest record separates "the probe's stand-in" from "the mount's law" instead of silently letting both float. Deferring the realignment to the mount is the cheaper direction *because* the mount re-bases every device on the rig's solve anyway: paying 0.6 pp of band width now buys nothing that the mount does not buy again, and re-laying nine cameras mid-reconcile would re-open every band number already accepted for this round. |
