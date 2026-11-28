"""Cross-check s17 path across poses JSON, mirror timing, request block."""
import json, re, pathlib

root = pathlib.Path(__file__).resolve().parents[1]
poses = json.loads((root / "poses" / "s17.json").read_text(encoding="utf-8"))["camera"]["path"]["poses"]
print("poses keys:", len(poses), "first/last:", poses[0]["f"], poses[-1]["f"])

mt = (root / "rehearsal" / "s17" / "film" / "timing.js").read_text(encoding="utf-8")
m = re.search(r"camera:\s*\{[^}]*poses:\s*\[(.*?)\]\s*\}\s*\}", mt, re.S)
assert m, "mirror timing path not found"
for k in poses:
    assert str(k["f"]) in m.group(1), k["f"]
print("mirror timing covers all", len(poses), "film frames")

rq = (root / "requests" / "s17.md").read_text(encoding="utf-8")
for k in poses:
    assert "f: %d" % k["f"] in rq, k["f"]
print("request block covers all frames")

s16 = json.loads((root / "poses" / "s16.json").read_text(encoding="utf-8"))
print("s16 camera mount:", s16.get("camera", {}).get("mount", "null"))
print("OK")
