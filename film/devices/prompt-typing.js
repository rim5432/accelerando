// Stage 5 · slot 15 · the typed prompt in the world band. Clauses: stage5/A29 (the prompt typed
// at the head over the island: one billboarded line in the world band, not the screen band; the
// caret stands for the beam's red head), stage5/A33 (the demo status is in the copy; the image
// does not grade the world).
//
// The set: the prompt typed at the head over the voxel island, the four world tokens already
// standing on the ground. The line is a billboarded canvas-text plane in the scene — world band,
// not the screen band — and the caret is the probe's own stand-in for the beam's red head.
//
// The string is a stand-in until stage 1's strings land at the mount: the committed node row
// in film/timing.js · s15 carries the copy; this device's literal is the probe's own placeholder
// for the world line, owed to the mount batch. The head glow here is likewise the probe's stand-in;
// the beam's real head waits for the mount.
//
// Seek purity: the glyph count and the caret's blink are closed forms of the absolute time
// t. Nothing is carried from the frame before; no clock and no unseeded chance is read at play time.
// The canvas texture is redrawn from the instant's own state each play.
//
// Stand-in: the prompt string, type start, glyph interval, blink period, canvas layout and anchor
// point are stand-in copy and numbers owed to the mount batch, stage5/T11.
import { PALETTE, rgba } from "/film/systems/tokens.js";

// Placeholder copy: the literal below is not committed. It is replaced with the stage-1 string
// at the copy pass; do not treat this literal as final. No other copy of the world line is set
// here.
const PROMPT = "Make me a Minecraft clone.";

// The typing schedule, seconds of composition time. The first glyph lands a beat after the window
// opens; a glyph every two frames; the caret blinks once the line has landed.
const TYPE_START = 0.1333;
const GLYPH_EVERY = 2 / 30;
const CARET_BLINK = 0.5;

// Canvas layout, px. The plane holds one line; the caret rides the last glyph's end.
const CANVAS_W = 1200;
const CANVAS_H = 180;
const TEXT_PAD = 40;
const TEXT_SIZE = 56;
const CARET_W = 6;

const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

function glowTexture(THREE, color) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const ctx = cv.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, rgba(color, 0.9));
  g.addColorStop(0.4, rgba(color, 0.32));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makePromptTyping(THREE, { text = PROMPT, width = 3.8 } = {}) {
  const object = new THREE.Group();

  // The typed line: one canvas, redrawn from the instant's own glyph count at every play. The
  // sprite billboards the camera, so the line reads through the fly-through, the crane and the reveal.
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 1;

  // The line is a label in the world band: it reads over the voxels it sits above, so it is not
  // depth-culled by the terrain it floats in front of (the same call other world labels make).
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    }),
  );
  const aspect = CANVAS_W / CANVAS_H;
  sprite.scale.set(width, width / aspect, 1);
  sprite.frustumCulled = false;
  object.add(sprite);

  // The head stand-in: an ember core with its soft pool, parked at the line's start. Both billboard
  // the camera. The mounted beam's head replaces this at the mount; the glow is not the film's
  // device head.
  const head = new THREE.Group();
  const headGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.ember),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  headGlow.scale.setScalar(0.7);
  const headCore = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(THREE, PALETTE.core),
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  headCore.scale.setScalar(0.18);
  // The head parks at the line's left end, where the caret starts: the canvas's left pad mapped
  // onto the sprite's own width.
  head.position.set(-width / 2 + (TEXT_PAD / CANVAS_W) * width, 0, 0);
  head.add(headGlow, headCore);
  object.add(head);

  function glyphsAt(t) {
    return clamp(Math.floor((t - TYPE_START) / GLYPH_EVERY) + 1, 0, text.length);
  }

  function draw(count, t) {
    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    const shown = text.slice(0, count);
    ctx.font = `${TEXT_SIZE}px "Film Latin", system-ui, sans-serif`;
    ctx.textBaseline = "middle";
    ctx.fillStyle = PALETTE.paper;
    const ty = CANVAS_H / 2;
    const tx = TEXT_PAD;
    const textW = shown ? ctx.measureText(shown).width : 0;
    if (count > 0) ctx.fillText(shown, tx, ty);

    // The ember caret follows the last glyph; once the line has landed it blinks on the closed
    // blink period, not a real timer.
    const done = count >= text.length;
    const blinkOn = done ? Math.floor(t / CARET_BLINK) % 2 === 0 : true;
    if (count > 0 && blinkOn) {
      ctx.fillStyle = PALETTE.ember;
      ctx.fillRect(tx + textW + 6, ty - TEXT_SIZE * 0.36, CARET_W, TEXT_SIZE * 0.72);
    }
    texture.needsUpdate = true;
  }

  function play(t) {
    const count = glyphsAt(t);
    draw(count, t);
    object.glyphs = count;
    object.text = text.slice(0, count);
  }

  // The placement anchor: the line's own centre, parked over the island's near corridor so it
  // reads against the treeline and sky at the hold. The caret's local point rides the line's left
  // end. The anchor docks the group in the island's world frame (flat), same device frame as the
  // voxel world it floats over.
  const facts = {
    text,
    glyphs: text.length,
    anchor: [0, 8.0, 2.0],
    typeStart: TYPE_START,
    glyphEvery: GLYPH_EVERY,
  };
  const park = new THREE.Vector3(...facts.anchor);

  // Six-key mount contract (film/layers/world.html): object, park, play, sharp, flat, soft.
  // DOF ownership: s15 mounts two rows on the same node (island first, this line second).
  // `world.html · dofAt` takes `devices.find(d => d.node.id === …)`, the FIRST match, so the
  // island row's sharp/soft are the slot's effective focus and radius curve. This row keeps
  // sharp null / soft undefined on purpose: its own pair would be dead code under that order,
  // and would fight the island focus if the row order ever changed. The line billboards the
  // camera and carries no own depth verb.
  return { object, park, play, sharp: null, flat: true, soft: undefined, head, facts };
}
