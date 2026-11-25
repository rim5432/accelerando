# The clock: the year odometer

The film's clock is not a timeline of typed durations. It is the date in the HUD, read out by an
odometer. This file says how that odometer behaves, what it holds and what it walks through, and
what the closing curve adds. Every time is on the capture clock, from the per-frame reading in
[`../03_motion/hud.csv`](../03_motion/hud.csv) (`year` is the string the odometer shows while all
its digits are legible; `?` while a reel is turning).

## How the odometer works

The date is one number that is tweened from one value to the next with easing, and shown through
one vertical reel per digit (*still*, the 1997 → 2012 change, 9.63–10.33 s):

1. the last reel turns alone, slowly: 1998, 1999 (about 0.15 s);
2. every reel blurs for a few frames where the tween is fastest;
3. the reels land one after another, the last one last.

So a short roll — one year, one month — takes 0.1–0.2 s, and a long one 0.5–0.9 s, however many
years it spans. At a node change the date lands with the new device and the new subtitle, within
0.7 s of them; which of the three lands last varies from scene to scene ([the node
change](../06_script/script.md#the-node-change)).

## Two modes: hold, and walk

| Mode | What the odometer does | Where | What it means |
|---|---|---|---|
| **Hold** | lands on one date and stays | single-date events | an event |
| **Walk** | steps through a range, one step every 0.15–0.4 s, all inside one scene | processes | a process that took time |

The walk is readable on purpose: a step lasts long enough to be read, whatever the unit. The unit
shrinks along the film, the step does not.

### Holds

| Date | Lands | Leaves | Held for |
|---|---|---|---|
| 1958 | 4.1 | 6.3 | 2.2 s |
| 1997 | 7.2 | 9.7 | 2.4 s |
| 2012 | 10.4 | 11.9 | 1.5 s |
| 2016 | 12.4 | 16.4 | 4.0 s |
| 2017 | 16.5 | 18.6 | 2.1 s |
| 2022.11 | 20.9 | 24.8 | 3.9 s |
| 2024.10 | 30.0 | 33.7 | 3.7 s |
| 2025.01 | 34.2 | 40.2 | 6.0 s |
| 2025.07 | 40.8 | 46.7 | 5.9 s |
| 2026.09 | 64.8 | 72.9 | 8.1 s |
| 2026.09.27 | 79.7 | 82.8 | 3.1 s, then the year fades |

Across the years and the months the holds lengthen, from about 2 s to 6 s, and reach 8 s at
2026.09.

### Walks

| Scene | Range | Steps | From–to |
|---|---|---|---|
| GPT-3 | 2018 → 2022 | a year a step: 18.7, 19.0, 19.3, 19.6, 20.0 | 18.6–20.5 |
| Compute Race | 2022.12 → 2024.09 | a month a step, 0.23 s on average: 0.13–0.30 s at first, 0.4 s in the middle, 0.1–0.3 s in the last second, where 2024.05 and 2024.08 are never legible | 24.9–29.8 |
| Self-Building, the world seed | 2026.02 → 2026.06 | a month a step: .03 at 48.3 and .04 at 50.1, each as a new model appears; .05 at 54.4 and .06 at 55.2, as the sphere takes over and the island precipitates | 47.5–55.2 |
| Fall | 2026.06 → 2026.09 | a month a step, during the dive after the flash | 64.4–64.8 |
| Navier–Stokes | 2026.09 → 2026.09.27 | a day a step: the reel starts at the orb's burst and turns without pause to 79.7; legible from .11 at 74.1 — a step every 0.2 to 0.4 s, and 0.8 s into the last | 73.4–79.7 |

A walk slows down: its steps are short at first and lengthen toward the end. Compute Race is the
exception: its last steps quicken, and two of them pass unread.

The title stays up while the odometer walks. In GPT-3 the title is on screen 19.0–20.5 while the
date passes through five years: the scene is about an era, and it is named by its emblem.

## What this gives the film

- **Accelerando, literally.** The unit of the date shrinks, year to month to day, while each scene
  gets longer on screen. Scenes are 2–4 s in the years, 4–6 s in the months, 6–14 s in the days.
- **A clock a viewer can read.** "Time is passing" is a number rolling, not a camera move.
- **Events against processes.** A date that holds is a moment; a date that walks is a trend.

## The closing curve

At 82.3–83.0 the HUD fades and only the beam is left, a vertical line. A bright orb is born at
its foot and travels up it, and year labels appear beside the line as it passes. The camera
pulls back and turns, and the line opens from edge-on to face-on: it is the steep end of an
exponential curve, drawn on an axis labelled 1950, 1970, 1990, 2010, 2026 (2026 in red), with a
marker for each node (*still*, 84–88 s).

So the line the beam has been riding is the curve. The film does not cut to a graph at the end: it
pulls back far enough to show that the path it was on was a graph all along.

## What is not established

- Whether the curve decides where each scene sits or how long it lasts. The holds and walks above
  are the measured behaviour, and no formula that generates them has been found. What is measured
  is that every arrival falls on a pulse of the music and that scene lengths are whole pulses
  ([`rhythm.md`](rhythm.md)).
- The fitted shape of the curve. `../03_motion/end-curve_zoom.png` shows it; no parameters have
  been fitted.
- Where the camera is on the curve during each scene. The reveal is consistent with "the camera
  rides the curve", and nothing measures it.

Both are in [`../08_notes/open-questions.md`](../08_notes/open-questions.md).
