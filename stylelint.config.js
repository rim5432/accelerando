/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-html/html"],
  ignoreFiles: [
    ".hyperframes/**",
    "**/.hyperframes/**",
    "renders/**",
    "reference/**",
    "stages/**/runtime/**",
    // Local scratch and run-produced caches; same surface as eslint's ignores.
    "work/**",
    ".waveform-cache/**",
    ".zwork-*",
  ],
};
