// The palette, once (frame.md · Palette). Canvas code reads the object; CSS reads the custom
// properties this module sets on the document, so no layer carries a colour of its own.
export const PALETTE = Object.freeze({
  void: "#06070B",
  dip: "#000000",
  panel: "#1C1F26",
  paper: "#F5F2EC",
  smoke: "#ACB1BB",
  wire: "#C9CDD4",
  core: "#FFF1EE",
  beamPink: "#F2A7B8",
  ember: "#E8483F",
  amber: "#E9B44C",
  strand: "#EDEAE2",
  dust: "#D8D2C4",
  leaf: "#7CBF5A",
  loam: "#B98A63",
  water: "#4E7FA8",
  sky: "#B7C5D3",
});

for (const [name, hex] of Object.entries(PALETTE)) {
  document.documentElement.style.setProperty(
    `--${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`,
    hex,
  );
}

// A palette colour at an alpha, for a canvas.
export const rgba = (hex, alpha) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};
