; 10-bed.orc - the unbroken bed under the film.

instr Bed
  iamp = 0.045
  a1 oscili iamp * 0.50, 110
  a2 oscili iamp * 0.30, 165
  a3 oscili iamp * 0.20, 220
  a4 oscili iamp * 0.10, 55
  kswell = 1 + 0.015 * sin(2 * 3.14159265 * 0.07 * timeinsts())
  asig = (a1 + a2 + a3 + a4) * kswell
  outs asig, asig
  gaRevL = gaRevL + asig * 0.10
  gaRevR = gaRevR + asig * 0.10
endin
