; 30-arrival.orc - the arrival accent, the burst's low bloom, and the crash.

instr Accent
  iamp = p4
  ipan = p5
  kenv expon iamp, p3, 0.0001
  a oscili kenv, 90
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs a * kL, a * kR
endin

instr Boom
  iamp = p4
  ipan = p5
  if0 = p6
  if1 = p7
  kenv expon iamp, p3, 0.0001
  kf linseg if0, p3 * 0.55, if1
  a oscili kenv, kf
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs a * kL, a * kR
endin

instr Crash
  iamp = p4
  ipan = p5
  kenv expon iamp, p3, 0.0001
  kf linseg 58, p3 * 0.4, 34
  aLow oscili kenv * 0.85, kf
  anoise rand kenv * 0.35
  aCrack butlp anoise, 1400
  asig = aLow + aCrack
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs asig * kL, asig * kR
  gaRevL = gaRevL + asig * kL * 0.12
  gaRevR = gaRevR + asig * kR * 0.12
endin
