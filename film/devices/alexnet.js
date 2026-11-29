// AlexNet's device: the photograph it reads, printed as a grid of dots; above it the picture's own
// echoes — copies of the print, each smaller, coarser and greyer than the one below, and each
// fronting a deck of slices — and the class bars on top (stage3 · T2, the fourth device). Authored in
// the station's frame (systems/camera.js): x across the picture, y up it, z toward the camera, the
// origin at the head's park — the cat's eye — and a length is in pixels of the film at the station's
// depth.
//
// Its verb is *classify*. The picture is translucent: it is its dots and nothing else, each at the
// tone of its light, so the void and the stars are seen through it. A dot is a vertical pill — round
// at rest, a streak as long as its travel while it moves — so a print in motion reads as a comb and
// settles back into the photograph. An echo comes out of the top of the print below it; what it adds
// carries the echoes above it, while the picture sinks away under the camera's lift. At the top
// three bars grow, the long one to a bright head — the confidence. The leave takes the top of the
// stack first, as streaks. Every state is a function of the frames since the head arrived.
//
// Nothing here adds light. The world's shutter averages its instants as premultiplied coverage
// (systems/post.js), so a material that summed would come out of it multiplied by its own alpha: a
// dot or a line is a tone laid over what is behind it, at an opacity.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE } from "/film/systems/tokens.js";
import { PICTURE } from "./alexnet-picture.js";

// The film's own typeface, for the class layer's written label and the AI's line.
const filmFont = new window.FontFace("Film Latin", 'url("/assets/fonts/film-latin.woff2")');
filmFont
  .load()
  .then((loaded) => document.fonts.add(loaded))
  .catch(() => undefined);

// Layout, px of the station frame.
const PAPER = { w: 680, h: 760 }; // the picture's own size, its cells from the print
const EYE = [0.395, 0.413]; // of the picture, from its top left corner: its left eye, where the head parks
const GAP = 45; // px of clear sky between an echo and the one below it
// The echoes, bottom to top: each the same print at fewer cells, on a smaller face.
const ECHOES = [
  { w: 490, h: 548, cols: 31, rows: 35, birth: 21, rise: 8 },
  { w: 343, h: 383, cols: 16, rows: 18, birth: 27, rise: 8 },
  { w: 240, h: 268, cols: 9, rows: 10, birth: 33, rise: 8 },
  { w: 168, h: 188, cols: 6, rows: 7, birth: 39, rise: 8 },
];
// The class layer: one outlined plane, three bars over two rows of dots, the long bar's end its
// bright head.
const READOUT = { w: 290, h: 190, birth: 44, rise: 7 };
const BARS = [
  { len: 420, thick: 24, y: 62, tone: "wire", head: true, at: 46, frames: 6 },
  { len: 180, thick: 16, y: 12, tone: "smoke", at: 48, frames: 5 },
  { len: 28, thick: 16, y: -34, tone: "dust", at: 50, frames: 3 },
];
const LINKS = [...ECHOES, READOUT];
const LEFT = -READOUT.w / 2; // where the bars and the dot rows begin

// The stay's events, frames after the arrival pulse.
const RESOLVE = 5; // the dot screen settles into the photograph
const SLICES = 8; // outlined slices in an echo's deck
const SLICE = [0.07, 0.035, 0.1]; // of the echo's width: right, up and back each slice stands behind the last
const EDGE = 2; // px an outline is drawn
const TRAIL = 3; // px of streak to a px a frame's travel
const COMB_ROWS = 3; // rows the print's pills may streak over: a three-row comb, not a face wash (P4 · C19.5)
// Of its own motion the picture sinks by SINK.px and then drops DROPS.px further as the camera comes
// back, so it is gone before the next node; the echoes sink with the first and rise out of the frame
// by LEAVE.px, the top one first and each below it `lag` frames later. With the camera's lift
// (`LIFT_UP`, 639 px) the picture leaves below while the head stays in the frame, and the bars' top
// — the stack stands 1,802 px above the picture's top — comes to rest 869 px down the film, clear
// of the HUD.
const SINK = { at: 10, frames: 36, px: 1147 };
const DROP = { at: 48, frames: 16, px: 200 };
const LEAVE = { at: 57, frames: 7, px: 2700, lag: 1 };

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => {
  const u = clamp(p);
  return u * u * (3 - 2 * u);
};
const out = (p) => 1 - (1 - clamp(p)) ** 3;

// The print as the generator wrote it: four bytes a cell, row by row from the top left.
const bytes = Uint8Array.from(atob(PICTURE.data), (c) => c.charCodeAt(0));
const linear = (c) => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

// A print of the picture on a grid of `cols` × `rows` over a face: each cell the mean of the
// picture's cells under it — its place in the link, its ink in the working space and its tone. `grey`
// drains an ink to its light, as an echo is a grey version of the photograph.
function printOf(cols, rows, w, h, grey = 0) {
  const count = cols * rows;
  const x = new Float32Array(count);
  const y = new Float32Array(count);
  const ink = new Float32Array(count * 3);
  const tone = new Float32Array(count);
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let t = 0;
      let n = 0;
      for (let q = 0; q < PICTURE.rows; q++) {
        const v = (q + 0.5) / PICTURE.rows;
        if (v < j / rows || v >= (j + 1) / rows) continue;
        for (let p = 0; p < PICTURE.cols; p++) {
          const u = (p + 0.5) / PICTURE.cols;
          if (u < i / cols || u >= (i + 1) / cols) continue;
          const k = (q * PICTURE.cols + p) * 4;
          r += linear(bytes[k]);
          g += linear(bytes[k + 1]);
          b += linear(bytes[k + 2]);
          t += bytes[k + 3] / 255;
          n++;
        }
      }
      const m = j * cols + i;
      const pale = ((0.2126 * r + 0.7152 * g + 0.0722 * b) / n) ** 0.7; // lifted: an echo reads in the dark fur too
      ink[m * 3] = (r / n) * (1 - grey) + pale * grey;
      ink[m * 3 + 1] = ((g / n) * (1 - grey) + pale * grey) * (1 - 0.03 * grey);
      ink[m * 3 + 2] = ((b / n) * (1 - grey) + pale * grey) * (1 - 0.1 * grey);
      tone[m] = (t / n) * (1 - 0.3 * grey);
      x[m] = ((i + 0.5) / cols - 0.5) * w;
      y[m] = (0.5 - (j + 0.5) / rows) * h;
    }
  return { count, x, y, ink, tone, pitch: Math.min(w / cols, h / rows) };
}

// Where each link of the stack stands at a frame: its top above the picture's top, and how fast it
// is rising of its own accord, in px a frame. A link is born inside the top of the one below and
// comes out over its rise; what it adds carries the links above it.
function stackAt(since) {
  let top = 0;
  let speed = 0;
  return LINKS.map((link) => {
    const p = clamp((since - link.birth) / link.rise);
    const full = GAP + link.h;
    top += full * out(p);
    speed += p > 0 && p < 1 ? (3 * full * (1 - p) ** 2) / link.rise : 0;
    return { born: p > 0, top, speed };
  });
}

// A link's leave, from the `k`th of the stack: how far it has gone up the station's up, in px, and
// how fast, in px a frame.
function leaveAt(since, k) {
  const q = (since - LEAVE.at - (LINKS.length - 1 - k) * LEAVE.lag) / LEAVE.frames;
  return {
    gone: LEAVE.px * clamp(q) ** 2,
    rising: q > 0 && q < 1 ? (2 * LEAVE.px * q) / LEAVE.frames : 0,
  };
}

// A dot's picture — white to `fall` of its rim, then gone — baked once and drawn scaled.
function disc(THREE, fall) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 64;
  const ctx = sprite.getContext("2d");
  const glow = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  glow.addColorStop(0, "rgba(255, 255, 255, 1)");
  glow.addColorStop(fall, "rgba(255, 255, 255, 1)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(sprite);
}

export function makeAlexNet(THREE) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const paper = new THREE.Group(); // the photograph and its rim
  const stack = new THREE.Group(); // the echoes and the class layer
  const mid = [(0.5 - EYE[0]) * PAPER.w, (EYE[1] - 0.5) * PAPER.h]; // the picture's centre from the park
  const top = EYE[1] * PAPER.h; // its top edge above the park
  paper.position.set(px(mid[0]), px(mid[1]), 0);
  stack.position.x = px(mid[0]);
  object.add(paper, stack);

  const m4 = new THREE.Matrix4();
  const identity = new THREE.Quaternion();
  const quat = new THREE.Quaternion();
  const at = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const colour = new THREE.Color();
  const ink = new THREE.Color();
  const SMOKE = new THREE.Color(PALETTE.smoke);
  const UP = new THREE.Vector3(0, 1, 0);
  const point = (x, y, z) => new THREE.Vector3(px(x), px(y), px(z));
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const unitFace = new THREE.PlaneGeometry(1, 1);
  const soft = disc(THREE, 0.25);
  const dot = disc(THREE, 0.75);
  // A veil: a tone at an opacity over what is behind it — the drawn lines.
  const veil = (tone, opacity) =>
    new THREE.MeshBasicMaterial({ color: tone, transparent: true, opacity, depthWrite: false });
  // A print: each instance carries its ink in its colour and its tone in an attribute, and `gain` is
  // the light the whole print shows — a link's birth, and the thinning of its streaks.
  const print = (tone, sprite) => {
    const c = new THREE.Color(tone);
    return new THREE.ShaderMaterial({
      uniforms: { sprite: { value: sprite }, gain: { value: 1 } },
      vertexShader: `
        attribute float aTone;
        varying vec2 vTex;
        varying float vTone;
        varying vec3 vInk;
        void main() {
          vTex = uv;
          vTone = aTone;
          vInk = vec3(1.0);
          #ifdef USE_INSTANCING_COLOR
          vInk = instanceColor;
          #endif
          #include <begin_vertex>
          #include <project_vertex>
        }`,
      fragmentShader: `
        uniform sampler2D sprite;
        uniform float gain;
        varying vec2 vTex;
        varying float vTone;
        varying vec3 vInk;
        void main() {
          float a = texture2D(sprite, vTex).a * vTone * gain;
          gl_FragColor = vec4(vInk * vec3(${c.r.toFixed(4)}, ${c.g.toFixed(4)}, ${c.b.toFixed(4)}), a);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
    });
  };
  // The dots of a print, one instanced mesh: the ink set once, the tone its own attribute.
  const dots = (sheet, parent, wide) => {
    const geometry = unitFace.clone();
    const tones = new THREE.InstancedBufferAttribute(Float32Array.from(sheet.tone), 1);
    geometry.setAttribute("aTone", tones);
    const pixels = new THREE.InstancedMesh(geometry, print(PALETTE.paper, dot), sheet.count);
    for (let m = 0; m < sheet.count; m++)
      pixels.setColorAt(
        m,
        colour.setRGB(sheet.ink[m * 3], sheet.ink[m * 3 + 1], sheet.ink[m * 3 + 2]),
      );
    pixels.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    pixels.frustumCulled = false;
    parent.add(pixels);
    return { pixels, tones, light: pixels.material, dot: wide * sheet.pitch };
  };
  // A rectangle drawn in EDGE px lines, four struts of one instanced mesh.
  const framed = (parent, w, h, z, opacity) => {
    const frame = new THREE.InstancedMesh(unitBox, veil(PALETTE.wire, opacity), 4);
    frame.frustumCulled = false;
    strut(frame, 0, point(-w / 2, -h / 2, z), point(-w / 2, h / 2, z));
    strut(frame, 1, point(w / 2, -h / 2, z), point(w / 2, h / 2, z));
    strut(frame, 2, point(-w / 2, h / 2, z), point(w / 2, h / 2, z));
    strut(frame, 3, point(-w / 2, -h / 2, z), point(w / 2, -h / 2, z));
    parent.add(frame);
    return frame;
  };
  // A strut: a box EDGE px thick from one point to another, written into an instanced mesh.
  const strut = (mesh, k, a, b, thick = EDGE) => {
    const len = Math.max(a.distanceTo(b), 1e-4);
    at.addVectors(a, b).multiplyScalar(0.5);
    quat.setFromUnitVectors(UP, dir.copy(b).sub(a).divideScalar(len));
    m4.compose(at, quat, scale.set(px(thick), len, px(thick)));
    mesh.setMatrixAt(k, m4);
  };
  // A strut drafted to `r` of its baked pose: the baked basis scaled about its own anchor, the
  // anchor held. At r = 1 the written matrix is the baked one element for element.
  const revealStrut = (arr, baked, k, r) => {
    const o = k * 16;
    for (const e of [0, 1, 2, 4, 5, 6, 8, 9, 10]) arr[o + e] = baked[o + e] * r;
    arr[o + 12] = baked[o + 12];
    arr[o + 13] = baked[o + 13];
    arr[o + 14] = baked[o + 14];
  };
  // Every dot of a print as a pill: a dot wide, as tall as its streak, kept inside the face.
  const streaked = (sheet, half, face) => {
    for (let m = 0; m < sheet.count; m++) {
      const upper = Math.min(sheet.y[m] + half, face / 2);
      const lower = Math.max(sheet.y[m] - half, -face / 2);
      at.set(px(sheet.x[m]), px((upper + lower) / 2), px(1));
      m4.compose(at, identity, scale.set(px(sheet.dot), px(Math.max(upper - lower, sheet.dot)), 1));
      sheet.pixels.setMatrixAt(m, m4);
    }
    sheet.pixels.instanceMatrix.needsUpdate = true;
  };

  // The photograph: its rim drawn, its print translucent over the void.
  const shot = printOf(PICTURE.cols, PICTURE.rows, PAPER.w, PAPER.h);
  framed(paper, PAPER.w, PAPER.h, -1, 0.5);
  Object.assign(shot, dots(shot, paper, 0.78));
  let resting = true; // whether the card holds the photograph, not the screen it opens as

  // The echoes, bottom to top: each a deck — SLICES outlined rectangles, each set right, up and back
  // of the last, the right side and top laced across — fronted by its grey print on a pane of glass,
  // with two strands from its foot to the print it came out of.
  const links = ECHOES.map((echo) => {
    const group = new THREE.Group();
    stack.add(group);
    const frame = new THREE.InstancedMesh(unitBox, veil(PALETTE.wire, 0.3), SLICES * 4 + 10);
    frame.frustumCulled = false;
    const lw = echo.w / 2;
    const lh = echo.h / 2;
    const back = SLICES - 1;
    const [right, up, deep] = SLICE.map((f) => f * echo.w);
    let n = 0;
    for (let i = 0; i < SLICES; i++) {
      const x = i * right;
      const y = i * up;
      const z = -i * deep;
      strut(frame, n++, point(-lw + x, -lh + y, z), point(-lw + x, lh + y, z));
      strut(frame, n++, point(lw + x, -lh + y, z), point(lw + x, lh + y, z));
      strut(frame, n++, point(-lw + x, lh + y, z), point(lw + x, lh + y, z));
      strut(frame, n++, point(-lw + x, -lh + y, z), point(lw + x, -lh + y, z));
    }
    for (const t of [-1, -0.5, 0, 0.5, 1]) {
      strut(
        frame,
        n++,
        point(lw, t * lh, 0),
        point(lw + back * right, t * lh + back * up, -back * deep),
      );
      strut(
        frame,
        n++,
        point(t * lw, lh, 0),
        point(t * lw + back * right, lh + back * up, -back * deep),
      );
    }
    frame.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const baked = frame.instanceMatrix.array.slice();
    group.add(frame);
    // The glass: a pane of the panel's tone just behind the front slice. What stands behind an echo
    // — the stars, the echoes below it — is seen through it dimmed, so its print is not one more
    // field of stars.
    const glass = new THREE.Mesh(
      unitFace,
      new THREE.MeshBasicMaterial({ color: PALETTE.panel, transparent: true, depthWrite: false }),
    );
    glass.scale.set(px(echo.w), px(echo.h), 1);
    glass.position.z = px(-0.5);
    group.add(glass);
    const strands = new THREE.InstancedMesh(unitBox, veil(PALETTE.wire, 0.6), 2);
    strands.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    strands.frustumCulled = false;
    group.add(strands);
    const sheet = printOf(echo.cols, echo.rows, echo.w, echo.h, 0.85);
    Object.assign(sheet, dots(sheet, group, 0.66));
    return { link: echo, group, frame, baked, glass, strands, sheet };
  });

  // The class layer: one outlined plane, its two rows of dots, three bars in three gray steps and
  // the long one's bright head.
  const crest = new THREE.Group();
  stack.add(crest);
  const board = framed(crest, READOUT.w, READOUT.h, 0, 0.3);
  const rows = {
    count: 80,
    x: new Float32Array(80),
    y: new Float32Array(80),
    ink: new Float32Array(240).fill(0.6),
    tone: new Float32Array(80),
    pitch: 10.5,
  };
  for (let m = 0; m < rows.count; m++) {
    rows.x[m] = LEFT + ((m % 40) + 0.5) * rows.pitch;
    rows.y[m] = -90 + Math.floor(m / 40) * 22;
    rows.tone[m] = 0.3 + (0.6 * ((m * 7919) % 97)) / 96; // a fixed scatter: no two dots one tone
  }
  Object.assign(rows, dots(rows, crest, 0.6));
  const bars = BARS.map((spec) => {
    const body = new THREE.Mesh(
      unitBox,
      new THREE.MeshBasicMaterial({ color: PALETTE[spec.tone], transparent: true }),
    );
    body.frustumCulled = false;
    crest.add(body);
    let head = null;
    if (spec.head) {
      const face = unitFace.clone();
      face.setAttribute("aTone", new THREE.BufferAttribute(new Float32Array(4).fill(1), 1));
      head = new THREE.Mesh(face, print(PALETTE.core, soft));
      head.position.set(px(LEFT + spec.len + 22), px(spec.y), px(6));
      crest.add(head);
    }
    return { spec, body, head };
  });

  // The class layer's written label: a `cat` at the confidence bar's left — the class the long bar
  // stands for — drawn on a canvas, not set in HTML, so the whole device stays one world. The
  // sentence itself is the HUD's note (film/notes.js), the red line the earlier devices speak in.
  const labelSheet = document.createElement("canvas");
  labelSheet.width = 128;
  labelSheet.height = 64;
  const labelCtx = labelSheet.getContext("2d");
  const labelMap = new THREE.CanvasTexture(labelSheet);
  labelMap.colorSpace = THREE.SRGBColorSpace;
  const label = new THREE.Mesh(
    unitFace,
    new THREE.MeshBasicMaterial({
      map: labelMap,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  label.frustumCulled = false;
  labelCtx.font = '56px "Film Latin", serif';
  labelCtx.textAlign = "center";
  labelCtx.textBaseline = "middle";
  labelCtx.fillStyle = PALETTE.paper;
  labelCtx.fillText("cat", 64, 32);
  labelMap.needsUpdate = true;
  label.scale.set(px(100), px(50), 1);
  label.position.set(px(LEFT - 50), px(62), px(8));
  crest.add(label);

  // The red eye at the confidence bar's head: the alert the slates before this one wear.
  const spark = new THREE.Mesh(
    unitFace,
    new THREE.MeshBasicMaterial({
      map: dot,
      color: PALETTE.ember,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }),
  );
  spark.scale.set(px(30), px(30), 1);
  spark.position.set(px(LEFT + 420 + 22), px(62), px(8));
  crest.add(spark);

  function play(since) {
    const sink = clamp((since - SINK.at) / SINK.frames);
    const drop = clamp((since - DROP.at) / DROP.frames);
    // The stack's own travel in px a frame, down positive: a sink that eases in and out, and the
    // photograph's drop after it, which is the photograph's alone — the echoes stand on it.
    const sinking = ((6 * SINK.px) / SINK.frames) * sink * (1 - sink);
    const dropping = ((6 * DROP.px) / DROP.frames) * drop * (1 - drop);
    const sunk = SINK.px * within(sink);
    stack.position.y = px(-sunk);
    paper.position.y = px(mid[1] - sunk - DROP.px * within(drop));

    // The photograph: its screen settles into the print; its streaks run with its own travel. The
    // screen is written from the print's own data whenever the card does not hold the photograph,
    // so a frame sought from anywhere finds the same picture.
    const settle = within(since / RESOLVE);
    if (since < RESOLVE || !resting) {
      resting = settle === 1;
      for (let m = 0; m < shot.count; m++) {
        shot.pixels.setColorAt(
          m,
          colour
            .copy(SMOKE)
            .lerp(ink.setRGB(shot.ink[m * 3], shot.ink[m * 3 + 1], shot.ink[m * 3 + 2]), settle),
        );
        shot.tones.setX(m, (0.3 + 0.7 * settle) * shot.tone[m]);
      }
      shot.pixels.instanceColor.needsUpdate = true;
      shot.tones.needsUpdate = true;
    }
    // A print in motion keeps its light: a pill's share falls with how many lie over a point, so a
    // comb reads as bright as the dots it settles into. C19.5: rest coverage (dot/pitch)² equals the
    // streaked pill's (dot/pitch)·((dot+smear)/pitch), so the compensating gain is dot/(dot+smear)
    // (K = dot/pitch = 0.78 in the old pitch form); the clamp stays a guard and never binds.
    const smear =
      Math.min(TRAIL * (sinking + dropping), COMB_ROWS * (PAPER.h / PICTURE.rows)) * settle;
    shot.light.uniforms.gain.value = Math.min(1, shot.dot / (shot.dot + smear));
    streaked(shot, (shot.dot + smear) / 2, PAPER.h);

    const states = stackAt(since);
    links.forEach(({ link, group, frame, baked, glass, strands, sheet }, k) => {
      const state = states[k];
      const { gone, rising } = leaveAt(since, k);
      group.position.y = px(top + state.top - link.h / 2 + gone);
      group.scale.setScalar(state.born ? 1 : 0.001);
      const smear = Math.min(
        TRAIL * Math.abs(sinking - state.speed + rising),
        link.h * (1 + 2 * clamp(rising / ((2 * LEAVE.px) / LEAVE.frames))),
      );
      const born = clamp((since - link.birth) / (0.4 * link.rise));
      // same coverage compensation as the print, C19.5: gain = dot/(dot+smear)
      sheet.light.uniforms.gain.value = born * Math.min(1, sheet.dot / (sheet.dot + smear));
      streaked(sheet, (sheet.dot + smear) / 2, link.h);
      // A deck in flight is its lines' light along their length: it thins as the leave gathers speed.
      const thin = link.h / (link.h + TRAIL * rising);
      frame.material.opacity = 0.3 * thin;
      // The deck drafts out slice by slice over the echo's own rise: slice i's four struts come up
      // one a frame, the laces with the back slice, and the pane and the strands hang on last. Each
      // term is a function of frames since birth alone, off the baked pose (C19.3); nothing carries
      // between frames, and by the rise's end every matrix is the baked one again.
      const t = since - link.birth;
      if (t >= 0) {
        const arr = frame.instanceMatrix.array;
        let live = false;
        for (let i = 0; i < SLICES; i++) {
          const r = within((t - i) / 1);
          if (r < 1) live = true;
          for (let s = 0; s < 4; s++) revealStrut(arr, baked, 4 * i + s, r);
        }
        const rLace = within((t - (SLICES - 1)) / 1);
        if (rLace < 1) live = true;
        for (let q = SLICES * 4; q < SLICES * 4 + 10; q++) revealStrut(arr, baked, q, rLace);
        if (live) frame.instanceMatrix.needsUpdate = true;
      }
      const tail = within((t - SLICES) / 1);
      glass.material.opacity = 0.45 * born * thin * tail;
      strands.material.opacity = 0.6 * thin * tail;
      const foot = -link.h / 2;
      // The first echo's strands reach the photograph, which drops on after the stack has stopped.
      const open = Math.max(0, state.top - link.h) + (k === 0 ? DROP.px * within(drop) : 0);
      [0.16, 0.3].forEach((x, m) =>
        strut(
          strands,
          m,
          point(-x * link.w, foot, 0),
          point(-x * link.w, foot - open - 0.001, 0),
          4,
        ),
      );
      strands.instanceMatrix.needsUpdate = true;
    });

    // The class layer stands as the last link of the stack; its bars stretch and thin with its leave.
    const state = states[links.length];
    const { gone, rising } = leaveAt(since, links.length);
    crest.position.y = px(top + state.top - READOUT.h / 2 + gone);
    crest.scale.setScalar(state.born ? 1 : 0.001);
    board.material.opacity = 0.3 * (READOUT.h / (READOUT.h + TRAIL * rising));
    const flight = Math.min(TRAIL * rising, 2 * READOUT.h);
    rows.light.uniforms.gain.value = clamp((since - READOUT.birth) / (0.4 * READOUT.rise));
    streaked(rows, (rows.dot + Math.min(TRAIL * rising, READOUT.h)) / 2, READOUT.h);
    bars.forEach(({ spec, body, head }) => {
      const g = out((since - spec.at) / spec.frames);
      const thin = 1 / (1 + flight / spec.thick);
      body.scale.set(px(spec.len * g), px(spec.thick + flight), px(6));
      body.position.set(px(LEFT + (spec.len * g) / 2), px(spec.y), px(6));
      body.material.opacity = thin;
      if (head) {
        const pop = Math.max(0.001, out((since - spec.at - spec.frames) / 2));
        head.scale.set(pop, pop * (1 + flight / 30), 1);
        head.material.uniforms.gain.value = thin;
      }
    });

    // The class layer's written label. `cat` sits at the confidence bar's left a beat after the
    // readout is born, and is gone before the crest leaves, so the note below has the row to itself;
    // the red eye blinks twice at the bar's head as it lands. What the machine says is the HUD's note
    // (film/notes.js), which answers this strike with its own red flare.
    label.material.opacity = 0.95 * out((since - 46) / 3) * (1 - within((since - 55) / 3));
    spark.material.opacity =
      since >= 52 && since < 56 ? (Math.floor(since - 52) % 2 === 0 ? 1 : 0.12) : 0;
  }

  return { object, park: new THREE.Vector3(), play };
}
