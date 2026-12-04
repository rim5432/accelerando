"""The stage records, checked by machine: does every change carry its records?

The rules are said in stages/roadmap.md, under "Changing what was designed". The check reports;
with --strict it also exits 1, for a commit hook.

  python tools/stage_check.py                 the pending change: the working tree against HEAD
  python tools/stage_check.py --range A..B    each commit in the range
  python tools/stage_check.py --strict        ... and exit 1 on a finding

The records it reads:
  K<n>  a constraint   stages/stageN/design/constraints.md
  C<n>  a choice       stages/stageN/design/choices.md   (kind: choice, change, debt, system)
  L<n>  a result       stages/stageN/runtime/log.md
  R<n>  a reason       stages/stageN/design/rationale.md  (its Answers cell names the K and C it explains)
A row written `stage0/K3` is stage0's, and is read there.

On the records themselves:
  S  a stage's five documents exist
  X  where a stage carries design/scaffold.md, every plan task has a base E row and E<n> answers
     T<n>; a second exit contract on the same task is E<n>.<k> (k ≥ 2). Each row names a C that
     exists and an R that answers it — or, in the earlier rationale form, its own C keyed there —
     each state is retired, none, or standing with a stage that exists, a standing row naming the
     payer's plan line where the payer's plan is open, and a retired or standing row carries its
     check
  P  every K and every C is answered by a rationale row — by an `R<n>`'s Answers cell, or, in the
     earlier form, by a row keyed with the row it answers; no Answers ref is orphaned; every reason
     a policy line cites exists; every status names a period the sheet defines; every task a Plan cell
     names exists; each period's `Compresses` set is the tasks its rows name and no other, and every
     task in the plan is claimed by exactly one period; no ID repeats; a stage folder that carries
     the exit ledger carries records only — design/, runtime/, probes/, snapshots/, tools/, README.md
     and its films/ worktree
  N  a row of kind `change` names a K that exists
  T  every file under runtime/ but log.md is named in log.md: a run that left something is traced
On a change, the pending one or one commit:
  A  a tracked constraints.md is modified: the same stage's choices.md and rationale.md changed too
  B  a file of the film changed: some stage's runtime/log.md changed too
  T  something under runtime/ but log.md changed: that stage's log.md changed too
  O  a stage that is not open — every stage whose design/plan.md does not say *Not open* is open:
     its design/ and its log change only when the same change adds a system row to an open stage's
     choices.md; anything else in its folder is built outside the open stages; and a file of the
     film changed while no stage is open is the same fault

The film's files are index.html, compositions/, assets/, and everything under film/. A stage folder
holds records: design/, runtime/, probes/, snapshots/, and the scripts that take a run. Nothing
there ships; a composition there is a probe.
"""
import argparse
import re
import subprocess
import sys
from pathlib import Path

DOCS = ("design/plan.md", "design/constraints.md", "design/choices.md",
        "design/rationale.md", "runtime/log.md")
ROW = re.compile(r"^\|\s*(?:(stage\d+)/)?([KCLR])(\d+)\s*\|")
SCAF = re.compile(r"^\|\s*E(\d+)(?:\.(\d+))?\s*\|")
REF = re.compile(r"(?:(stage\d+)/)?K(\d+)")

findings = []


def note(stage, rule, message):
    findings.append(f"{stage:8}  {rule}  {message}")


def git(root, *args):
    run = subprocess.run(["git", "-C", str(root), *args], capture_output=True)
    if run.returncode != 0:
        sys.exit(f"git {' '.join(args)} failed:\n{run.stderr.decode('utf-8', 'replace')}")
    return run.stdout.decode("utf-8", "replace")


def stages(root):
    base = root / "stages"
    if not base.is_dir():
        return []
    found = [p for p in base.iterdir() if p.is_dir() and re.fullmatch(r"stage\d+", p.name)]
    return sorted(found, key=lambda p: int(p.name[5:]))


def read(path):
    return path.read_text(encoding="utf-8") if path.is_file() else ""


def rows(text):
    """The table rows of a document that open with an ID, as {stage or None: {ID: [(line, cells)]}}."""
    found = {}
    for n, line in enumerate(text.splitlines(), 1):
        m = ROW.match(line)
        if m:
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            found.setdefault(m.group(1), {}).setdefault(m.group(2) + m.group(3), []).append((n, cells))
    return found


def parse_name_status(raw):
    """{path: status} from `git diff --name-status -z` output; a rename's old path is skipped."""
    changed, tokens, i = {}, raw.split("\0"), 0
    while i < len(tokens) and tokens[i]:
        status, i = tokens[i], i + 1
        if status[0] in "RC":
            i += 1
        changed[tokens[i]], i = status, i + 1
    return changed


def pending(root):
    """Everything that differs from HEAD, files not yet tracked included."""
    if git(root, "rev-parse", "--verify", "HEAD").strip():
        changed = parse_name_status(git(root, "diff", "--name-status", "-z", "HEAD", "--"))
    else:
        changed = {}
    for path in git(root, "ls-files", "--others", "--exclude-standard", "-z").split("\0"):
        if path:
            changed.setdefault(path, "A")
    return changed


def commit(sha):
    return parse_name_status(git(ROOT, "diff-tree", "--no-commit-id", "--name-status", "-z", "-r", sha))


def check_scaffold(stage, tasks, c, r):
    """X: the exit ledger, where a stage carries one."""
    path = stage / "design" / "scaffold.md"
    if not path.is_file():
        return
    text = read(path)
    systems = {id_ for id_, hits in c.get(None, {}).items()
               if any(len(x[1]) > 2 and x[1][2].lower() == "system" for x in hits)}
    if not {f"C{x}" for x in re.findall(r"C(\d+)", text)} & systems:
        note(stage.name, "X", "scaffold.md: no system row admits it")
    own_r = r.get(None, {})
    earlier = not any(k.startswith("R") for k in own_r)
    seen = {}
    covered = set()
    for n, line in enumerate(text.splitlines(), 1):
        m = SCAF.match(line)
        if not m:
            continue
        cells = [x.strip() for x in line.strip().strip("|").split("|")]
        if len(cells) != 8:
            note(stage.name, "X", f"scaffold.md, line {n}: the row has {len(cells)} cells, not 8")
            continue
        e = int(m.group(1))
        sub = m.group(2)
        eid = f"E{e}" + (f".{sub}" if sub else "")
        t = re.search(r"\bT(\d+)\b", cells[1])
        if not t:
            note(stage.name, "X", f"scaffold.md, line {n}: {eid} names no task")
            continue
        tn = int(t.group(1))
        if tn != e:
            note(stage.name, "X", f"scaffold.md, line {n}: {eid} answers T{tn}; its base must answer T{e}")
        if tn not in tasks:
            note(stage.name, "X", f"scaffold.md, line {n}: {eid} answers T{tn}, which plan.md has no task for")
        if sub and int(sub) < 2:
            note(stage.name, "X", f"scaffold.md, line {n}: {eid} is not a second contract; a task's first row is E{e}")
        if eid in seen:
            note(stage.name, "X", f"scaffold.md: {eid} appears on lines {seen[eid]} and {n}")
        seen[eid] = n
        if sub:
            pass
        elif e in covered:
            note(stage.name, "X", f"scaffold.md: E{e} appears more than once as the task's base row")
        else:
            covered.add(e)
        cs = re.findall(r"C(\d+)", cells[4])
        rs = re.findall(r"R(\d+)", cells[5])
        if not cs:
            note(stage.name, "X", f"scaffold.md, line {n}: {eid} names no C row")
        for cid in cs:
            if f"C{cid}" not in c.get(None, {}):
                note(stage.name, "X", f"scaffold.md, line {n}: {eid} names C{cid}, which no choice has")
        if not rs:
            if earlier:
                for cid in cs:
                    if f"C{cid}" not in own_r:
                        note(stage.name, "X", f"scaffold.md, line {n}: {eid} names C{cid}, which rationale.md has no row for")
            else:
                note(stage.name, "X", f"scaffold.md, line {n}: {eid} names no R row")
        for rid in rs:
            hits = own_r.get(f"R{rid}")
            if not hits:
                note(stage.name, "X", f"scaffold.md, line {n}: {eid} names R{rid}, which rationale.md has no row for")
                continue
            answers = {ref for _, rc in hits for ref in (re.findall(r"C\d+", rc[1]) if len(rc) > 1 else [])}
            if cs and not (set(f"C{x}" for x in cs) & answers):
                note(stage.name, "X", f"scaffold.md, line {n}: R{rid} answers none of {eid}'s C rows")
        state = cells[6]
        if not re.match(r"^(retired|none|standing)\b", state):
            note(stage.name, "X", f"scaffold.md, line {n}: {eid}'s state is not retired, none or standing")
        elif state.startswith("standing"):
            payer = re.search(r"stage\s*(\d+)", state)
            payer_dir = stage.parent / f"stage{payer.group(1)}" if payer else None
            if not payer:
                note(stage.name, "X", f"scaffold.md, line {n}: {eid} stands and names no stage that pays")
            elif not payer_dir.is_dir():
                note(stage.name, "X", f"scaffold.md, line {n}: {eid} names stage {payer.group(1)}, which is no folder")
            else:
                plan_text = read(payer_dir / "design" / "plan.md")
                named = re.findall(r"stage(\d+)/T(\d+)(?:\.(\d+))?", cells[3])
                for ps, tl, ln in named:
                    if ps != payer.group(1):
                        note(stage.name, "X", f"scaffold.md, line {n}: {eid} names stage{ps}/T{tl}, but its payer is stage {payer.group(1)}")
                    elif not re.search(rf"^### T{tl}\b", plan_text, re.M):
                        note(stage.name, "X", f"scaffold.md, line {n}: {eid} names stage{ps}/T{tl}, which the payer's plan has no task for")
                    elif ln and not re.search(rf"\bT{tl}\.{ln}\b", plan_text):
                        note(stage.name, "X", f"scaffold.md, line {n}: {eid} names stage{ps}/T{tl}.{ln}, which the payer's plan has no line for")
                if not named and not re.search(r"^>\s*\**Not open", plan_text, re.M):
                    note(stage.name, "X", f"scaffold.md, line {n}: {eid} stands and names no line of stage {payer.group(1)}, whose plan is open")
        if not state.startswith("none") and cells[7] in ("", "—", "-"):
            note(stage.name, "X", f"scaffold.md, line {n}: {eid} has no check")
    for t in sorted(tasks - covered):
        note(stage.name, "X", f"scaffold.md: T{t} has no base E row")
    for e in sorted(covered - tasks):
        note(stage.name, "X", f"scaffold.md: E{e} answers no task the plan carries")
    for eid in sorted(set(seen) - {f"E{e}" for e in covered}):
        if "." in eid:
            continue
        note(stage.name, "X", f"scaffold.md: {eid} is no base row of a plan task")
    for eid in sorted(seen):
        if "." not in eid:
            continue
        base = "E" + eid[1:].split(".")[0]
        if base not in seen:
            note(stage.name, "X", f"scaffold.md: {eid} has no base row {base}")



STAGE_FOLDERS = {"design", "runtime", "probes", "snapshots", "tools", "films", "README.md"}


def check_workspace(stage):
    """P's folder clause: a stage folder that carries the exit ledger carries records only."""
    if not (stage / "design" / "scaffold.md").is_file():
        return
    for entry in sorted(stage.iterdir()):
        if entry.name in STAGE_FOLDERS:
            continue
        note(stage.name, "P", f"{entry.name} is outside the stage's folders; its bench goes to work/{stage.name}/, or a record says why it stays")


def check_records(root):
    """S, P and N, on the documents as they stand."""
    every = {}  # stage name -> its K IDs, for a change that names another stage's constraint
    tables = []
    for stage in stages(root):
        k, c, r = (rows(read(stage / "design" / name)) for name in ("constraints.md", "choices.md", "rationale.md"))
        every[stage.name] = {id_ for ids in k.values() for id_ in ids}
        tables.append((stage, k, c, r))
    for stage, k, c, r in tables:
        for rel in DOCS:
            if not (stage / rel).is_file():
                note(stage.name, "S", f"{rel} is missing")
        check_workspace(stage)
        for path in untraced(stage):
            note(stage.name, "T", f"{path} is in runtime/ and no row of log.md names it")
        for name, table in (("constraints.md", k), ("choices.md", c), ("rationale.md", r)):
            for owner, ids in table.items():
                if owner and name == "rationale.md":
                    note(stage.name, "P", f"rationale.md: {owner}/ is not a key here; name that stage's constraint in the Changes column of a choice")
                for id_, hits in ids.items():
                    if len(hits) > 1:
                        note(stage.name, "P", f"{name}: {id_} appears on lines " + ", ".join(str(n) for n, _ in hits))
        own = r.get(None, {})
        keys = set(k.get(None, {})) | set(c.get(None, {}))
        answered = {}  # K/C id -> the rationale row that answers it
        for id_, hits in own.items():
            for n, cells in hits:
                if id_.startswith("R"):
                    refs = re.findall(r"[KC]\d+", cells[1]) if len(cells) > 1 else []
                    if not refs:
                        note(stage.name, "P", f"rationale.md, line {n}: {id_} answers nothing")
                    for ref in refs:
                        if ref not in keys:
                            note(stage.name, "P", f"rationale.md, line {n}: {id_} answers {ref}, which no row has")
                        answered.setdefault(ref, id_)
                elif id_ in keys:  # the earlier form: the row's key is the row it answers
                    answered.setdefault(id_, id_)
                else:
                    note(stage.name, "P", f"rationale.md: {id_} matches no constraint and no choice")
        plan_text = read(stage / "design" / "plan.md")
        tasks = {int(x) for x in re.findall(r"^### T(\d+)", plan_text, re.M)}
        check_scaffold(stage, tasks, c, r)
        sheet = stage / "design" / "policy.md"
        text = sheet.read_text(encoding="utf-8") if sheet.is_file() else ""
        periods = {int(n) for n in re.findall(r"^\*\*P(\d+) ·", text, re.M)}
        if periods:
            claims = bool(re.search(r"compresses\b", text, re.I))
            declared, claimed = {}, {}
            if claims:
                for block in re.split(r"(?=^\*\*P\d+ · )", text, flags=re.M):
                    m = re.match(r"\*\*P(\d+) · ", block)
                    if not m:
                        continue
                    p = int(m.group(1))
                    dm = re.search(r"compresses (.*)", block, re.I)
                    if not dm:
                        note(stage.name, "P", f"policy.md: P{p} has no Compresses line")
                        continue
                    cut = dm.group(1).split(".")[0]
                    got = set()
                    for a, b in re.findall(r"T(\d+)(?:–T?(\d+))?", cut):
                        got |= set(range(int(a), int(b or a) + 1))
                    if not got:
                        note(stage.name, "P", f"policy.md: P{p} compresses no task")
                    declared[p] = got
                    for task in sorted(got - tasks):
                        note(stage.name, "P", f"policy.md: P{p} compresses T{task}, which plan.md has no task for")
                for p, got in sorted(declared.items()):
                    for task in sorted(got & tasks):
                        if task in claimed:
                            note(stage.name, "P", f"policy.md: T{task} is compressed by P{claimed[task]} and P{p}")
                        else:
                            claimed[task] = p
                for task in sorted(tasks - set(claimed)):
                    note(stage.name, "P", f"policy.md: T{task} is in plan.md and no period compresses it")
            row_sets, in_line = {}, False
            for n, line in enumerate(text.splitlines(), 1):
                if line.startswith("## "):
                    in_line = line.strip() == "## The line"
                    continue
                if not in_line or not line.startswith("| "):
                    continue
                cells = [c.strip() for c in line.strip().strip("|").split("|")]
                if len(cells) < 6 or cells[0] == "Scope" or all(c in "-: " for c in cells[0]):
                    continue
                m = re.search(r"P(\d+)", cells[1])
                p = None
                if not m:
                    note(stage.name, "P", f"policy.md, line {n}: the status names no period")
                elif int(m.group(1)) not in periods:
                    note(stage.name, "P", f"policy.md, line {n}: the status names P{m.group(1)}, which the sheet does not define")
                else:
                    p = int(m.group(1))
                got = set()
                for a, b in re.findall(r"T(\d+)(?:–T?(\d+))?", cells[2]):
                    got |= set(range(int(a), int(b or a) + 1))
                for task in sorted(got - tasks):
                    note(stage.name, "P", f"policy.md, line {n}: the Plan column names T{task}, which plan.md has no task for")
                if claims and p is not None:
                    row_sets.setdefault(p, set()).update(got)
                    for task in sorted(got - declared.get(p, set())):
                        note(stage.name, "P", f"policy.md, line {n}: the Plan column names T{task}, which P{p} does not compress")
            if claims:
                for p, got in sorted(declared.items()):
                    for task in sorted(got - row_sets.get(p, set())):
                        note(stage.name, "P", f"policy.md: P{p} compresses T{task}, which no row on the line names")
        for n, line in enumerate(text.splitlines(), 1):
            m = re.match(r"^\|.*\|\s*(R\d+)\s*\|\s*$", line)
            if m and m.group(1) not in own:
                note(stage.name, "P", f"policy.md, line {n}: {m.group(1)} is not a reason in rationale.md")
        for name, table in (("constraints.md", k), ("choices.md", c)):
            for id_ in table.get(None, {}):
                if id_ not in answered:
                    note(stage.name, "P", f"{name}: {id_} has no row in rationale.md")
        for id_, hits in c.get(None, {}).items():
            for n, cells in hits:
                if len(cells) > 2 and cells[2].lower() == "change":
                    refs = REF.findall(cells[-1])
                    if not refs:
                        note(stage.name, "N", f"choices.md, line {n}: {id_} is a change and names no constraint")
                    for owner, num in refs:
                        where = owner or stage.name
                        if f"K{num}" not in every.get(where, set()):
                            note(stage.name, "N", f"choices.md, line {n}: {where}/K{num} does not exist")


def is_film(path):
    """A file of the film: the root, a composition, an asset, or anything under film/."""
    return path == "index.html" or path.startswith(("compositions/", "assets/", "film/"))


def untraced(stage):
    """Files under runtime/, but log.md, that no row of log.md names."""
    log = stage / "runtime" / "log.md"
    text = log.read_text(encoding="utf-8") if log.is_file() else ""
    return [p.relative_to(stage).as_posix() for p in sorted((stage / "runtime").rglob("*"))
            if p.is_file() and p.name != "log.md" and p.name not in text]


def check_change(changed, label):
    """A and B, on one change: {path: status}."""
    for path, status in changed.items():
        m = re.fullmatch(r"stages/(stage\d+)/design/constraints\.md", path)
        if m and status != "A":  # first written, its rows are read by P
            for rel in ("design/choices.md", "design/rationale.md"):
                if f"stages/{m.group(1)}/{rel}" not in changed:
                    note(m.group(1), "A", f"{label}: constraints.md is changed without {rel}")
    for path in changed:
        m = re.fullmatch(r"stages/(stage\d+)/runtime/(.+)", path)
        if not m or m.group(2) == "log.md" or f"stages/{m.group(1)}/runtime/log.md" in changed:
            continue
        # pending: a file no row names is already reported on the tree
        if label == "pending" and f"runtime/{m.group(2)}" in untraced(ROOT / "stages" / m.group(1)):
            continue
        note(m.group(1), "T", f"{label}: {path} is changed and runtime/log.md is not")
    if any(is_film(p) for p in changed):
        if not any(re.fullmatch(r"stages/stage\d+/runtime/log\.md", p) for p in changed):
            note("film", "B", f"{label}: a file of the film is changed and no runtime/log.md is")


def git_text(rev, path):
    run = subprocess.run(["git", "-C", str(ROOT), "show", f"{rev}:{path}"], capture_output=True)
    return run.stdout.decode("utf-8", "replace") if run.returncode == 0 else ""


def system_rows(text):
    return sum(len(cells) > 2 and cells[2].lower() == "system"
               for hits in rows(text).get(None, {}).values() for _, cells in hits)


def check_outside_open(changed, label, text):
    """O. `text(path, after)` gives a file's text after the change, and before it."""
    open_stages = [s for s in stages(ROOT)
                   if not re.search(r"^>\s*\**Not open", read(s / "design" / "plan.md"), re.M)]
    names = {s.name for s in open_stages}
    gained = {}

    def gained_system_rows(stage):
        choices = f"stages/{stage.name}/design/choices.md"
        if choices not in gained:
            gained[choices] = system_rows(text(choices, True)) - system_rows(text(choices, False))
        return gained[choices]

    for path in changed:
        m = re.fullmatch(r"stages/(stage\d+)/(.+)", path)
        if not m or m.group(1) in names:
            continue
        if m.group(2).startswith("design/") or m.group(2) == "runtime/log.md":
            if not open_stages:
                note(m.group(1), "O", f"{label}: its documents are changed and no stage is open")
            elif sum(gained_system_rows(s) for s in open_stages) <= 0:
                note(m.group(1), "O", f"{label}: its documents are changed and no open stage's choices gains a system row")
        else:
            note(m.group(1), "O", f"{label}: `{path}` is built outside the open stages; a stage folder holds records")
    if not open_stages and any(is_film(p) for p in changed):
        note("film", "O", f"{label}: a file of the film is changed and no stage is open")


ap = argparse.ArgumentParser()
ap.add_argument("--range", help="check each commit from A to B, instead of the pending change")
ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parent.parent)
ap.add_argument("--strict", action="store_true", help="exit 1 on a finding")
a = ap.parse_args()
ROOT = a.root.resolve()

def working(path, after):
    return read(ROOT / path) if after else git_text("HEAD", path)


def at(sha):
    return lambda path, after: git_text(sha if after else f"{sha}^", path)


check_records(ROOT)
changes = ([(sha[:9], commit(sha)) for sha in git(ROOT, "rev-list", "--no-merges", a.range).split()]
           if a.range else [("pending", pending(ROOT))])
for label, changed in changes:
    check_change(changed, label)
    check_outside_open(changed, label, at(label) if a.range else working)

for line in findings:
    print(line)
print(f"stage check: {len(findings)} finding{'s' if len(findings) != 1 else ''}")
sys.exit(1 if a.strict and findings else 0)
