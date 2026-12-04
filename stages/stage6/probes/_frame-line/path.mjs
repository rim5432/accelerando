// The credit and the reveal's camera as one line: the designed profile sampled into key poses for the
// storyboard's camera lines (Frames 19–21), and the same keys read back through the rig's own
// interpolator to print what each frame shows.
// usage: node path.mjs <the film's root as a file URL>                          prints the three camera-line fragments
//        node path.mjs <the film's root as a file URL> --read                   prints the read-back table (every 3rd frame)
//        node path.mjs <the film's root as a file URL> --write <STORYBOARD.md>  sets the storyboard's three camera lines
import { readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { argv, exit } from "node:process";

const root = argv[2];
if (!root?.startsWith("file:")) {
  console.error(
    "usage: node path.mjs <the film's root as a file URL> [--read | --write <STORYBOARD.md>]",
  );
  exit(2);
}
globalThis.document = { documentElement: { style: { setProperty() {} } } };
registerHooks({
  resolve(specifier, context, next) {
    return specifier.startsWith("/")
      ? { url: root + specifier, shortCircuit: true }
      : next(specifier, context);
  },
});
const THREE = await import(`${root}/assets/lib/three.module.js`);
const { FILM, NODES } = await import(`${root}/film/timing.js`);
const { PIXEL, LENS, makeCameraSystem } = await import(`${root}/film/systems/camera.js`);

const CREDIT = NODES.find((n) => n.id === "s19");
const LOOP = NODES.find((n) => n.id === "s21");

// The designed profile, in film frames and screen pixels. The reference's parks (camera.md · Slot 19):
// the head at 21 % W / 52 % H for the hold, at the frame's centre from the pull-back on.
const STILL = 2; // frames the slot stands in slot 18's rest before it leaves it
const HOLD = CREDIT.f0 + 12; // the settle ends: the head parked beside its lines
const PULL = HOLD + 8; // the pull-back leaves the park from rest
const SLIDE_END = PULL + 18; // the head has slid to the frame's centre, the fixed point of the shrink
const FINE = CREDIT.f1 - 10; // from here the keys are two frames apart: the seam and the warp
const REST = 2589; // the dead hold opens
const PARK = { x: 227, y: 998 }; // the head's park through the credit's hold
const CENTRE = { x: FILM.width / 2, y: FILM.height / 2 };
const FAR = { x: 80, y: 122.4, d: 711 }; // the face-on stand: the curve's top at 26 % H, its foot at 75 %

const smooth = (u) => {
  const k = Math.min(Math.max(u, 0), 1);
  return k * k * (3 - 2 * k);
};
// The quintic: still in its second derivative at both ends, so a traveller that leaves or arrives on
// it starts from nothing and settles to nothing — what a path's one-sided end keys need.
const quintic = (u) => {
  const k = Math.min(Math.max(u, 0), 1);
  return k * k * k * (10 + k * (-15 + 6 * k));
};
const mix = (a, b, u) => a + (b - a) * u;

const rig = makeCameraSystem(THREE);
// The law's stand, where slot 18 came to rest — read with this slot's path out of the table: once the
// path is written, the rig answers with it, and the line would begin where its last run began.
const written = CREDIT.camera.path;
delete CREDIT.camera.path;
const rest = rig.poseAt(CREDIT.f0 / FILM.fps + 1e-6);
CREDIT.camera.path = written;
const view = rest.position.clone().sub(rest.target); // the station's ray, the law's length
const along = rest.up.clone().normalize();
const across = new THREE.Vector3(along.y, -along.x, 0);
const head = new THREE.Vector3(160, 240, 0);
const centre = new THREE.Vector3(FAR.x, FAR.y, 0);

// Both travellers — the dolly's distance and the aim's place on its path — run on one speed law: an
// ease in, a cruise, an ease out (the dolly takes a second rise before its fall), and the camera's
// swing from the station's ray to the face-on stand on the quintic from the seam. A path's first and
// last keys take one-sided slopes, so where the two slots' paths meet nothing may accelerate: the
// dolly cruises through the seam and the aim leaves the head on it, from nothing. Each law's parts are
// [from-speed, to-speed, frames], in shares of its own cruise; it is scaled so its integral covers the
// distance it has to.
const LAWS = {
  dolly: {
    from: PULL,
    ease: smooth,
    cover: FAR.d - view.length(),
    parts: [
      [0, 1, 64],
      [1, 1, 20],
      [1, 20, 28],
      [20, 0, 25],
    ],
  },
  aim: {
    from: CREDIT.f1,
    ease: quintic,
    cover: null,
    parts: [
      [0, 1, 12],
      [1, 1, 22],
      [1, 0, 27],
    ],
  },
};
const RUN = 0.01; // frames: the step the laws are summed at
const shapeOf = (law, f) => {
  let t = f - law.from;
  for (const [a, b, span] of law.parts) {
    if (t < span) return a + (b - a) * law.ease(t / span);
    t -= span;
  }
  return 0;
};
const wholeOf = (law) => law.parts.reduce((sum, [, , span]) => sum + span, 0);
const travelled = (law, f) => {
  // The distance run by an instant, on a table summed once: linear between its rows.
  const at = Math.min(Math.max(f - law.from, 0), wholeOf(law));
  const table = (law.table ??= [0]);
  for (let k = table.length; k <= wholeOf(law) / RUN; k++)
    table[k] = table[k - 1] + shapeOf(law, law.from + (k - 0.5) * RUN) * RUN;
  const row = at / RUN;
  const low = Math.floor(row);
  return law.v * (table[low] + ((table[low + 1] ?? table[low]) - table[low]) * (row - low));
};

// From the seam the aim leaves the head down the steep part, waits about the bend while the frame
// widens under it — the J's foot comes up from the bottom edge — then crosses to the curve's middle
// and comes to rest with the camera.
const onCurve = (y) => rig.curve.pointAt(Math.log(1 + (y / 240) * (Math.exp(12) - 1)) / 12);
const aimPath = new THREE.CatmullRomCurve3([
  head,
  onCurve(120),
  new THREE.Vector3(146, 62, 0),
  centre,
]);
LAWS.aim.cover = aimPath.getLength();
for (const law of Object.values(LAWS))
  law.v = law.cover / travelled({ ...law, v: 1, table: null }, law.from + wholeOf(law));
const distance = (f) => view.length() + travelled(LAWS.dolly, f);
const aimAt = (f) => aimPath.getPointAt(travelled(LAWS.aim, f) / LAWS.aim.cover);

const shot = new THREE.PerspectiveCamera(LENS.fov, FILM.width / FILM.height, LENS.near, 5000);
const project = (cam, v) => {
  const q = v.clone().project(cam);
  return [((q.x + 1) / 2) * FILM.width, ((1 - q.y) / 2) * FILM.height];
};

function designed(f) {
  if (f <= STILL + CREDIT.f0) return rest;
  const d = distance(f);
  const zoom = view.length() / d;
  const w = quintic((f - CREDIT.f1) / (REST - CREDIT.f1)); // the swing to the face-on stand
  if (f < CREDIT.f1) {
    // The law's stand: the aim's offset in screen pixels, held as the camera dollies.
    const settle = smooth((f - STILL - CREDIT.f0) / (HOLD - STILL - CREDIT.f0));
    const slide = smooth((f - PULL) / (SLIDE_END - PULL));
    const px = {
      x: mix(mix(540, PARK.x, settle), CENTRE.x, slide),
      y: mix(mix(1094, PARK.y, settle), CENTRE.y, slide),
    };
    const unit = PIXEL / zoom;
    const target = head
      .clone()
      .addScaledVector(along, (px.y - CENTRE.y) * unit)
      .addScaledVector(across, (CENTRE.x - px.x) * unit);
    const pose = { position: target.clone().addScaledVector(view, 1 / zoom), target, up: along };
    // The law's stand is not exactly the picture's frame (its up leans with the tangent): read the
    // head's place back through the pose and move the aim by what it missed, at the head's depth.
    for (let i = 0; i < 3; i++) {
      shot.position.copy(pose.position);
      shot.up.copy(pose.up);
      shot.lookAt(pose.target);
      shot.updateMatrixWorld();
      const got = project(shot, head);
      pose.target
        .addScaledVector(along, (px.y - got[1]) * unit)
        .addScaledVector(across, (got[0] - px.x) * unit);
      pose.position.copy(pose.target).addScaledVector(view, 1 / zoom);
    }
    return pose;
  }
  const near = head.clone().addScaledVector(view, d / view.length());
  const far = centre.clone().add(new THREE.Vector3(0, 0, d));
  const up = along
    .clone()
    .lerp(new THREE.Vector3(0, 1, 0), w)
    .normalize();
  return { position: near.lerp(far, w), target: aimAt(f), up };
}

// The path's frame: the world's axes set at the head's dock, in px of the film (camera.js · pathPose).
const origin = head;
const px = (v) => [(v.x - origin.x) / PIXEL, (v.y - origin.y) / PIXEL, (v.z - origin.z) / PIXEL];
const num = (v) => (Math.round(v * 100) / 100).toString();
// Keys on one grid a regime — six frames apart while the pull is slow, two from AIM_FROM + 14 through
// the warp and the seam — so no two chords of one regime differ, and no spacing changes where
// anything accelerates (uneven chords made a pull-back lurch, stage5 · slot 15).
const keysOf = (f0, f1) => {
  const frames = [f0];
  if (f0 === CREDIT.f0) frames.push(f0 + STILL);
  const fine = FINE;
  for (let f = frames.at(-1); f < f1;) {
    f += f + 6 <= fine ? 6 : 2;
    if (f >= f1) break;
    frames.push(f);
  }
  return [...frames, f1];
};
const poseLine = (f, pose) => {
  const p = px(pose.position);
  const t = px(pose.target);
  // The picture's up against the world's up, about the view's forward ray — the axis and the sense
  // the rig turns it back by (camera.js · pathPose): the roll a key carries.
  const forward = pose.target.clone().sub(pose.position).normalize();
  const natural = new THREE.Vector3(0, 1, 0).addScaledVector(forward, -forward.y);
  const a = natural.clone().normalize();
  const b = pose.up.clone().projectOnPlane(forward).normalize();
  const r =
    ((Math.acos(Math.min(1, a.dot(b))) * 180) / Math.PI) *
    Math.sign(a.clone().cross(b).dot(forward));
  return `pose f${f} p ${p.map(num).join(",")} t ${t.map(num).join(",")} r ${num(r)}`;
};
// The loop's window holds the reveal's rest until the island it dives into has landed (stage 6 · T5).
const line19 = keysOf(CREDIT.f0, CREDIT.f1).map((f) => poseLine(f, designed(f)));
const line20 = [...keysOf(CREDIT.f1, REST - 1), REST, 2649, LOOP.f0].map((f) =>
  poseLine(f, designed(f)),
);
const line21 = [LOOP.f0, LOOP.f1 - 1].map((f) => poseLine(f, designed(f)));

if (argv.includes("--read")) {
  // The rig's interpolator, as camera.js · keyed writes it, read on the emitted keys.
  const keyed = (values, frames, at) => {
    let i = 0;
    while (i < frames.length - 2 && at >= frames[i + 1]) i++;
    const span = frames[i + 1] - frames[i];
    const u = Math.min(Math.max((at - frames[i]) / span, 0), 1);
    const same = (a, b) => values[b] !== undefined && values[a].every((v, c) => v === values[b][c]);
    const slope = (k) => {
      if (same(k, k + 1) || (k > 0 && same(k, k - 1))) return values[k].map(() => 0);
      const from = Math.max(k - 1, 0);
      const to = Math.min(k + 1, frames.length - 1);
      return values[k].map(
        (v, c) => (values[to][c] - values[from][c]) / (frames[to] - frames[from]),
      );
    };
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
  };
  const read = (keys, at) => {
    const frames = keys.map((k) => k.f);
    const place = (v) =>
      origin.clone().add(new THREE.Vector3(v[0] * PIXEL, v[1] * PIXEL, v[2] * PIXEL));
    const roll = keyed(
      keys.map((k) => [k.r]),
      frames,
      at,
    )[0];
    const target = place(
      keyed(
        keys.map((k) => k.t),
        frames,
        at,
      ),
    );
    const position = place(
      keyed(
        keys.map((k) => k.p),
        frames,
        at,
      ),
    );
    const forward = target.clone().sub(position).normalize();
    const natural = new THREE.Vector3(0, 1, 0).addScaledVector(forward, -forward.y).normalize();
    return {
      position,
      target,
      up: natural.applyAxisAngle(forward, (roll * Math.PI) / 180),
    };
  };
  const parse = (line) => {
    const out = [];
    for (const m of line.matchAll(
      /pose f([\d.]+) p ([\d.-]+),([\d.-]+),([\d.-]+) t ([\d.-]+),([\d.-]+),([\d.-]+) r ([\d.-]+)/g,
    ))
      out.push({ f: +m[1], p: [+m[2], +m[3], +m[4]], t: [+m[5], +m[6], +m[7]], r: +m[8] });
    return out;
  };
  // As the rig reads them: the slot's own path to its last key's half frame, the next slot's from there.
  const all = [parse(line19.join("; ")), parse(line20.join("; "))];
  let before = null;
  for (let f = CREDIT.f0; f <= LOOP.f0; f += 3) {
    const pose = read(f < CREDIT.f1 ? all[0] : all[1], f + 1e-5);
    shot.position.copy(pose.position);
    shot.up.copy(pose.up);
    shot.lookAt(pose.target);
    shot.updateMatrixWorld();
    const h = project(shot, head);
    const box = [Infinity, Infinity, -Infinity, -Infinity];
    for (let i = 0; i <= 160; i++) {
      const point = rig.curve.pointAt(i / 160);
      if (point.clone().applyMatrix4(shot.matrixWorldInverse).z > -LENS.near) continue;
      const [x, y] = project(shot, point);
      if (x < 0 || x > FILM.width || y < 0 || y > FILM.height) continue;
      box[0] = Math.min(box[0], x);
      box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x);
      box[3] = Math.max(box[3], y);
    }
    const dir = pose.target.clone().sub(pose.position).normalize();
    const v = before ? pose.position.distanceTo(before.position) / 3 : 0;
    const turn = before ? (Math.acos(Math.min(1, dir.dot(before.dir))) * 180) / Math.PI / 3 : 0;
    const pct = (a, b, n) => ((100 * (a - b)) / n).toFixed(1);
    console.log(
      `f${f} d ${pose.position.distanceTo(pose.target).toFixed(1).padStart(6)} v ${v.toFixed(2).padStart(6)} u/f turn ${turn.toFixed(2).padStart(5)} °/f` +
        `  head (${h[0].toFixed(0)}, ${h[1].toFixed(0)})` +
        `  curve x ${box[0] === Infinity ? "—" : `${pct(box[0], 0, FILM.width)}–${pct(box[2], 0, FILM.width)} %`}  y ${box[0] === Infinity ? "—" : `${pct(box[1], 0, FILM.height)}–${pct(box[3], 0, FILM.height)} %`}`,
    );
    before = { position: pose.position, dir };
  }
} else if (argv.includes("--write")) {
  // The storyboard's three camera lines in place: each keeps its prose and its note, and takes its keys.
  const file = argv[argv.indexOf("--write") + 1];
  const text = readFileSync(file, "utf8");
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const lines = [line19, line20, line21];
  const first = [CREDIT.f0, CREDIT.f1, LOOP.f0];
  let hits = 0;
  const out = text.split(eol).map((line) => {
    const k = lines.findIndex((_, i) => line.includes(`path x 0 z 0; pose f${first[i]} `));
    if (k < 0) return line;
    hits++;
    return `${line.slice(0, line.indexOf("path x 0 z 0;"))}path x 0 z 0; ${lines[k].join("; ")}`;
  });
  if (hits !== 3) {
    console.error(`expected the three camera lines, found ${hits}: nothing written`);
    exit(1);
  }
  writeFileSync(file, out.join(eol));
  console.log(`${file}: three camera lines set, ${lines.map((l) => l.length).join(" + ")} poses`);
} else {
  for (const line of [line19, line20, line21]) {
    console.log(line.join("; "));
    console.log("");
  }
}
