// The look's materials (frame.md · Light and Materials). A lit solid is shaded in the camera's frame,
// so the key from above-left and the fill, a third of it, from the right hold through every camera
// move; a face is one tone, and a solid's albedo is a palette token. The head's glow spills onto the
// surface nearest it, inside about 40 px. A drawn line that is not the beam is `wire`.
import { PALETTE } from "./tokens.js";

const KEY = "vec3(-0.447, 0.744, 0.496)";
const FILL = "vec3(0.937, 0.141, 0.328)";
const SPILL_PX = 40;

export function makeMaterials(THREE) {
  const head = { value: new THREE.Vector3() };
  // The head's own light beside its place: the spill's near term scales with it, capped at the
  // level the fixed term already holds (stage2/C131 · sys-01). Default 1 keeps the fixed spill
  // where the slice's two slots do not gate it.
  const headLight = { value: 1 };
  const solids = new Map();
  // A solid's albedo is a palette token, or a colour mixed from tokens where a design page names the mix.
  // A solid may also name how much of the key it *catches*: `gloss` is a tight lobe of the key's own
  // light on it — a turned or polished thing holding a highlight — and `rim` the grazing light on its
  // edge, which is what a body is read by when its face is one tone. Both are off unless a device asks
  // for them (stage2/C111: the chessboard's pieces are matter, not diagrams).
  const solid = (tone, { gloss = 0, rim = 0 } = {}) => {
    const key = `${typeof tone === "string" ? tone : tone.getHexString()}|${gloss}|${rim}`;
    if (!solids.has(key)) {
      solids.set(
        key,
        new THREE.ShaderMaterial({
          uniforms: {
            head,
            headLight,
            albedo: { value: new THREE.Color(typeof tone === "string" ? PALETTE[tone] : tone) },
            ember: { value: new THREE.Color(PALETTE.ember) },
            gloss: { value: gloss },
            rim: { value: rim },
          },
          vertexShader: `
            varying vec3 vNormal;
            varying vec3 vView;
            void main() {
              vNormal = normalMatrix * normal;
              vec4 view = modelViewMatrix * vec4(position, 1.0);
              vView = view.xyz;
              gl_Position = projectionMatrix * view;
            }`,
          fragmentShader: `
            uniform vec3 head;
            uniform float headLight;
            uniform vec3 albedo;
            uniform vec3 ember;
            uniform float gloss;
            uniform float rim;
            varying vec3 vNormal;
            varying vec3 vView;
            void main() {
              vec3 n = normalize(vNormal);
              vec3 eye = normalize(-vView);
              float tone = 0.12 + max(dot(n, ${KEY}), 0.0) + max(dot(n, ${FILL}), 0.0) / 3.0;
              // 40 px of the frame's height, at this fragment's depth: 2 · tan(19°) of it is in view.
              float radius = ${SPILL_PX}.0 / 1920.0 * 0.6886 * -vView.z;
              float near = 1.0 - smoothstep(0.0, radius, distance(vView, head));
              // The pool reads the head's own light, not a fixed ember wash (sys-01); capped at the
              // fixed term's level, so a full-light pool is what the old spill held.
              float pool = near * clamp(headLight, 0.0, 1.0);
              // Before the additive ember, the pooled fragment takes one warm step in its own albedo:
              // the red lifts and the blue drops a little, green holds — a surface lit by the head,
              // not red paint laid over it (sys-14). Darker-leaning, no bright wash.
              vec3 warmed = albedo * vec3(1.0 + 0.12 * pool, 1.0, 1.0 - 0.10 * pool);
              // The key's own light, caught in a tight lobe where the half-angle between it and the eye
              // stands off the surface — the highlight of a thing with a finish — over a broad sheen of
              // the same light, which is what a turned body shows across its round.
              float caught = max(dot(n, normalize(${KEY} + eye)), 0.0);
              float lobe = gloss * (0.35 * pow(caught, 6.0) + 0.65 * pow(caught, 34.0));
              // And the grazing light along the edge, the surface turning away: a body reads as one.
              float edge = rim * pow(1.0 - max(dot(n, eye), 0.0), 3.0);
              gl_FragColor = vec4(warmed * tone + ember * pool + vec3(lobe) + warmed * edge, 1.0);
              #include <colorspace_fragment>
            }`,
        }),
      );
    }
    return solids.get(key);
  };
  const line = (opacity = 1) =>
    new THREE.LineBasicMaterial({ color: PALETTE.wire, transparent: opacity < 1, opacity });
  return { solid, line, head, headLight };
}
