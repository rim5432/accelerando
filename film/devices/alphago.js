// The AlphaGo node's device: a Go board slab with its grid, the stones already set on it, and the
// one move that lands — a black stone that seats, and the cream ring that blooms from it
// (stage3/T3.1). It is authored in the station's frame (systems/camera.js): x across the picture,
// y up the station (the tabletop's normal), z along the table's depth toward the camera. The board
// lies flat: its top face is the station's horizontal x-z plane at the group's origin, the 100 px
// of thickness below it (−y). A length is in pixels of the film at the station's depth.
//
// Its verb is *play*, and the claim is *beats Lee Sedol four to one in Seoul*. The steady
// position — the two corner groups and the far half — rides in with the plate, pre-set at rest;
// no stone falls through the air. The 37th move is the only stone that arrives: it hovers as a
// lens above its seat, then seats, and a soft additive cream ring spreads on the board's plane
// around it. The plate leaves as one rigid body, dragged out the bottom edge; nothing scatters.
//
// Frames are the node's own window f400–496 (30 fps). `play(since)` receives the film's frames
// since the arrival pulse (f416); the record below is anchored to f400, so the device shifts the
// argument by the arrival offset before reading its own beats. Every state is a pure function
// of that frame: no clock, no seeded chance, no state between frames.
import { PIXEL } from "/film/systems/camera.js";

// --- Station geometry (contract, measured off the reference) -------------------------------
const LINES = 19; // intersections a side; 19×19 lines, 18×18 cells
const PITCH = 50.0; // px between lines, at the station's depth
const GRID = (LINES - 1) * PITCH; // 900 px the lattice spans
const FACE = 950; // the top face, square px (1.000)
const RIM = (FACE - GRID) / 2; // bare wood between the outer line and the edge
const THICK = 100; // the slab's thickness: below the top face, toward −y
const STONE_R = 22.5; // a stone's radius, Ø 45 px = 0.45 of the pitch
const STONE_H = 12.5; // the dome's crown height above the skirt
const RING_R = 331; // the halo's radius, station px (f436 horizontal semi-axis 330.8 @1080);
// the 62 px minor semi-axis is the descent's foreshortening, the camera's to produce
const CLEAR = 120; // the head's park above the far rim, in clear sky

// --- Recorded beats, in frames since f400 (the film's own absolute frame in parentheses) -------
const F0 = 400; // the node's first frame
const ARRIVE = 416; // the arrival pulse; `since` counts from here
const ENTRY = 11; // f411: the board's first pixels, a large defocused plate at full frame
const SETTLE = 16; // f416: the plate has contracted into its place
const HOVER = 49; // f449: the 37th black stone hovers as a lens above its seat
const SEAT = 52; // f452: it seats; the ring opens (front/lower arc)
const RING_FULL = 56; // f456: the ring is a full circle
const RING_WIDE_END = 62; // f459–462: the ring's widest frames
const RING_GONE = 66; // f466: the ring is gone
const EXIT_START = 62; // f462: the rise takes the rigid plate down
const EXIT_END = 77; // f477: the board's last pixel leaves the bottom edge

// --- Material tokens, read off the reference capture ----------------------------------------
const TOP = 0xc7af87; // (199,175,135) flat face wood
const SIDE = 0x765c35; // (118,92,53) side face, 0.264× the top's relative luminance
const INK = 0x765e39; // (118,94,57) lattice ink, 1 px core plus antialias
const BLACK_FACE = 0x3a322a; // (58,50,42)
const BLACK_EDGE = 0x0f0805; // (15,8,5) clamped lower edge
const BLACK_HL = 0x483d32; // (72,61,50) crown crescent
const WHITE_TOP = 0xe0d7c1; // (224,215,193)
const WHITE_UNDER = 0xc6b593; // (198,181,147) shaded underside
const WHITE_HL = 0xe4ddd6; // (228,221,214)
const RING_CREAM = 0xe2d9cd; // (226,217,205)

// The steady position, pre-set at rest: the two near corner groups and the far half. 17 black /
// 15 white. The key stone is separate — it is the one that lands.
const PREPLACED = [
  // far half
  { at: [3, 14], black: true },
  { at: [8, 15], black: true },
  { at: [15, 14], black: true },
  { at: [6, 12], black: true },
  { at: [10, 13], black: true },
  { at: [13, 12], black: true },
  { at: [11, 14], black: true },
  { at: [5, 13], black: false },
  { at: [9, 14], black: false },
  { at: [12, 13], black: false },
  { at: [7, 11], black: false },
  { at: [16, 12], black: false },
  // near-left corner group
  { at: [1, 3], black: true },
  { at: [2, 5], black: true },
  { at: [3, 2], black: true },
  { at: [1, 1], black: true },
  { at: [2, 3], black: false },
  { at: [3, 4], black: false },
  { at: [1, 5], black: false },
  { at: [4, 2], black: false },
  { at: [2, 1], black: false },
  // near-right corner group
  { at: [16, 3], black: true },
  { at: [15, 2], black: true },
  { at: [14, 4], black: true },
  { at: [17, 2], black: true },
  { at: [15, 4], black: false },
  { at: [16, 5], black: false },
  { at: [17, 4], black: false },
  { at: [14, 2], black: false },
  // mid-right, around the move's seat
  { at: [12, 5], black: true },
  { at: [13, 6], black: true },
  { at: [13, 4], black: false },
];
// The 37th move: the only stone that arrives, and the ring's centre.
const KEY = { at: [9, 9], black: true };

const clamp = (v) => Math.min(Math.max(v, 0), 1);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

// A soft radial disc, shared by the contact shadows: dark at the centre, clear at the edge. The
// disc hugs the stone's footprint — 12 % beyond the stone's Ø, not a halo around it.
function shadowTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 16, 64, 64, 64);
  g.addColorStop(0, "rgba(20,14,8,0.16)");
  g.addColorStop(0.55, "rgba(20,14,8,0.06)");
  g.addColorStop(1, "rgba(20,14,8,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// The ring's halo: a cream band on the board's plane, a bright core decaying to a soft falloff —
// not a drawn tube. Layered strokes give the core its width and the outer haze its edge.
function ringTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const ctx = c.getContext("2d");
  const cx = 256;
  const planeHalf = RING_R + 40; // station px the plane covers to one side
  const toCanvas = cx / planeHalf; // canvas px per station px
  const radius = RING_R * toCanvas;
  const creamRGB = new THREE.Color(RING_CREAM);
  const cream = (a) =>
    `rgba(${Math.round(creamRGB.r * 255)},${Math.round(creamRGB.g * 255)},${Math.round(
      creamRGB.b * 255,
    )},${a})`;
  ctx.lineCap = "round";
  // Station widths: bright core ≈22 px, mid falloff ≈32, diffuse edge ≈40 (spec 18–22 core,
  // ≈40 falloff at the station's depth); the canvas conversion keeps them fixed as RING_R grows.
  const band = (widthStation, alpha) => {
    ctx.beginPath();
    ctx.arc(cx, cx, radius, 0, Math.PI * 2);
    ctx.strokeStyle = cream(alpha);
    ctx.lineWidth = widthStation * toCanvas;
    ctx.stroke();
  };
  band(40, 0.07);
  band(32, 0.16);
  band(22, 0.28);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeAlphaGo(THREE) {
  const px = (n) => n * PIXEL;
  const object = new THREE.Group();
  const board = new THREE.Group();
  object.add(board);
  // The plate group: the entrance scale and the rigid exit translation ride here, so the rest
  // pose the park sets on the board group is untouched.
  const plate = new THREE.Group();
  board.add(plate);

  // The slab: one flat tan top face on the x-z plane, darker warm-brown sides, right-angled
  // corners. The 100 px of thickness runs below the face (−y). No rim, bevel, paint border or
  // cast shadow; the edges simply end. Box faces: +x, −x, +y (top), −y (foot), +z, −z.
  const sideMat = new THREE.MeshBasicMaterial({ color: SIDE });
  const topMat = new THREE.MeshBasicMaterial({ color: TOP });
  const base = new THREE.Mesh(new THREE.BoxGeometry(px(FACE), px(THICK), px(FACE)), [
    sideMat,
    sideMat,
    topMat,
    sideMat,
    sideMat,
    sideMat,
  ]);
  base.position.y = -px(THICK / 2);
  plate.add(base);

  // The 19×19 lattice: 1 px ink cores in the warm brown, lying on the top face, stopping at its
  // boundary. The lines do not wrap the side face.
  const gridMat = new THREE.MeshBasicMaterial({ color: INK });
  const stripZ = new THREE.BoxGeometry(px(1), px(0.8), px(GRID));
  const stripX = new THREE.BoxGeometry(px(GRID), px(0.8), px(1));
  for (let i = 0; i < LINES; i++) {
    const p = px((i - (LINES - 1) / 2) * PITCH);
    const v = new THREE.Mesh(stripZ, gridMat);
    v.position.set(p, px(0.4), 0);
    plate.add(v);
    const h = new THREE.Mesh(stripX, gridMat);
    h.position.set(0, px(0.4), p);
    plate.add(h);
  }

  const squareOf = ([file, rank]) =>
    new THREE.Vector3(
      px((file - (LINES - 1) / 2) * PITCH),
      0,
      px((rank - (LINES - 1) / 2) * PITCH),
    );

  const shadowTex = shadowTexture(THREE);

  // A stone: a domed lens, not a flat disc. The dome stands on the face with its crown toward +y;
  // the crown's own vertices shade from the lit top to the clamped lower edge, so there is no
  // equator seam; a thin foot tucks under the rim; a crown crescent and a soft contact shadow
  // finish it. No glow.
  const stone = ({ at, black }) => {
    const seat = squareOf(at);
    const face = black ? BLACK_FACE : WHITE_TOP;
    const under = black ? BLACK_EDGE : WHITE_UNDER;
    const hl = black ? BLACK_HL : WHITE_HL;

    // The contact shadow stays on the face: even the hovering key stone casts onto its seat.
    // The disc is the footprint +12 %, not a halo. The plane lies on the x-z surface.
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(px(STONE_R * 2 * 1.12), px(STONE_R * 2 * 1.12)),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
      }),
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.copy(seat);
    shadow.position.y = px(0.3);
    plate.add(shadow);

    const token = new THREE.Group();
    const foot = new THREE.Mesh(
      new THREE.CylinderGeometry(px(STONE_R * 0.9), px(STONE_R * 0.82), px(1.2), 24),
      new THREE.MeshBasicMaterial({ color: under }),
    );
    foot.position.y = px(0.6);
    token.add(foot);

    const crownGeo = new THREE.SphereGeometry(px(STONE_R), 24, 16);
    const crownPos = crownGeo.attributes.position;
    const crownColors = new Float32Array(crownPos.count * 3);
    const topC = new THREE.Color(face);
    const underC = new THREE.Color(under);
    const shade = new THREE.Color();
    for (let i = 0; i < crownPos.count; i++) {
      const t = (crownPos.getY(i) / px(STONE_R) + 1) / 2; // 0 at the lower pole, 1 at the crown pole
      shade.copy(underC).lerp(topC, t);
      crownColors[i * 3] = shade.r;
      crownColors[i * 3 + 1] = shade.g;
      crownColors[i * 3 + 2] = shade.b;
    }
    crownGeo.setAttribute("color", new THREE.BufferAttribute(crownColors, 3));
    const crown = new THREE.Mesh(crownGeo, new THREE.MeshBasicMaterial({ vertexColors: true }));
    crown.scale.y = 0.45;
    crown.position.y = px(STONE_R * 0.45 * 0.5);
    token.add(crown);

    const crescent = new THREE.Mesh(
      new THREE.CircleGeometry(px(STONE_R * 0.34), 16),
      new THREE.MeshBasicMaterial({
        color: hl,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
      }),
    );
    crescent.rotation.x = -Math.PI / 2;
    crescent.position.set(
      px(-STONE_R * 0.3),
      px(STONE_R * 0.45 + STONE_H * 0.2),
      px(STONE_R * 0.32),
    );
    token.add(crescent);

    token.position.copy(seat);
    plate.add(token);
    return token;
  };

  PREPLACED.forEach((s) => stone(s));

  // The key stone: hidden until it hovers above its seat; the one stone that lands.
  const keyStone = stone(KEY);
  keyStone.visible = false;

  // The ring: an additive cream halo concentric with the key stone, lying in the board's horizontal
  // plane, around it.
  const ring = new THREE.Mesh(
    new THREE.PlaneGeometry(px(2 * (RING_R + 40)), px(2 * (RING_R + 40))),
    new THREE.MeshBasicMaterial({
      map: ringTexture(THREE),
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.copy(squareOf(KEY.at));
  ring.position.y = px(2);
  plate.add(ring);

  // The park stands in clear sky above the far rim: the local origin is that point, so the head
  // docks there wherever the station sets the board. The plate itself is level on the tabletop;
  // the camera's descent produces the oblique reads.
  const park = new THREE.Vector3(0, 0, -(GRID / 2 + RIM / 2) - CLEAR);
  board.position.copy(park);

  // Where the hold is sharp: the key stone's rest position, in the object's local frame (the
  // board child's park offset is baked in so `object.localToWorld` resolves it once). The depth
  // pass projects it to a world focus point (world.html); `focus` carries the same rest point.
  const sharp = squareOf(KEY.at).add(board.position);
  sharp.y = 0;
  const focus = sharp.clone();

  // What every part shows at a frame of the hold. The record's beats are anchored to f400;
  // `since` counts from the arrival pulse, so shift it back to the node's first frame.
  function play(since) {
    const f = since + (ARRIVE - F0);

    // Entrance: a hard cut on a large blurred plate, contracting into its place by SETTLE.
    const present = f >= ENTRY;
    plate.visible = present;
    if (!present) return;
    const enter = between(f, ENTRY, SETTLE);
    // The arrive beat sits at ×1.000 (the hold's framing); the device contracts 1.26 → 1.000,
    // matching the reference's 531 → 422 px entry (≈1.26×) without multiplying the camera's zoom.
    const enterScale = 1 + 0.26 * (1 - within(enter));
    plate.scale.setScalar(enterScale);

    // The key stone: hovers above its seat from HOVER, seats by SEAT. The children already sit on
    // the face, so the token's own y is the lift alone, along +y.
    const hover = between(f, HOVER, SEAT);
    keyStone.visible = f >= HOVER;
    if (keyStone.visible) {
      const lift = 56 * (1 - within(hover));
      keyStone.position.y = px(lift);
    }

    // The ring: opens with the seat, full by RING_FULL, widest RING_WIDE–RING_WIDE_END, gone by
    // RING_GONE. Radius grows from the stone to its full halo; the haze fades out at the end.
    const spread = between(f, SEAT, RING_FULL);
    const faded = between(f, RING_WIDE_END, RING_GONE);
    const ringOn = spread > 0 && faded < 1;
    ring.visible = ringOn;
    if (ringOn) {
      const eased = within(spread);
      const radius = STONE_R + (RING_R - STONE_R) * eased;
      ring.scale.setScalar(radius / RING_R);
      ring.material.opacity = (0.25 + 0.75 * eased) * (1 - faded);
    }

    // Exit: the whole plate — slab, lattice, stones, ring — rides down as one rigid body. The board's
    // local y is its own normal, and the flat mount lays that on the world's up, so a negative local y
    // is the world's down: the plate leaves through the bottom of the frame, not sideways in its plane.
    const leave = between(f, EXIT_START, EXIT_END);
    const leaveEase = within(leave);
    plate.position.y = px(-1500 * leaveEase);
    if (leave >= 1) plate.visible = false;
  }

  return {
    object,
    park,
    play,
    sharp,
    focus,
    flat: true,
    // The plate cuts in at ENTRY (f411) and its own pulse is spent by SETTLE (f416): the clock's
    // arrival pulse is five frames later, so this device carries its knock with it (world.html).
    knock: { lead: ARRIVE - ENTRY, frames: SETTLE - ENTRY },
  };
}
