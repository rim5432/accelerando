/**
 * depth-blur.js — depth-of-field inside one canvas: near things soft, far things sharp.
 *
 * The stack's own blur is a CSS filter on a DOM layer; it has no depth, so it cannot soften by
 * distance. This effect renders the scene once into a target that owns a depth texture, then one
 * full-screen pass linearises that depth against the camera's near/far, measures the circle of
 * confusion against a focus distance, and gathers a fixed disc of taps.
 *
 * Seek contract: the frame is a pure function of (t, focus, radius). No history between frames:
 * the target is cleared and re-rendered on every call.
 *
 * The THREE namespace is injected by the caller so this module has no three import of its own:
 * the same file is copied byte-identical into a probe folder, where the three vendor files sit
 * beside it.
 */

/** Center + two rings of six: a small fixed disc, no per-pattern randomness to seed. */
const TAP_COUNT = 13;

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

  const target = new THREE.WebGLRenderTarget(size.x, size.y, {
    type: THREE.HalfFloatType,
    depthBuffer: true,
    stencilBuffer: false,
    // MSAA off on the target that owns the depth texture: a multisampled depth buffer cannot be
    // tapped as a single texture by the post pass, and resolving it would add a pass this probe
    // does not need.
    samples: 0,
  });
  // WebGL2 gives a 24-bit depth attachment. Depth precision is worst near the far plane, where
  // linearisation amplifies quantization; the CoC is clamped below, so a precision artifact
  // cannot blow a whole pixel soft.
  const depthTexture = new THREE.DepthTexture(size.x, size.y);
  target.depthTexture = depthTexture;
  target.texture.minFilter = THREE.LinearFilter;
  target.texture.magFilter = THREE.LinearFilter;
  target.texture.wrapS = THREE.ClampToEdgeWrapping;
  target.texture.wrapT = THREE.ClampToEdgeWrapping;
  depthTexture.wrapS = THREE.ClampToEdgeWrapping;
  depthTexture.wrapT = THREE.ClampToEdgeWrapping;

  // Fixed disc taps: center, then an inner ring and an outer ring of six. Offsets are in units of
  // the max radius; the shader scales them by the per-pixel circle of confusion.
  const taps = [{ x: 0, y: 0 }];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    taps.push({ x: Math.cos(a) * 0.5, y: Math.sin(a) * 0.5 });
  }
  for (let i = 0; i < 6; i++) {
    const a = ((i + 0.5) / 6) * Math.PI * 2;
    taps.push({ x: Math.cos(a), y: Math.sin(a) });
  }

  const postScene = new THREE.Scene();
  const postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMaterial = new THREE.ShaderMaterial({
    uniforms: {
      tColor: { value: target.texture },
      tDepth: { value: depthTexture },
      near: { value: camera.near },
      far: { value: camera.far },
      focus: { value: focus },
      radius: { value: radius },
      resolution: { value: new THREE.Vector2(size.x, size.y) },
      taps: { value: taps.map((p) => new THREE.Vector2(p.x, p.y)) },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform float near;
      uniform float far;
      uniform float focus;
      uniform float radius;
      uniform vec2 resolution;
      uniform vec2 taps[${TAP_COUNT}];
      varying vec2 vUv;

      float viewDistance(float depth) {
        float z = depth * 2.0 - 1.0;
        return (2.0 * near * far) / (far + near - z * (far - near));
      }
      vec3 toSrgb(vec3 c) { return pow(c, vec3(1.0 / 2.2)); }

      void main() {
        float depth = texture2D(tDepth, vUv).x;
        vec4 center = texture2D(tColor, vUv);
        // Cleared background (depth 1.0) stays sharp; do not blur the void.
        if (depth >= 0.9999) {
          gl_FragColor = vec4(toSrgb(center.rgb), center.a);
          return;
        }
        float d = viewDistance(depth);
        float coc = clamp(abs(d - focus) / max(focus, 1.0), 0.0, 1.0) * radius;
        // Gather RGB only. Alpha is kept from the center pixel: a depth blur has no business
        // averaging transparency, and premultiplied alpha over the gathered RGB would darken
        // edges that were never translucent.
        vec3 acc = center.rgb;
        float w = 1.0;
        for (int i = 1; i < ${TAP_COUNT}; i++) {
          vec2 off = taps[i] * coc / resolution;
          vec3 s = texture2D(tColor, vUv + off).rgb;
          acc += s;
          w += 1.0;
        }
        gl_FragColor = vec4(toSrgb(acc / w), center.a);
      }
    `,
    depthTest: false,
    depthWrite: false,
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMaterial));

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
    /** Render the scene and apply the depth blur. Pose the scene before calling this. */
    render() {
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x000000, 0);
      renderer.clear(true, true, true);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCamera);
    },
    dispose() {
      target.dispose();
      depthTexture.dispose();
      postMaterial.dispose();
      postScene.children[0].geometry.dispose();
    },
  };
}
