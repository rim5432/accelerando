import sys, math, json
sys.path.insert(0, 'stages/stage5/mount/tools')
import convert as c

def rows(f0, park, probe_pose, path):
    frames = [p["f"] for p in path["poses"]]
    pvals = [p["p"] for p in path["poses"]]
    tvals = [p["t"] for p in path["poses"]]
    rvals = [p["r"] for p in path["poses"]]
    out = []
    for k in range(160):
        t = k / 30
        f = f0 + k
        pr = probe_pose(t)
        fp = c.keyed(pvals, frames, f)
        ft = c.keyed(tvals, frames, f)
        fr = c.keyed([[r] for r in rvals], frames, f)[0]
        fP = [fp[i] * c.PIXEL + park[i] for i in range(3)]
        fT = [ft[i] * c.PIXEL + park[i] for i in range(3)]
        dP = math.sqrt(sum((fP[i]-pr["P"][i])**2 for i in range(3))) / c.PIXEL
        dT = math.sqrt(sum((fT[i]-pr["T"][i])**2 for i in range(3))) / c.PIXEL
        out.append((f, round(dP,1), round(dT,1), round(fr-pr["roll"],2)))
    return out

print("=== s13 rows (f, pos_px, tgt_px, roll_d) ===")
for r in rows(1408, c.S13_PARK, c.s13_probe_pose, c.s13_path):
    print(r)
print("=== s14 rows ===")
for r in rows(1568, c.S14_PARK, c.s14_probe_pose, c.s14_path):
    print(r)
