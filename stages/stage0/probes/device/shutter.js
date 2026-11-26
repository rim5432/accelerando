/**
 * shutter.js — sub-frame accumulation shutter for the 3D canvas.
 *
 * The stack ships no motion blur for WebGL content: its blur copies DOM elements or smears a
 * mover's transform, and a canvas whose content moves under a still transform is never either.
 * A shutter cannot be a CSS filter either: a filter works on one captured still and cannot
 * re-project the camera or re-render the content at sub-frame times. This effect re-renders the
 * scene N times inside one frame, at sub-frame poses, and averages the exposures.
 *
 * Seek contract: the frame is a pure function of (t, N). Nothing is kept from the previous
 * frame; every call starts from a cleared accumulation target and poses the scene itself through
 * the injected `pose(time)` callback.
 *
 * The scene renders with its authored, opaque materials: occlusion per exposure must be correct.
 * The addition happens in a dedicated full-screen combine pass — forcing additive blending onto
 * the scene materials would let behind-surfaces show through every front surface, because
 * additive never occludes.
 *
 * The THREE namespace is injected by the caller so this module has no three import of its own:
 * the same file is copied byte-identical into a probe folder, where the three vendor files sit
 * beside it.
 */

/**
 * @param {object} THREE  three.js namespace (vendored 0.187.0).
 * @param {object} opts
 * @param {THREE.WebGLRenderer} opts.renderer
 * @param {THREE.Scene} opts.scene
 * @param {THREE.PerspectiveCamera} opts.camera
 * @param {(time: number) => void} opts.pose  Pose camera and all content at absolute time.
 * @param {number} [opts.fps=30]  Film frame rate, frames per second.
 * @param {number} [opts.shutterOpen=0.43]  Shutter opening, in frames (0.43 of one frame).
 */
export function createShutter(
  THREE,
  { renderer, scene, camera, pose, fps = 30, shutterOpen = 0.43 },
) {
  let samples = 0;
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());

  // Half-float so summed exposures keep headroom; an 8-bit target would band and clamp once a
  // few samples add up. The sample target owns a depth buffer; the two accumulation targets do
  // not — they hold colour only.
  const sampleTarget = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    depthBuffer: true,
    stencilBuffer: false,
  });
  const accA = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
  });
  const accB = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    depthBuffer: false,
    stencilBuffer: false,
  });
  for (const target of [sampleTarget, accA, accB]) {
    target.texture.minFilter = THREE.LinearFilter;
    target.texture.magFilter = THREE.LinearFilter;
  }

  const quadScene = new THREE.Scene();
  const quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quadScene.add(quad);

  const vertexShader = /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  // Running sum: acc + sample, written to the other accumulation target (ping-pong). No blending
  // on the quad; the addition is explicit in the shader.
  const combineMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tAcc: { value: accA.texture },
      tSample: { value: sampleTarget.texture },
    },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform sampler2D tAcc;
      uniform sampler2D tSample;
      varying vec2 vUv;
      void main() {
        gl_FragColor = texture2D(tAcc, vUv) + texture2D(tSample, vUv);
      }
    `,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });

  const resolveMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tAcc: { value: accA.texture },
      invN: { value: 1 },
    },
    vertexShader,
    fragmentShader: /* glsl */ `
      uniform sampler2D tAcc;
      uniform float invN;
      varying vec2 vUv;
      vec3 toSrgb(vec3 c) {
        vec3 lo = c * 12.92;
        vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
        return mix(lo, hi, step(vec3(0.0031308), c));
      }
      void main() {
        vec4 c = texture2D(tAcc, vUv) * invN;
        // The sum is premultiplied linear. Unpremultiply before the transfer, then re-premultiply
        // for the canvas: encoding a premultiplied colour lifts the edges of moving objects.
        vec3 straight = c.a > 0.0 ? c.rgb / c.a : vec3(0.0);
        gl_FragColor = vec4(toSrgb(straight) * c.a, c.a);
      }
    `,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
  });

  function drawQuad(material, target) {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(quadScene, quadCamera);
  }

  function renderDirect(t) {
    pose(t);
    renderer.render(scene, camera);
  }

  function renderAccumulated(t, n) {
    const exposure = shutterOpen / fps;
    renderer.setRenderTarget(accA);
    renderer.setClearColor(0x000000, 0);
    renderer.clear(true, true, false);
    let acc = accA;
    let other = accB;
    for (let k = 0; k < n; k++) {
      // Sample the middle of each sub-exposure: the shutter is open over 0.43 of a frame, so the
      // k-th sample sits at t - (k + 0.5) / N * exposure. pose() re-poses both camera and content
      // at that sub-frame time, so a moving camera and moving content smear alike.
      const tk = t - ((k + 0.5) / n) * exposure;
      pose(tk);
      renderer.setRenderTarget(sampleTarget);
      // The sample target's colour and depth are cleared per sample; the running sum lives in
      // acc/other and is never written by the scene render.
      renderer.clear(true, true, true);
      renderer.render(scene, camera);
      combineMaterial.uniforms.tAcc.value = acc.texture;
      combineMaterial.uniforms.tSample.value = sampleTarget.texture;
      drawQuad(combineMaterial, other);
      const swap = acc;
      acc = other;
      other = swap;
    }
    resolveMaterial.uniforms.tAcc.value = acc.texture;
    resolveMaterial.uniforms.invN.value = 1 / n;
    drawQuad(resolveMaterial, null);
  }

  return {
    /** Sample count in force. 0 renders straight to the canvas (baseline); N >= 1 accumulates. */
    get samples() {
      return samples;
    },
    set samples(v) {
      samples = Math.max(0, Math.floor(v));
    },
    /** Render the frame for absolute time t. Pure in (t, samples). */
    render(t) {
      if (samples > 0) renderAccumulated(t, samples);
      else renderDirect(t);
    },
    dispose() {
      sampleTarget.dispose();
      accA.dispose();
      accB.dispose();
      combineMaterial.dispose();
      resolveMaterial.dispose();
      quad.geometry.dispose();
    },
  };
}
