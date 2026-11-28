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
  const solids = new Map();
  // A solid's albedo is a palette token, or a colour mixed from tokens where a design page names the mix.
  const solid = (tone) => {
    const key = typeof tone === "string" ? tone : tone.getHexString();
    if (!solids.has(key)) {
      solids.set(
        key,
        new THREE.ShaderMaterial({
          uniforms: {
            head,
            albedo: { value: new THREE.Color(typeof tone === "string" ? PALETTE[tone] : tone) },
            ember: { value: new THREE.Color(PALETTE.ember) },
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
            uniform vec3 albedo;
            uniform vec3 ember;
            varying vec3 vNormal;
            varying vec3 vView;
            void main() {
              vec3 n = normalize(vNormal);
              float tone = 0.12 + max(dot(n, ${KEY}), 0.0) + max(dot(n, ${FILL}), 0.0) / 3.0;
              // 40 px of the frame's height, at this fragment's depth: 2 · tan(19°) of it is in view.
              float radius = ${SPILL_PX}.0 / 1920.0 * 0.6886 * -vView.z;
              float near = 1.0 - smoothstep(0.0, radius, distance(vView, head));
              gl_FragColor = vec4(albedo * tone + ember * near, 1.0);
              #include <colorspace_fragment>
            }`,
        }),
      );
    }
    return solids.get(key);
  };
  const line = (opacity = 1) =>
    new THREE.LineBasicMaterial({ color: PALETTE.wire, transparent: opacity < 1, opacity });
  return { solid, line, head };
}
