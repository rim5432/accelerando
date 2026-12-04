// The HUD's three fields (stage2/K6, K11): the year, the title and the subtitle, each a still of
// what its window's strings have done by an instant. Every value is a function of the instant
// (stage2/A10).
import { CHANGE, FILM, HUD_EXIT, frameOf, gateAtFrame, nodeAtFrame } from "/film/timing.js";
import { STEPS, changeAt } from "/film/systems/change.js";
import { NOTES } from "/film/notes.js";

const ROWS = "01234567890"; // a reel's strip: the ten digits, and nought again for the carry
const smooth = (p) => p * p * (3 - 2 * p);
const clamp = (v) => Math.min(Math.max(v, 0), 1);
const digitsOf = (text) => Number(text.replace(/\D/g, ""));
const shapeOf = (text) => text.replace(/\d/g, "#");

// The note's answer lasts nine frames, matching beam.js's ring (stage2/A9).
const RING = 9;

// The note's answer to the head, at a frame: 1 on the beat, easing to 0 across RING frames. The
// beats are the strike, and the words' own landing — not their first fading frame but the one they
// are fully in on, so the ring leaves words already spoken.
function noteRing(note, node, at) {
  const beats = [note.from + (note.in ?? 4), node.change?.arrive].filter(
    (frame) => frame !== undefined,
  );
  const ages = beats.map((frame) => at - frame).filter((age) => age >= 0 && age < RING);
  if (!ages.length) return { glow: 0, age: null };
  const age = Math.min(...ages);
  return { glow: 1 - age / RING, age };
}
const endOf = (node) => node.dateTo ?? node.date; // the date a window leaves the year on
const EXIT_HALF = Math.round((HUD_EXIT.f1 - HUD_EXIT.f0) / 2); // frames the lines take of the HUD's exit

// The credit's two lines are typed, a glyph a frame from the old copy's clear, the second after the
// first (stage 6 · T3.2): `shown` counts a line's glyphs, as a decoding title's does.
function typedLines(node, frame) {
  let from = (node.change ? node.change.clearEnd : node.f0 + CHANGE.clearFor) - 1;
  return (node.lines ?? []).map((text, i) => {
    if (i) from += [...node.lines[i - 1]].length;
    return {
      key: String(i),
      text,
      opacity: 1,
      shown: Math.min(Math.max(frame - from, 0), [...text].length),
    };
  });
}

// A number's reels, the most significant first, each at its place in digit-steps: a reel turns only
// while the reel below it is in its last step.
function places(value, count) {
  const out = [];
  let below = ((value % 10) + 10) % 10;
  for (let k = 0; k < count; k++) {
    out.unshift((Math.floor(value / 10 ** k) % 10) + Math.max(0, below - 9));
    below = out[0];
  }
  return out;
}

// What the year shows at a frame: held; or rolled to the date its claim types or rolls it to, across
// its window; or, at the standard change, rolled from the date before it where the two are one shape,
// and where they are not — a year against a month — the old one leaving with the old copy and the new
// one coming in after it, so no frame pairs a year with the title before it (stage4/C74).
//
// A claim dated over days (`dateTo` with `dateTill`) rolls its day reel to the frame it names and holds there: the
// count lands on its own event, not on the window's last frame.
// A slot may book a display date sequence (`dateSegments`: absolute frame → month), when the
// reference's card swaps month inside one window. The active segment is the last one due by the
// frame; the reel rolls from the segment before it where the two shapes match. One slot carries it.
function segmentOf(node, frame) {
  if (!node.dateSegments?.length) return null;
  let cur = node.dateSegments[0];
  let prev = null;
  for (const seg of node.dateSegments) {
    if (frame >= seg.f) {
      prev = cur;
      cur = seg;
    } else break;
  }
  return { cur, prev };
}
function dateLines(node, before, frame, step) {
  if (!node.date) return [];
  const opacity = node.dateAt === null ? 1 : clamp((frame - node.dateAt + 1) / STEPS.showFor);
  const first = node.dateAt ?? node.f0;
  const seg = segmentOf(node, frame);
  if (seg) {
    const from =
      seg.prev && shapeOf(seg.prev.date) === shapeOf(seg.cur.date)
        ? digitsOf(seg.prev.date)
        : undefined;
    return [{ key: "date", text: seg.cur.date, from, roll: 1, opacity }];
  }
  if (node.dateTo && shapeOf(node.dateTo) === shapeOf(node.date))
    return [
      {
        key: "date",
        text: node.dateTo,
        from: digitsOf(node.date),
        roll: clamp((frame - first) / ((node.dateTill ?? node.f1 - 1) - first)),
        opacity,
      },
    ];
  if (node.change && before && shapeOf(endOf(before)) === shapeOf(node.date))
    return [
      { key: "date", text: node.date, from: digitsOf(endOf(before)), roll: step.roll, opacity },
    ];
  if (!node.change || !before) return [{ key: "date", text: node.date, opacity }];
  const { clearEnd } = node.change;
  if (frame >= clearEnd)
    return [
      {
        key: "date",
        text: node.date,
        opacity: clamp((frame - clearEnd + 1) / STEPS.showFor),
      },
    ];
  return endOf(before) ? [{ key: "old", text: endOf(before), opacity: 1 - step.clear }] : [];
}

// The HUD at an instant, as data: each field's lines — a string held; a title part-way through its
// decode (`shown` counts its glyphs); or a date's reels, from the number `from` to its own by `roll`.
// A line's key names its place in the field, so it keeps one element while it is there.
export function hudAt(t) {
  const frame = frameOf(t);
  // The HUD's exit shows what the window before it showed, leaving over the exit's frames.
  const at = frame >= HUD_EXIT.f0 && frame < HUD_EXIT.f1 ? HUD_EXIT.f0 - 1 : frame;
  const node = nodeAtFrame(at);
  const before = at > 0 ? nodeAtFrame(node.f0 - 1) : null;
  const step = changeAt(node, at / FILM.fps);
  const held = (key, text, opacity) => (text ? [{ key, text, opacity }] : []);
  return {
    date: node.dateAt === null || at >= node.dateAt ? dateLines(node, before, at, step) : [],
    title: [
      ...held("old", before?.title, 1 - step.clear),
      ...held("new", node.title, 1).map((line) => ({ ...line, shown: step.decoded })),
    ],
    sub: [
      ...held("old", before?.sub, 1 - step.clear),
      ...held("new", node.sub, clamp((step.decoded - 1) / STEPS.subFor)),
    ],
    lines: typedLines(node, at),
    // A note is the device's own line (stage2/A8–A9): in and out by opacity across its
    // frames, in the dot's own red, and carrying the head's answering flare. The note's beat is
    // when it is in; in this stage's two notes no strike falls inside the words' window.
    note: (() => {
      const note = NOTES[node.id];
      if (!note) return [];
      // A note that holds a long ramp is eased, so an inscription fades up the way light does and
      // not as a straight line through a switch (stage4/C87); the short notes keep their frames.
      const ramp = (p) => (note.ease ? smooth(p) : p);
      const inAt = ramp(clamp((at - note.from + 1) / (note.in ?? 4)));
      const outAt = ramp(clamp((note.to - at) / (note.out ?? 4)));
      const opacity = inAt * outAt;
      if (!(opacity > 0)) return [];
      const ring = note.flare === false ? { glow: 0 } : noteRing(note, node, at);
      // A note is one line at the subtitle's row; a note with lines is set as a stack, each line
      // carrying its offset in the field the place moves (stage4/C87).
      const lines = note.lines
        ? note.lines.map((text) => ({ text }))
        : [{ text: note.text, parts: note.parts }];
      return lines.map((line, i) => ({
        key: `${i}:${line.text}`,
        text: line.text,
        opacity,
        glow: ring.glow,
        parts: line.parts,
        padTop: note.place ? i * note.place.lead : undefined,
        padRight: note.place?.right,
      }));
    })(),
    notePlace: NOTES[node.id]?.place ?? null,
    opacity: at === frame ? 1 : 1 - (frame - HUD_EXIT.f0 + 1) / (HUD_EXIT.f1 - HUD_EXIT.f0),
    // Through the exit the lines go first and the year last, each over its own share of its frames.
    first: at === frame ? 1 : clamp((HUD_EXIT.f0 + EXIT_HALF - frame) / EXIT_HALF),
    gate: gateAtFrame(frame)?.kind ?? null,
  };
}

const span = (cls, text) => {
  const el = document.createElement("span");
  el.className = cls;
  if (text != null) el.textContent = text;
  return el;
};

// A line's kind, by what it carries: a title part-way through its decode (`shown` counts its
// glyphs), a date's reels (from the number `from` to its own by `roll`), else a string held.
const kind = ({ shown, from }) =>
  shown !== undefined ? "glyphs" : from !== undefined ? "reels" : "text";

// One centred line of a field, built once: its glyphs one to a span, its digits to a reel apiece — a
// window one digit high on a strip of eleven — else its string. A rolling year is not a line the
// layout's checks can read — they would count the strips' hidden digits — so it is marked to be left
// alone; a year held is read like any other.
function build(line) {
  const el = span("line");
  if (line.padTop !== undefined) {
    // The stack of an inscription: the field owns the place, the line owns its step in it (C87).
    el.style.inset = "auto";
    el.style.left = "0";
    el.style.right = "0";
    el.style.top = `${line.padTop}px`;
    el.style.right = `${line.padRight}px`;
  }
  if (kind(line) === "reels") el.setAttribute("data-layout-ignore", "");
  if (kind(line) === "glyphs") for (const glyph of line.text) el.append(span("glyph", glyph));
  else if (kind(line) === "reels")
    for (const char of line.text) {
      if (/\d/.test(char)) {
        const strip = span("strip");
        for (const digit of ROWS) strip.append(span("", digit));
        const reel = span("reel");
        reel.append(strip);
        el.append(reel);
      } else el.append(span("", char));
    }
  else if (line.parts)
    for (const part of line.parts) {
      const piece = span(part.dim ? "part dim" : "part");
      piece.textContent = part.text;
      el.append(piece);
    }
  else el.textContent = line.text;
  return el;
}

// What a line shows at the instant, set whole: its glyphs' opacities, its reels' places, its own
// — and, for a note, the light the head's shock puts in it (stage2/A9).
// A title is not yet a line to read while it decodes, and the layout's checks are told so.
function update(el, { text, from, roll = 1, shown, opacity, glow }) {
  if (shown !== undefined) {
    for (const [i, glyph] of [...el.children].entries())
      glyph.style.opacity = clamp((shown - i) / STEPS.glyphFor);
    el.toggleAttribute("data-layout-ignore", shown < [...text].length - 1 + STEPS.glyphFor);
  } else if (from !== undefined) {
    const value = from + (digitsOf(text) - from) * smooth(roll);
    const reels = places(value, text.replace(/\D/g, "").length);
    for (const strip of el.querySelectorAll(".strip"))
      strip.style.setProperty("--at", reels.shift());
  }
  if (glow !== undefined) {
    // The field wears the light, not the line: the note's colour and its shadow are the field's
    // declarations, so the value has to sit where those resolve.
    el.parentElement?.style.setProperty("--glow", glow.toFixed(3));
    el.style.setProperty("--glow", glow.toFixed(3));
  }
  el.style.opacity = opacity;
}

// The fields as the DOM shows them. A line keeps its element from frame to frame — a title's glyphs are
// built once and come in, a reel's strip once and travels — and every value on it is still the
// instant's alone; a line the instant no longer has is taken away.
export function makeHud(fields) {
  const on = Object.fromEntries(Object.keys(fields).map((name) => [name, new Map()]));
  return (hud) => {
    const of = {
      date: hud.date,
      title: hud.title,
      sub: hud.sub,
      "line-1": hud.lines.slice(0, 1),
      "line-2": hud.lines.slice(1),
      note: hud.note,
    };
    for (const [name, lines] of Object.entries(of)) {
      const wanted = new Map(lines.map((line) => [`${line.key}:${line.text}:${kind(line)}`, line]));
      for (const [key, el] of on[name])
        if (!wanted.has(key)) {
          el.remove();
          on[name].delete(key);
        }
      for (const [key, line] of wanted) {
        if (!on[name].has(key)) {
          on[name].set(key, build(line));
          fields[name].append(on[name].get(key));
        }
        update(on[name].get(key), line);
      }
    }
  };
}
