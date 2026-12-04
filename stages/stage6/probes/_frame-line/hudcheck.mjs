// The HUD's fields at film frames: each line's shown glyphs and opacity, the first line's share and
// the year's — the typed credit and the staggered exit, read without a browser.
// usage: node hudcheck.mjs <the film's root as a file URL> <f> [<f> ...]
import { argv, exit } from "node:process";
import { registerHooks } from "node:module";

const root = argv[2];
if (!root?.startsWith("file:")) {
  console.error("usage: node hudcheck.mjs <the film's root as a file URL> <f> [<f> ...]");
  exit(2);
}
globalThis.document = { documentElement: { style: { setProperty() {} } } };
registerHooks({
  resolve(specifier, context, next) {
    return specifier.startsWith("/")
      ? { url: root + specifier, shortCircuit: true }
      : next(specifier, context);
  },
});
const { FILM } = await import(`${root}/film/timing.js`);
const { hudAt } = await import(`${root}/film/systems/hud.js`);
for (const f of argv.slice(3).map(Number)) {
  const hud = hudAt(f / FILM.fps + 1e-6);
  const lines = hud.lines.map((line) => [line.shown, line.opacity]);
  console.log(
    `f${f} lines ${JSON.stringify(lines)} first ${hud.first.toFixed(3)} opacity ${hud.opacity.toFixed(3)}`,
  );
}
