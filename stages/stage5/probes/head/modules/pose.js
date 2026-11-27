// Stage 5 · T1.1 probe · camera seam for T1.2.
//
// This module is the single hand-off to the slot's own camera line (T1.2). `poseAt(t)` is the
// only writer of the camera's transform: the index hands whatever it returns to
// `rig.applyPose`. T1.1 leaves one stand station — the s15 hold framing, a low player-height
// look across the whole island — held for the whole window. T1.2 replaces or extends this
// closed form with the fly-through, crane-up and pull-back path; nothing else in the probe
// poses the camera.
//
// Debt: the stand-in distance, height and aim are stand-in numbers no design page gives; the
// measured band (≈99.8 % of the width, ≈74.6 % of the height at the f1845 hold) is the
// acceptance target, and the closed-form path is owed to T1.2.

import * as THREE from "../assets/lib/three.module.js";

// Stand station for the hold. World units in the island's own frame; the mount batch
// (C24 · T6.1) re-homes this frame into the station.
const HOLD = {
  position: new THREE.Vector3(0, 19, 44),
  target: new THREE.Vector3(0, 3, 0),
  up: new THREE.Vector3(0, 1, 0),
};

export function poseAt(t) {
  void t; // T1.2 reads the closed-form path from t; the T1.1 stand holds still.
  return {
    position: HOLD.position.clone(),
    target: HOLD.target.clone(),
    up: HOLD.up.clone(),
  };
}
