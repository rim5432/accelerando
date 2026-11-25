# Axis: the exponential curve as the film's coordinate system

The curve is not a closing graphic. It is the mapping used for the whole 91 seconds:

- x axis = 1950 → 2026 (76 years), y axis = capability. The curve steepens toward the end.
- A node's screen position (and travel distance) is fixed by `u = f(year)`, `f` exponential,
  not linear. Evidence: 1958–1997 gets ~2.5s of screen time per node while 2026.09
  (19 days) gets 13.5s. The time unit per screen height collapses from years to days near
  the top of the curve — this is why the late segments are LONGER, not slower.

## Segment length is derived, not authored

`dur ≈ k / |slope(u)|` inside the steep region, so early nodes are 2–3s and the vertical
section expands automatically. Hand-typing durations produces the "it gets slower at the
end" artifact.

## Transition direction = curve tangent

- flat region → horizontal drift
- steep region → upward rush, longest speed streaks
- vertical region → near-static camera, details inside a single day

So `transition: push-along-tangent` everywhere; the only authored exceptions are the
white flash (58s) and the black dip (79.5s).

## Verification

- End curve (88s) shows evenly spaced node markers along the curve, plus a subject
  travelling up the curve at the bottom. See `03_motion/end-curve_zoom.png`.
- Frame-diff peaks at 3.0s (0.43), 58.0s (0.27), 64.0s (0.33), 66.0s (0.48) correspond to
  the three authored transitions plus the curve jump; everything else is continuous motion.
