// This probe's own cut of the look's constants (stage4/T7.1): the film's is `film/systems/tokens.js`;
// a finding taken from this probe is rebuilt there, never merged back.
// The look's constants, once: the palette (frame.md · Palette) and the exposure (frame.md · Motion
// look). Canvas code reads the objects; CSS reads the custom properties this module sets on the
// document, so no layer carries a colour of its own — and no system carries a shutter of its own.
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

// The exposure, of a frame: the shutter's instants and the sky's trails are one exposure. It lives
// here rather than in the shutter because a probe can hold a copy of either system without the other,
// and every probe that holds either holds this module.
export const OPEN = 0.43;
