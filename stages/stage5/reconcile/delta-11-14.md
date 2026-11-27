# Stage 5 · Reconcile delta — slots 11–14

**Scope.** Reference-vs-ours readback for the four probes, against `reference/03_motion/frames.csv`, `camera.csv`, `nodes.csv` and the committed `film/timing.js`. Sheets: `s5-11-reconcile.jpg` … `s5-14-reconcile.jpg` (3 cols × 2 rows; top row reference arrive/hold/leave[-tail], bottom row ours same phase). Read-only on `film/`, `design/*.md`, `runtime/log.md`; no git run.

**Label vocabulary.** `by design` — a choice recorded in a C/K/T row; `unintended` — a probe stand-in or recording defect, with the paying line named in the delta cell; `unmeasurable` — the reference side gives no usable number (zero/thin fit, screen-only, or frame outside the film window), reason in the delta cell.

**Frame map.** Reference f = t × 30, 480×852. Ours film f = `timing.js` f0 + round(local t × 30); the probe's own `SLOT_START` is the wrong anchor (see *记录错误* §1). Ours bands: raw any-lit bbox first, dense-cut extent (share 0.25) in brackets where the log records it; centroid = lit-pixel centroid at threshold 96, a screen-space direction only, not the reference object centroid.

| Slot | Phase (ref f) | Axis | reference | ours | delta | label | cited |
|---|---|---|---|---|---|---|---|
| 11 | arrive f1029 · t34.30 | content/subject | sparse wire embryo, red beam head lower-mid | sparse tree lower frame, ember head glow parked | set family kept; arrive density/proportion follows the designed grow-in | by design | C10; space.md · Slot 11 |
| 11 | arrive f1029 · t34.30 | hud/copy | 2025.01 · 推理模型 · subtitle 先想再答，还会发现自己想错了 | no HUD string mounted in probe | copy waits for the mount batch; clock already carries DeepSeek-R1 / A long chain of reasoning before it answers. | by design | C24; film/timing.js s11; K22 |
| 11 | arrive f1029 · t34.30 | bbox W×H | 89.0 × 56.0 | 23.2 × 65.9 | ours narrow and tall at the head; probe spread/scale stand-in, pays C24 station-frame mount + T2.2 camera line | unintended | L9; L11; frames.csv f1029 |
| 11 | arrive f1029 · t34.30 | centroid x,y | 34.1 / 72.1 | 47.7 / 45.3 | arrive alignment loose; lit-pixel vs object centroid口径 differ | unmeasurable | frames.csv f1029; K21 |
| 11 | arrive f1029 · t34.30 | luma | lum 4.0 | median 8.0 / mean 9.3 | ours slightly brighter at the head; stand-in tone pays C24 lighting reconcile | by design | L11; frames.csv f1029 |
| 11 | arrive f1029 · t34.30 | lit share | obj_n 1,122 (object count, not a share) | lit 0.67 % | reference side records object count only at this frame; not a same-口径 comparison | unmeasurable | frames.csv f1029 |
| 11 | arrive f1029 · t34.30 | camera dx/dy | fit 0.0 / 122 inliers — no tracked motion | probe beat A pull-back | reference fit empty at this frame | unmeasurable | camera.csv f1029; K21 |
| 11 | hold f1116 · t37.20 | content/subject | white wire search tree, one lit path up-right, italic *Wait.* label beside it | volume tree over void, one lit path, no *Wait.* label | tree + lit path kept; in-world label dropped | by design | C10; evidence.md row 11 |
| 11 | hold f1116 · t37.20 | hud/copy | 2025.01 · 推理模型 · subtitle | no HUD string mounted | copy waits for mount | by design | C24; film/timing.js s11 |
| 11 | hold f1116 · t37.20 | bbox W×H | 90.2 × 72.8 | raw 93.1 × 76.6 [dense 66.8 × 21.3] | +2.9 / +3.8 pp; sparse outer branches drive the raw bbox, dense cut underreads them; branch spread/seed stand-in pays C24 + T2.2 camera line | unintended | L11; frames.csv f1116 |
| 11 | hold f1116 · t37.20 | centroid x,y | 40.7 / 57.2 | 47.0 / 24.1 | ours lit centroid pulled to the crown glow; lit-pixel vs object centroid口径 differ | unmeasurable | frames.csv f1116; L11 |
| 11 | hold f1116 · t37.20 | count vs obj_n | obj_n 5,623 | 988 nodes / 987 links (979 wire, 8 lit) / 988 dots | content target, not a cost ceiling; no deficit language | by design | L9; frames.csv f1116 |
| 11 | hold f1116 · t37.20 | luma | lum 10.4 | median 8.0 / mean 16.3 | ours mean over the reference on sparse additive lines; median at floor; stand-in brightness pays C24 | by design | L11 |
| 11 | hold f1116 · t37.20 | lit share | — (obj_n only) | lit 5.21 % | reference side gives no lit share | unmeasurable | frames.csv f1116 |
| 11 | hold f1116 · t37.20 | camera dx/dy | pull-back −20,+70 px/s; punch −190,+82; glide +100,−29; hold 0,+2 · CSV 34/34, 76/76, 55/55 | probe A pull-back → B punch → C glide right → D hold; pose in probe only | four-phase move kept; film rig pose function still null, pays C23 | by design | C10; L10; camera.md · Slot 11; C23 |
| 11 | hold f1116 · t37.20 | zoom | −17 %/s (×0.83) → +78 → −27 %/s | 1.00 → 0.83 → 1.28 → 1.05 → 1.00 | law and beats match the designed curve | by design | C10; L10 |
| 11 | hold f1116 · t37.20 | roll | +2 then −1 °/s, hold 0 | 0 → +2° → −1° → 0 | roll only on the named glide/punch beats | by design | K15; L10 |
| 11 | leave f1206 · t40.20 | content/subject | tree collapsing to vertical streaks, warp toward s12 | links streak vertically on a sinusoidal x-displacement, warp on | leave verb kept; not a fade | by design | C10; L11 |
| 11 | leave f1206 · t40.20 | bbox W×H | 98.8 × 72.7 | 60.9 × 30.0 | ours streak band narrower and lower; exit streak magnitude/spread stand-in pays C24 + T2.2 camera line | unintended | L11; frames.csv f1206 |
| 11 | leave f1206 · t40.20 | centroid x,y | 63.5 / 66.5 | 49.7 / 21.0 | ours mass rides higher in frame; exit pose owed mount;口径 differs | unmeasurable | frames.csv f1206; C23 |
| 11 | leave f1206 · t40.20 | luma | lum 10.8 | median 8.0 / mean 27.0 | ours mean brighter on the lit streak; stand-in tone pays C24 | by design | L11 |
| 11 | leave f1206 · t40.20 | lit share | obj_n 5,997 | lit 9.89 % | reference side records count only | unmeasurable | frames.csv f1206 |
| 11 | leave f1206 · t40.20 | camera dx/dy | hold 0,+2 · CSV 55/55 | probe E streak-and-warp leave | reference CSV fit ok; ours exit streak magnitude is a probe stand-in owed mount | unintended | L10; L11; C24 |
| 12 | arrive f1224 · t40.80 | content/subject | black rain streak off the shattered tree, head lower-left | ink whole from frame 0: circle + diameter + chords, head at A | reference arrive is the shatter rain; ours opens on the standing figure (K13) | by design | C11; K13; L4 |
| 12 | arrive f1224 · t40.80 | hud/copy | 2025.07 · IMO 金牌 · subtitle AI 在国际数学奥林匹克达到金牌水平 | no HUD string mounted | copy waits for mount; clock carries IMO 2025 / IMO graders: 35 of 42 points, gold-medal level. | by design | C24; film/timing.js s12 |
| 12 | arrive f1224 · t40.80 | bbox W×H | 10.2 × 43.0 | 97.1 × 54.9 | ours already spans the figure band at frame 0; reference still in the rain streak; K13 set present from frame 0, phase alignment loose | by design | K13; L6; frames.csv f1224 |
| 12 | arrive f1224 · t40.80 | centroid x,y | 22.9 / 77.7 | 46.5 / 54.6 | arrive states differ by design; centroid口径 differs | unmeasurable | frames.csv f1224 |
| 12 | arrive f1224 · t40.80 | luma | lum 3.1 | median 8.0 / mean 9.5 | stand-in tone pays C24 | by design | L6 |
| 12 | arrive f1224 · t40.80 | lit share | obj_n 116 | lit 0.83 % | reference side records count only | unmeasurable | frames.csv f1224 |
| 12 | arrive f1224 · t40.80 | camera dx/dy | fit 0.0 / 207 — no tracked motion at the blur | probe A punch through shatter, zoom 0.84 → 1.00 | reference fit empty in the blur | unmeasurable | camera.csv f1224; L5 |
| 12 | hold f1347 · t44.90 | content/subject | plane figure: two circles, diameter, chords, secant, labels A–Γ, head left-mid | paper figure: circles, diameter, chords, secant, stations A–P, head at A | figure grammar kept; labels restaged A–P, E flare dropped | by design | C11; evidence.md row 12 |
| 12 | hold f1347 · t44.90 | hud/copy | 2025.07 · IMO 金牌 · subtitle | no HUD string mounted | copy waits for mount | by design | C24; film/timing.js s12 |
| 12 | hold f1347 · t44.90 | bbox W×H | 74.4 × 70.3 | 77.5 × 68.5 | +3.1 / −1.8 pp; letter sprites stand past the station bbox on width; sprite size/label offset stand-in pays C24 station mount + T3.2 camera line | unintended | L6; frames.csv f1347 |
| 12 | hold f1347 · t44.90 | centroid x,y | 45.3 / 62.6 | lit 44.0 / 56.0 (station centre 46.1 / 56.2) | x within 1.3 pp; ours centre higher by 6.6 pp; lit-pixel vs object centroid口径 differ | unmeasurable | L6; frames.csv f1347 |
| 12 | hold f1347 · t44.90 | count vs obj_n | obj_n 914 | ink 7 elements / 16 stations / 16 labels / 240 stars | content target, not a ceiling | by design | L4; frames.csv f1347 |
| 12 | hold f1347 · t44.90 | luma | lum 6.2 | median 8.0 / mean 11.5 | ours mean over on sparse ink + stars; stand-in tone pays C24 | by design | L6 |
| 12 | hold f1347 · t44.90 | lit share | — | lit 1.83 % | reference side gives no lit share | unmeasurable | frames.csv f1347 |
| 12 | hold f1347 · t44.90 | camera dx/dy | hold push −3,+2 px/s · CSV 160/160; head creeps ≤27 px/s | probe B frontal hold, creep to ×1.13, no track, no roll | hold push kept as the ×1.13 creep; track/roll absent by grammar | by design | C11; K15; L5; camera.md · Slot 12 |
| 12 | hold f1347 · t44.90 | zoom | +2 %/s (×1.13) | creep ×1.13 | matches | by design | C11; L5 |
| 12 | hold f1347 · t44.90 | roll | 0 | 0 | — | by design | K15; L5 |
| 12 | leave f1401 · t46.70 | content/subject | figure enlarged, ready to fly off up-left | figure group ×1.45, flies up-left (−1.9, +1.8), stars left behind | exit verb kept; not a fade | by design | C11; L5; L6 |
| 12 | leave f1401 · t46.70 | bbox W×H | 92.7 × 70.3 | 75.4 × 93.1 | ours tall in frame, shifted up-left; exit flight magnitude stand-in pays T3.2 camera line + C24 | unintended | L6; frames.csv f1401 |
| 12 | leave f1401 · t46.70 | centroid x,y | 52.6 / 61.0 | 41.0 / 44.9 | ours up-left of reference; exit pose stand-in,口径 differs | unmeasurable | L6; frames.csv f1401 |
| 12 | leave f1401 · t46.70 | luma | lum 8.8 | median 8.0 / mean 11.2 | stand-in tone pays C24 | by design | L6 |
| 12 | leave f1401 · t46.70 | lit share | obj_n 8,770 | lit 1.74 % | reference side records count only | unmeasurable | frames.csv f1401 |
| 12 | leave f1401 · t46.70 | camera dx/dy | CSV 0.68 / 212 | probe C exit ×1.45 up-left | partial fit; exit pose owed mount | unmeasurable | camera.csv f1401; L5; C23 |
| 13 | arrive f1428 · t47.60 | content/subject | wireframe solids embryo, floating model-name label, red head | 15-bone strand frame + parked head glow; no second solid, no world label | embryo stage kept; rival model labels dropped | by design | C12; L12 |
| 13 | arrive f1428 · t47.60 | hud/copy | 2026.02 · 开始参与创造自己 (sub title ticking to .04) | no HUD string mounted | copy waits for mount; clock carries GR00T N1.7 / A 3B model turns video and words into motion. | by design | C24; film/timing.js s13 |
| 13 | arrive f1428 · t47.60 | bbox W×H | 30.2 × 5.2 | 29.4 × 33.9 | ours frame + glow stand taller; reference embryo is a thin horizontal sliver; part-order/arrival offset stand-in pays C24 + T4.2 camera line | unintended | L12; L14; frames.csv f1428 |
| 13 | arrive f1428 · t47.60 | centroid x,y | 68.4 / 54.8 | 44.2 / 25.8 | arrive states differ; centroid口径 differs | unmeasurable | frames.csv f1428 |
| 13 | arrive f1428 · t47.60 | luma | lum 4.2 | median 8.0 / mean 9.0 | stand-in tone pays C24 | by design | L14 |
| 13 | arrive f1428 · t47.60 | lit share | obj_n 185 | lit 0.40 % | reference side records count only | unmeasurable | frames.csv f1428 |
| 13 | arrive f1428 · t47.60 | camera dx/dy | fling +180,+234 px/s, zoom +42 %/s — thin fit, note value only · CSV 3/13, 0.79/255 at anchor | probe A fling, zoom 0.86 → 1.00, roll 0 | reference thin fit, speed unmeasurable; move itself by design; ours pose in probe only | unmeasurable | camera.csv f1428; evidence.md row 13; L13 |
| 13 | hold f1584 · t52.80 | content/subject | two ribbed grey wireframe spheres stacked, one rebuilding; no human body | one assembled lit-solid voxel body, seven parts joined on the strand frame | two separate solids → one body producing motion; dense mesh moiré not rebuilt | by design | C12; evidence.md row 13; L12 |
| 13 | hold f1584 · t52.80 | hud/copy | 2026.04 · 开始参与创造自己 · sub 新模型帮忙调试了自己的训练和部署 | no HUD string mounted | copy waits for mount | by design | C24; film/timing.js s13 |
| 13 | hold f1584 · t52.80 | bbox W×H | 41.2 × 51.6 | 42.5 × 50.0 | +1.3 / −1.6 pp — within band | by design | L14; frames.csv f1584 |
| 13 | hold f1584 · t52.80 | centroid x,y | 56.2 / 67.0 | 47.7 / 47.4 | ours body centred higher in frame; x −8.5 pp; object vs lit-pixel centroid口径 differ, framing owed mount | unmeasurable | frames.csv f1584; L14 |
| 13 | hold f1584 · t52.80 | count vs obj_n | obj_n 46,479 | 556 body voxels / 15 bones / 7 exit spheres | content target, not a ceiling | by design | L12; L14; frames.csv f1584 |
| 13 | hold f1584 · t52.80 | luma | lum 16.9 | median 8.0 / mean 29.7 | ours lit-solid faces over void read brighter than the reference dark wireframe; material re-homed by C12, key/fill ratios stand in to C24 | by design | L12; L14 |
| 13 | hold f1584 · t52.80 | lit share | — | lit 15.69 % | reference side gives no lit share | unmeasurable | frames.csv f1584 |
| 13 | hold f1584 · t52.80 | camera dx/dy | hold +6,+38 px/s · CSV 76/85; glide +102,+91 then −25,+38 · CSV 78/88 | probe B hold near-frontal; C glide out 3.600–4.550 then back | hold + glide out/back kept; film rig pose still null, pays C23 | by design | C12; L13; camera.md · Slot 13; C23 |
| 13 | hold f1584 · t52.80 | zoom | +1 %/s hold; +3 then +5 %/s glide | 1.00 → 1.01 hold; 1.01 → 1.03 out; 1.03 → 1.05 return | matches designed law | by design | L13 |
| 13 | hold f1584 · t52.80 | roll | −3.4 then +1.6 °/s, glide only | −3.4° out leg, +1.6° return; 0 through A and B | roll only on the named glide | by design | K15; L13 |
| 13 | leave f1626 · t54.20 | content/subject | two wireframe spheres expanding | parts contract to seven spheres, one per part; hand-off to s14 cloud | exit morph kept; shape change, not a fade | by design | C12; L14 |
| 13 | leave f1626 · t54.20 | bbox W×H | 77.5 × 65.4 | 39.5 × 49.6 | ours sphere cluster narrower; part offsets/exit morph stand-in pays C24 + T4.2 camera line | unintended | L14; frames.csv f1626 |
| 13 | leave f1626 · t54.20 | centroid x,y | 50.1 / 51.9 | 47.0 / 48.7 | within 3.1 pp both axes; object vs lit-pixel centroid口径 still differs | unmeasurable | L14; frames.csv f1626 |
| 13 | leave f1626 · t54.20 | luma | lum 23.3 | median 8.0 / mean 38.8 | ours mean brighter on the lit exit spheres; stand-in tone pays C24 | by design | L14 |
| 13 | leave f1626 · t54.20 | lit share | obj_n 52,559 | lit 16.22 % | reference side records count only | unmeasurable | frames.csv f1626 |
| 13 | leave f1626 · t54.20 | camera dx/dy | fit 0.0 / 400 — no tracked motion | probe C return leg | reference fit empty at this anchor | unmeasurable | camera.csv f1626; L13 |
| 14 | arrive f1656 · t55.20 | content/subject | mesh sphere shell + small lower spheres, beam through screen | additive dust embryo around the landing ring; no island, no world token | sphere → island replaced by candidate field settling on one site | by design | C13; evidence.md row 14; L18 |
| 14 | arrive f1656 · t55.20 | hud/copy | 2026.06 | no HUD string mounted; no typed prompt | copy and prompt wait for mount; clock carries Mythos 5 / Unaided, candidates for 9 of 14 drug targets. | by design | C24; film/timing.js s14 |
| 14 | arrive f1656 · t55.20 | bbox W×H | 49.6 × 62.8 | 99.5 × 54.1 | ours field already spans wide across the head; reference shell still compact; cohort spread/density stand-in pays C24 + T5.2 camera line | unintended | L18; L20; frames.csv f1656 |
| 14 | arrive f1656 · t55.20 | centroid x,y | 51.5 / 55.7 | 49.8 / 22.8 | ours mass rides overhead; cohort layout stand-in,口径 differs | unmeasurable | frames.csv f1656 |
| 14 | arrive f1656 · t55.20 | luma | lum 22.8 | median 0.7 / mean 4.1 | ours head frame far darker; void stand-in, not the reference dawn; exposure/stand-in tone pays C24 lighting reconcile + T5.2 camera line | unintended | L19; L20; frames.csv f1656 |
| 14 | arrive f1656 · t55.20 | lit share | obj_n 48,287 | lit 0.37 % | reference side records count only | unmeasurable | frames.csv f1656 |
| 14 | arrive f1656 · t55.20 | camera dx/dy | fit 0.0 / 395 — no tracked speed on the fill | probe A fill: az −16°, el 9°, d 15.401 u, roll 0 | reference fill has no tracked motion | unmeasurable | camera.csv f1656; L19 |
| 14 | hold f1686 · t56.20 | content/subject | precipitating voxel island (green top / brown strata / dark base) under a white ellipse landing ring, beam through screen, typed prompt 做一个我｜ (caret typing) | additive dust column over the landing ring; no island, no prompt, no world token | island content replaced by candidate cloud + site ring by design | by design | C13; evidence.md row 14; L18 |
| 14 | hold f1686 · t56.20 | hud/copy | 2026.06 · prompt 做一个我｜ (caret typing) | no HUD string, no prompt sprite mounted | prompt device and strings wait for mount | by design | C24; L18 |
| 14 | hold f1686 · t56.20 | bbox W×H | 64.6 × 74.6 | in-window t3.800: dense 94.5 × 58.9 [any-lit 100.0 × 64.8] | width over band; dense-row height under by 15.7 pp; sparse rim stays under threshold; void stand-in exposure + framing debt pays C24 mount batch + T5.2 camera line, not a system fault | unintended | L19; L20; frames.csv f1686 |
| 14 | hold f1686 · t56.20 | centroid x,y | 54.9 / 52.3 | 47.7 / 35.8 | ours column overhead of the ring; cohort layout stand-in,口径 differs | unmeasurable | frames.csv f1686 |
| 14 | hold f1686 · t56.20 | count vs obj_n | obj_n 46,358 | 46,358 particles | matches the design obj_n | by design | L18; space.md · Slot 14 |
| 14 | hold f1686 · t56.20 | luma | lum 21.7 | median 0.7 / mean 20.4 | mean within 1.3 luma; median at void floor — thick centre clamps to dust token, rim below threshold 96; exposure/clamp debt pays C24 + T5.2 camera line | unintended | L19; L20; frames.csv f1686 |
| 14 | hold f1686 · t56.20 | lit share | — | lit 14.69 % | reference side gives no lit share | unmeasurable | frames.csv f1686 |
| 14 | hold f1686 · t56.20 | camera dx/dy | glide −226,+112 px/s, roll +10 °/s [CSV partial −95,+47, roll +4.3 · 8/19] | probe B glide left: az −36°, el 11°, d 14.2 u, roll 12° | glide-with-roll kept; bearings/distance stand-ins; reference side screen only, partial fit | by design | C13; K21; L19; camera.csv f1686 |
| 14 | hold f1686 · t56.20 | zoom | −3 %/s | B glide holds d 14.2 u (no zoom beat booked) | film camera row still null; probe carries no zoom beat here, pose function owed mount | unmeasurable | C23; L19 |
| 14 | hold f1686 · t56.20 | roll | +10 °/s [CSV +4.3] | +12° on the glide | inside the grammar's band; glide roll named in the row | by design | K15; C13; L19 |
| 14 | tail f1710 · t57.00 | content/subject | dusk mauve sky, voxel terrain streaming in below; prompt 做一个我的世界 | no in-window frame: probe tail t8.333 and exit t8.433 fall past the film slot's 5.3333 s | dive/settle state exists only in the probe draft; film slot ends at the B-glide boundary; owed to re-anchor next round + mount | unmeasurable | L18; L20; L31; C27 |
| 14 | tail f1710 · t57.00 | hud/copy | 2026.06 · prompt 做一个我的世界 | none mounted | copy waits for mount | by design | C24 |
| 14 | tail f1710 · t57.00 | bbox W×H | 99.8 × 74.6, lum 83.4, obj_n 261,757 | — | no in-window ours frame to band-compare | unmeasurable | frames.csv f1710 |
| 14 | tail f1710 · t57.00 | camera dx/dy | dive onto island, zoom +86 %/s, roll +1 °/s — thin fit; CSV 0/142 | probe C dive 5.300–8.467 (az −22°, el 17°, d 5.6 u, roll 16°) — outside the film window | reference dive thin fit; ours dive beat unreachable inside the film slot | unmeasurable | evidence.md row 14; L19; camera.csv f1710 |
| 14 | leave f1725 · t57.50 | content/subject | terrain + held sentence for slot 15 | probe exit t8.433 likewise outside the film window; not entered on the sheet | — | unmeasurable | frames.csv f1725; L20; L31 |
| 14 | leave f1725 · t57.50 | bbox W×H | 99.8 × 74.6, lum 104.8, obj_n 272,273 | — | reference fit 0.0 / 389; no in-window ours frame | unmeasurable | frames.csv f1725; camera.csv f1725 |
| 11 | slot | duration/window | film clock f1120–1264 = 144 f / 4.800 s (ref node 33.7–40.2 = 6.50 s; re-cut by design) | probe SLOT_START 1504, 140 f / 4.6667 s (f1504–1643) | probe anchor and length do not match the film clock; 1504 never existed in `film/timing.js`; owner T2.1, re-anchor next round before mount | unintended | L9; L31; C27; film/timing.js; camera.md · Slot 11 |
| 12 | slot | duration/window | film clock f1264–1408 = 144 f / 4.800 s (ref node 40.2–46.7 = 6.50 s) | probe SLOT_START 1644, 99 f / 3.300 s (f1644–1742) | probe 45 f / 1.500 s short of the film slot; owner T3.1 | unintended | L4; L31; C27; film/timing.js; camera.md · Slot 12 |
| 13 | slot | duration/window | film clock f1408–1568 = 160 f / 5.3333 s (ref node 46.7–54.2 = 7.50 s) | probe SLOT_START 1743, 165 f / 5.500 s (f1743–1907) | probe 5 f / 0.167 s over the film slot; owner T4.1 | unintended | L12; L31; C27; film/timing.js; camera.md · Slot 13 |
| 14 | slot | duration/window | film clock f1568–1728 = 160 f / 5.3333 s (ref node 54.2–57.5 = 3.30 s) | probe SLOT_START 1774, 254 f / 8.4667 s (f1774–2027), +94 f / 3.133 s over | probe's last 3.133 s (B/C boundary onward) does not exist in the film slot; t5.500 and t8.333 stills are probe-only states; owner T5.1 | unintended | L18; L20; L31; C27; film/timing.js; camera.md · Slot 14 |
| 11–14 | every frame | watermark | `X-vision bilibili` platform watermark, top-left, on every reference still | none in ours | reference-side platform watermark; not our delta, excluded from every other axis | by design | frames.csv still set; reference capture provenance |

## 相位判读

- **f1116 = s11 hold.** White wire search tree, one lit path up-right, italic *Wait.* label, red head lower-centre; matches ledger row 11. Our hold f1192 (local 2.400) is the probe D frontal-hold state.
- **f1347 = s12 hold.** Plane geometry (circles, diameter, chords, secant, points A–Γ), red head left-mid; matches ledger row 12. Our hold f1334 (local 2.333) is the probe B hold at one reading distance.
- **f1584 = s13 hold.** Two grey ribbed wireframe solids stacked, no human body; the reference side never builds a body (nodes.csv 13, readings.md §13). The assembled body is our C12 replacement, not a mis-framed reference frame — no other s13 frame carries a body. Our hold f1493 (local 2.833) is the probe B step-join hold.
- **f1686 = s14 hold; f1710 = s14 tail.** f1686 is a voxel island under a white ellipse ring with a typing prompt; our C13 replaces that island with the candidate dust field, so this is a `content/subject` difference by design, not a band error. Re-checked against the true 5.3333 s film slot: our probe hold t5.500 maps past slot end (f1728) and is excluded; the in-window comparison still uses f1682 (local 3.800, end of the B glide), four frames off the reference hold f1686. The probe's t5.500 column-over-ring frame and t8.333 settled-disc frame are post-window states the film slot never reaches.

## 计数口径

- Reference `obj_n` at hold is the reference scene's object count, the design's content target — never this probe's cost ceiling; no "X % fewer" deficit language is used.
- s11 ref 5,623 ↔ ours 988 nodes / 987 links / 988 dots (L9); s12 ref 914 ↔ ours ink 7 / 16 stations / 16 labels / 240 stars (L4); s13 ref 46,479 ↔ ours 556 voxels / 15 bones / 7 spheres (L12, L14); s14 ref 46,358 ↔ ours 46,358 particles (L18).
- Lit share, median/mean luma and centroid are measured on our stills at threshold 96, share 0.25; the reference CSV records `obj_n`, band bbox and mean luma only — the two sides are not a same-口径 share comparison.

## 记录错误

- **Probe window anchor.** L4 / L9 / L12 / L18 record probe windows f1644–1742 / f1504–1643 / f1743–1907 / f1774–2027; the committed clock has s11 f1120–1264, s12 f1264–1408, s13 f1408–1568, s14 f1568–1728. `git log -S "1504" -- film/timing.js` zero hits: the 1504 window never existed in the film clock. Recorded as L31 / C27; this pass reports only, the re-anchor runs the next round.
- **Island count drift (slots 15/16, not 11–14).** L2's 53,931 (leaf 1,250 / loam 52,478 / water 203, max y 11, 14 trees) is the stale v2 number; an independent headless read of `probes/s16` facts gives **52,555** (1,230 / 51,122 / 203, max y 9.5, 12 trees), matching L15 / L21 / L30 and C26. L2's historical text is not rewritten by convention; the v2→v3 drift is logged there.
- **s14 out-of-window stills.** L20's hold f1939 (t5.500) and dive/exit t8.333 / 8.433 readings describe probe-only states past the film slot's 5.3333 s; they are not film-slot frames and are excluded from the sheet. The in-window s14 comparison rests on t0.100 and t3.800 only.
