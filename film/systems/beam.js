// What the beam adds to the head, each a function of the instant: its light — a burst node opens on
// the head's blink and its boom — the shockwave of that boom, and the trail the head leaves through
// a dash, a comet while the dash lasts: a band about the line and the sparks off it. The head itself
// is the world's; these are drawn at its projected place (stage2/C34, C43).
// The arrival is the row's own (systems/change.js).
import { FILM, NODES, frameOf, nodeAtFrame } from "/film/timing.js";
import { changeAt } from "/film/systems/change.js";
import { NOTES } from "/film/notes.js";
import { journeyAt } from "./journey.js";

const FLICKER = [0.3, 1.5, 5.4, 3.8, 2.4, 1.4, 1]; // of the head's light, a frame each, from the burst's window: a blink, a flare, its afterlight
const BOOM = 2; // frames after the window opens that the shockwave leaves the head
const RINGS = 30; // the shockwave's band, its back at BAND of its front
const BAND = 0.88;
const LEAN = (14 * Math.PI) / 180; // of the ellipse's long axis from the picture's upright: a shockwave, not a coil
const LIFE = 3; // frames the band is drawn for: long enough to cross the frame at a stand on the head
const SPEED = [0.78, 0.4, 1.35]; // world units: the front's radius is the first, plus the second times the age in frames to the third
const YAW = (42 * Math.PI) / 180; // the rings are turned from the camera by this: seen as an ellipse three-quarters wide
const TRAIL = 0.2; // s of the head's path the trail covers
const SAMPLES = 10;
const WAKE = 55; // frames the trail takes to cool once the head has stopped: the line stands behind the head while the device is read, as the reference keeps it
const BAND_REST = 8; // frames after the strike that the band about the line takes to fold into it: the band is the motion, the line the light's wake
const SPARKS = 56;
const SPARK = { life: [4, 9], off: [4, 30], size: [2.5, 5] }; // a spark's frames alive, its reach off the line in px of the film, its px

export function makeBeam(rig) {
  const burst = NODES.find((node) => node.camera?.burst);

  // The comet's sparks, laid out once from a seed: each is dropped where the head is and scatters
  // off one side of the line. Its age turns over on the frame clock, so a frame drawn alone finds
  // every spark where a run would (stage0/K2).
  let seed = 1950;
  const chance = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const between = ([from, to]) => from + chance() * (to - from);
  const sparks = Array.from({ length: SPARKS }, () => ({
    life: between(SPARK.life),
    phase: chance() * SPARK.life[1],
    side: chance() < 0.5 ? -1 : 1,
    off: between(SPARK.off),
    size: between(SPARK.size),
  }));

  // The head's light as a multiple of its own — and, on a note's beat, a little beyond it
  // (stage2/C94): the words take the head's ring, and the head takes the words', so the line and
  // the dot ring together rather than one borrowing the other's light.
  const RING = 9; // frames the answer lasts, the same span hud.js gives the note's glow
  function noteLight(t) {
    const frame = frameOf(t);
    const node = nodeAtFrame(frame);
    const note = NOTES[node.id];
    if (!note) return 0;
    // The words' landing alone: the arrival already draws the head white through its own burst, and
    // answering it again puts a second flare on the crash (C110).
    const beat = note.from + (note.in ?? 4);
    const age = frame - beat;
    return age >= 0 && age < RING ? 0.45 * (1 - age / RING) : 0;
  }
  function lightAt(t) {
    const own = ownLight(t);
    return own * (1 + noteLight(t));
  }
  function ownLight(t) {
    if (!burst) return 1;
    const x = t * FILM.fps - burst.f0;
    if (x < 0 || x >= FLICKER.length - 1) return 1;
    const low = Math.floor(x);
    return FLICKER[low] + (FLICKER[low + 1] - FLICKER[low]) * (x - low);
  }

  // The shockwave: a ring upright in the picture of the boom, turned YAW from the camera, so it is
  // seen as an ellipse three-quarters wide. Its rings are a thin annulus at the front, the ones behind
  // the front within an eighth of it — a wire brush's edge, not rings across the whole disc — and the
  // front leaves the head already at the frame's size, faster each frame; it stays where it was
  // emitted while the camera travels on, and the caller projects it as it stands.
  function burstAt(t) {
    if (!burst) return null;
    const age = t * FILM.fps - burst.f0 - BOOM;
    if (age < 0 || age > LIFE) return null;
    const at = (burst.f0 + BOOM) / FILM.fps;
    const origin = rig.headAt(at);
    const pose = rig.poseAt(at);
    const sight = pose.position.clone().sub(origin).normalize();
    const across = pose.up.clone().cross(sight).normalize();
    const depth = sight.multiplyScalar(Math.sin(YAW)).addScaledVector(across, Math.cos(YAW));
    const radius = SPEED[0] + SPEED[1] * age ** SPEED[2];
    const rings = Array.from({ length: RINGS }, (_, i) => i / (RINGS - 1)).map((k) => ({
      scale: 1 - (1 - BAND) * k, // a thin annulus at the front, not rings across the whole disc: a shockwave at its own edge
      alpha: 0.78 * (0.45 + 0.55 * k) * (1 - 0.45 * (age / LIFE)), // and thins as it leaves
    }));
    // The flash at the head for the first frames, and the spokes the front throws as it leaves: a
    // shockwave is read by its burst of light and the lines it drags, not by the ring alone.
    const flash = Math.max(0, 1 - age / 1.6);
    const spokes = Array.from({ length: 22 }, (_, i) => ({
      angle: (i / 22) * 2 * Math.PI + (i % 2 ? 0.045 : 0),
      length: 0.24 + 0.34 * (((i * 7) % 13) / 12),
      alpha: 0.3 * (1 - 0.55 * (age / LIFE)),
    }));
    const turn = [
      pose.up.clone().multiplyScalar(Math.cos(LEAN)).addScaledVector(depth, Math.sin(LEAN)),
      depth.multiplyScalar(Math.cos(LEAN)).addScaledVector(pose.up, -Math.sin(LEAN)),
    ];
    return { origin, up: turn[0], depth: turn[1], radius, rings, age, flash, spokes };
  }

  // The stretch of the curve the head has covered in the last TRAIL seconds, oldest first, and how
  // much of it is still lit. Through a dash that stretch is live: the camera follows the head, so the
  // head's own places on the film would fold into one, and the stretch is of the world, projected as
  // it stands. Once the head has struck, the same stretch is frozen where it lay and cools there —
  // a light's wake still standing behind the head while the board is read.
  function trailAt(t) {
    const node = nodeAtFrame(frameOf(t));
    const since = changeAt(node, t).since; // frames since the arrival, negative through the dash
    const fade = since < 0 ? 1 : Math.max(0, 1 - since / WAKE);
    if (!fade) return null;
    const head = since < 0 ? t : t - since / FILM.fps; // the arrival, where the tail stops moving
    const points = Array.from({ length: SAMPLES + 1 }, (_, k) => {
      const at = head - TRAIL * (1 - k / SAMPLES);
      return rig.curve.pointAt(journeyAt(at).s);
    });
    return { points, fade, live: since < 0 ? 1 : Math.max(0, 1 - since / BAND_REST) };
  }

  // The comet's dust through a dash: a spark is born where the head is and stays there, as the
  // trail's own points do, so it streams back with the world; those born before the strike finish
  // their flight over it. A spark born where the head stands is dropped by the caller, which sees
  // the head's places on the film.
  function sparksAt(t) {
    const x = t * FILM.fps;
    const since = changeAt(nodeAtFrame(frameOf(t)), t).since;
    if (since > SPARK.life[1]) return [];
    return sparks.flatMap(({ life, phase, side, off, size }) => {
      const age = (x + phase) % life;
      if (age < since) return [];
      const born = t - age / FILM.fps;
      return [
        {
          at: rig.curve.pointAt(journeyAt(born).s),
          ahead: rig.curve.pointAt(journeyAt(born + 0.5 / FILM.fps).s),
          off: side * off * (1 - (1 - age / life) ** 2),
          size,
          left: 1 - age / life,
        },
      ];
    });
  }

  // The shock of an arrival: a small band leaves the head where it strikes the device, and is gone in
  // three frames.
  const IMPACT = { rings: 8, speed: 170, life: 3, from: 30 }; // px a frame; frames; px at its birth
  function impactAt(t) {
    const node = nodeAtFrame(frameOf(t));
    const age = t * FILM.fps - node.change?.arrive;
    if (age < 0 || age > IMPACT.life) return null;
    return {
      rings: Array.from({ length: IMPACT.rings }, (_, i) => i / (IMPACT.rings - 1)).map((k) => ({
        radius: IMPACT.from + IMPACT.speed * (0.55 + 0.45 * k) * age,
        alpha: 0.9 * (1 - age / IMPACT.life) * (0.4 + 0.6 * k),
      })),
    };
  }

  return { lightAt, noteLight, ownLight, burstAt, impactAt, trailAt, sparksAt };
}
