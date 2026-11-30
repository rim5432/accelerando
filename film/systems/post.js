// The shutter (stage2/T9.1; frame.md · Motion look): the instants a frame is drawn at. The stars and
// the head's glow are segments on their own layers, drawn between the ends of the exposure; the world
// is drawn at every instant of the exposure and averaged. A tier per move, by how far the world slides
// in a frame: nothing in a hold, four samples through a dash, a draw-back or a push, eight in a whip.
// The exposure is the look's (`tokens.js` · `OPEN`). The HUD is never smeared (K6).
import { FILM, frameOf, nodeAtFrame } from "/film/timing.js";
import { paramOf } from "./curve.js";
import { OPEN } from "./tokens.js";

export { OPEN }; // the probes that draw through the shutter import it from here
const MOST = 8;
const TIERS = [8, 120]; // px a frame of the world's slide at the station's depth: under the first, one instant; under the second, four; above, eight
// The exit's smear is the shutter's top tier over its last frames (K8: two to three frames, then
// dark, never a fade): the leave/rise beat's last frames take MOST regardless of the slide.
const EXIT_TAIL = 3;

// The instants of a frame, the last the frame itself, and how many there are. `travel` is a device's
// own slide in px a frame when it moves faster than the world does under a still camera (stage4/C39);
// the head's own travel in a hold is read from the rig. `radius` is the depth law's blur in px for the
// frame (world.html · `dofAt`): its softness is the gather's, not a second smear on the shutter.
export function shutterAt(rig, t, travel = 0, radius = 0) {
  const frame = frameOf(t);
  const node = nodeAtFrame(frame);
  const station = rig.curve.pointAt(paramOf(node));
  const was = rig.projectAt(t - 1 / FILM.fps, station);
  const now = rig.projectAt(t, station);
  const slide = Math.max(
    was.front && now.front ? Math.hypot(now.x - was.x, now.y - was.y) : Infinity,
    travel,
    rig.headSlideAt(t),
  );
  let samples = slide < TIERS[0] ? 1 : slide < TIERS[1] ? 4 : MOST;
  // A blurred frame caps at the middle tier: the gather already carries the softness, and the top
  // smear would compound it (frame.md · Motion look).
  if (radius > 0) samples = Math.min(samples, 4);
  const beats = node?.camera?.beats;
  if (beats && beats.length) {
    const last = beats[beats.length - 1];
    if (frame >= last.f1 - EXIT_TAIL && frame < last.f1) samples = MOST;
  }
  return {
    samples,
    instants: Array.from({ length: samples }, (_, k) =>
      samples === 1 ? t : t - ((OPEN / FILM.fps) * (k + 0.5)) / samples,
    ),
  };
}

// Draws the world at N instants and averages them. Each is rendered whole, with its own depth, into a
// target of its own, and one full-screen pass averages them onto the canvas — so what is behind a
// surface stays behind it in every instant, as an additive draft would not keep it (stage0/L16) — and
// takes the exact sRGB transfer there (stage0/K13). One instant is drawn straight to the canvas.
export function makeShutter(THREE, renderer) {
  // The targets are made here, before the first seek, and never inside one; warm() renders into each
  // and runs the averaging pass once, before the first seek: the pass's first picture is two pixels a
  // code off every later one with the same instants, and a frame sought alone must equal the same
  // frame played in order (stage2/L22).
  const targets = Array.from(
    { length: MOST },
    () =>
      new THREE.WebGLRenderTarget(FILM.width, FILM.height, {
        type: THREE.HalfFloatType,
        samples: 4,
      }),
  );
  const pass = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  // GLSL ES indexes a sampler only by a constant, so the sum is written out a line to an instant.
  const sum = Array.from(
    { length: MOST },
    (_, k) => `${k ? `if (count > ${k}) ` : ""}sum += texture2D(views[${k}], vTex);`,
  ).join("\n        ");
  const material = new THREE.ShaderMaterial({
    uniforms: { views: { value: [] }, count: { value: 1 } },
    vertexShader: `
      varying vec2 vTex;
      void main() {
        vTex = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D views[${MOST}];
      uniform int count;
      varying vec2 vTex;
      void main() {
        vec4 sum = vec4(0.0);
        ${sum}
        vec4 c = sum / float(count);
        // The sum is premultiplied linear, as an antialiased edge is: the transfer is taken on the
        // straight colour, and the edge multiplied back, or it would lift (stage0/effects/shutter.js).
        gl_FragColor = vec4(c.a > 0.0 ? c.rgb / c.a : vec3(0.0), c.a);
        #include <colorspace_fragment>
        gl_FragColor.rgb *= gl_FragColor.a;
      }`,
    depthTest: false,
    depthWrite: false,
  });
  pass.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
  const average = (views, count) => {
    material.uniforms.views.value = views;
    material.uniforms.count.value = count;
    renderer.setRenderTarget(null);
    renderer.render(pass, camera);
  };
  return {
    warm(render) {
      targets.forEach((target) => {
        renderer.setRenderTarget(target);
        render(target);
      });
      average(
        targets.map((target) => target.texture),
        targets.length,
      );
    },
    draw(instants, render) {
      if (instants.length === 1) {
        renderer.setRenderTarget(null);
        render(instants[0], null);
        return;
      }
      instants.forEach((at, k) => {
        renderer.setRenderTarget(targets[k]);
        render(at, targets[k]);
      });
      const last = instants.length - 1;
      average(
        Array.from({ length: MOST }, (_, k) => targets[Math.min(k, last)].texture),
        instants.length,
      );
    },
  };
}
