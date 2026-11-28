// s18 probe · terrain framing stand-in (stage5/T9.2; the geometry half of the C24 terrain profile).
//
// The device's terrain profile — the 30 × 22 shell, the two peaks, the column heights, the
// dust/wire tones and the absence of any world token — is the C24 stand-in and is not rebuilt
// here (space.md · Slot 18 state 4; choices.md · C17). This module only re-seats and stretches
// the one instanced shell the flow already built, so the rising band reads in the lower half the
// way reference f2300's band does. The column layout and the material stay the device's.
//
// Every transform is fixed at build. `play()` rewrites only the instance matrices each frame; the
// group transform composes on top and carries nothing between seeks (K2, K8).

// The device's own floor (baseY - 0.1, equation-flow.js · TERRAIN.baseY): the vertical stretch
// pivots about it, so the columns keep their base and grow taller rather than sliding through it.
const DEVICE_FLOOR = -2.7;

// Probe stand-in numbers: world scale and seat are re-homed by the mount against the station's real
// terrain. `scaleY` stretches the column heights; `seatDown` drops the seated shell so the near
// slab edge falls below the frame; `scaleX` widens the band to the reference's near-full width.
// Verified against the v2 still (t6.4): extent 97.7 × 54.1 %, top 28.3 %, bottom 82.4 %.
const SEAT = {
  scaleX: 1.06,
  scaleY: 2.3,
  seatDown: 1.8,
};

// Finds the terrain shell among the overlay's children: it is the only InstancedMesh (stars and
// cloud are Points, the beam is a Line, equation/flash/head/glow are sprites or a group).
export function seatTerrain(flow) {
  const terrain = flow.overlay.children.find((child) => child.isInstancedMesh);
  if (!terrain) return null;
  terrain.scale.set(SEAT.scaleX, SEAT.scaleY, 1);
  // Pivot the vertical stretch at the device floor, then seat the stretched shell down by the
  // stand-in offset.
  terrain.position.y = DEVICE_FLOOR * (1 - SEAT.scaleY) - SEAT.seatDown;
  return terrain;
}

export const TERRAIN_SEAT = SEAT;
