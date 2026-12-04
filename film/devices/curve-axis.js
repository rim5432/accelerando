// The reveal's axis (stage 6 · slot 20, K6): the curve's dates set under it where each node's place
// stands, and nothing else on it — no marker, no pulse (stage1/C27). The labels are things of the
// world, in the curve's plane, so they come up from the bottom edge with the curve's foot as the
// frame widens and are still through the hold; each wears the tube's own brightness at its place,
// so the last date is the one in paper.
import { CLOCK } from "/film/timing.js";
import { PALETTE } from "/film/systems/tokens.js";
import { RISE, RUN, heightAt, shadeAt } from "/film/systems/curve.js";

const STEP = 20; // years between the axis's dates; the last is the curve's own end
const EM = 9.87; // world units the face's em takes at the reveal's stand: 27 px of cap height
const UNDER = 11.3; // world units the dates' line stands under the origin
const FACE = 96; // px the face is drawn at on its canvas
const PAD = 12; // px of canvas about the glyphs
const FONT = `${FACE}px "Film Latin", serif`;

export function makeCurveAxis(THREE) {
  const object = new THREE.Group();
  const years = [0, 1, 2, 3].map((k) => CLOCK.base + k * STEP);
  const faces = [...years, CLOCK.base + CLOCK.span].map((date) => {
    const u = (date - CLOCK.base) / CLOCK.span;
    const canvas = document.createElement("canvas");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: texture,
        transparent: true,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    // The device's frame stands at the curve's end, the head's dock: the axis is written from there.
    mesh.position.set((u - 1) * RUN, -UNDER - RISE, 0.5);
    mesh.frustumCulled = false;
    object.add(mesh);
    return { mesh, texture, canvas, x: u * RUN, text: String(Math.floor(date)) };
  });
  // The face is the HUD's, declared where the HUD is: a canvas drawn before it has loaded would
  // keep the fallback's glyphs, so each is drawn once the face answers, and no sooner.
  let faced = false;
  const draw = ({ mesh, texture, canvas, x, text }) => {
    const ctx = canvas.getContext("2d");
    ctx.font = FONT;
    canvas.width = Math.ceil(ctx.measureText(text).width) + 2 * PAD;
    canvas.height = FACE + 2 * PAD;
    ctx.font = FONT;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = PALETTE.paper;
    ctx.globalAlpha = shadeAt(heightAt(x / RUN) * RISE);
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + FACE * 0.04);
    mesh.geometry.dispose();
    mesh.geometry = new THREE.PlaneGeometry(
      (canvas.width / FACE) * EM,
      (canvas.height / FACE) * EM,
    );
    texture.needsUpdate = true;
  };
  return {
    object,
    park: new THREE.Vector3(),
    play: () => {
      if (faced || !document.fonts.check(FONT)) return;
      for (const face of faces) draw(face);
      faced = true;
    },
    flat: true,
    // A label takes no knock: nothing arrives on a pulse here.
    knock: { px: 0, turn: 0, frames: 1 },
    facts: { dates: faces.map((face) => face.x), em: EM, under: UNDER },
  };
}
