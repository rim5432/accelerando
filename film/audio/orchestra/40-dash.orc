; 40-dash.orc - the red head's grains between stations.

instr Grain
  iamp = p4
  ipan = p5
  ihz1 = p6
  ihz2 = p7
  kenv linseg 0, 0.0015, iamp, p3 - 0.0015, 0
  kf linseg ihz1, p3, ihz2
  a oscili kenv, kf
  anoise rand kenv * 0.45
  aHP buthp anoise, 900
  asig = a + aHP
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs asig * kL, asig * kR
endin
