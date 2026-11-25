# Rhythm and sync

How the soundtrack is built in time, and what in the picture is locked to it. Times are on the
capture clock: 0.1 s for the picture, 10 ms for sound; a picture event is the first frame that
shows it (33 ms). Each event, with its offset to the nearest pulse (`offset_ms` is picture minus
pulse, so positive means after it), is a row of [`sync.csv`](../04_audio/sync.csv); its sources are
`beat.json`, `onsets.csv` and `audio_profile.csv` in [`../04_audio/`](../04_audio/README.md). This
replaces the tempo and event list of the audio README and of `events.json`.

## The system

1. **One straight grid carries the whole mix** (*measured*): 110 bpm; every onset in the film but
   29 weak grace notes is on a pulse, an offbeat or a sixteenth of it. No sound runs free.
2. **The hits at scene changes are the music's own accents** (*measured*), not effects on the
   picture.
3. **A change of scene is one musical slot** (*measured*; it holds for nine of the first twelve
   scenes, § 3): the old scene leaves about one and a half pulses early, the new title decodes on the
   offbeat half a pulse early, and the new scene *arrives* on a pulse, with device, year and
   subtitle around it and one of them on it.
4. **The music's sections follow the film's acts, and nothing inside a scene is locked**: typed
   text, the odometer's walk, stones and particles.

## 1 · The pulse

| Fact | Value | Evidence |
|---|---|---|
| Grid | `t = 0.087 + k × 0.5455`: 109.994 bpm; `k` = 0 is the first pulse, 167 the last (silent) | *measured* |
| Straight? | Yes: 147 of 222 strong onsets within 80 ms (residual 6.5 ms), and in every 16-pulse window from 3.4 s to 90.6 s they sit within ±2.5 ms of it, with no drift | *measured* |
| Subdivision | Sixteenths (0.136 s) in every section; 29 weak grace notes a 32nd off | *measured* |
| Bar | 4 pulses, 2.182 s, from `k` = 0 | *inferred*; the bar line is not certain |
| Loop | 91.3 s is 167.2 pulses: not a whole number of pulses or bars | *measured* |

Bass lands on every pulse from 3.4 s to 89.0 s (*measured*: mean 0.8 to 2.0 on even and odd pulses
alike, heavier on the even ones in the first two grooves and on the odd ones in the climax). The
sharp tick falls on the **odd** pulses wherever there is a groove, 1.5 to 2.9 times its strength on
the even ones: a backbeat. It is absent in the breakdown (46.7–54.1) and after 82.0.

## 2 · The shape of the music

Level is the typical rms of the section (*measured*). "Lines up with" uses the scene skeleton. The
pulse runs unbroken to the last audible one, at 90.6 s: the music changes by taking parts away and
bringing them back, not by stopping.

| Section | From–to | Level | Character | Lines up with |
|---|---|---|---|---|
| A Intro | 0.0–3.3 | −18 → −22 dB | soft sixteenth ticks over a low note; a breath at 1.3–1.5; a riser 1.6–2.6; the bed gone 2.9–3.25 | the opening glide; the year fades in at 1.5; the island falls away at 1.9; the rewind to 1950 |
| B Groove 1 | 3.35–12.63 | −17 dB | the drop at 3.35 (−8 dB); bass every pulse, loud ticks on odd pulses, sixteenth pickups 6.5–11.4 | the odometer restarts from 1950 and the Perceptron bursts in at 3.4; Deep Blue, AlexNet, the start of AlphaGo |
| C Bass fill | 12.63–14.27 | −18 dB | four lone bass thumps (12.63, 13.18, 13.72, 14.27); everything else out | AlphaGo: the stones played, the dive to the board |
| D Groove 2 | 14.81–46.45 | −16.5 dB | the groove returns with a sustained middle layer; a softer backbeat than in B | AlphaGo lifting away at 14.8; seven scenes to the end of IMO Gold |
| E Breakdown | 46.65–54.09 | −19.5 dB | ticks gone, bass every pulse; three pickup hits at 54.09, 54.64, 55.18 | IMO Gold leaves at 46.7; Self-Building; the spheres |
| F Full | 55.18–72.60 | −15 dB | the backbeat returns; the loudest bed so far; sixteenths filled | 2026.06 lands on the return (55.2); the prompt is typed from 55.8; the daylight world |
| G Hole and hit | 72.60–73.32 | −27 → −36, then −10 dB | the bed drops out for half a second; a dry tick at 73.17; the bass at 73.32 | the cloud collapses into the orb, which blows out at 73.3 |
| H Climax | 73.32–81.90 | −14 dB | the loudest sustained bed; bass heavy on the odd pulses too | Navier–Stokes: the days tick, the terrain rises; the credit line decodes at 78.9 |
| I Thin and fade | 81.90–91.30 | −20 → −26 dB, then silence | ticks and middle layer leave at 81.9; bass-led, fading; no bass from 89.0; silent from 90.8 | the credit's date has landed (79.7); the HUD fades at 82.7; the curve is drawn at 85.5; the island disc grows from 89.7 |

## 3 · Sync: a change of scene, in pulses

Positions are in pulses from the **arrival pulse** of the new scene: `0` is on it, `−0.5` the offbeat
before it (*measured*; seconds are in `sync.csv`). *Leave* is the earliest of the odometer starting
(`year_roll`), the old subtitle clearing (`old_sub_clear`) and the old title fading
(`old_title_fade`). A walking date has a `year_tick` row per step.

| Scene | Arrival pulse | Pulses since the previous arrival | Leave | Title decodes | Device enters | Year lands | Subtitle decodes |
|---|---|---|---|---|---|---|---|
| Perceptron | 7 (3.9 s) | — | −0.86 | −0.56 | −0.86 | +0.42 | −0.01 |
| Deep Blue | 13 (7.2 s) | 6 | −1.61 | −0.51 | −0.08 | +0.10 | −0.02 |
| AlexNet | 19 (10.5 s) | 6 | −1.44 | −0.58 | −0.28 | −0.03 | −0.09 |
| AlphaGo | 23 (12.6 s) | 4 | −1.34 | −0.55 | −0.43 | −0.43 | −0.49, the rest +0.06 |
| Transformer | 31 (17.0 s) | 8 | −1.28 | −0.54 | +0.01 | −0.85 | +0.01 |
| GPT-3 | 35 (19.2 s) | 4 | −1.43 | −0.57 | −0.57 | −0.82 | −0.02 |
| ChatGPT | 39 (21.4 s) | 4 | −1.76 | −0.54 | −1.27 | −0.78 | +0.01 |
| Compute Race | 46 (25.2 s) | 7 | −0.57 | +0.41 | +0.28 | −0.02 | +0.47 |
| AlphaFold | 55 (30.1 s) | 9 | −1.38 | −0.59 | −0.34 | −0.22 | −0.47, the rest +0.08 |
| Reasoning | 63 (34.5 s) | 8 | −1.38 | −0.52 | −0.46 | −0.46 | −0.03 |
| IMO Gold | 75 (41.0 s) | 12 | −1.46 | −0.55 | −0.24 | −0.36 | +0.06 |
| Self-Building | 87 (47.5 s) | 12 | −1.49 | −0.26 | −0.51 | −0.14 | +0.41 |
| 2026.06 lands, no title | 101 (55.2 s) | 14 | −2.10 | — | — | +0.04 | — |
| Navier–Stokes | 119 (65.0 s) | 18 | — | −0.24 | — | −0.36 | +0.31 |
| Credit | 146 (79.7 s) | 27 | −0.66 | −1.45 | — | +0.01 | +0.13 |
| Loop | 167.2 (91.3 s) | 21.2 | — | — | — | — | — |

How to read it (*measured*):

- **Arrival.** In 9 of the 12 scenes one of device, year and subtitle starts within ±0.09 pulses
  of the arrival pulse; in Self-Building and AlphaFold the nearest is 0.14 and 0.22 pulses before
  it, and in AlphaGo all three are 0.43 to 0.49 before it. The others fall between 1.3 pulses
  before the arrival and 0.5 after, in any order. In the 11 scenes other than AlphaGo the arrival
  pulse is a tick pulse (odd `k`) in 10.
- **Title** decodes 0.51 to 0.59 pulses before the arrival, which is the offbeat, in ten scenes,
  and takes about half a pulse. **Leave**: in ten scenes the old subtitle clears 1.3 to 1.4 pulses
  before the arrival, the old title a frame later, the odometer anywhere from 0.4 pulses before
  that to 0.3 after. The last scenes loosen: One sentence's title (57.4) is free of the grid.
- **Scene lengths** are whole pulses, since each arrival falls on one: 6, 6, 4, 8, 4, 4, 7, 9, 8,
  12, 12, then 14, 18, 27 and 21.2 to the loop. They are not multiples of a bar (in bars of 4
  pulses: 1.5, 1.5, 1, 2, 1, 1, 1.75, 2.25, 2, 3, 3, 3.5, 4.5, 6.75, 5.3); eleven of the fourteen
  before the loop are even, so most arrivals come back to the same beat.

## 4 · Which events sit on the pulse, and which are free

| Event | On a pulse? | Where it sits (*measured*) |
|---|---|---|
| Subtitle starts to decode | 8 of 15 titled scenes, within ±51 ms | else its first glyphs on the offbeat before the arrival pulse (AlphaGo, AlphaFold) or the whole line on the offbeat after it (Compute Race, Self-Building); off the arrival pulse in One sentence, Navier–Stokes and Credit |
| Year lands | 4 of 17, within ±20 ms: 2012, 2023.01, 2026.06, 2026.09.27 | 9 of 17 within ±40 ms of a sixteenth; the others 40 to 62 ms off one |
| Device enters | 2 of 12, within ±45 ms: Deep Blue, Transformer | 0.24 to 0.57 pulses before the arrival in seven scenes, on or near a sixteenth or the offbeat (AlphaGo 40 ms, AlphaFold 52 ms off); Compute Race's ring 0.28 after it; Perceptron's burst and ChatGPT's panel more than 0.8 early |
| Title starts to decode | never (0 of 15) | the offbeat before the arrival pulse: 0.41 to 0.49 after a pulse in 11 scenes, 5 to 52 ms early |
| Leave: odometer, old subtitle, old title | never | 0.3 to 1.8 pulses before the arrival (Compute Race's old copy clears 0.3 to 0.4 before it, the rest 1.0 to 1.8), within 70 ms of a sixteenth |
| Accent, the loudest onset nearby | every onset is on the grid | with the arrival: within ±48 ms of one of its three in 11 of 12 scenes. Nothing beyond the regular pulse and sixteenth tick marks the odometer's roll or the title |
| Odometer walking a range, typed text | free | 41 odometer steps spread over the pulse, one every 0.1 to 0.7 s and 1 to 1.8 s in Self-Building; one typed glyph every 2 to 4 frames |

**The gates and the loop** (*measured*):

| Moment | Picture | Sound | On the grid? |
|---|---|---|---|
| Drop | the odometer restarts from 1950 and the Perceptron bursts in, 3.4 | the drop, pulse 6, 3.35 | 0.14 after the pulse |
| White flash | rises 63.2–63.3, peak 63.3–63.5 | a grace note at 63.29; an accented bass on pulse 116 at 63.36 | the peak is on the pulse |
| Orb's white-out | darkens at 73.2, blows out 73.3–73.4 | bed out 72.65–73.15; a dry tick on pulse 134 at 73.17; the bass at 73.32 | the peak is on the bass, a sixteenth after the pulse |
| Prompt typed | caret at 55.8; seven glyphs 55.9–56.5 | the groove's return at 55.18 | the caret one frame before a sixteenth; the glyphs free |
| Loop | 91.3 is frame 0 | silent from 90.8; first onset at 0.00, first pulse at 0.09 | not on the grid |

- **No lead or lag that a frame can show.** The 15 picture events that sit on a pulse are −51 to
  +55 ms from it, mean −3 ms. The title alone is one frame early (5 to 52 ms before its offbeat).
  At 30 fps a pulse is 16.4 frames, so a rebuild can choose an event's frame to land within half a
  frame of one.

## 5 · For our rebuild

A rule that reproduces the reference; a recommendation, since what our film does is ours to decide.

**Must land on the grid**

1. One grid for the whole film, `t = phase + k × pulse`, with every sound on a pulse, an offbeat or
   a sixteenth of it, effects included.
2. Every scene has an arrival pulse, on an accented one: device, year and subtitle fall within half
   a pulse around it, and one of the three on it. Scene lengths are whole pulses.
3. The title decodes on the offbeat half a pulse before the arrival. The old subtitle clears, and
   the odometer starts, about 1.3 pulses before it; the old title follows a frame later.
4. A flash peaks on an accented onset, its rise starting a few frames earlier.

**Free**

- Which pulse in the bar the arrival uses (the reference: `k` ≡ 3 mod 4 in 9 of 11, but 1 and 2
  appear), which of the three lands on it, how many pulses a scene lasts, and in what order the
  steps come.
- Everything inside a scene: no typed glyph, odometer step, stone or particle needs the grid. In
  the reference none of them is on it.
- Where the music changes section, as long as its great events (the drop, the return, the hole and
  the hit, the fade) meet the film's.

## Corrections to the skeleton, and limits

- The prompt inside the world is typed from 55.8 to 56.5 (caret 55.8), not 57.0–57.3; it fades out
  over 57.0–57.5, and One sentence's title (57.4) comes about a second after it.
- The last three steps of a change of scene keep no single order: the subtitle decodes before the
  year lands in the first three scenes; the year or the device comes first from Transformer on.
- The mix is a 50 kbps AAC, so a quiet tick may be missing. The bar line is inferred, and the
  capture cannot tell whether the picture followed the music or both followed one clock.
