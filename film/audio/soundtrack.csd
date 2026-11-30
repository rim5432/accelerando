<CsoundSynthesizer>
<CsOptions>
-n
</CsOptions>
<CsInstruments>
; The film's soundtrack orchestra, split by element. The score is generated per cue table by
; stages/stage9/work/sound-lab/build_demo.py; this file stands alone with a stub that ends it.
#include "orchestra/00-system.orc"
#include "orchestra/10-bed.orc"
#include "orchestra/20-grid.orc"
#include "orchestra/30-arrival.orc"
#include "orchestra/40-dash.orc"
#include "orchestra/50-device.orc"
#include "orchestra/90-room.orc"
</CsInstruments>
<CsScore>
; no score here: generated per cue table. The stub ends the file when it is run alone.
; s04 AlexNet - decode (event map line decode, transient + sparse accent).
; Frame: change.decode f312 = change.arrive f320 - 8 frames, the offbeat half a pulse early
; (film/timing.js NODES slot 4; CHANGE decode = arrive - 8; pulse 16 frames = 0.533333 s).
; Time: t = f312 / 30 fps = 10.400000 s, derived from the clock frame, not a typed second.
; Tick (50-device.orc): 1800 Hz band, 1.6x 2880 Hz harmonic; 30 ms; amp 0.020; pan 0.5.
; Accent (30-arrival.orc): 90 Hz sparse accent; 200 ms; amp 0.060, held under the 0.30 arrival.
i "Tick" 10.400000 0.0300 0.0200 0.500 1800.0
i "Accent" 10.400000 0.2000 0.0600 0.500
e
</CsScore>
</CsoundSynthesizer>
