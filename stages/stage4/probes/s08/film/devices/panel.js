// Slot 8 · ChatGPT · 2022.11 — the film's first flat interface: one dark rounded panel in the
// station band, an input bar along its lower edge and the send place at the field's right end. The
// world's question sits in a bubble above the bar and is typed into it glyph by glyph across the
// hold; one question, no reply bubble (stage4/space.md · Slot 8; aesthetic.md · The panel).
//
// Authored in the station's frame (systems/camera.js): x across the picture, y up it, z toward the
// camera, the local origin at the panel's middle; the caret in the input field's left end — the
// point the film's head will dock on — is recorded as the local `caret`. A length is in pixels of
// the film at the station's depth. The panel is opaque: one flat `panel` fill, a single inner shadow
// along its top edge, no glass, no gradient, no blur. The typed string is the design page's own;
// the reply, the avatar and the 100M figure are cut (evidence.md · Departures). Every state is a
// function of the frames since the head arrived; nothing reads a clock.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE, rgba } from "/film/systems/tokens.js";

// Layout, px of the station frame. Sized to the space.md · Slot 8 hold band: ≈81 %W, the lower edge
// cut by the frame's bottom (28.4–100 %H), so the input field sits at the picture's bottom edge.
const PANEL = { w: 820, h: 1285, radius: 40 };
const BAR = { inset: 54, h: 86, bottom: 54, pad: 46, sendR: 30 };
const BUBBLE = { top: 70, pad: 28, text: 28 };
// The panel's centre sits this far below the station head, in station px, so its lower edge passes
// the frame's bottom at the hold.
const PARK_Y = 130;

// The world's question, the page's own string (stage4/aesthetic.md · Slot 8). No other copy is set:
// the reply bubble and its avatar are cut, and the 100M figure stays an attributed world string the
// copy layer owes — neither is invented here.
const QUESTION = "Why is this happening so fast?";

// The stay's events, frames after the arrival pulse.
const TYPE_START = 4; // the first glyph lands
const TYPE_EVERY = 2; // frames a glyph holds before the next (change.js · glyphFor)
const LEAVE = 96; // the panel drops out the bottom (fully out at the node's last frame)
const LEAVE_FOR = 16;

const clamp = (v, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

// Local frame: origin at the panel's middle. The caret sits in the input field's left end.
const barLeft = -PANEL.w / 2 + BAR.inset;
const barRight = PANEL.w / 2 - BAR.inset;
const barY = -PANEL.h / 2 + BAR.bottom + BAR.h / 2;
const CARET = [barLeft + BAR.pad, barY, 0];

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function makePanel(THREE) {
  const px = (n) => n * PIXEL;
  // The outer group is the device's placed frame (the rig sets its position and quaternion); the
  // inner body carries the entrance scale and the leave drop, so play never overwrites the placement.
  const object = new THREE.Group();
  const body = new THREE.Group();
  object.add(body);

  // The panel face: one canvas, redrawn from the stay's own state at every play.
  const face = document.createElement("canvas");
  face.width = PANEL.w;
  face.height = PANEL.h;
  const ctx = face.getContext("2d");
  const texture = new THREE.CanvasTexture(face);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 1;

  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(px(PANEL.w), px(PANEL.h)),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: true }),
  );
  mesh.frustumCulled = false;
  body.add(mesh);

  function draw(glyphs) {
    ctx.clearRect(0, 0, PANEL.w, PANEL.h);

    // The opaque panel: one flat fill.
    roundedRect(ctx, 0, 0, PANEL.w, PANEL.h, PANEL.radius);
    ctx.fillStyle = PALETTE.panel;
    ctx.fill();

    // The one inner shadow: a flat band along the top edge, clipped to the panel's round. No blur,
    // no gradient, no second edge.
    ctx.save();
    roundedRect(ctx, 0, 0, PANEL.w, PANEL.h, PANEL.radius);
    ctx.clip();
    ctx.fillStyle = "rgba(0, 0, 0, 0.32)";
    ctx.fillRect(0, 0, PANEL.w, 26);
    ctx.restore();

    const text = QUESTION.slice(0, glyphs);
    ctx.font = `${BUBBLE.text}px "Film Latin"`;
    ctx.textBaseline = "middle";

    // The question bubble above the bar: a flat chip in the smoke tone over the panel.
    const textW = ctx.measureText(text).width;
    const caretW = glyphs > 0 ? 6 : 0;
    const bubbleW = Math.max(textW + caretW + BUBBLE.pad * 2, 96);
    const bubbleH = BUBBLE.text + BUBBLE.pad * 2;
    const bubbleX = BAR.inset;
    const bubbleY = BUBBLE.top;
    roundedRect(ctx, bubbleX, bubbleY, bubbleW, bubbleH, 26);
    ctx.fillStyle = rgba(PALETTE.smoke, 0.16);
    ctx.fill();

    // The typed question in paper; the ember caret follows the last glyph.
    if (glyphs > 0) {
      const tx = bubbleX + BUBBLE.pad;
      const ty = bubbleY + bubbleH / 2;
      ctx.fillStyle = PALETTE.paper;
      ctx.fillText(text, tx, ty);
      const caretX = tx + textW + 4;
      ctx.fillStyle = PALETTE.ember;
      ctx.fillRect(caretX, ty - BUBBLE.text * 0.36, 5, BUBBLE.text * 0.72);
    }

    // The input bar along the lower edge: a flat field, the send place at its right end.
    const barYCanvas = PANEL.h / 2 - barY;
    roundedRect(ctx, barLeft, barYCanvas - BAR.h / 2, barRight - barLeft, BAR.h, 26);
    ctx.fillStyle = rgba(PALETTE.smoke, 0.1);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(PALETTE.wire, 0.35);
    ctx.stroke();

    const sendX = barRight - BAR.h / 2;
    ctx.beginPath();
    ctx.arc(sendX, barYCanvas, BAR.sendR, 0, 2 * Math.PI);
    ctx.fillStyle = rgba(PALETTE.smoke, 0.25);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(PALETTE.wire, 0.5);
    ctx.stroke();

    texture.needsUpdate = true;
  }

  function play(since) {
    // The panel stands on the window's first frame (K12): no scale-in, no fade. The only body
    // motion inside the hold is the typing; the leave drops the plane out the bottom.
    const leave = within(between(since, LEAVE, LEAVE + LEAVE_FOR));
    const drop = (PANEL.h + 200) * leave;

    const glyphs = clamp(Math.floor((since - TYPE_START) / TYPE_EVERY) + 1, 0, QUESTION.length);

    object.visible = leave < 1;
    body.scale.setScalar(1);
    body.position.set(0, px(-drop), 0);
    object.glyphs = glyphs;
    object.text = QUESTION.slice(0, glyphs);
    draw(glyphs);
  }

  // The placement anchor is the panel's middle, parked PARK_Y below the station head; the dock
  // point the film records is the caret.
  const park = new THREE.Vector3(0, px(PARK_Y), 0);
  const caret = new THREE.Vector3(px(CARET[0]), px(CARET[1]), px(CARET[2]));
  return { object, park, caret, play, question: QUESTION };
}
