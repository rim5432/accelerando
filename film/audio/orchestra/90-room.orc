; 90-room.orc - the small reverb room.

instr Verb
  aL, aR reverbsc gaRevL, gaRevR, 0.55, 5200
  outs aL * 0.55, aR * 0.55
  gaRevL = 0
  gaRevR = 0
endin
