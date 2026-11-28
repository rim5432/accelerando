"""Re-emit the s17 rehearsal mirror: timing row with the 14-key path, path-driven world camera,
and the validation snapshot list. Run: python stages/stage5/mount/tools/emit-s17-mirror.py"""
from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
REH = ROOT / "rehearsal" / "s17"

KEYS = [
    [2048, [0, 0, 2788.1], [0, 0, 0], 0],
    [2059, [-745, 360, 2788.1], [-745, 360, 0], 88],
    [2070, [-1053, 509, 2788.1], [-1053, 509, 0], 125],
    [2080, [-745, 360, 2788.1], [-745, 360, 0], 88],
    [2091, [0, 0, 2788.1], [0, 0, 0], 0],
    [2102, [386, -195, 2788.1], [386, -195, 0], -79],
    [2113, [546, -276, 2788.1], [546, -276, 0], -112],
    [2124, [386, -195, 2788.1], [386, -195, 0], -79],
    [2134, [0, 0, 2788.1], [0, 0, 0], 0],
    [2145, [-745, 402, 2788.1], [-745, 402, 0], 88],
    [2156, [-1053, 569, 2788.1], [-1053, 569, 0], 125],
    [2166, [-745, 402, 2788.1], [-745, 402, 0], 88],
    [2177, [0, 0, 2788.1], [0, 0, 0], 0],
    [2207, [0, 0, 2788.1], [0, 0, 0], 0],
]

def pose_literal():
    rows = []
    for f, p, t, r in KEYS:
        rows.append(f'          {{ f: {f}, p: [{p[0]}, {p[1]}, {p[2]}], t: [{t[0]}, {t[1]}, {t[2]}], r: {r} }}')
    return "        camera: {\n          path: {\n            x: 0, z: 0,\n            poses: [\n" + ",\n".join(rows) + "\n            ]\n          } }"

# 1. Mirror timing.js: swap the s17 row's camera: null for the path literal.
timing = REH / "film" / "timing.js"
text = timing.read_text(encoding="utf-8")
old_s17 = '''  { slot: 17, id: "s17", kind: "free", f0: 2048, f1: 2208, u: 0.993358, at: 2026.5,
    name: "The fall to black", date: "2026.06", dateTo: "2026.09", dateAt: null,
    title: "", sub: "", lines: null, change: null,
    camera: null },'''
new_s17 = '''  { slot: 17, id: "s17", kind: "free", f0: 2048, f1: 2208, u: 0.993358, at: 2026.5,
    name: "The fall to black", date: "2026.06", dateTo: "2026.09", dateAt: null,
    title: "", sub: "", lines: null, change: null,
''' + pose_literal() + " },"
assert old_s17 in text, "s17 timing row not found"
timing.write_text(text.replace(old_s17, new_s17), encoding="utf-8")
print("mirror timing.js updated")

# 2. Mirror world.html: path-driven camera (cubic keyed, mirrors camera.js keyed/pathPose).
keys_js = json.dumps([{"f": f, "p": p, "t": t, "r": r} for f, p, t, r in KEYS], indent=2)
world = REH / "layers" / "world.html"
world_html = f"""<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <template>
      <style>
        [data-composition-id="layer-world"] {{ position: absolute; inset: 0; }}
        [data-composition-id="layer-world"] canvas {{ position: absolute; inset: 0; display: block; }}
      </style>
      <div
        id="layer-world"
        data-composition-id="layer-world"
        data-width="1080"
        data-height="1920"
        data-fps="30"
        data-start="0"
        data-duration="5.333"
      >
        <canvas id="layer-world-canvas" width="1080" height="1920" data-layout-allow-overflow></canvas>
      </div>
      <script type="module">
        // s17 world: promoted black-whip streak field + the rehearsal copy of the camera path.
        // The cubic keyed interpolation mirrors film/systems/camera.js `keyed`/`pathPose`;
        // the mirror has no station frame, so the device-frame origin is world origin and the
        // basis is identity. This driver exists only to prove the whip path moves the frame;
        // the mounted composition reads the path off the timing row through the real rig.
        import * as THREE from "/assets/lib/three.module.js";
        import {{ FILM }} from "/film/timing.js";
        import {{ mountLayer }} from "/film/systems/layer.js";
        import {{ makeBlackWhip }} from "/film/devices/black-whip.js";

        const SLOT_START = 2048;
        const PIXEL = 0.0055595;
        const KEYS = {keys_js};

        function keyed(values, frames, at) {{
          let i = 0;
          while (i < frames.length - 2 && at >= frames[i + 1]) i++;
          const span = frames[i + 1] - frames[i];
          const u = Math.min(Math.max((at - frames[i]) / span, 0), 1);
          const same = (a, b) => values[a].every((v, c) => v === values[b][c]);
          const slope = (k) => {{
            if (same(k, k + 1) || (k > 0 && same(k, k - 1))) return values[k].map(() => 0);
            const from = Math.max(k - 1, 0);
            const to = Math.min(k + 1, frames.length - 1);
            return values[k].map(
              (v, c) => (values[to][c] - values[from][c]) / (frames[to] - frames[from]),
            );
          }};
          const m0 = slope(i);
          const m1 = slope(i + 1);
          const u2 = u * u;
          const u3 = u2 * u;
          return values[i].map(
            (v, c) =>
              (2 * u3 - 3 * u2 + 1) * v +
              (u3 - 2 * u2 + u) * m0[c] * span +
              (-2 * u3 + 3 * u2) * values[i + 1][c] +
              (u3 - u2) * m1[c] * span,
          );
        }}

        const canvas = document.getElementById("layer-world-canvas");
        const renderer = new THREE.WebGLRenderer({{ canvas, antialias: true, alpha: true }});
        renderer.setSize(FILM.width, FILM.height, false);
        renderer.setPixelRatio(1);
        renderer.setClearColor(0x000000, 0);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, FILM.width / FILM.height, 0.05, 500);

        const device = makeBlackWhip(THREE);
        scene.add(device.object);
        device.play(0);

        function poseAt(at) {{
          const frames = KEYS.map((k) => k.f);
          const p = keyed(KEYS.map((k) => k.p), frames, at);
          const aim = keyed(KEYS.map((k) => k.t), frames, at);
          const [roll] = keyed(KEYS.map((k) => [k.r]), frames, at);
          const position = new THREE.Vector3(p[0] * PIXEL, p[1] * PIXEL, p[2] * PIXEL);
          const target = new THREE.Vector3(aim[0] * PIXEL, aim[1] * PIXEL, aim[2] * PIXEL);
          const forward = target.clone().sub(position).normalize();
          const natural = new THREE.Vector3(0, 1, 0).addScaledVector(forward, -forward.y);
          if (natural.lengthSq() < 1e-10) natural.set(0, 0, -1).addScaledVector(forward, forward.z);
          const up = natural.normalize().applyAxisAngle(forward, (roll * Math.PI) / 180);
          return {{ position, target, up }};
        }}

        mountLayer("layer-world", (t) => {{
          const at = SLOT_START + Math.round(FILM.fps * t);
          const pose = poseAt(at);
          camera.position.copy(pose.position);
          camera.up.copy(pose.up);
          camera.lookAt(pose.target);
          camera.updateMatrixWorld();
          renderer.render(scene, camera);
        }});
      </script>
    </template>
  </body>
</html>
"""
world.write_text(world_html, encoding="utf-8")
print("mirror world.html updated")

# 3. Snapshot list: named acceptance frames f2085 / f2134 / f2177 plus swing mids f2070 / f2113 / f2156,
#    and the g02 dip f2202.
snap = REH / "tools" / "snap.ps1"
snap.write_text(
    "# s17 rehearsal stills: swing mids f2070/2113/2156; acceptance f2085/2134/2177; g02 dip f2202.\n"
    ". 'D:\\\\myhyperframes\\\\accelerando\\\\tools\\\\env.ps1'\n"
    "$cli = 'C:\\\\Users\\\\35247\\\\.npm-cache\\\\_npx\\\\110f701c48e68d66\\\\node_modules\\\\hyperframes\\\\bin\\\\hyperframes.mjs'\n"
    "$proj = 'D:\\\\myhyperframes\\\\accelerando\\\\stages\\\\stage5\\\\mount\\\\rehearsal\\\\s17'\n"
    "$out = Join-Path $proj 'stills'\n"
    "New-Item -ItemType Directory -Path $out -Force | Out-Null\n"
    "node $cli snapshot $proj --at 0.733,1.233,2.167,2.867,3.6,4.3,5.133 --no-end --json --keep -o $out\n"
    "exit $LASTEXITCODE\n",
    encoding="utf-8",
)
print("mirror snap.ps1 updated")
