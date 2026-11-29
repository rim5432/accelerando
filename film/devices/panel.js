// Slot 8 · ChatGPT · 2022.11 — the film's first flat interface: one dark rounded panel in the
// station band, an input bar along its lower edge and the send place at the field's right end. The
// world's question types glyph by glyph into the bar, lifts into a bubble at the upper right, and
// the model's reply types in a row beneath it beside its avatar dot (stage4/space.md · Slot 8;
// aesthetic.md · The panel).
//
// Authored in the station's frame (systems/camera.js): x across the picture, y up it, z toward the
// camera, the local origin at the panel's middle; the caret in the input field's left end — the
// point the film's head docks on — is recorded as the local `caret`. A length is in pixels of the
// film at the station's depth. The panel is a dark translucent plane: a panel tone at an alpha so
// the sky reads through, a faint smoke wash, one inner shadow along its top edge, a dim thin rim
// with corner glow only — no glass, no gradient fill, no blur (frame.md · Light · The DOM panel).
// Every state is a function of the frames since the head arrived; nothing reads a clock.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE, rgba } from "/film/systems/tokens.js";

// Layout, px of the station frame. The hold projects to 76.5 %W × 56.3 %H at the settled ×1.07
// push (reference · panel 367×480 px @480P, ×2.25 = 826×1080 @1080P); station size is that screen
// extent divided by the push, so the plane floats clear of all four edges.
const PANEL = { w: 797, h: 1045, radius: 20 };
const BAR = { inset: 52, h: 88, bottom: 82, pad: 46, sendR: 30 };
const BUBBLE = { top: 96, pad: 28, text: 38 };
const REPLY = { top: 248, dot: 18, gap: 26, text: 34, line: 54 };
// The panel's centre sits this many px above the head dock. Calibrated to the reference hold:
// the REF card centre lands at ≈54 %H (y 232–695 / 852), and the head's own projection onto the
// station pose is camera-owned (systems/camera.js, read-only), so the absolute centre is resolved
// here against the dock rather than from the bar's inset. The card's top edge (25 %H) sits under
// our HUD's subtitle (34 %H) because our HUD is taller than the reference's; clearing it is a
// head-park and HUD-band question, not a panel offset, and is recorded as an open row.
const PARK_ABOVE = 68;

// The world's question, the page's own string (stage4/aesthetic.md · Slot 8). The reply carries the
// node's own claim — the s08 subtitle in film/timing.js · NODES s08, reused in its own words; no
// copy is invented here.
const QUESTION = "Why is this happening so fast?";
const REPLY_TEXT = "A chat window puts the model in anyone's hands.";

// The stay's events, frames after the arrival pulse. The node window is f0 720 → f1 848
// (film/timing.js · NODES s08, arrive 736); `since` is frames since the pulse, so the card stands
// from WIN.start and clears by WIN.end.
const WIN = { start: 720 - 736, end: 848 - 736 };
const RAMP_FOR = 4; // frames the standing card settles its opacity after the pulse
const Q_START = 4; // the first question glyph lands
const Q_EVERY = 2; // frames a question glyph holds before the next (E11 ≈70 ms/glyph)
const LIFT_START = Q_START + (QUESTION.length - 1) * Q_EVERY + 2; // the question lifts to its bubble
const R_START = LIFT_START + 4; // the reply starts beside the avatar dot
const R_EVERY = 0.5; // the reply runs two glyphs a frame, so the full line lands before the leave
const LEAVE = 833 - 736; // drop begins f833; 14 frames, fully out at the station's last frame
const LEAVE_FOR = 14;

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

// Greedy word wrap: returns lines that fit `width` at the reply's face size.
function wrapLines(ctx, text, width) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width <= width || !line) {
      line = trial;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function makePanel(THREE) {
  const px = (n) => n * PIXEL;
  // The outer group is the device's placed frame (the rig sets its position and quaternion); the
  // inner body carries the leave drop, so play never overwrites the placement.
  const object = new THREE.Group();
  const body = new THREE.Group();
  object.add(body);
  // The mount's stand loop skips a device whose outer object is hidden before its `play` runs, and a
  // seek jumps straight to the target frame (the runtime does not tick), so the outer object stays
  // visible for the whole composition; the window gate lives on the inner body instead.
  object.visible = true;

  // The panel face: one canvas, redrawn from the stay's own state at every play. The face itself is
  // the translucent DOM-panel plane; the rim, bubble, bar and type ride the same plane.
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

  function draw(qGlyphs, rGlyphs, lifted) {
    ctx.clearRect(0, 0, PANEL.w, PANEL.h);

    // The face: a dark translucent panel tone, so the sky's stars read through the card, a faint
    // smoke wash and one flat inner band along the top edge — no blur, no gradient fill, no glass.
    roundedRect(ctx, 0, 0, PANEL.w, PANEL.h, PANEL.radius);
    ctx.fillStyle = rgba(PALETTE.panel, 0.86);
    ctx.fill();
    ctx.save();
    roundedRect(ctx, 0, 0, PANEL.w, PANEL.h, PANEL.radius);
    ctx.clip();
    ctx.fillStyle = rgba(PALETTE.smoke, 0.07);
    ctx.fillRect(0, 0, PANEL.w, PANEL.h);
    ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
    ctx.fillRect(0, 0, PANEL.w, 26);
    // Soft glow seated on the four corners only; the edge between them stays dim.
    const glow = 38;
    const corners = [
      [PANEL.radius, PANEL.radius],
      [PANEL.w - PANEL.radius, PANEL.radius],
      [PANEL.radius, PANEL.h - PANEL.radius],
      [PANEL.w - PANEL.radius, PANEL.h - PANEL.radius],
    ];
    for (const [cx, cy] of corners) {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, glow);
      g.addColorStop(0, rgba(PALETTE.smoke, 0.14));
      g.addColorStop(1, rgba(PALETTE.smoke, 0));
      ctx.fillStyle = g;
      ctx.fillRect(cx - glow, cy - glow, glow * 2, glow * 2);
    }
    ctx.restore();

    // The rim: a faint soft edge, then a thin dim wire on the round — no even bright outline.
    roundedRect(ctx, 3, 3, PANEL.w - 6, PANEL.h - 6, PANEL.radius - 3);
    ctx.lineWidth = 6;
    ctx.strokeStyle = rgba(PALETTE.smoke, 0.05);
    ctx.stroke();
    roundedRect(ctx, 2, 2, PANEL.w - 4, PANEL.h - 4, PANEL.radius - 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(PALETTE.wire, 0.14);
    ctx.stroke();

    // The input bar along the lower edge: a flat field, the send place at its right end.
    // Local-up x → canvas x: add the half width (the bar's left/right are local coordinates).
    const barCanvasY = PANEL.h / 2 - barY;
    const barCanvasX = barLeft + PANEL.w / 2;
    roundedRect(ctx, barCanvasX, barCanvasY - BAR.h / 2, barRight - barLeft, BAR.h, 26);
    ctx.fillStyle = rgba(PALETTE.smoke, 0.1);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(PALETTE.wire, 0.35);
    ctx.stroke();

    const sendX = barRight - BAR.h / 2 + PANEL.w / 2;
    ctx.beginPath();
    ctx.arc(sendX, barCanvasY, BAR.sendR, 0, 2 * Math.PI);
    ctx.fillStyle = rgba(PALETTE.smoke, 0.25);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(PALETTE.wire, 0.5);
    ctx.stroke();
    // The up-arrow in the send circle: two strokes, wire on the smoke field.
    ctx.strokeStyle = rgba(PALETTE.wire, 0.7);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sendX, barCanvasY - 10);
    ctx.lineTo(sendX, barCanvasY + 8);
    ctx.moveTo(sendX - 8, barCanvasY - 2);
    ctx.lineTo(sendX, barCanvasY - 10);
    ctx.lineTo(sendX + 8, barCanvasY - 2);
    ctx.stroke();

    ctx.textBaseline = "middle";

    if (!lifted) {
      // First beat: the question types into the bar; the ember caret rides the last glyph.
      const text = QUESTION.slice(0, qGlyphs);
      let barTextSize = BUBBLE.text;
      ctx.font = `${barTextSize}px "Film Latin"`;
      const barInner = barRight - barLeft - BAR.pad * 2;
      while (ctx.measureText(text).width > barInner && barTextSize > 24) {
        barTextSize -= 2;
        ctx.font = `${barTextSize}px "Film Latin"`;
      }
      const textW = ctx.measureText(text).width;
      if (qGlyphs > 0) {
        ctx.fillStyle = PALETTE.paper;
        ctx.fillText(text, barCanvasX + BAR.pad, barCanvasY);
      }
      if (qGlyphs > 0) {
        ctx.fillStyle = PALETTE.ember;
        ctx.fillRect(
          barCanvasX + BAR.pad + textW + 4,
          barCanvasY - barTextSize * 0.36,
          5,
          barTextSize * 0.72,
        );
      }
    } else {
      // The question has lifted to a pill at the upper right.
      const qText = QUESTION;
      ctx.font = `${BUBBLE.text}px "Film Latin"`;
      const qW = ctx.measureText(qText).width;
      const bubbleW = qW + BUBBLE.pad * 2;
      const bubbleH = BUBBLE.text + BUBBLE.pad * 2;
      const bubbleX = Math.max(BAR.inset, barRight + PANEL.w / 2 - bubbleW);
      roundedRect(ctx, bubbleX, BUBBLE.top, bubbleW, bubbleH, 26);
      ctx.fillStyle = rgba(PALETTE.smoke, 0.16);
      ctx.fill();
      ctx.fillStyle = PALETTE.paper;
      ctx.fillText(qText, bubbleX + BUBBLE.pad, BUBBLE.top + bubbleH / 2);

      // Second beat: the reply types beside the round avatar dot, left-aligned under the bubble.
      const rText = REPLY_TEXT.slice(0, rGlyphs);
      ctx.font = `${REPLY.text}px "Film Latin"`;
      const rWidth = PANEL.w - BAR.inset * 2 - REPLY.dot * 2 - REPLY.gap;
      const lines = wrapLines(ctx, rText, rWidth);
      const avatarX = BAR.inset + REPLY.dot;
      const avatarY = REPLY.top + REPLY.line / 2;
      ctx.beginPath();
      ctx.arc(avatarX, avatarY, REPLY.dot, 0, 2 * Math.PI);
      ctx.fillStyle = PALETTE.paper;
      ctx.fill();

      const textX = avatarX + REPLY.dot + REPLY.gap;
      lines.forEach((line, i) => {
        ctx.fillStyle = PALETTE.paper;
        ctx.fillText(line, textX, REPLY.top + i * REPLY.line + REPLY.line / 2);
      });
      // The reply caret follows the last glyph of the last lined row.
      if (rGlyphs > 0 && rGlyphs < REPLY_TEXT.length) {
        const last = lines[lines.length - 1];
        const lastW = ctx.measureText(last).width;
        const caretY = REPLY.top + (lines.length - 1) * REPLY.line + REPLY.line / 2;
        ctx.fillStyle = PALETTE.ember;
        ctx.fillRect(textX + lastW + 4, caretY - REPLY.text * 0.36, 5, REPLY.text * 0.72);
      }
    }

    texture.needsUpdate = true;
  }

  function play(since, ride) {
    // The card stands from the window's first frame at its final size; the only entrance is a
    // 4-frame opacity settle after the pulse, never an absence. Through the dash it rides the head
    // off its park (`ride` is zero from the pulse on), so the body comes in with the incoming head
    // instead of waiting at the off-frame station. The leave drops the plane out the bottom over
    // LEAVE_FOR frames and it is gone by the station's last frame.
    const leave = within(between(since, LEAVE, LEAVE + LEAVE_FOR));
    const born = within(between(since, 0, RAMP_FOR));
    const drop = (PANEL.h + 300) * leave;

    const qGlyphs = clamp(Math.floor((since - Q_START) / Q_EVERY) + 1, 0, QUESTION.length);
    const lifted = since >= LIFT_START;
    const rGlyphs = lifted
      ? clamp(Math.floor((since - R_START) / R_EVERY) + 1, 0, REPLY_TEXT.length)
      : 0;

    body.visible = since > WIN.start && since < WIN.end;
    if (!body.visible) return;
    body.scale.setScalar(1);
    body.position.set(0, px(-drop), 0);
    if (ride) body.position.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()));
    mesh.material.opacity = 0.85 + 0.15 * born;
    object.glyphs = qGlyphs;
    object.text = QUESTION.slice(0, qGlyphs);
    object.reply = REPLY_TEXT.slice(0, rGlyphs);
    draw(qGlyphs, rGlyphs, lifted);
  }

  // Start hidden before the first seek, mirroring the other self-gated devices.
  play(-100);

  // The placement anchor is the panel's middle, parked PARK_ABOVE above the station head; the dock
  // point the film records is the caret in the input field's left end.
  const park = new THREE.Vector3(0, px(-PARK_ABOVE), 0);
  const caret = new THREE.Vector3(px(CARET[0]), px(CARET[1]), px(CARET[2]));
  return { object, park, caret, play, question: QUESTION };
}
