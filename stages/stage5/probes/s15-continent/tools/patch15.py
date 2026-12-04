# usage: patch15.py <worktree> <poses15.txt> <poses16.txt> <poses17.txt>
# Frames 15, 16 and 17's camera lines in the worktree's STORYBOARD.md: the keys tools/line15.mjs prints, the seam
# poses checked against each other, the prose beside them. CRLF is kept.
import sys

wt, poses15, poses16, poses17 = sys.argv[1:5]
path = wt + "/STORYBOARD.md"
raw = open(path, "rb").read()
lines = raw.split(b"\r\n")
assert b"\n" not in b"".join(lines), "expected CRLF throughout"


def camera_line(frame):
    at = [i for i, line in enumerate(lines) if line.startswith(f"## Frame {frame} ".encode())]
    assert len(at) == 1, at
    cam = [i for i in range(at[0], at[0] + 12) if lines[i].startswith(b"- camera: ")]
    assert len(cam) == 1, cam
    return cam[0]


def keys(name):
    return " ".join(line.strip() for line in open(name, encoding="utf-8") if line.strip())


def first_last(keys_):
    parts = keys_.rstrip(";").split("; ")
    return parts[0], parts[-1]


def pt(key):
    q = key.split(" ")
    return q[q.index("p") + 1], q[q.index("t") + 1]


k15, k16, k17 = keys(poses15), keys(poses16), keys(poses17)
f15, l15 = first_last(k15)
f16, l16 = first_last(k16)
f17, l17 = first_last(k17)
assert l15.startswith("pose f1888 ") and f16.startswith("pose f1888 ") and pt(l15) == pt(f16), "the 15 to 16 seam"
assert l16.startswith("pose f2048 ") and f17 == l16, "the 16 to 17 seam"
assert l17.startswith("pose f2208 ") and "pose f2205 " in k17 and k17.count("pose f") == 53, "the fall's keys"

c15, c16, c17 = camera_line(15), camera_line(16), camera_line(17)
seam = lines[c15].decode("utf-8").split("; path x 0 z 0; ")[1].split(";")[0]
assert seam.startswith("pose f1728 p -179.9,5799.6,4022.7 "), seam

lines[c15] = (
    f"- camera: the head is away; path x 0 z 0; {seam}; {k15} "
    "the frame takes Frame 14's descent from the raised overlook and glides over the pixel island toward its far shore (f1728–1790.8); "
    "a climb of the continent's river from the shore, through the lake and the gorge to the col (f1790.8–1875); "
    "it lifts off the line there and begins its rise (f1875–f1888); "
    "the place is the line of the probe s15-continent from the shore to the col, on its own clock, entered 18 u high over the "
    "island with Frame 14's speed and acceleration kept; the lens opens over the entry and stands "
    "(lens f1728–f1764 66 °); no roll anywhere"
).encode("utf-8")
lines[c16] = (
    f"- camera: path x 0 z 0; {k16} "
    "the frame lifts off the line at the col, its speed carried, and climbs while its forward run spends itself, the "
    "view tilting down to the world beneath until the craft is at rest above the range's north side (f1888–f1996); "
    "a hold there, the whole continent in the picture and the pixel island at its foot, as the land's own light "
    "gathers to the gate (f1996–f2039); the lens stands open through the still and the gate, so the step out of the "
    "white is the world hanging in its rim of light with the corners dark; no roll anywhere"
).encode("utf-8")
lines[c17] = (
    f"- camera: path x 0 z 0; {k17} "
    "the fall: Frame 16's last key is this window's first, at rest; a drop over the range's north side to 125 u over "
    "the continent's base by f2174, its speed the smootherstep's own, 5.32 world units a frame at the turn with no "
    "step of speed there; a turn to level whose heading eases in and out, over the col and down the range's north "
    "slope and off the north rim, the last of it under black; the view straight down while the ground streams down "
    "the picture, pitching up from the turn's half to 48°; a level run under black to the gate; and the stand the law "
    "holds at Frame 18's dock, taken under the gate and held from f2205; the picture's up is the drop's own plane; "
    "the lens, open since Frame 15's entry, closes to the film's own under the black (lens f2197–f2205 38 °)"
).encode("utf-8")
open(path, "wb").write(b"\r\n".join(lines))
print("poses", k15.count("pose f"), k16.count("pose f"), k17.count("pose f"))
