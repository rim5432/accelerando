import js from "@eslint/js";
import html from "eslint-plugin-html";
import globals from "globals";

// The film's code. Wider than the grep of K2 (stages/stage0/design/constraints.md) on purpose, so
// a layer added later is covered before that row is extended. A probe is exempt from the restricted
// rules below, as it is there: it may read the clock to measure, and it is not rendered as the film.
const film = [
  "index.html",
  "compositions/**",
  "assets/**",
  "stages/**",
  "film/**",
  "tools/clock/**",
];

const wallClock =
  "It reads the clock, not the timeline. Every frame is computed from its time alone (AGENTS.md, The film's spine, 5).";

export default [
  {
    ignores: [
      ".hyperframes/**",
      "**/.hyperframes/**",
      "renders/**",
      "reference/**",
      "stages/**/runtime/**",
      // Local scratch: nothing here is evidence, and a probe's Studio preview is run output.
      "work/**",
      ".waveform-cache/**",
      // Transient CLI studio/share bundle, regenerated on demand (same class as .hyperframes/).
      ".zwork-*",
      // Vendored third-party bundles: their bytes are their identity, and the copy a probe
      // carries is held to them by a hash (stages/stage0/snapshots/copies.py), so neither may
      // be reformatted — in a `lib` folder wherever a composition copies it, or loose in a probe.
      "**/assets/lib/**",
      "**/probes/**/three.module.js",
      "**/probes/**/three.core.js",
      "**/probes/**/gsap.min.js",
      // A probe's byte copies of the film's modules: their bytes are held by the copy check,
      // not by the linter, and a stale copy is that check's finding, not a lint error.
      "stages/**/probes/**/film/**",
    ],
  },
  js.configs.recommended,
  {
    files: ["**/*.{js,mjs,html}"],
    languageOptions: {
      ecmaVersion: "latest",
      // Scripts in HTML are parsed as modules too, so that `import` in a <script type="module">
      // parses. Top-level names are then not shared between the classic scripts of one file.
      sourceType: "module",
      globals: { ...globals.browser, gsap: "readonly" },
    },
  },
  { files: ["**/*.html"], plugins: { html } },
  {
    // A probe's headless tools run in node, not in a page: they measure the world before a
    // browser opens it. The root `probe-*.mjs` entry scripts are headless too; the probe's
    // browser modules stay on the browser globals above.
    files: ["stages/**/probes/**/tools/**/*.{js,mjs}", "stages/**/probes/*.{js,mjs}"],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    files: film,
    ignores: ["**/probes/**"],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "Math",
          property: "random",
          message: "Math.random is unseeded chance. Seed a generator instead.",
        },
        { object: "Date", property: "now", message: wallClock },
        { object: "performance", property: "now", message: wallClock },
      ],
      "no-restricted-syntax": [
        "error",
        {
          selector: 'NewExpression[callee.name="Date"][arguments.length=0]',
          message: wallClock,
        },
      ],
      "no-restricted-globals": [
        "warn",
        {
          name: "requestAnimationFrame",
          message:
            "The runtime seeks; it does not tick. Drive the frame from the timeline or from hf-seek.",
        },
        { name: "setTimeout", message: "A timer runs in real time; the runtime seeks." },
        { name: "setInterval", message: "A timer runs in real time; the runtime seeks." },
      ],
    },
  },
];
