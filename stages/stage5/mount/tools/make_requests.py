# Emit stages/stage5/mount/requests/s13.md and s14.md. The camera path literal is copied
# verbatim from poses/*.json so the request block matches the validated table byte-for-byte.
import json
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
MOUNT = REPO / "stages" / "stage5" / "mount"

META = {
    "s13": {
        "node": "s13",
        "title": "GR00T N1.7",
        "window": "f1408–1568 (160 f / 5.3333 s)",
        "arrive": 1424,
        "focusEnd": 1432,
        "timing_line": 81,
        "timing_row_head": '  { slot: 13, id: "s13", kind: "free", f0: 1408, f1: 1568, u: 0.988949, at: 2026.333333,',
        "device_file": "groot-body.js",
        "factory": "makeGrootBody",
        "dof": "Add `s13` to DOF_NODES. `sharp` = torso centroid (0.010, 2.671, -0.020) object-local; `soft(frame)` is the 12 px gather with three 8-frame u²(3−2u) ramps: entrance f1408→1416 0→12, settle f1424→1432 12→0, leave f1539→1547 0→12; hold f1433–1538 = 0. Max one-frame jump 2.203 px, no hard cut. Curve overrides the generic arrive→focusEnd law; no DOF_HOLD. Leave gather is the probe's stand-in law; roll-back: set the C segment to 0.",
    },
    "s14": {
        "node": "s14",
        "title": "Mythos 5",
        "window": "f1568–1728 (160 f / 5.3333 s; fill 1568–1610 / glide 1611–1667 / dive 1668–1727)",
        "arrive": 1584,
        "focusEnd": 1592,
        "timing_line": 85,
        "timing_row_head": '  { slot: 14, id: "s14", kind: "free", f0: 1568, f1: 1728, u: 0.993358, at: 2026.5,',
        "device_file": "site-dust.js",
        "factory": "makeSiteDust",
        "dof": "Add `s14` to DOF_NODES. `sharp` = site core (0, 0.3, 0) object-local; `soft: undefined` on purpose, so the generic arrive 1584 → focusEnd 1592 DOF_RADIUS_MAX pull-focus applies (intended, matches 052's defocused arrival); hold/dive stay 0. Probe verb has no gather; this entrance blur is a mount-side addition. Roll-back: remove s14 from DOF_NODES.",
    },
}

DEBTS = {
    "s13": "- **C12 (subject stand-in, retained):** the probe builds a voxel humanoid assembling "
    "from parts; reference 053/054 stacks two faceted wire spheres. See report §s13 by-design "
    "review.\n"
    "- **C27 (window re-anchor, ported):** probe mirror retimed `T_EXIT 4.9→4.7515`, "
    "`MORPH 0.55→0.5333` for the 5.5 s → 5.3333 s window; both constants are already in the "
    "root device. Leaving them out would phase the exit morph late.\n"
    "- **C23/C24 (pose/exposure debt):** leave framing and brightness still read off the "
    "reference; see report delta table.",
    "s14": "- **C13/C18 (subject stand-in, retained):** the probe settles a candidate dust "
    "cloud onto a ring; reference 056/057 shows a grid sphere over an island cluster plus an "
    "input prompt, and 057's voxel island belongs to s15. See report §s14 by-design review.\n"
    "- **LAYOUT port (decision recorded):** the probe-tightened LAYOUT eight lines are already "
    "in the root device; A/B readings and the keep/roll-back case are in the report.\n"
    "- **Exposure clamp (material side, no hook):** the root loop drives only `play` + the normal "
    "shutter average; the offscreen accum/resolve `render()` is retained for probe compatibility "
    "only and is not wired. The additive field is capped by the material-side `PARTICLE_GAIN`; "
    "root hold mean 23.5 vs reference 22.1 (±2 luma gate). No world.html hunk requested.",
}

TEMPLATE = """# Mount request · <<NODE>> — <<TITLE>>

> Shared-file hunks for the single writer. This agent only authored `film/devices/<<DEVICE_FILE>>`
> and everything under `stages/stage5/mount/`; the hunks below are the exact text to apply to
> `film/timing.js` and `film/layers/world.html`. Do not land on top of an uncommitted tree from
> another stage — hunk-level stage the changes per `stages/stage5/mount/film-boundary.md`.

## Slot

- node `<<NODE>>`, window <<WINDOW>>; arrival pulse `<<ARRIVE>>`, focus end `<<FOCUSEND>>`.
- Pose table: `stages/stage5/mount/poses/<<NODE>>.json` (81 keyed poses, STEP 2 frames).
- Pose conversion error: worst tangent <<TANGENT>> px, worst target <<TGT>> px, worst aim <<FWD>>°, roll <<ROLL>>°; the larger radial residual (<<RADIAL>> px worst) is the registered C28 dolly re-base (film DISTANCE 15.5 vs probe 15.4008/15.401, 0.643% along the view ray), not a conversion defect.

## 1. `film/timing.js` — camera path

- Anchor: row at timing.js L<<TIMING_LINE>>; current text of the camera field:

```js
    camera: null },
```

- The row opens at L<<TIMING_MINUS3>>:

```js
<<ROW_HEAD>>
```

- Replace `camera: null` with the mounted path. The committed grammar keeps the table under
  `camera.path` (camera.js `pathPose` reads `node.camera.path`):

```js
    camera: { path: <<PATH_LITERAL>> } },
```

- No other field in the row changes (kind, f0/f1, change, name, date, sub, lines stay as they
  are). HUD copy comes from the row's `title`/`sub`/`lines`; this request does not rewrite it.

## 2. `film/layers/world.html` — import

- Anchor: after L65 `import { makeBlackWhip } from "/film/devices/black-whip.js";`, add:

```js
        import { <<FACTORY>> } from "/film/devices/<<DEVICE_FILE>>";
```

## 3. `film/layers/world.html` — devices array

- Anchor: after L99 `["s17", makeBlackWhip],` in the `devices` map, add:

```js
          ["<<NODE>>", <<FACTORY>>],
```

## 4. Depth of field

<<DOF>>

## 5. Device contract already satisfied

`film/devices/<<DEVICE_FILE>>` returns the six mount keys `object, park, play, sharp, flat, soft`
(verified by the device-contract harness). The factory keeps the legacy call forms: bare
`<<FACTORY>>(THREE)` and `<<FACTORY>>(THREE, options, seed)` both resolve; `world.html` calls
`make(THREE, materials)`.

## 6. Known debts carried into this slot

<<DEBTS>>
"""

for slot, meta in META.items():
    pose = json.loads((MOUNT / "poses" / f"{slot}.json").read_text(encoding="utf-8"))
    w = pose["error"]["summary"]["worst"]
    repl = {
        "<<NODE>>": slot,
        "<<TITLE>>": meta["title"],
        "<<DEVICE_FILE>>": meta["device_file"],
        "<<FACTORY>>": meta["factory"],
        "<<WINDOW>>": meta["window"],
        "<<ARRIVE>>": str(meta["arrive"]),
        "<<FOCUSEND>>": str(meta["focusEnd"]),
        "<<TIMING_LINE>>": str(meta["timing_line"]),
        "<<TIMING_MINUS3>>": str(meta["timing_line"] - 3),
        "<<ROW_HEAD>>": meta["timing_row_head"],
        "<<PATH_LITERAL>>": json.dumps(pose["path"], separators=(",", ":")),
        "<<TANGENT>>": f"{w['tangent_px']:.3f}",
        "<<TGT>>": f"{w['tgt_px']:.3f}",
        "<<FWD>>": f"{w['fwd_deg']:.3f}",
        "<<ROLL>>": f"{w['roll_deg']:.3f}",
        "<<RADIAL>>": f"{w['radial_px']:.2f}",
        "<<DOF>>": meta["dof"],
        "<<DEBTS>>": DEBTS[slot],
    }
    md = TEMPLATE
    for k, v in repl.items():
        md = md.replace(k, v)
    out = MOUNT / "requests" / f"{slot}.md"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(md, encoding="utf-8")
    print(f"wrote {out.relative_to(REPO)} ({len(md)} bytes)")
