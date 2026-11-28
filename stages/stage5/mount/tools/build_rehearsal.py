# Build the s13 / s14 minimal mount-rehearsal mirrors: committed film systems byte-copied, one
# device per mirror, the rig-driven world posing off the committed `camera.path` table.
#
# Run: python stages/stage5/mount/tools/build_rehearsal.py
# Does NOT touch film/ live files beyond reading them; writes only under mount/rehearsal/.
#
# Mirrors emitted per slot:
#   <slot>          mounted-shaped path (s13: depth gather off the device soft curve;
#                   s14: device-owned accum/resolve clamp)
#   <slot>-off      s13 only: soft forced to radius 0, for the on/off same-frame diff
#   <slot>-direct   s14 only: play-only direct render, no device resolve pass, for clamp A/B
#   s14-ab          pre-port LAYOUT snapshot, hold frame only
import json
import re
import shutil
from pathlib import Path

REPO = Path(__file__).resolve().parents[4]
FILM = REPO / "film"
MOUNT = REPO / "stages" / "stage5" / "mount" / "rehearsal"
POSES = REPO / "stages" / "stage5" / "mount" / "poses"

SLOTS = {
    "s13": {
        "f0": 1408, "f1": 1568, "arrive": 1424, "focusEnd": 1432,
        "device_file": "groot-body.js", "factory": "makeGrootBody",
        "title": "GR00T N1.7",
        "stills": [("arrive", 1424, 0.5333), ("hold", 1486, 1.9333), ("leave", 1560, 5.0667)],
    },
    "s14": {
        "f0": 1568, "f1": 1728, "arrive": 1584, "focusEnd": 1592,
        "device_file": "site-dust.js", "factory": "makeSiteDust",
        "title": "Mythos 5",
        "stills": [("arrive", 1584, 0.5333), ("hold", 1686, 3.9333), ("tail", 1710, 4.7333)],
    },
}

SYSTEMS = [
    "tokens.js", "layer.js", "change.js", "journey.js", "curve.js", "post.js",
    "void.js", "beam.js", "hud.js", "camera.js", "materials.js", "depth.js",
]
LIBS = ["gsap.min.js", "three.module.js", "three.core.js"]

INDEX_HTML = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>rehearsal-{slot} · {title} · f{f0}–{f1}</title>
    <!--
      Minimal mount rehearsal for slot {slot} (probe mirror, not a film edit). Stack order
      bottom → top matches the root film: void, world. Local clock 0 … 5.3333 s = film frames
      {f0} … {f1m1} at 30 fps; the world layer translates local t to film-absolute time before
      posing the committed rig.
    -->
    <script src="/assets/lib/gsap.min.js"></script>
    <style>
      * {{ margin: 0; padding: 0; box-sizing: border-box; }}
      html, body {{ overflow: hidden; background: #000; }}
      #root {{ position: relative; width: 100%; height: 100%; overflow: hidden; }}
      .clip {{ position: absolute; inset: 0; }}
      #layer-void {{ z-index: 0; }}
      #layer-world {{ z-index: 1; }}
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="rehearsal-{slot}"
      data-start="0"
      data-duration="5.3333"
      data-width="1080"
      data-height="1920"
      data-fps="30"
    >
      <div id="layer-void" class="clip" data-composition-id="layer-void" data-composition-src="layers/void.html" data-start="0" data-duration="5.3333" data-track-index="0" data-width="1080" data-height="1920"></div>
      <div id="layer-world" class="clip" data-composition-id="layer-world" data-composition-src="layers/world.html" data-start="0" data-duration="5.3333" data-track-index="1" data-width="1080" data-height="1920"></div>
    </div>
    <script type="module">
      const tl = gsap.timeline({{ paused: true }});
      tl.to({{}}, {{ duration: 5.3333 }}, 0);
      window.__timelines = window.__timelines || {{}};
      window.__timelines["rehearsal-{slot}"] = tl;
    </script>
  </body>
</html>
"""

WORLD_HTML = """<!doctype html>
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
        data-duration="5.3333"
      >
        <canvas id="layer-world-canvas" width="1080" height="1920" data-layout-allow-overflow></canvas>
      </div>
      <script type="module">
        // {slot} rehearsal world: the single mounted device, posed by the committed rig off the
        // table's `camera.path`. Local composition time translates to film-absolute time; the
        // device verb takes the mount's `since` (frames), exactly as film/layers/world.html does.
        // {mode_note}
        import * as THREE from "/assets/lib/three.module.js";
        import {{ FILM, NODES, frameOf }} from "/film/timing.js";
        import {{ mountLayer }} from "/film/systems/layer.js";
        import {{ makeCamera, makeCameraSystem, PIXEL }} from "/film/systems/camera.js";
        import {{ changeAt }} from "/film/systems/change.js";
        import {{ createDepthGather, DOF_SOFT_PX }} from "/film/systems/depth.js";
        import {{ makeShutter }} from "/film/systems/post.js";
        import {{ PALETTE }} from "/film/systems/tokens.js";
        import {{ {factory} }} from "/film/devices/{device_file}";

        const SLOT = "{node_id}";
        const F0 = {f0};
        const SOFT_OFF = {soft_off};
        const node = NODES.find((n) => n.id === SLOT);

        const canvas = document.getElementById("layer-world-canvas");
        const renderer = new THREE.WebGLRenderer({{ canvas, antialias: true, alpha: false }});
        renderer.setSize(FILM.width, FILM.height, false);
        renderer.setPixelRatio(1);
        renderer.setClearColor(PALETTE.void, 1);

        const scene = new THREE.Scene();
        const camera = makeCamera(THREE);
        const rig = makeCameraSystem(THREE);
        const gather = createDepthGather(THREE, {{ renderer, scene, camera }});
        const shutter = makeShutter(THREE, renderer);

        const dev = {factory}(THREE);
        const frame = dev.flat
          ? rig.deviceFrame(node)
          : rig.stationFrameAt((node.change.arrive + 1) / FILM.fps);
        dev.object.quaternion.setFromRotationMatrix(frame.basis);
        dev.object.position
          .copy(frame.origin)
          .sub(dev.park.clone().applyQuaternion(dev.object.quaternion));
        dev.object.updateMatrixWorld(true);
        scene.add(dev.object);

        const sharpWorld = new THREE.Vector3();

        // Warm the shutter targets and the GPU instance buffers once, before the first seek
        // (root film/layers/world.html · shutter.warm): the first sought frame is not a
        // pipeline-cold one.
        shutter.warm(() => {{
          rig.applyPose(camera, rig.poseAt(F0 / FILM.fps));
          dev.play(0);
          renderer.render(scene, camera);
        }});

        function renderAt(localT) {{
          const absT = F0 / FILM.fps + localT;
          const frame = frameOf(absT);
          const since = changeAt(node, absT).since;
          // The gather pass overrides the clear colour for its own seen target and does not
          // restore it; reset the bound target and null-canvas clear before every frame
          // (probes/s13/index.html · renderAt).
          renderer.setRenderTarget(null);
          renderer.setClearColor(PALETTE.void, 1);
          rig.applyPose(camera, rig.poseAt(absT));

          // Device-owned resolve pass (s14): accum/resolve clamp inside the device.
          if (dev.render && !{direct_only}) {{
            dev.render(renderer, camera, since);
            return;
          }}

          let radius = 0;
          if (dev.soft && !SOFT_OFF) radius = dev.soft(frame);
          shutter.draw([localT], (at, target) => {{
            // Pose the device verb inside the draw closure, right before the instant renders
            // (root world · stand(at); probes/s13 · body.play(at)).
            dev.play(since);
            if (radius > 0) {{
              dev.object.updateMatrixWorld(true);
              sharpWorld.copy(dev.sharp).localToWorld(dev.object);
              const focus = camera.position.distanceTo(sharpWorld);
              gather.renderInto(target, focus, radius, target === null, DOF_SOFT_PX * PIXEL);
            }} else {{
              renderer.setRenderTarget(target ?? null);
              renderer.render(scene, camera);
            }}
          }});
        }}

        mountLayer("layer-world", renderAt);
      </script>
    </template>
  </body>
</html>
"""

SNAP_PS1 = """# {slot} rehearsal stills: {stills}. Through the stage5 lane; do not run two renders at once.
. 'D:\\myhyperframes\\accelerando\\tools\\env.ps1'
$proj = 'D:\\myhyperframes\\accelerando\\{mirror_rel}'
$out = Join-Path $proj 'stills'
New-Item -ItemType Directory -Path $out -Force | Out-Null
$times = '{times}'
& npx --yes hyperframes@0.9.94 snapshot $proj --at $times --no-end --json --keep -o $out
exit $LASTEXITCODE
"""


def timing_mirror_text(slot, path_literal):
    src = (FILM / "timing.js").read_text(encoding="utf-8")
    row_re = re.compile(r'(\{\s*slot:\s*\d+,\s*id:\s*"' + slot + r'".*?)(camera:\s*)null(,?\s*\})', re.S)
    m = row_re.search(src)
    if not m:
        raise SystemExit(f"timing row for {slot} not matched")
    repl = m.group(1) + m.group(2) + "{ path: " + path_literal + " }" + m.group(3)
    return src[: m.start()] + repl + src[m.end() :]


def build(name, cfg, soft_off=False, direct_only=False, mode_note=""):
    mirror = MOUNT / name
    if mirror.exists():
        shutil.rmtree(mirror)
    (mirror / "film" / "systems").mkdir(parents=True)
    (mirror / "film" / "devices").mkdir(parents=True)
    (mirror / "layers").mkdir(parents=True)
    (mirror / "assets" / "lib").mkdir(parents=True)

    pose = json.loads((POSES / f"{cfg['slot']}.json").read_text(encoding="utf-8"))
    path_literal = json.dumps(pose["path"], separators=(",", ":"))

    for sysfile in SYSTEMS:
        shutil.copy(FILM / "systems" / sysfile, mirror / "film" / "systems" / sysfile)
    shutil.copy(FILM / "timing.js", mirror / "film" / "timing.js")
    (mirror / "film" / "timing.js").write_text(
        timing_mirror_text(cfg["slot"], path_literal), encoding="utf-8"
    )
    if (FILM / "notes.js").exists():
        shutil.copy(FILM / "notes.js", mirror / "film" / "notes.js")
    shutil.copy(FILM / "devices" / cfg["device_file"], mirror / "film" / "devices" / cfg["device_file"])

    for lib in LIBS:
        shutil.copy(REPO / "assets" / "lib" / lib, mirror / "assets" / "lib" / lib)

    (mirror / "index.html").write_text(
        INDEX_HTML.format(
            slot=name, title=cfg["title"], f0=cfg["f0"], f1=cfg["f1"], f1m1=cfg["f1"] - 1
        ),
        encoding="utf-8",
    )
    (mirror / "layers" / "void.html").write_text(
        (FILM / "layers" / "void.html").read_text(encoding="utf-8"), encoding="utf-8"
    )
    (mirror / "layers" / "world.html").write_text(
        WORLD_HTML.format(
            slot=name,
            node_id=cfg["slot"],
            factory=cfg["factory"],
            device_file=cfg["device_file"],
            f0=cfg["f0"],
            soft_off="true" if soft_off else "false",
            direct_only="true" if direct_only else "false",
            mode_note=mode_note,
        ),
        encoding="utf-8",
    )

    times = ",".join(f"{t:.4f}" for _, _, t in cfg["stills"])
    stems = ", ".join(f"{n} f{f}" for n, f, _ in cfg["stills"])
    (mirror / "tools").mkdir(exist_ok=True)
    (mirror / "tools" / "snap.ps1").write_text(
        SNAP_PS1.format(
            slot=name, stills=stems, mirror_rel=mirror.relative_to(REPO).as_posix(), times=times
        ),
        encoding="utf-8",
    )
    print(f"{name}: mirror at {mirror.relative_to(REPO)} · {len(pose['path']['poses'])} keys")


for slot, cfg0 in SLOTS.items():
    cfg = {**cfg0, "slot": slot}
    if slot == "s13":
        build(slot, cfg, mode_note="On-path: the device soft curve drives the depth gather.")
        build(f"{slot}-off", cfg, soft_off=True, mode_note="Control: soft forced to radius 0 for the on/off diff.")
    else:
        build(slot, cfg, mode_note="On-path: the device accum/resolve clamp pass renders the field.")
        build(f"{slot}-direct", cfg, direct_only=True, mode_note="Control: play-only direct render, no device resolve pass.")

# s14 A/B mirror: pre-port root device (_originals/site-dust.orig.js) vs the tightened port,
# hold frame f1686 only, so the LAYOUT call carries a measured mean/bbox on both sides.
ab = MOUNT / "s14-ab"
src = MOUNT / "s14"
if ab.exists():
    shutil.rmtree(ab)
shutil.copytree(src, ab)
orig = MOUNT / "_originals" / "site-dust.orig.js"
shutil.copy(orig, ab / "film" / "devices" / "site-dust.js")
(ab / "tools" / "snap.ps1").write_text(
    SNAP_PS1.format(
        slot="s14-ab", stills="hold f1686", mirror_rel=ab.relative_to(REPO).as_posix(), times="3.9333"
    ),
    encoding="utf-8",
)
print(f"s14-ab: pre-port device mirror at {ab.relative_to(REPO)}")
