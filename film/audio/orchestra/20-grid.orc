; 20-grid.orc - one click a pulse; the clock's audible grid.

instr Click
  iamp = p4
  ipan = p5
  kenv expon iamp, p3, 0.0001
  a oscili kenv, 1200
  kL = cos(ipan * 1.5707963)
  kR = sin(ipan * 1.5707963)
  outs a * kL, a * kR
endin
