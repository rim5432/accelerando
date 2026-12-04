// Stage 4 · slot 8 · ChatGPT, 2022.11: the film's first flat UI (stage4/T4.1). Clauses:
// stage4/A19–A25. Authored in the station's frame (`systems/camera.js`), the origin at the panel's
// middle; the caret's point is the local `caret`; a length is in film px at the station's depth.
// Every state is a function of the frames since the head arrived; nothing reads a clock.
import { PIXEL } from "/film/systems/camera.js";
import { PALETTE, rgba } from "/film/systems/tokens.js";
import { EMBER, RING as HOOP, inksOf, makeSprites } from "/film/systems/sprites.js";

// Layout, px of the station frame. The hold projects to 76.5 %W × 56.3 %H at the settled ×1.07
// push (reference · panel 367×480 px @480P, ×2.25 = 826×1080 @1080P); station size is that screen
// extent divided by the push, so the plane floats clear of all four edges.
const PANEL = { w: 797, h: 1045, radius: 20 };
const BAR = { inset: 52, h: 88, bottom: 82, pad: 92, sendR: 30 };
const BUBBLE = { top: 224, pad: 28, text: 38 };
const REPLY = { top: 372, dot: 18, gap: 26, text: 34, line: 54 };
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
// The claim's last words are the picture's one emphasis: typed in ember, under a faint warm wash,
// so the window's meaning lands red without a second claim (A65).
const REPLY_EMBER = "anyone's hands.";
const REPLY_EMBER_AT = REPLY_TEXT.indexOf(REPLY_EMBER);

// The stay's events, frames after the arrival pulse. The node window is f0 720 → f1 848
// (film/timing.js · NODES s08, arrive 736); `since` is frames since the pulse, so the card stands
// from WIN.start and clears by WIN.end.
const WIN = { start: 720 - 736, end: 848 - 736 };
const RAMP_FOR = 4; // frames the standing card settles its opacity after the pulse
const Q_START = 4; // the first question glyph lands
const Q_EVERY = 1; // frames a question glyph holds before the next: 31 glyphs by f770
const LIFT_START = Q_START + (QUESTION.length - 1) * Q_EVERY + 2; // the question lifts to its bubble (f772)
const RING_FOR = 4; // frames the send ring lives after the lift, then it is gone (A52)
const RING_FROM = 46; // px across the hoop opens at, about the send arrow (A52)
const RING_TO = 62; // px across the hoop opens to over those four frames (A52)
const RING_ALPHA = 0.95; // ember alpha while the ring lives; no capability word joins it (A52, A25)
const R_START = LIFT_START + 14; // the reply starts beside the avatar dot (f776)
const R_EVERY = 0.55; // under two glyphs a frame: the full line stands from f811 to the leave
const SETTLE_FOR = 2; // frames a glyph settles from full opacity to its held shade (A53)
const SETTLE_TO = 0.85; // held glyph opacity after the settle; the edge itself stays unfiltered (A53)
const LEAVE = 830 - 736; // the card begins to dim at f830; the camera takes it from there (A22)
const LEAVE_FOR = 10; // frames the card dims over before it is gone
const CARET_FROM = 50; // frames after the pulse the head has landed: it is the caret from here on (A21)

const clamp = (v, lo = 0, hi = 1) => Math.min(Math.max(v, lo), hi);
const within = (p) => clamp(p) * clamp(p) * (3 - 2 * clamp(p));
const between = (s, from, to) => clamp((s - from) / (to - from));

// Local frame: origin at the panel's middle. The caret sits in the input field's left end.
const barLeft = -PANEL.w / 2 + BAR.inset;
const barRight = PANEL.w / 2 - BAR.inset;
const barY = -PANEL.h / 2 + BAR.bottom + BAR.h / 2;
const CARET = [barLeft + BAR.pad, barY, 0];
const SEND = [barRight - BAR.h / 2, barY, 0]; // the send arrow's centre, where the ring opens (A52)

function roundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Greedy word wrap: each line comes back as the indices of its glyphs in `text`, so a glyph keeps its
// own landing frame through the break.
function wrapGlyphs(ctx, text, width) {
  const words = text.split(" ");
  const lines = [];
  let line = [];
  let lineText = "";
  let at = 0;
  for (const word of words) {
    const start = at;
    const end = at + word.length;
    const trial = lineText ? `${lineText} ${word}` : word;
    if (ctx.measureText(trial).width <= width || !lineText) {
      if (lineText) line.push(at - 1); // the space before this word
      for (let k = start; k < end; k++) line.push(k);
      lineText = trial;
    } else {
      lines.push(line);
      line = [];
      for (let k = start; k < end; k++) line.push(k);
      lineText = word;
    }
    at = end + 1;
  }
  if (line.length) lines.push(line);
  return lines;
}

export function makePanel(THREE) {
  const px = (n) => n * PIXEL;
  // The outer group is the device's placed frame (the rig sets its position and quaternion); the
  // inner body carries the stay's own turn and rise, so play never overwrites the placement.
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
  mesh.renderOrder = 2;
  body.add(mesh);

  // The panel's body in the void: a hard cast six px off its lower-right — a second flat plane cut to
  // the same round, no blur, no gradient — so the card stands in front of the dark instead of being a
  // hole in it (A19, A20).
  const cast = document.createElement("canvas");
  cast.width = PANEL.w;
  cast.height = PANEL.h;
  const castCtx = cast.getContext("2d");
  roundedRect(castCtx, 0, 0, PANEL.w, PANEL.h, PANEL.radius);
  castCtx.fillStyle = "rgba(0, 0, 0, 0.24)";
  castCtx.fill();
  const castTexture = new THREE.CanvasTexture(cast);
  castTexture.colorSpace = THREE.SRGBColorSpace;
  const shade = new THREE.Mesh(
    new THREE.PlaneGeometry(px(PANEL.w), px(PANEL.h)),
    new THREE.MeshBasicMaterial({ map: castTexture, transparent: true, depthWrite: false }),
  );
  shade.frustumCulled = false;
  shade.renderOrder = 1;
  shade.position.set(px(8), px(-8), px(-2));
  body.add(shade);

  // The send gesture's one ring: an ember hoop about the arrow, alive only through the lift's beat.
  const ring = makeSprites(THREE, inksOf(THREE), 1, THREE.AdditiveBlending, 4);
  body.add(ring.mesh);

  function draw(qGlyphs, rGlyphs, lifted, since) {
    ctx.clearRect(0, 0, PANEL.w, PANEL.h);

    // A glyph lands at full opacity and settles to the held shade over SETTLE_FOR frames, then holds
    // flat; no ramp touches its edge after that (A53).
    const glyphAlpha = (land) => {
      const age = since - land;
      if (age < 0) return 0;
      if (age >= SETTLE_FOR) return SETTLE_TO;
      return 1 + (SETTLE_TO - 1) * (age / SETTLE_FOR);
    };

    // The voice pass: while the question is being spoken the sheet breathes colour, and it lets go
    // as the question lifts (A62, A63).
    const voice = clamp((since - Q_START + 2) / 6) * clamp((LIFT_START + 6 - since) / 8);

    // The face: a dark glass, thin enough for the stars to read through it, with one diagonal
    // specular sheet, a cold inner bevel and a wash of colour that drifts while the voice runs
    // (A19, A20, A62).
    roundedRect(ctx, 0, 0, PANEL.w, PANEL.h, PANEL.radius);
    ctx.fillStyle = rgba(PALETTE.panel, 0.72);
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
    // The sheet's own light: a wide diagonal specular from the top-left corner and a cooler return
    // at the bottom right — the two readings of one glass face (A19, A20).
    const sheen = ctx.createLinearGradient(0, 0, PANEL.w, PANEL.h);
    sheen.addColorStop(0, "rgba(206, 228, 255, 0.11)");
    sheen.addColorStop(0.16, "rgba(206, 228, 255, 0.03)");
    sheen.addColorStop(0.4, "rgba(255, 255, 255, 0)");
    sheen.addColorStop(0.66, "rgba(255, 255, 255, 0.025)");
    sheen.addColorStop(0.88, "rgba(150, 200, 255, 0.02)");
    sheen.addColorStop(1, "rgba(226, 238, 255, 0.055)");
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, PANEL.w, PANEL.h);
    // The colour the voice puts in the glass: four wide bands crossing the sheet, each on its own
    // hue and its own speed, at a low alpha so the type keeps its edge (A62).
    const hue = (since * 3.4) % 360;
    for (let i = 0; i < 5; i++) {
      const x = ((since * 7 + i * (PANEL.w / 2.4)) % (PANEL.w + 340)) - 170;
      const g = ctx.createLinearGradient(x - 170, 0, x + 170, 0);
      const h = (hue + i * 46) % 360;
      g.addColorStop(0, `hsla(${h}, 86%, 62%, 0)`);
      g.addColorStop(0.5, `hsla(${h}, 88%, 64%, ${0.095 * voice})`);
      g.addColorStop(1, `hsla(${h}, 86%, 62%, 0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, PANEL.w, PANEL.h);
    }
    ctx.restore();

    // The rim: a faint soft edge, then a thin dim wire on the round — no even bright outline.
    roundedRect(ctx, 3, 3, PANEL.w - 6, PANEL.h - 6, PANEL.radius - 3);
    ctx.lineWidth = 6;
    ctx.strokeStyle = rgba(PALETTE.smoke, 0.05);
    ctx.stroke();
    roundedRect(ctx, 2, 2, PANEL.w - 4, PANEL.h - 4, PANEL.radius - 2);
    ctx.lineWidth = 2;
    ctx.strokeStyle = rgba(PALETTE.wire, 0.14 + 0.05 * voice * (0.5 + 0.5 * Math.sin(since * 0.4)));
    ctx.stroke();
    // A cold bevel just inside the wire: the glass has an edge, not only a line (A20).
    roundedRect(ctx, 5, 5, PANEL.w - 10, PANEL.h - 10, PANEL.radius - 5);
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(210, 232, 255, 0.10)";
    ctx.stroke();

    // The head's own light on the card: 1.5 px of ember along the top and left edges, in five flat
    // stops over 200 px, so the plane has a lit side and a dark side and no bloom (A20, A19).
    const litFor = 200;
    const litSteps = [0.14, 0.105, 0.07, 0.042, 0.018];
    ctx.lineWidth = 2;
    for (let i = 0; i < litSteps.length; i++) {
      ctx.strokeStyle = rgba(PALETTE.ember, litSteps[i]);
      const from = i * (litFor / litSteps.length);
      const to = (i + 1) * (litFor / litSteps.length);
      ctx.beginPath();
      ctx.moveTo(from, 2);
      ctx.lineTo(to, 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(2, from);
      ctx.lineTo(2, to);
      ctx.stroke();
    }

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

    // The voice button: a socket at the field's left end, standing there before the head comes —
    // a ring, three ticks and a mic. The seat reads as built for the dot that later takes it (A64).
    const micX = barCanvasX + BAR.h / 2;
    const micY = barCanvasY;
    const micR = 29;
    const land = clamp((since - 46) / 3) * clamp((LEAVE + 6 - since) / 6);
    // The resonance: once the red run has landed, the socket and the red letters beat together —
    // three equal pulses of six frames, ending on a zero before the card goes (A66).
    const grip = since - (R_START + (REPLY_TEXT.length - 1) * R_EVERY);
    const beat = grip > 0 && grip < 18 ? Math.max(0, Math.sin((grip / 6) * Math.PI * 2)) : 0;
    ctx.beginPath();
    ctx.arc(micX, micY, micR, 0, 2 * Math.PI);
    ctx.fillStyle = rgba(PALETTE.smoke, 0.16);
    ctx.fill();
    // On the beat the socket's hoop thickens and comes up, so the dot inside it swells with the same
    // breath the red letters take — one light, two places (A66).
    ctx.lineWidth = 2 + 1.2 * beat;
    ctx.strokeStyle = rgba(PALETTE.ember, 0.26 + 0.42 * land + 0.3 * beat);
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      const a = ((since * 0.55 + i * 120) * Math.PI) / 180;
      ctx.beginPath();
      ctx.arc(micX, micY, micR + 7, a, a + 0.28);
      ctx.lineWidth = 2;
      ctx.strokeStyle = rgba(PALETTE.wire, 0.16 + 0.2 * land + 0.15 * beat);
      ctx.stroke();
    }
    if (since >= 46 && since < 56) {
      const u = (since - 46) / 10;
      ctx.beginPath();
      ctx.arc(micX, micY, micR + u * 40, 0, 2 * Math.PI);
      ctx.lineWidth = 2;
      ctx.strokeStyle = rgba(PALETTE.ember, 0.42 * (1 - u));
      ctx.stroke();
    }
    ctx.strokeStyle = rgba(PALETTE.paper, 0.5 + 0.25 * land);
    ctx.lineWidth = 2.5;
    roundedRect(ctx, micX - 8, micY - 17, 16, 24, 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(micX, micY + 6);
    ctx.lineTo(micX, micY + 12);
    ctx.moveTo(micX - 10, micY + 15);
    ctx.lineTo(micX + 10, micY + 15);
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
    // Once the card is leaving, its copy is gone: the plane dims into the dark, no re-typed text
    // is left to smear as the camera pulls away (A22).
    if (since >= LEAVE) {
      texture.needsUpdate = true;
      return;
    }

    if (!lifted) {
      // First beat: the question types into the bar; the ember caret rides the last glyph.
      const text = QUESTION.slice(0, qGlyphs);
      let barTextSize = BUBBLE.text;
      ctx.font = `${barTextSize}px "Film Latin"`;
      const barInner = barRight - barLeft - BAR.pad - 58;
      while (ctx.measureText(text).width > barInner && barTextSize > 24) {
        barTextSize -= 2;
        ctx.font = `${barTextSize}px "Film Latin"`;
      }
      const textW = ctx.measureText(text).width;
      // The voice pass: three rings leave the insertion point and run out through the field while
      // the question is spoken, clipped to the bar so they read as the field's own breath (A62).
      if (voice > 0.02 && qGlyphs > 0) {
        for (let k = 0; k < 3; k++) {
          const age = since - Q_START - k * 4;
          if (age < 0) continue;
          const u = (age % 14) / 14;
          ctx.beginPath();
          ctx.arc(micX, micY, 8 + u * 118, 0, 2 * Math.PI);
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = `hsla(${(since * 9 + k * 52) % 360}, 90%, 68%, ${0.26 * (1 - u) * voice})`;
          ctx.stroke();
        }
      }
      let cursor = barCanvasX + BAR.pad;
      for (let i = 0; i < text.length; i++) {
        ctx.fillStyle = rgba(PALETTE.paper, glyphAlpha(Q_START + i * Q_EVERY));
        ctx.fillText(text[i], cursor, barCanvasY);
        cursor += ctx.measureText(text[i]).width;
      }
      // The voice's own meter: nine thin bars over the insertion point, breathing with the pass (A62).
      if (voice > 0.02 && qGlyphs > 0) {
        const baseY = barCanvasY - BAR.h / 2 - 26;
        for (let i = 0; i < 9; i++) {
          const d = i - 4;
          const amp =
            (1 - Math.abs(d) / 5) *
            (8 + 20 * (0.5 + 0.5 * Math.sin(since * 0.55 + i * 1.1))) *
            voice;
          ctx.fillStyle = `hsla(${(since * 12 + i * 24) % 360}, 92%, 72%, ${0.75 * voice})`;
          ctx.fillRect(micX + d * 9 - 2, baseY - amp, 4, amp * 2);
        }
      }
      if (qGlyphs > 0 && since < CARET_FROM) {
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
      ctx.fillStyle = rgba(PALETTE.paper, SETTLE_TO);
      ctx.fillText(qText, bubbleX + BUBBLE.pad, BUBBLE.top + bubbleH / 2);

      // Second beat: the reply types beside the round avatar dot, left-aligned under the bubble.
      const rText = REPLY_TEXT.slice(0, rGlyphs);
      ctx.font = `${REPLY.text}px "Film Latin"`;
      const rWidth = PANEL.w - BAR.inset * 2 - REPLY.dot * 2 - REPLY.gap;
      const lines = wrapGlyphs(ctx, rText, rWidth);
      const avatarX = BAR.inset + REPLY.dot;
      const avatarY = REPLY.top + REPLY.line / 2;
      if (rGlyphs > 0) {
        ctx.beginPath();
        ctx.arc(avatarX, avatarY, REPLY.dot, 0, 2 * Math.PI);
        ctx.fillStyle = PALETTE.paper;
        ctx.fill();
      }

      const textX = avatarX + REPLY.dot + REPLY.gap;
      // The emphasis: a low wash under the run of glyphs that make the last words, laid before the
      // type so the red letters sit on their own light and not on the glass alone (A65).
      const rows = lines.map((line) => {
        let x = textX;
        const cells = line.map((gi) => {
          const w = ctx.measureText(rText[gi]).width;
          const cell = { gi, x, w };
          x += w;
          return cell;
        });
        return { y: REPLY.top + lines.indexOf(line) * REPLY.line + REPLY.line / 2, cells };
      });
      if (rGlyphs > REPLY_EMBER_AT) {
        ctx.fillStyle = rgba(PALETTE.ember, 0.05 + 0.04 * beat);
        for (const row of rows) {
          let run = null;
          for (const cell of row.cells) {
            const hot = cell.gi >= REPLY_EMBER_AT;
            if (hot && !run) run = { x: cell.x, w: 0 };
            if (run && hot) run.w = cell.x + cell.w - run.x;
            if (run && !hot) {
              roundedRect(
                ctx,
                run.x - 6,
                row.y - REPLY.line / 2 + 8,
                run.w + 12,
                REPLY.line - 16,
                8,
              );
              ctx.fill();
              run = null;
            }
          }
          if (run) {
            roundedRect(ctx, run.x - 6, row.y - REPLY.line / 2 + 8, run.w + 12, REPLY.line - 16, 8);
            ctx.fill();
          }
        }
      }
      rows.forEach((row) => {
        for (const cell of row.cells) {
          const hot = cell.gi >= REPLY_EMBER_AT;
          ctx.fillStyle = hot
            ? rgba(PALETTE.ember, Math.min(1, glyphAlpha(R_START + cell.gi * R_EVERY) * 1.18))
            : rgba(PALETTE.paper, glyphAlpha(R_START + cell.gi * R_EVERY));
          ctx.fillText(rText[cell.gi], cell.x, row.y);
          if (hot && beat > 0.01) {
            ctx.fillStyle = rgba(PALETTE.core, 0.38 * beat);
            ctx.fillText(rText[cell.gi], cell.x, row.y);
          }
        }
      });
      // The reply caret follows the last glyph of the last lined row.
      if (rGlyphs > 0 && rGlyphs < REPLY_TEXT.length) {
        const last = lines[lines.length - 1].map((gi) => rText[gi]).join("");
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
    // instead of waiting at the off-frame station. At the leave its copy clears and the plane dims
    // where it stands over LEAVE_FOR frames, so the camera takes it out (A22).
    const leave = within(between(since, LEAVE, LEAVE + LEAVE_FOR));
    const born = within(between(since, 0, RAMP_FOR));

    const qGlyphs = clamp(Math.floor((since - Q_START) / Q_EVERY) + 1, 0, QUESTION.length);
    const lifted = since >= LIFT_START;
    const rGlyphs = lifted
      ? clamp(Math.floor((since - R_START) / R_EVERY) + 1, 0, REPLY_TEXT.length)
      : 0;

    body.visible = since > WIN.start && since < WIN.end;
    if (!body.visible) return;
    body.scale.setScalar(1);
    // The card turns two and a half degrees and rises three px across its whole stay: the plane is read
    // from slightly off its normal and its lit left edge comes forward, never a wobble (A19, A20).
    const turn = within(clamp(since / LEAVE));
    body.rotation.y = ((2.5 * Math.PI) / 180) * turn;
    body.position.set(0, px(3 * turn), 0);
    if (ride) body.position.add(ride.clone().applyQuaternion(object.quaternion.clone().invert()));
    mesh.material.opacity = (0.85 + 0.15 * born) * (1 - leave);

    // The send ring opens with the question's own lift frame, grows RING_FROM → RING_TO over its
    // three frames, and is put away after them; it carries no capability copy (A52, A25).
    ring.clear();
    const ringAge = since - LIFT_START;
    if (ringAge >= 0 && ringAge < RING_FOR) {
      const u = ringAge / RING_FOR;
      ring.put(
        0,
        SEND,
        // The row states the hoop across; the sprite's width is half of it (A52).
        (RING_FROM + (RING_TO - RING_FROM) * u) / 2,
        RING_ALPHA,
        EMBER,
        HOOP,
      );
    }
    ring.sync();

    object.glyphs = qGlyphs;
    object.text = QUESTION.slice(0, qGlyphs);
    object.reply = REPLY_TEXT.slice(0, rGlyphs);
    draw(qGlyphs, rGlyphs, lifted, since);
  }

  // Start hidden before the first seek, mirroring the other self-gated devices.
  play(-100);

  // The placement anchor is the panel's middle, parked PARK_ABOVE above the station head; the dock
  // point the film records is the caret in the input field's left end.
  const park = new THREE.Vector3(0, px(-PARK_ABOVE), 0);
  const caret = new THREE.Vector3(px(CARET[0]), px(CARET[1]), px(CARET[2]));
  return { object, park, caret, play, question: QUESTION };
}
