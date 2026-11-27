/**
 * depth.js — depth-of-field inside one canvas: near things soft, far things sharp.
 *
 * The stack's own blur is a CSS filter on a DOM layer; it has no depth, so it cannot soften by
 * distance. This effect renders the scene once into a target that owns a depth texture, then one
 * full-screen pass linearises that depth against the camera's near/far, measures the circle of
 * confusion against a focus distance, and gathers a fixed disc of taps.
 *
 * The model is one-sided, as the film needs it: a fragment nearer than the focus plane goes soft,
 * a fragment on or beyond it stays sharp. A symmetric |d - focus| would also blur the far side,
 * which no act in this film asks for (frame.md · Motion look, Depth blur).
 *
 * Seek contract: the frame is a pure function of (t, focus, radius). No history between frames:
 * the target is cleared and re-rendered on every call. The near/far uniforms and the buffer size
 * are read from the live camera and drawing buffer at each call, so a resize or a lens change
 * takes effect without rebuilding the effect.
 *
 * The THREE namespace is injected by the caller so this module has no three import of its own:
 * the same file is copied byte-identical into a probe folder, where the three vendor files sit
 * beside it (stages/stage0/snapshots/copies.json).
 */

/** Center + two rings of six: a small fixed disc, no per-pattern randomness to seed. */
const TAP_COUNT = 13;

/**
 * Max circle-of-confusion radius, device pixels, on the blurred windows.
 * frame.md · Motion look, Depth blur; priced at stage0/L28: the 12 px and 26 px gathers are one
 * price within 1% (the 13 taps cost their taps, not their reach), so the wider radius is chosen.
 */
export const DOF_RADIUS_MAX = 26;

/**
 * CoC radius, device px, on Slot 4's lift. The halftone cat is the slot's subject: the gather must
 * soften the near band without wiping its eyes and dots, so the still still reads the cat sliced
 * to the ranking bars (plan.md · T2.6; space.md · Slot 4, the stacked assembly). Slot 5's skim and
 * macro keep DOF_RADIUS_MAX, where the stones-as-bodies reading wants the near rank soft.
 */
export const DOF_RADIUS_LIFT = 6;

/**
 * Station-frame px from the focus plane at which the near band reaches the full CoC. The probe's
 * gather normalised the offset by the focus distance (stage0/L16), whose stand-in slab spread
 * several view units; the film's own stations are authored in station px (devices/*, systems/camera.js
 * · PIXEL) and their near/far spread is a fraction of a view unit, so the film's soft scale is the
 * station's own depth, not the camera's absolute distance. Calibrated to Slot 4's photo plane
 * (devices/alexnet.js · PHOTO.z = 34) and Slot 5's near rank over the board tilt
 * (devices/alphago.js · board rotation −0.85): the near rank and the photo soften, the mid and far
 * planes stay sharp (space.md · Slot 4, Slot 5, the depth band).
 */
export const DOF_SOFT_PX = 60;

const tapDisc = () => {
  const taps = [{ x: 0, y: 0 }];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    taps.push({ x: Math.cos(a) * 0.5, y: Math.sin(a) * 0.5 });
  }
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    taps.push({ x: Math.cos(a), y: Math.sin(a) });
  }
  return taps;
};

const GATHER_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Shared gather body. `transfer` is 1 when the result goes straight to the null canvas (the exact
// sRGB transfer there, stage0/K13) and 0 when it goes into a linear accumulation target: the
// shutter's own average pass takes the transfer at resolve, so a linear target must hold linear.
const GATHER_FRAGMENT = /* glsl */ `
  precision highp float;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform float near;
  uniform float far;
  uniform float focus;
  uniform float softDepth;
  uniform float radius;
  uniform float transfer;
  uniform vec2 resolution;
  uniform vec2 taps[${TAP_COUNT}];
  varying vec2 vUv;

  float viewDistance(float depth) {
    float z = depth * 2.0 - 1.0;
    return (2.0 * near * far) / (far + near - z * (far - near));
  }
  // Exact sRGB transfer, not the old power approximation: the two differ by 4-7 codes in the shadows, which
  // is visible against the film's blacks. The accumulation target is linear.
  vec3 toSrgb(vec3 c) {
    vec3 lo = c * 12.92;
    vec3 hi = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    return mix(lo, hi, step(vec3(0.0031308), c));
  }

  void main() {
    float depth = texture2D(tDepth, vUv).x;
    vec4 center = texture2D(tColor, vUv);
    // Cleared background (depth 1.0) stays sharp; do not blur the void.
    if (depth >= 0.9999) {
      gl_FragColor = vec4(transfer > 0.5 ? toSrgb(center.rgb) : center.rgb, center.a);
      return;
    }
    float d = viewDistance(depth);
    // One-sided: only fragments in front of the focus plane are soft. d > focus stays sharp.
    float coc = clamp((focus - d) / max(softDepth, 1.0e-3), 0.0, 1.0) * radius;
    // Gather RGB only. Alpha is kept from the center pixel: a depth blur has no business
    // averaging transparency, and premultiplied alpha over the gathered RGB would darken
    // edges that were never translucent.
    vec3 acc = center.rgb;
    float w = 1.0;
    for (int i = 1; i < ${TAP_COUNT}; i++) {
      vec2 off = taps[i] * coc / resolution;
      acc += texture2D(tColor, vUv + off).rgb;
      w += 1.0;
    }
    vec3 rgb = acc / w;
    gl_FragColor = vec4(transfer > 0.5 ? toSrgb(rgb) : rgb, center.a);
  }
`;

/**
 * @param {object} THREE  three.js namespace (vendored 0.187.0).
 * @param {object} opts
 * @param {THREE.WebGLRenderer} opts.renderer
 * @param {THREE.Scene} opts.scene
 * @param {THREE.PerspectiveCamera} opts.camera
 * @param {number} [opts.focus=10]  Focus distance in view-space units; this band stays sharp.
 * @param {number} [opts.radius=12]  Max blur radius in device pixels.
 */
export function createDepthBlur(THREE, { renderer, scene, camera, focus = 10, radius = 12 }) {
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const liveSize = new THREE.Vector2();

  // Fixed disc taps: center, then an inner ring and an outer ring of six. Offsets are in units of
  // the max radius; the shader scales them by the per-pixel circle of confusion.
  const taps = tapDisc();

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tColor: { value: null },
      tDepth: { value: null },
      near: { value: camera.near },
      far: { value: camera.far },
      focus: { value: focus },
      softDepth: { value: focus },
      radius: { value: radius },
      transfer: { value: 1 },
      resolution: { value: new THREE.Vector2(size.x, size.y) },
      taps: { value: taps.map((p) => new THREE.Vector2(p.x, p.y)) },
    },
    vertexShader: GATHER_VERTEX,
    fragmentShader: GATHER_FRAGMENT,
    depthTest: false,
    depthWrite: false,
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial));

  let target = makeTarget(size.x, size.y);

  function makeTarget(w, h) {
    const next = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      depthBuffer: true,
      stencilBuffer: false,
      // MSAA off on the target that owns the depth texture: a multisampled depth buffer cannot be
      // tapped as one texture by the post pass, and resolving it would add a pass this probe
      // does not need.
      samples: 0,
    });
    // WebGL2 gives a 24-bit depth attachment. Depth precision is worst near the far plane, where
    // linearisation amplifies quantization; the CoC is clamped, so a precision artifact cannot
    // blow a whole pixel soft.
    const depth = new THREE.DepthTexture(w, h);
    next.depthTexture = depth;
    next.texture.minFilter = THREE.LinearFilter;
    next.texture.magFilter = THREE.LinearFilter;
    next.texture.wrapS = THREE.ClampToEdgeWrapping;
    next.texture.wrapT = THREE.ClampToEdgeWrapping;
    depth.wrapS = THREE.ClampToEdgeWrapping;
    depth.wrapT = THREE.ClampToEdgeWrapping;
    postMaterial.uniforms.tColor.value = next.texture;
    postMaterial.uniforms.tDepth.value = depth;
    postMaterial.uniforms.resolution.value.set(w, h);
    return next;
  }

  function rebuild(w, h) {
    target.dispose();
    target.depthTexture.dispose();
    target = makeTarget(w, h);
  }

  return {
    get focus() {
      return postMaterial.uniforms.focus.value;
    },
    set focus(v) {
      postMaterial.uniforms.focus.value = v;
    },
    get radius() {
      return postMaterial.uniforms.radius.value;
    },
    set radius(v) {
      postMaterial.uniforms.radius.value = v;
    },
    /** Render the scene and apply the depth blur. Pose the scene first, then render. */
    render() {
      renderer.getDrawingBufferSize(liveSize);
      if (liveSize.x !== target.width || liveSize.y !== target.height) {
        rebuild(liveSize.x, liveSize.y);
      }
      postMaterial.uniforms.near.value = camera.near;
      postMaterial.uniforms.far.value = camera.far;
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      renderer.clear(true, true, true);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCamera);
    },
    dispose() {
      target.dispose();
      target.depthTexture.dispose();
      postMaterial.dispose();
      postScene.children[0].geometry.dispose();
    },
  };
}

/**
 * The per-instant gather the shutter's order A draws through (stage3 head probe; stage0/L16):
 * every instant of an exposure is rendered whole into its own depth target first, gathered by the
 * one-sided CoC, and only then handed to the shutter's bound target for the averaging pass. What
 * is behind a surface stays behind it in every instant; an additive draft would not keep it.
 *
 * Unlike `createDepthBlur`, this owns no output target: `renderInto` writes the gather into the
 * target the shutter has bound (one of its accumulation targets, or the null canvas for a single
 * instant). The seen target holding the scene's colour and depth is rebuilt only on a buffer
 * resize.
 *
 * @param {object} THREE  three.js namespace (vendored 0.187.0).
 * @param {object} opts
 * @param {THREE.WebGLRenderer} opts.renderer
 * @param {THREE.Scene} opts.scene
 * @param {THREE.PerspectiveCamera} opts.camera
 */
export function createDepthGather(THREE, { renderer, scene, camera }) {
  const liveSize = new THREE.Vector2();
  const taps = tapDisc();

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tColor: { value: null },
      tDepth: { value: null },
      near: { value: camera.near },
      far: { value: camera.far },
      focus: { value: 10 },
      softDepth: { value: 10 },
      radius: { value: DOF_RADIUS_MAX },
      transfer: { value: 0 },
      resolution: { value: new THREE.Vector2(1, 1) },
      taps: { value: taps.map((p) => new THREE.Vector2(p.x, p.y)) },
    },
    vertexShader: GATHER_VERTEX,
    fragmentShader: GATHER_FRAGMENT,
    depthTest: false,
    depthWrite: false,
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial));

  let seen = makeSeen(1, 1);

  function makeSeen(w, h) {
    const next = new THREE.WebGLRenderTarget(w, h, {
      type: THREE.HalfFloatType,
      depthBuffer: true,
      stencilBuffer: false,
      // MSAA off on the target that owns the depth texture: a multisampled depth buffer cannot be
      // tapped as one texture by the gather (stage0/L16).
      samples: 0,
    });
    const depth = new THREE.DepthTexture(w, h);
    next.depthTexture = depth;
    next.texture.minFilter = THREE.LinearFilter;
    next.texture.magFilter = THREE.LinearFilter;
    next.texture.wrapS = THREE.ClampToEdgeWrapping;
    next.texture.wrapT = THREE.ClampToEdgeWrapping;
    depth.wrapS = THREE.ClampToEdgeWrapping;
    depth.wrapT = THREE.ClampToEdgeWrapping;
    return next;
  }

  function rebuildSeen(w, h) {
    seen.dispose();
    seen.depthTexture.dispose();
    seen = makeSeen(w, h);
  }

  return {
    /**
     * Pose the scene first, then render through the gather into the shutter's bound target.
     * @param {THREE.WebGLRenderTarget|null} target  The bound target; null for the null canvas.
     * @param {number} focus  Focus distance in view-space units, from the live pose.
     * @param {number} radius  Max CoC radius in device pixels; 0 skips the gather at the call site.
     * @param {boolean} transfer  True when writing the null canvas: take the sRGB transfer here.
     * @param {number} softDepth  View-space offset from the focus plane at which the CoC reaches
     *   its full radius (DOF_SOFT_PX · PIXEL at the station).
     */
    renderInto(target, focus, radius, transfer, softDepth) {
      renderer.getDrawingBufferSize(liveSize);
      if (liveSize.x !== seen.width || liveSize.y !== seen.height) {
        rebuildSeen(liveSize.x, liveSize.y);
      }
      postMaterial.uniforms.near.value = camera.near;
      postMaterial.uniforms.far.value = camera.far;
      postMaterial.uniforms.focus.value = focus;
      postMaterial.uniforms.softDepth.value = softDepth;
      postMaterial.uniforms.radius.value = radius;
      postMaterial.uniforms.transfer.value = transfer ? 1 : 0;
      postMaterial.uniforms.resolution.value.set(liveSize.x, liveSize.y);
      postMaterial.uniforms.tColor.value = seen.texture;
      postMaterial.uniforms.tDepth.value = seen.depthTexture;

      renderer.setRenderTarget(seen);
      renderer.setClearColor(0x000000, 0);
      renderer.clear(true, true, true);
      renderer.render(scene, camera);

      renderer.setRenderTarget(target);
      renderer.render(postScene, postCamera);
    },
    dispose() {
      seen.dispose();
      seen.depthTexture.dispose();
      postMaterial.dispose();
      postScene.children[0].geometry.dispose();
    },
  };
}
