// The look's materials (frame.md · Light; Materials). The law itself is the chunk in systems/lit.js:
// the key fixed in the world — a highlight slides where the camera travels or rolls — the fill a third
// of it from the right, and the head's spill onto the surface nearest it, inside about 40 px. A face is
// one tone, and a solid's albedo is a palette token. A drawn line that is not the beam is `wire`.
import { PALETTE } from "./tokens.js";
import { CHUNK } from "./lit.js";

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
  // edge, which is what a body is read by when its face is one tone. Both are off unless a device asks.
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
            ${CHUNK}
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
              float tone = litTone(n);
              // The pool reads the head's own light, not a fixed ember wash (sys-01); capped at the
              // fixed term's level, so a full-light pool is what the old spill held.
              float pool = litPool(vView, head, headLight);
              // Before the additive ember, the pooled fragment takes one warm step in its own albedo:
              // the red lifts and the blue drops a little, green holds — a surface lit by the head,
              // not red paint laid over it (sys-14). Darker-leaning, no bright wash.
              vec3 warmed = albedo * vec3(1.0 + 0.12 * pool, 1.0, 1.0 - 0.10 * pool);
              float lobe = litGloss(n, eye, gloss);
              float edge = litRim(n, eye, rim);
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
