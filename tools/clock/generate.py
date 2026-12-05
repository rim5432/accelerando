"""The film's clock: the one timing table every layer reads, generated.

Reads the design's nodes from STORYBOARD.md — each block's claim, what the HUD reads in it, and its
camera line, what the camera does in it — and the clock's constants from the constants below, and
writes

    film/timing.js          the table: the module every layer imports
    tools/clock/timing.json  the same table, for the Python tools
    STORYBOARD.md                    its windows, its acts and its clock block
    stages/stage3..5/design/plan.md  the window cell of each node's row
    frame.md                         the white gate's frames

so that every copy of a window equals the clock's output.

    python tools/clock/generate.py           write them
    python tools/clock/generate.py --check   write nothing; exit 0 if each equals what would be written

A free slot's length is its date's density on the design's curve, in whole pulses at a floor, at
the least speed that fills the frames the reserves leave (stage2/C10). The reserves are the
design's. Nothing is read back from the table: the table is this file's output, and a window
typed anywhere else is not read.
"""

from __future__ import annotations

import argparse
import json
import math
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
STORYBOARD = ROOT / "STORYBOARD.md"
FRAME = ROOT / "frame.md"
TABLE_JS = ROOT / "film" / "timing.js"
TABLE_JSON = HERE / "timing.json"
PLAN_SLOTS = {3: [2, 3, 4, 5], 4: [6, 7, 8, 9, 10], 5: [11, 12, 13, 14, 15, 16, 17, 18]}

FPS = 30
FRAMES = 2739
CURVE = {"k": 0.021541, "span": 76.75, "base": 1950}
DENSITY_R = 3.5
PULSE = 16
BAR = 64
FLOOR = 5
RESERVES = {0: 64, 1: 48, 2: 112, 16: 80, 17: 80, 18: 384, 19: 96, 20: 160, 21: 51}
ACTS = [
    ("Our games", [2, 3, 4, 5]),
    ("The field", [6, 7, 8, 9, 10]),
    ("The proof", [11, 12, 13, 14, 15, 16, 17, 18]),
    ("Frame", [0, 1, 19, 20, 21]),
]
# id, colour, slot, which end of the slot, how many frames
GATES = [("g01", "white", 16, 9), ("g02", "black", 17, 12)]
GATE_COLOUR = {"g01": "paper", "g02": "dip"}
# The change's steps, in frames from a node's first frame: the old copy clears as the odometer
# starts, the new title decodes on the offbeat, the device is arrived at on the next pulse, and the
# camera pushes onto it over the last of these.
CHANGE = {"clear": 0, "clearFor": 4, "decode": 8, "arrive": 16, "focusFor": 8}
CHANGED = list(range(2, 16))  # the frame's slots, the two gates and the last node say their own
ENDS = {0: "end", 1: "origin"}  # the two frame slots that stand where no dated row does

# A slot's own trail, or none: the frames its wake takes to cool once the head has struck, the
# frames its motion's band folds into the line over, and the line's standing light (beam.js and
# wake.js hold the film's own). Slot 12's dash is the one that carries the tree's arrival into the
# figure, so its wake stands through the construction instead of cooling in a second and a half.
# Slots 14–18 are the island's and the last node's: the film's curve runs through the island and its trail does not
# cool — `keep` is the frame the tube lights (0: already lit) and it stands through the fall and the proof to the reveal.
TRAILS = {
    12: {"cover": 0.45, "wake": 150, "band": 10, "light": 0.5},
    14: {"cover": 0.45, "wake": 420, "band": 10, "light": 0.5, "keep": 1652},
    15: {"cover": 0.45, "wake": 420, "band": 10, "light": 0.5, "keep": 0},
    16: {"cover": 0.45, "wake": 420, "band": 10, "light": 0.5, "keep": 0},
    17: {"cover": 0.45, "wake": 420, "band": 10, "light": 0.5, "keep": 0},
    18: {"cover": 0.45, "wake": 420, "band": 10, "light": 0.5, "keep": 0},
}


def x_of(year: float) -> float:
    """A date's place on the curve: 0 at the base year, 1 a span later."""
    u = year - CURVE["base"]
    return (math.exp(CURVE["k"] * u) - 1) / (math.exp(CURVE["k"] * CURVE["span"]) - 1)


def density(year: float) -> float:
    return 1 + DENSITY_R * x_of(year) ** 2


def pulses(speed: float, rho: float) -> int:
    return max(FLOOR, math.floor(speed * rho + 0.5))


def least_speed(rhos: list[float], free_pulses: int) -> float:
    """The least speed at which the free windows, in pulses, fill what the reserves leave."""
    lo, hi = 0.0, 100.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if sum(pulses(mid, r) for r in rhos) < free_pulses:
            lo = mid
        else:
            hi = mid
    return hi


HELD = "\0held"  # a claim that brings no date of its own: the year the last one left stays on
HUD_KEYS = ("date", "dateTo", "dateAt", "dateTill", "title", "sub", "lines", "exit", "dateSegments")


def parse_claim(claim: str, lines: list[str]) -> dict:
    """What the HUD reads in the window: the date and what it does there, the title, the subtitle."""
    hud = dict.fromkeys(HUD_KEYS)
    hud.update(date="", title="", sub="", exit=0, dated=False, dateSegments=None, dateTill=None)
    # A claim dated over days, with its copy: the year's day reel turns from the first day to the last across the
    # window and lands on the frame named — the event the last day belongs to —, and holds there.
    m = re.fullmatch(r'(\d{4}\.\d{2}\.\d{2}) → (\d{2})\.(\d{2}) · "([^"]*)" · "([^"]*)" · the days roll to ([\d.]+) s', claim)
    if m:
        hud.update(date=m[1], dateTo=f"{m[1][:5]}{m[2]}.{m[3]}", title=m[4], sub=m[5], dateTill=round(float(m[6]) * FPS), dated=True)
    # A slot whose card swaps month inside its own window carries a display sequence: the first date
    # still books the slot's place on the curve; `dates` only moves the HUD's month reel at its
    # absolute frames. Read by one slot alone; every other claim keeps the single-date grammar.
    m = re.fullmatch(r'(.+) · "([^"]*)" · "([^"]*)" · dates (.+)', claim)
    if m:
        segments = []
        for part in m[4].split(","):
            sm = re.match(r"\s*(\d{4}\.\d{2})@(\d+)\s*", part)
            if not sm:
                raise SystemExit(f"a dates segment is not <date>@<frame>: {part!r}")
            segments.append({"f": int(sm[2]), "date": sm[1]})
        hud.update(date=m[1].strip(), title=m[2], sub=m[3], dateSegments=segments, dated=True)
    elif m := re.fullmatch(r'(.+) · "([^"]*)" · "([^"]*)"', claim):
        hud.update(date=m[1].strip(), title=m[2], sub=m[3], dated=True)
    elif m := re.match(r"No copy\. The HUD reads (\d{4}) from ([\d.]+) s\.", claim):
        hud.update(date=m[1], dateAt=round(float(m[2]) * FPS), dated=True)
    elif m := re.match(r"No copy\. The year (?:holds|rolls) (\d{4}(?:\.\d+)?)(?: → (\d+))?\.", claim):
        to = m[2] and (f"{m[1][:4]}.{m[2]}" if "." in m[1] else m[2])  # "2026.06 → 09": a month alone is that year's
        hud.update(date=m[1], dateTo=to, dated=True)
    elif claim.startswith("No date. Two lines, typed."):
        typed = next((re.match(r'"([^"]+)" / "([^"]+)"', line) for line in lines if line.startswith('"')), None)
        if not typed:
            raise SystemExit(f"a claim names two lines and its block has none: {claim!r}")
        hud.update(date=HELD, lines=[typed[1], typed[2]])
    elif m := re.match(r"No date\. The HUD leaves in the first (\d+) frames\.", claim):
        hud.update(exit=int(m[1]))  # what leaves is the window before's: this one brings no date
    elif re.search(r"year|HUD|date|lines", re.sub(r"^No (?:copy|date)\.\s*", "", claim)):
        raise SystemExit(f"the claim says something of the HUD in a form not read: {claim!r}")
    return hud


# The named beats of a slot's own path (stage3/C10, C12; stage4/C39 adds the head's own): each a state
# of the one rig, its boundary frames and magnitudes read from the storyboard's camera line, never
# typed in a layer. A `lens` beat is beside those states: it names the lens, not a pose.
BEAT_WORDS = ("arrive", "drop", "push", "dive", "skim", "macro", "rise", "lift", "leave", "hold",
              "glide", "climb", "fall", "lens")


def parse_camera(line: str) -> dict:
    """What the camera does in the window, as far as the grammar is built: the head's burst, a
    close-up (the magnification it pushes to), a hold's creep (percent a second) or push (the
    magnification it reaches), a slide, and the slot's own beat path — each beat a state of the one
    rig with its boundary frames and magnitudes. The other moves a line names are read by the stage
    that builds the node."""
    camera = {}
    if re.search(r"\bhead bursts\b", line):
        camera["burst"] = True
    if m := re.search(r"close-up at ×(\d+(?:\.\d+)?)(?!\d)", line):
        camera["close"] = number(m[1])
    if m := re.search(r"(?:push|creep) of ([−-]\d+(?:\.\d+)?) %/s", line):
        camera["creep"] = number(m[1])
    if m := re.search(r"push (?:of|to) ×(\d+(?:\.\d+)?)(?!\d)", line):
        camera["push"] = number(m[1])
    if re.search(r"\bslide\b", line):
        camera["slide"] = True
    # The station's park point on the screen: x across, y below the centre in film pixels, the
    # framing that clears the HUD band (K17); a static offset, not a move.
    if m := re.search(r"aim\s+x\s*([−+-]?\d+(?:\.\d+)?)\s*,?\s*y\s*([−+-]?\d+(?:\.\d+)?)", line):
        camera["aim"] = {"x": number(m[1]), "y": number(m[2])}
    # The stand's own elevation in degrees from the station's plane, where a slot stands under its
    # station and looks up along it (stage4/C61): the dash takes it over its draw-back, and the recoil,
    # the hold and the station's frame stand on it. A stance, not a move.
    if m := re.search(r"\bstand elev\s*([−+-]?\d+(?:\.\d+)?)\s*°", line):
        camera["elev"] = number(m[1])
    # The stand's own azimuth about the station's normal (stage4/A38): a slot may stand on the other
    # side of its arc, where the road it draws reads from the side the reference reads it from.
    if m := re.search(r"\bstand azim\s*([−+-]?\d+(?:\.\d+)?)\s*°", line):
        camera["azim"] = number(m[1])
    # The stand's own roll about the ray it looks along, in degrees (stage4/C68): the camera stays on its
    # ray and the picture turns on it, so the road a stand reads can cross the frame as the reference's does.
    if m := re.search(r"\bstand roll\s*([−+-]?\d+(?:\.\d+)?)\s*°", line):
        camera["roll"] = number(m[1])
    # The dash's entrance (stage5/C53): px of the film the head starts above the frame's centre at the
    # dash's first frame, falling back onto the device by the dive. A window whose head runs out of the
    # top (the leave, below) hands the next shot a head in the sky; this is the next shot taking it.
    if m := re.search(r"\benter\s*([−+-]?\d+(?:\.\d+)?)\s*px", line):
        camera["enter"] = number(m[1])
    # The head away (stage5 · s13): a window that says so opens with the head where the window before
    # left it — its travel carried, not reset to the park — and holds it there until one of its beats
    # carries it. The first later window without the token brings it back to the frame (checked below).
    if re.search(r"\bthe head is away\b", line):
        camera["headAway"] = True

    # A slot's own path (stage3/C22): where the device's centre stands from the station's point, and the
    # camera's key poses in the device's frame, in px of the board — its place, the point it looks at on
    # the board's plane, and a roll in degrees. The beats beside it then only name the slot's phases. A key
    # may fall between two frames: a move can begin where the shutter is shut (slot 5's arrival).
    if m := re.search(r"\bpath\s+x\s*([−+-]?\d+(?:\.\d+)?)\s+z\s*([−+-]?\d+(?:\.\d+)?)", line):
        camera["path"] = {"x": number(m[1]), "z": number(m[2]), "poses": []}
    poses = re.findall(
        r"\bpose\s+f(\d+(?:\.\d+)?)\s+p\s*([−+-]?\d+(?:\.\d+)?),([−+-]?\d+(?:\.\d+)?),([−+-]?\d+(?:\.\d+)?)"
        r"\s+t\s*([−+-]?\d+(?:\.\d+)?)(?:,([−+-]?\d+(?:\.\d+)?))?,([−+-]?\d+(?:\.\d+)?)\s+r\s*([−+-]?\d+(?:\.\d+)?)"
        r"(?:\s+u\s*([−+-]?\d+(?:\.\d+)?),([−+-]?\d+(?:\.\d+)?),([−+-]?\d+(?:\.\d+)?))?",
        line,
    )
    if poses and "path" not in camera:
        raise SystemExit(f"a camera line carries poses and no path: {line!r}")
    for f, px, py, pz, tx, ty, tz, roll, ux, uy, uz in poses:
        # A pose looks at a point on the board's plane, written `t x,z`, or at one in the air, `t x,y,z`.
        target = [number(tx), number(ty), number(tz)] if ty else [number(tx), number(tz)]
        # A pose may name its picture's up, `u x,y,z` — the device's frame — or leave it to the world's up and its roll.
        pose = {"f": float(f) if "." in f else int(f), "p": [number(px), number(py), number(pz)], "t": target, "r": number(roll)}
        if ux:
            pose["u"] = [number(ux), number(uy), number(uz)]
        camera["path"]["poses"].append(pose)
    # A pose may instead stand on the rig's own law — `pose f1568 stand`, the pose the window would hold at that
    # frame with no path, or `pose f1674 stand f1568`, the one at a frame it names: how a path opens on the rest
    # the window before came to, and holds it (stage5 · s14).
    stands = re.findall(r"\bpose\s+f(\d+(?:\.\d+)?)\s+stand(?:\s+f(\d+(?:\.\d+)?))?", line)
    if stands and "path" not in camera:
        raise SystemExit(f"a camera line carries poses and no path: {line!r}")
    camera.get("path", {}).setdefault("poses", []).extend(
        {
            "f": float(f) if "." in f else int(f),
            "stand": float(at) if at and "." in at else int(at) if at else True,
        }
        for f, at in stands
    )
    if poses or stands:
        camera["path"]["poses"].sort(key=lambda p: p["f"])


    # A slot's own crossing onto its stand (stage4/C39): the rig's draw-back and crash do not run for
    # this node. Over f0–f1 the camera travels from the pose the window before came to rest in to this
    # node's stand, on the named ease, its aim following the head; it stands there from f1 to the
    # arrival pulse. The clause is pulled out before the beat pass so its own frames are not misread as
    # a beat: a beat may be named `arrive` as well, and a beat names no ease.
    beat_line = ";".join(seg for seg in line.split(";") if "pose f" not in seg)
    if m := re.search(r"arrive f(\d+)\s*[–-]\s*(\d+),\s*eased (out|in and out|in)(?!\d)", line):
        camera["arrive"] = {"f0": int(m[1]), "f1": int(m[2]), "ease": m[3]}
        beat_line = ";".join(seg for seg in line.split(";") if "arrive f" not in seg)

    beats = []
    for segment in beat_line.split(";"):
        word = next((w for w in BEAT_WORDS if re.search(rf"\b{w}\b", segment)), None)
        frames = re.search(r"f(\d+)\s*[–-]\s*f?(\d+)", segment)
        if not word or not frames:
            continue
        beat = {"name": word, "f0": int(frames.group(1)), "f1": int(frames.group(2))}
        if m := re.search(r"×\s*(\d+(?:\.\d+)?)(?!\d)", segment):
            beat["zoom"] = number(m[1])
        # The lens the beat opens to, vertical field of view in degrees at its f1, held until a later
        # beat names another: the rig reads it beside the pose, so a path window takes it too.
        if m := re.search(r"\blens\s+f\d+\s*[–-]\s*f?\d+\s+([−+\-]?\d+(?:\.\d+)?)\s*°", segment):
            beat["lens"] = number(m[1])
        if m := re.search(r"roll\s*([−+\-]\d+(?:\.\d+)?)", segment):
            beat["roll"] = number(m[1])
        if m := re.search(r"([−+\-]?\d+(?:\.\d+)?)\s*px/s", segment):
            beat["vy"] = number(m[1])
        if m := re.search(r"([−+\-]?\d+(?:\.\d+)?)\s*%/s", segment):
            beat["pct"] = number(m[1])
        if m := re.search(r"aim\s+([−+\-]?\d+(?:\.\d+)?)\s*px", segment):
            beat["aimY"] = number(m[1])
        # A beat's own across offset, px right of the stand's (stage4/C54): where the station lands.
        if m := re.search(r"\baim\s+x\s*([−+\-]?\d+(?:\.\d+)?)\s*px", segment):
            beat["aimX"] = number(m[1])
        # A beat that shakes trembles about its end, at most so many px of the film (stage4/C54).
        if m := re.search(r"\bshake\s+([−+\-]?\d+(?:\.\d+)?)\s*px", segment):
            beat["shake"] = number(m[1])
        # A beat that trembles keeps that tremor through its whole span, not only about its end (stage4/A59).
        if m := re.search(r"\btremble\s+([−+\-]?\d+(?:\.\d+)?)\s*px", segment):
            beat["tremble"] = number(m[1])
        # The beat's world-space descent below the station bench, in world units: the camera lowers
        # to the board's stone level by proximity, not by magnification (stage3/K5, rule 8).
        if m := re.search(r"down\s+([−+\-]?\d+(?:\.\d+)?)\s*u", segment):
            beat["drop"] = number(m[1])
        # The boom lowers the camera only, the aim staying put: a camera-only vertical offset, so
        # the view axis leaves the plate's normal and the near side opens at the macro.
        if m := re.search(r"boom\s+([−+\-]?\d+(?:\.\d+)?)\s*u", segment):
            beat["boom"] = number(m[1])
        # The picture-up boom: the stand rises along the picture's up (the slot 4 lift, the slot 5
        # rise), in world units.
        if m := re.search(r"\bup\s+([−+\-]?\d+(?:\.\d+)?)\s*u", segment):
            beat["up"] = number(m[1])
        # The camera's elevation above the board's plane, in degrees: the ray's angle off the
        # station's x-z tabletop, opening the descent from the overhead hold to the grazing macro.
        if m := re.search(r"elev\s+([−+\-]?\d+(?:\.\d+)?)\s*°", segment):
            beat["elev"] = number(m[1])
        # A beat that kicks is up to its speed in a few frames and decays (the rise past a device).
        if re.search(r"\bkick\b", segment):
            beat["kick"] = True
        # The head's own travel in the hold, px of the film: along the picture's up, and across it.
        if m := re.search(r"\bhead\s+([−+\-]?\d+(?:\.\d+)?)\s*px", segment):
            beat["headY"] = number(m[1])
        if m := re.search(r"\bhead\s+x\s+([−+\-]?\d+(?:\.\d+)?)\s*px", segment):
            beat["headX"] = number(m[1])
        beats.append(beat)
    if beats:
        beats.sort(key=lambda b: b["f0"])
        camera["beats"] = beats
    return camera


def number(digits: str) -> float | int:
    """A number as the storyboard writes it: its minus may be the typographic one."""
    value = float(digits.replace("−", "-"))
    return int(value) if value.is_integer() else value


def year_of(date: str) -> float | None:
    """The date's place in years; a range takes its first day; no date is None."""
    m = re.match(r"(\d{4})(?:\.(\d{2}))?", date)
    if not m:
        return None
    return int(m.group(1)) + (int(m.group(2)) / 12 if m.group(2) else 0.0)


def read_storyboard() -> list[dict]:
    text = STORYBOARD.read_bytes().decode("utf-8").replace("\r\n", "\n")
    blocks = re.split(r"^## Frame ", text, flags=re.M)[1:]
    if len(blocks) != 22:
        raise SystemExit(f"expected 22 blocks, found {len(blocks)}")
    nodes = []
    for slot, block in enumerate(blocks):
        lines = block.splitlines()
        head = re.match(r"(\d+)\s+—\s+(.+)$", lines[0].strip())
        if not head or int(head.group(1)) != slot:
            raise SystemExit(f"block {slot} has a bad heading: {lines[0]!r}")
        claim = next((line for line in lines if line.startswith("- claim:")), None)
        if claim is None:
            raise SystemExit(f"block {slot} has no claim line")
        hud = parse_claim(claim[len("- claim:") :].strip(), lines)
        camera = next((line for line in lines if line.startswith("- camera:")), None)
        if camera is None:
            raise SystemExit(f"block {slot} has no camera line")
        moves = parse_camera(camera[len("- camera:") :].strip())
        if hud["date"] == HELD:
            last = nodes[-1]["hud"]
            hud["date"] = last["dateTo"] or last["date"]  # what the window before left the year showing
        nodes.append({"slot": slot, "name": head.group(2).strip(), "hud": hud, "camera": moves or None})
    return nodes


def table() -> dict:
    nodes = read_storyboard()
    years: dict[int, float] = {}
    held = None
    for node in nodes:
        year = year_of(node["hud"]["date"]) if node["hud"]["dated"] else None
        if node["slot"] in ENDS:
            year = CURVE["base"] + (CURVE["span"] if ENDS[node["slot"]] == "end" else 0.0)
        elif year is None:
            year = held  # no dated row: the year the last one left
        else:
            held = year
        if year is None:
            raise SystemExit(f"slot {node['slot']} has no date and none held before it")
        years[node["slot"]] = year

    free = sorted(set(range(22)) - set(RESERVES))
    rhos = [density(years[s]) for s in free]
    speed = least_speed(rhos, (FRAMES - sum(RESERVES.values())) // PULSE)
    sizes = [0] * 22
    for slot, frames in RESERVES.items():
        sizes[slot] = frames
    for slot, rho in zip(free, rhos):
        sizes[slot] = pulses(speed, rho) * PULSE
    if sum(sizes) != FRAMES:
        raise SystemExit(f"the windows sum to {sum(sizes)}, not {FRAMES}")

    f0 = 0
    for node, size in zip(nodes, sizes):
        node.update({k: node["hud"][k] for k in HUD_KEYS})
        del node["hud"]
        node.update(
            id=f"s{node['slot']:02d}",
            kind="reserve" if node["slot"] in RESERVES else "free",
            f0=f0,
            f1=f0 + size,
            at=round(years[node["slot"]], 6),
            u=round(x_of(years[node["slot"]]), 6),
            change=None,
            trail=TRAILS.get(node["slot"]),
        )
        if node["slot"] in CHANGED:
            node["change"] = {
                "clear": f0 + CHANGE["clear"],
                "clearEnd": f0 + CHANGE["clear"] + CHANGE["clearFor"],
                "decode": f0 + CHANGE["decode"],
                "arrive": f0 + CHANGE["arrive"],
                "focusEnd": f0 + CHANGE["arrive"] + CHANGE["focusFor"],
            }
            c = node["change"]
            if not f0 <= c["clear"] < c["clearEnd"] < c["decode"] < c["arrive"] < c["focusEnd"] < node["f1"]:
                raise SystemExit(f"slot {node['slot']}: its change does not fit its window")
        arr = (node.get("camera") or {}).get("arrive")
        pulse = node["change"]["arrive"] if node["change"] else None
        if arr and not (pulse and node["f0"] <= arr["f0"] < arr["f1"] <= pulse):
            raise SystemExit(
                f"slot {node['slot']}: its crossing f{arr['f0']}-f{arr['f1']} "
                f"is not inside its window's dash, f{node['f0']}-{pulse}"
            )
        for beat in (node.get("camera") or {}).get("beats", []):
            if not node["f0"] <= beat["f0"] < beat["f1"] <= node["f1"]:
                raise SystemExit(
                    f"slot {node['slot']}: beat {beat['name']} f{beat['f0']}–f{beat['f1']} "
                    f"is outside f{node['f0']}–f{node['f1']}"
                )
            if "roll" in beat and beat["name"] != "dive":
                raise SystemExit(f"slot {node['slot']}: only the dive carries a roll (K15): {beat['name']}")
        poses = (node.get("camera") or {}).get("path", {}).get("poses", [])
        looks = [p for p in poses if not p.get("stand")]
        if looks and any(len(p["t"]) != len(looks[0]["t"]) for p in looks):
            raise SystemExit(f"slot {node['slot']}: its poses look at different kinds of point (on the plane, or in the air)")
        if looks and any("u" in p for p in looks) and not all("u" in p for p in looks):
            raise SystemExit(f"slot {node['slot']}: either every pose names its up or none does")
        last_pose = node["f0"] - 1
        # A path may open in the window before its own (stage4/C68) once that window has arrived and none of
        # its beats is running: it carries no path or crossing of its own. The rig reads the path from its
        # first key, so the line's first pose is the pose the window before stands in there.
        before = nodes[node["slot"] - 1] if node["slot"] else None
        rested = (
            before
            and before.get("change")
            and before.get("camera")
            and not (before["camera"].get("path") or before["camera"].get("arrive"))
        )
        if rested:
            last_pose = min(
                last_pose,
                max([before["change"]["arrive"]] + [beat["f1"] for beat in before["camera"].get("beats", [])]),
            )
        for pose in poses:
            if not last_pose < pose["f"] <= node["f1"]:
                raise SystemExit(
                    f"slot {node['slot']}: pose f{pose['f']} is outside f{last_pose + 1}–f{node['f1']} or not in order"
                )
            last_pose = pose["f"]

        f0 = node["f1"]

    # The head ends a window at its park, unless the window says it is away — the travel is then
    # carried into the next (systems/camera.js) — or its last carrier is a `leave` (stage5/C53),
    # the dash's own throw that the next window's `enter` takes back. Every away run must be
    # closed by a later window that does not say so: that window's first frame is when the head
    # returns to the frame, and the away window's row names it.
    away_run = None
    for node in nodes:
        cam = node.get("camera") or {}
        for key in ("headX", "headY"):
            carriers = [b for b in cam.get("beats", []) if key in b]
            if (
                carriers
                and carriers[-1][key] != 0
                and not cam.get("headAway")
                and carriers[-1]["name"] != "leave"
            ):
                raise SystemExit(f"slot {node['slot']}: its head's {key} does not return to its park")
        if cam.get("headAway"):
            away_run = node
        elif away_run is not None:
            # The named time the head returns to the frame: a record for the reader — the rig's
            # return is the carried travel spent across this window's dash (systems/camera.js).
            away_run["camera"]["headBack"] = away_run["f1"]
            away_run = None
    if away_run is not None:
        raise SystemExit(
            f"slot {away_run['slot']}: the head is away to the film's end; no window takes it back to the frame"
        )

    gates = [{"id": gid, "kind": kind, "f0": nodes[slot]["f1"] - count, "f1": nodes[slot]["f1"]} for gid, kind, slot, count in GATES]
    leaving = [node for node in nodes if node["exit"]]
    if len(leaving) != 1:
        raise SystemExit(f"{len(leaving)} claims name the HUD's exit; one was expected")
    return {
        "film": {"width": 1080, "height": 1920, "fps": FPS, "frames": FRAMES, "duration": FRAMES / FPS},
        "clock": {**CURVE, "r": DENSITY_R, "speed": round(speed, 6), "floor": FLOOR, "pulse": PULSE, "bar": BAR},
        "change": CHANGE,
        "nodes": nodes,
        "gates": gates,
        "hudExit": {"f0": leaving[0]["f0"], "f1": leaving[0]["f0"] + leaving[0]["exit"]},
    }


def js(value: object) -> str:
    return json.dumps(value, ensure_ascii=False)


PRINT_WIDTH = 100  # the formatter's (.prettierrc.json): the table's JSON is laid out as it keeps it


def table_json(value: object) -> str:
    """The table as JSON, an array of numbers that fits on its line written on it: the one place where Python's
    indented dump and the formatter's layout disagree — a pose's place, target or roll."""

    def joined(m: re.Match) -> str:
        one = m[1] + "[" + ", ".join(re.findall(r"-?\d+(?:\.\d+)?", m[2])) + "]"
        return one if len(one) <= PRINT_WIDTH else m[0]

    text = json.dumps(value, ensure_ascii=False, indent=2)
    return re.sub(r'(^[ \t]*"[^"]+": )(\[\n(?:[ ]+-?\d+(?:\.\d+)?,\n)*[ ]+-?\d+(?:\.\d+)?\n[ ]+\])', joined, text, flags=re.M) + "\n"


def table_js(t: dict) -> str:
    film, clock, change = t["film"], t["clock"], t["change"]
    out = f"""// The film's clock, generated by tools/clock/generate.py. Do not edit it: change the
// generator and run it. Every layer imports this file and reads a time from nowhere else.
//
// A window is a run of whole frames, from f0 up to, not including, f1. A free node's length is
// its date's density on the design's curve, in whole pulses at a floor, at the least speed that
// fills the frames the reserves leave; the reserves are the design's (stage2/C10). A node's u is
// its date's place on the clock, 0 at the base year and 1 a span later; `change` holds the five
// steps of the node change in frames, for the nodes that take the standard one. A node's `camera` is
// what its block's camera line says of the moves the film has built — `burst`, `close` at a
// magnification, `creep` in percent a second, `push` to a magnification, `slide`, `arrive` (a crossing
// onto the stand) and `beats` (its own path, the head's travel in it) — and null where it says none
// of them.
//
// A node's `date` is what the year shows at its window's first frame — held from the last dated claim
// where the claim brings none — and `dateTo`, with it, what it rolls or is typed to; `dateAt` is the
// frame the date first shows; `dateTill`, with a `dateTo` over days, the frame the day reel lands on.
// `lines` are the credit's two, typed in their window. A node's `trail` is a slot's own wake cooling
// — `wake` frames to cool, `band` frames for the motion's band, the line's `light` — and null where
// the film's own (beam.js, wake.js) stand.

export const FILM = {{ width: {film["width"]}, height: {film["height"]}, fps: {film["fps"]}, frames: {film["frames"]}, duration: {film["duration"]} }};

export const CLOCK = {{ k: {clock["k"]}, span: {clock["span"]}, base: {clock["base"]}, r: {clock["r"]}, speed: {clock["speed"]}, floor: {clock["floor"]}, pulse: {clock["pulse"]}, bar: {clock["bar"]} }};

// The change's steps, in frames from a node's first frame.
export const CHANGE = {{ clear: {change["clear"]}, clearFor: {change["clearFor"]}, decode: {change["decode"]}, arrive: {change["arrive"]}, focusFor: {change["focusFor"]} }};

export const NODES = [
"""
    for n in t["nodes"]:
        c = n["change"]
        change_txt = "null" if c is None else "{ clear: %d, clearEnd: %d, decode: %d, arrive: %d, focusEnd: %d }" % (
            c["clear"], c["clearEnd"], c["decode"], c["arrive"], c["focusEnd"])
        camera_txt = "null" if n["camera"] is None else "{ %s }" % ", ".join(
            f"{k}: {js(v)}" for k, v in n["camera"].items()
        )
        trail_txt = "" if n["trail"] is None else "    trail: { %s },\n" % ", ".join(
            f"{k}: {js(v)}" for k, v in n["trail"].items()
        )
        seg_txt = "" if n["dateSegments"] is None else "    dateSegments: %s,\n" % js(n["dateSegments"])
        till_txt = "" if n["dateTill"] is None else "    dateTill: %d,\n" % n["dateTill"]
        out += (
            f'  {{ slot: {n["slot"]}, id: {js(n["id"])}, kind: {js(n["kind"])}, f0: {n["f0"]}, f1: {n["f1"]}, u: {n["u"]}, at: {n["at"]},\n'
            f'    name: {js(n["name"])}, date: {js(n["date"])}, dateTo: {js(n["dateTo"])}, dateAt: {js(n["dateAt"])},\n'
            f'    title: {js(n["title"])}, sub: {js(n["sub"])}, lines: {js(n["lines"])}, change: {change_txt},\n'
            + trail_txt
            + seg_txt
            + till_txt
            + f'    camera: {camera_txt} }},\n'
        )
    out += "];\n\nexport const GATES = [\n"
    for g in t["gates"]:
        out += f'  {{ id: {js(g["id"])}, kind: {js(g["kind"])}, f0: {g["f0"]}, f1: {g["f1"]} }},\n'
    e = t["hudExit"]
    out += f"];\n\n// The HUD's exit is the HUD's own, not a gate: the first frames of its slot.\nexport const HUD_EXIT = {{ f0: {e['f0']}, f1: {e['f1']} }};\n"
    out += """
// The frame an instant names: the one it rounds to at four places of a second, so 3.7333 is frame
// 112 although 112 / 30 is 3.73333… — half of that unit, in frames, is the tolerance. An instant
// outside the film is its first or its last frame.
export function frameOf(t) {
  return Math.min(Math.max(Math.floor(t * FILM.fps + 0.0015), 0), FILM.frames - 1);
}

// The node whose window holds a frame.
export function nodeAtFrame(frame) {
  for (const node of NODES) if (frame >= node.f0 && frame < node.f1) return node;
  return null;
}

export function nodeAt(t) {
  return nodeAtFrame(frameOf(t));
}

// The gate covering a frame, or null.
export function gateAtFrame(frame) {
  for (const gate of GATES) if (frame >= gate.f0 && frame < gate.f1) return gate;
  return null;
}

export function gateAt(t) {
  return gateAtFrame(frameOf(t));
}
"""
    return out


def sec(frames: int) -> str:
    return f"{frames / FPS:.3f}"


def runs_of(slots: list[int]) -> list[list[int]]:
    out = [[slots[0]]]
    for a, b in zip(slots, slots[1:]):
        if b == a + 1:
            out[-1].append(b)
        else:
            out.append([b])
    return out


def act_lines(t: dict) -> list[str]:
    nodes = t["nodes"]
    lines = []
    for name, slots in ACTS:
        runs = runs_of(slots)
        label = ", ".join(f"{r[0]}–{r[-1]}" if len(r) > 2 else ", ".join(str(s) for s in r) for r in runs)
        frames = ", ".join(f"{nodes[r[0]]['f0']}–{nodes[r[-1]]['f1']}" for r in runs)
        secs = " + ".join(f"{sec(nodes[r[-1]]['f1'] - nodes[r[0]]['f0'])} s" for r in runs)
        lines.append(f"  - {name} · slots {label} · frames {frames} · {secs}")
    return lines


def gate_lines(t: dict) -> list[str]:
    lines = []
    for g in t["gates"]:
        count = g["f1"] - g["f0"]
        slot = next(n["slot"] for n in t["nodes"] if n["f1"] == g["f1"])
        lines.append(f'  - {{id: {g["id"]}, kind: {g["kind"]}, slot: {slot}, frames: "{g["f0"]}–{g["f1"] - 1} (last {count})", colour: {GATE_COLOUR[g["id"]]}}}')
    e = t["hudExit"]
    slot = next(n["slot"] for n in t["nodes"] if n["f0"] == e["f0"])
    count = e["f1"] - e["f0"]
    lines.append(f'  - {{id: g03, kind: hud-fade, slot: {slot}, frames: "{e["f0"]}–{e["f1"] - 1} (first {count})", action: "year and both lines leave"}}')
    return lines


def copies(t: dict) -> dict[Path, list[tuple[str, object, int]]]:
    """Each file that carries a copy of a window, and the edits that make it the clock's output."""
    nodes = t["nodes"]
    windows = iter(nodes)
    window_line = lambda m: m.group(1) + (
        f"{(n := next(windows))['f0']}–{n['f1']} ({n['f1'] - n['f0']} f, {sec(n['f1'] - n['f0'])} s) · {sec(n['f0'])}–{sec(n['f1'])} s"
    )
    acts = iter(act_lines(t))
    gates = iter(gate_lines(t))
    storyboard = [
        (r"^  windows_frames: \[.*\]$", lambda m: "  windows_frames: [" + ", ".join(str(n["f1"] - n["f0"]) for n in nodes) + "]", 1),
        (r"^  reserves: \{.*\}$", lambda m: "  reserves: {" + ", ".join(f"{s}: {f}" for s, f in sorted(RESERVES.items())) + "}", 1),
        (
            r'^  curve: \{.*\}$',
            lambda m: (
                f'  curve: {{K: {CURVE["k"]}, span: {CURVE["span"]}, '
                f'form: "x(u) = (e^(Ku) − 1) / (e^(K·span) − 1)", anchor: "1990 at x = {x_of(1990):.2f}"}}'
            ),
            1,
        ),
        (r"^(- window: )\d+–\d+ \(\d+ f, [\d.]+ s\) · [\d.]+–[\d.]+ s$", window_line, 22),
        (r"^  - (?:Our games|The field|The proof|Frame) · slots .*$", lambda m: next(acts), 4),
        (r"^  - \{id: g0[123], .*$", lambda m: next(gates), 3),
    ]
    out = {STORYBOARD: storyboard}
    for stage, slots in PLAN_SLOTS.items():
        edits = []
        for slot in slots:
            n = nodes[slot]
            edits.append((rf"^\| {slot} \| \d+–\d+ · \d+ f \|", lambda m, n=n: f"| {n['slot']} | {n['f0']}–{n['f1']} · {n['f1'] - n['f0']} f |", 1))
        out[ROOT / "stages" / f"stage{stage}" / "design" / "plan.md"] = edits
    # The root and each layer declare the span they are mounted for. The clock owns that number
    # too: a retime cannot leave a host at the old length. The root carries six hosts and the
    # temp track; each layer carries its own.
    duration = f"{FRAMES / FPS:g}"
    mounts = [(ROOT / "index.html", 8)]
    mounts += [
        (ROOT / "film" / "layers" / f"{name}.html", 1)
        for name in ("void", "world", "prologue", "beam", "gate", "hud")
    ]
    for path, count in mounts:
        out[path] = [(r'data-duration="[\d.]+"', f'data-duration="{duration}"', count)]
    white = t["gates"][0]
    out[FRAME] = [(r"(last 9 of the slot, )f\d+–f\d+", lambda m: m.group(1) + f"f{white['f0']}–f{white['f1'] - 1}", 1)]
    return out


def applied(path: Path, edits: list[tuple[str, object, int]]) -> str:
    """The file as it would be with the edits applied; its line endings kept."""
    raw = path.read_bytes().decode("utf-8")
    text = raw.replace("\r\n", "\n")
    for pattern, repl, count in edits:
        found = len(re.findall(pattern, text, flags=re.M))
        if found != count:
            raise SystemExit(f"{path.relative_to(ROOT).as_posix()}: expected {count} of /{pattern}/, found {found}")
        text = re.sub(pattern, repl, text, flags=re.M)
    return text.replace("\n", "\r\n") if "\r\n" in raw else text


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--check", action="store_true", help="write nothing; exit 1 if any file differs from what would be written")
    args = ap.parse_args()
    t = table()
    wanted = {TABLE_JS: table_js(t), TABLE_JSON: table_json(t)}
    for path, edits in copies(t).items():
        wanted[path] = applied(path, edits)
    if args.check:
        stale = [p for p, text in wanted.items() if not p.exists() or p.read_bytes().decode("utf-8").replace("\r\n", "\n") != text.replace("\r\n", "\n")]
        for p in stale:
            print(f"stale: {p.relative_to(ROOT).as_posix()}")
        print(f"{'FAIL' if stale else 'ok'}: {len(wanted)} files, {len(stale)} stale")
        sys.exit(1 if stale else 0)
    for path, text in wanted.items():
        path.write_bytes(text.encode("utf-8"))
    sizes = [n["f1"] - n["f0"] for n in t["nodes"]]
    print(f"wrote {len(wanted)} files; speed {t['clock']['speed']}; windows {sizes}; sum {sum(sizes)}")


if __name__ == "__main__":
    main()
