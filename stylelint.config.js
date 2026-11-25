/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard", "stylelint-config-html/html"],
  ignoreFiles: [
    ".hyperframes/**",
    "renders/**",
    "reference/**",
    "stages/**/runtime/**",
    ".zwork-*",
  ],
};
