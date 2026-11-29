; 50-device.orc - a device's own beats: decode tick, correction clunk, piece tap, taken air.

instr Tick
  iamp = p4
  ipan = p5
  ihz = p6
  kenv expon iamp, p3, 0.0001
  anoise rand kenv
  aBP butbp anoise, ihz, 420
  a oscili kenv * 0.55, ihz * 1.6
  asig = aBP + a
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs asig * kL, asig * kR
endin

instr Clunk
  iamp = p4
  ipan = p5
  kenv expon iamp, p3, 0.0001
  kf linseg 150, p3 * 0.6, 74
  a oscili kenv, kf
  anoise rand kenv * 0.5
  aLP butlp anoise, 380
  asig = a + aLP
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs asig * kL, asig * kR
  gaRevL = gaRevL + asig * kL * 0.10
  gaRevR = gaRevR + asig * kR * 0.10
endin

instr Tap
  iamp = p4
  ipan = p5
  im1 = p6
  im2 = p7
  kenv expon iamp, p3, 0.0001
  a1 oscili kenv, im1
  a2 oscili kenv * 0.55, im2
  a3 oscili kenv * 0.22, im2 * 1.9
  anoise rand kenv * 0.6
  aC buthp anoise, 2500
  asig = a1 + a2 + a3 + aC * 0.3
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs asig * kL, asig * kR
  gaRevL = gaRevL + asig * kL * 0.14
  gaRevR = gaRevR + asig * kR * 0.14
endin

instr Air
  iamp = p4
  ipan = p5
  if1 = p6
  if2 = p7
  kenv linseg 0, 0.002, iamp, p3 - 0.002, 0
  kf linseg if1, p3, if2
  anoise rand kenv
  aBP butbp anoise, kf, 700
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs aBP * kL, aBP * kR
endin
