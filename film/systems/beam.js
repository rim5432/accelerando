// What the beam adds to the head, each a function of the instant: its light — a burst node opens on
// the head's flicker and its boom — the shockwave of that boom, and the trail the head leaves through
// a dash. The head itself is the world's; these are drawn at its projected place (stage2/C34). The
// arrival is the row's own (systems/change.js).
import { FILM, NODES, frameOf, nodeAtFrame } from "/film/timing.js";
import { changeAt } from "/film/systems/change.js";
import { journeyAt } from "./journey.js";

const FLICKER = [0.12, 1.3, 0.25, 2.2, 1.5, 1]; // of the head's light, a frame each, from the burst's window
const BOOM = 2; // frames after the window opens that the shockwave leaves the head
const RINGS = 12; // the shockwave's band
const SPEED = [250, 500]; // px a frame, the band's back to its front
const LIFE = 4; // frames a ring is drawn for
const REACH = 1150; // px: past the frame's corner, a ring is let go
const TRAIL = 0.2; // s of the head's path the trail covers
const SAMPLES = 10;
const WAKE = 6; // frames the trail takes to fade once the head has stopped

export function makeBeam(rig) {
  const burst = NODES.find((node) => node.camera?.burst);

  // The head's light as a multiple of its own.
  function lightAt(t) {
    if (!burst) return 1;
    const x = t * FILM.fps - burst.f0;
    if (x < 0 || x >= FLICKER.length - 1) return 1;
    const low = Math.floor(x);
    return FLICKER[low] + (FLICKER[low + 1] - FLICKER[low]) * (x - low);
  }

  // The shockwave: its rings leave the head at once, the front fastest, so the band opens as it
  // goes, and it stays where it was emitted while the camera travels on.
  function burstAt(t) {
    if (!burst) return null;
    const age = t * FILM.fps - burst.f0 - BOOM;
    if (age < 0 || age > LIFE) return null;
    const rings = Array.from({ length: RINGS }, (_, i) => i / (RINGS - 1))
      .map((k) => ({
        radius: 40 + (SPEED[0] + (SPEED[1] - SPEED[0]) * k) * age,
        alpha: 0.75 * (1 - age / LIFE) * (0.45 + 0.55 * k),
      }))
      .filter((ring) => ring.radius < REACH);
    return { origin: rig.headAt((burst.f0 + BOOM) / FILM.fps), rings };
  }

  // The stretch of the curve the head has covered in the last TRAIL seconds, oldest first, and how
  // much of it is still lit. The stretch is of the world — the camera follows the head, so the
  // head's own places on the film would fold into one — and the caller projects them as it stands.
  function trailAt(t) {
    const node = nodeAtFrame(frameOf(t));
    const since = changeAt(node, t).since; // frames since the arrival, negative through the dash
    const fade = since < 0 ? 1 : Math.max(0, 1 - since / WAKE);
    if (!fade) return null;
    const points = Array.from({ length: SAMPLES + 1 }, (_, k) => {
      const at = t - TRAIL * (1 - k / SAMPLES);
      return rig.curve.pointAt(journeyAt(at).s);
    });
    return { points, fade };
  }

  return { burst, lightAt, burstAt, trailAt };
}
