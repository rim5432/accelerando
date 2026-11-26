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
      "renders/**",
      "reference/**",
      "stages/**/runtime/**",
      // Transient CLI studio/share bundle, regenerated on demand (same class as .hyperframes/).
      ".zwork-*",
      // Vendored third-party bundles: their bytes are their identity, and the copy a probe
      // carries is held to them by a hash (stages/stage0/snapshots/copies.py), so neither may
      // be reformatted.
      "assets/lib/**",
      "stages/stage0/probes/**/three.module.js",
      "stages/stage0/probes/**/three.core.js",
      "stages/stage0/probes/**/gsap.min.js",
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
