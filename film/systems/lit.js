// The lit law, one chunk (stage8/K9, stage8/A23): the key, the fill, the terminator, the gloss, the rim and
// the spill of the head's light stand here, and every lit shader reads them from here — no device
// keeps a key, a fill or a tone law of its own, and the film has one sun, this key.
// The key is the world direction that reads, at the rig's standard stand (azimuth 16°, elevation 9° in
// the world's own axes, systems/camera.js), as the look's camera-frame key vec3(-0.447, 0.744, 0.496):
// KEY_WORLD = R·KEY there, renormalized — so the pure stand reads as it does, and the highlight slides
// only where the camera travels or rolls.

// The world key as the film's one sun, x the curve's run, y its rise, z toward the viewer. The one
// line the look's mind is changed on: the chunk's GLSL const below is built from it.
export const KEY_WORLD = [-0.5434, 0.7939, 0.2729];

// The key in the local frame of a mount the world reaches by a turn of `turn` about Y: the form the
// terrain's bakes and bindings read, which a fixed orientation turns once and no frame again.
export function keyAboutY(turn) {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const [x, y, z] = KEY_WORLD;
  return [x * c - z * s, y, x * s + z * c];
}

// The law in GLSL: consts and the functions every lit shader calls. `viewMatrix` is three.js's own
// uniform in both shader stages, so litKey() turns the world key into the camera's frame itself — no
// per-frame write, no edit of the mount.
export const CHUNK = /* glsl */ `
  const vec3 KEY = vec3(${KEY_WORLD.map((v) => v.toFixed(4)).join(", ")}); // the film's one sun, fixed in the world (KEY_WORLD above)
  const vec3 LIT_FILL = vec3(0.937, 0.141, 0.328); // the fill, from the right; litSun weighs it a third of the key
  const float LIT_SPILL_PX = 40.0;
  vec3 litKey() {
    return mat3(viewMatrix) * KEY;
  }
  // The lit share of a face: the key, and the fill a third of it.
  float litSun(vec3 n) {
    return max(dot(n, litKey()), 0.0) + max(dot(n, LIT_FILL), 0.0) / 3.0;
  }
  // The tone: the ambient floor under the lit share.
  float litTone(vec3 n) {
    return 0.12 + litSun(n);
  }
  // The key's own light, caught in a tight lobe over a broad sheen of it: a turned or polished
  // thing's highlight. n and eye are view vectors, so the half-vector takes the key from litKey(),
  // in their frame — not KEY, which is the world's.
  float litGloss(vec3 n, vec3 eye, float gloss) {
    float caught = max(dot(n, normalize(litKey() + eye)), 0.0);
    return gloss * (0.35 * pow(caught, 6.0) + 0.65 * pow(caught, 34.0));
  }
  // The grazing light along the edge, the surface turning away.
  float litRim(vec3 n, vec3 eye, float rim) {
    return rim * pow(1.0 - max(dot(n, eye), 0.0), 3.0);
  }
  // The head's spill: its reach 40 px of the frame's height at this fragment's depth, 2·tan(19°) of
  // which is in view, capped at the level the head's own light carries.
  float litPool(vec3 view, vec3 head, float headLight) {
    float radius = LIT_SPILL_PX / 1920.0 * 0.6886 * -view.z;
    float near = 1.0 - smoothstep(0.0, radius, distance(view, head));
    return near * clamp(headLight, 0.0, 1.0);
  }
  // The terminator: the day side a face takes from a sun, and nothing past it.
  float litDay(vec3 n, vec3 sun) {
    return max(dot(n, sun), 0.0);
  }
`;
