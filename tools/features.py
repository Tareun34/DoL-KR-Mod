#!/usr/bin/env python3
"""Keep mods ("features") apart from the translated game source.

    features.py list
    features.py check                      every feature and every build variant applies exactly
    features.py plan --stage DIR NAME...   what build.sh needs to build with these features
    features.py edit NAME                  make an editable copy with NAME applied
    features.py capture NAME               turn the editable copy back into NAME's patch
    features.py rebase [NAME...]           re-fit patches after game/ changed underneath them

A feature lives in features/<name>/ and may hold:
    game.patch     unified diff against game/ (with the features it requires already applied)
    src/           extra tweego sources (new passages, widgets, scripts)
    feature.json   {"description": "...", "requires": ["other-feature"]}
A folder with none of these is an old-style feature: the folder itself is the extra source.

game/ holds the translation only. A build copies it, applies the patches of the chosen
features and hands the copy to tweego. features/variants.json names the builds.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from dataclasses import dataclass, field

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATCH_NAME = "game.patch"
WORK_DIR = ".feature-work"
ENV = dict(os.environ, LC_ALL="C", LANG="C")


class FeatureError(Exception):
    pass


@dataclass
class Feature:
    name: str
    path: str
    patch: str = ""
    src: str = ""
    requires: list = field(default_factory=list)
    description: str = ""


def load(root):
    """Every feature under root/features, by name."""
    base = os.path.join(root, "features")
    found = {}
    if not os.path.isdir(base):
        return found
    for name in sorted(os.listdir(base)):
        path = os.path.join(base, name)
        if not os.path.isdir(path):
            continue
        feature = Feature(name=name, path=path)
        meta_path = os.path.join(path, "feature.json")
        has_meta = os.path.isfile(meta_path)
        if has_meta:
            with open(meta_path, encoding="utf-8") as fh:
                meta = json.load(fh)
            feature.requires = list(meta.get("requires", []))
            feature.description = meta.get("description", "")
        if os.path.isfile(os.path.join(path, PATCH_NAME)):
            feature.patch = os.path.join(path, PATCH_NAME)
        if os.path.isdir(os.path.join(path, "src")):
            feature.src = os.path.join(path, "src")
        elif not feature.patch and not has_meta:
            feature.src = path
        found[name] = feature
    return found


def load_variants(root):
    path = os.path.join(root, "features", "variants.json")
    if not os.path.isfile(path):
        return {}
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def default_variant(root):
    """The variant a bare ./build.sh makes: the one marked "default": true."""
    marked = [name for name, spec in load_variants(root).items() if spec.get("default")]
    if len(marked) != 1:
        raise FeatureError("features/variants.json must mark exactly one variant as default (found %d)" % len(marked))
    return marked[0]


def resolve(features, names):
    """names plus everything they require, each after what it requires; ties by name."""
    ordered, state = [], {}

    def visit(name, chain):
        if name not in features:
            where = " (required by %s)" % chain[-1] if chain else ""
            raise FeatureError("unknown feature: %s%s" % (name, where))
        if state.get(name) == "done":
            return
        if state.get(name) == "open":
            raise FeatureError("features require each other: %s" % " -> ".join(chain + [name]))
        state[name] = "open"
        for dep in sorted(features[name].requires):
            visit(dep, chain + [name])
        state[name] = "done"
        ordered.append(features[name])

    for name in sorted(names):
        visit(name, [])
    return ordered


HUNK_MOVED_RE = re.compile(r"^Hunk #\d+ succeeded at \d+ (?:with fuzz \d+)?\s*\(offset -?\d+ lines?\)", re.M)
HUNK_FUZZ_RE = re.compile(r"^Hunk #\d+ succeeded at \d+ with fuzz", re.M)


def apply_patch(patch_path, stage_root):
    """Apply one patch inside stage_root. Returns how many hunks landed away from their line."""
    res = subprocess.run(
        ["patch", "-p1", "--batch", "--fuzz=0", "--no-backup-if-mismatch", "--reject-file=-", "-d", stage_root,
         "-i", os.path.abspath(patch_path)],
        stdin=subprocess.DEVNULL, capture_output=True, text=True, env=ENV,
    )
    out = res.stdout + res.stderr
    if res.returncode != 0:
        raise FeatureError("patch does not apply: %s\n%s" % (patch_path, out.strip()))
    return len(HUNK_MOVED_RE.findall(out)) + len(HUNK_FUZZ_RE.findall(out))


def stage(root, names, out, game_dir=None):
    """Copy game/ to out/game and apply the patches of names (and what they require).

    Returns (features in applied order, {feature name: hunks that had to move}).
    """
    features = load(root)
    ordered = resolve(features, names)
    game_dir = game_dir or os.path.join(root, "game")
    if os.path.exists(out):
        shutil.rmtree(out)
    os.makedirs(out)
    shutil.copytree(game_dir, os.path.join(out, "game"))
    moved = {}
    for feature in ordered:
        if feature.patch:
            count = apply_patch(feature.patch, out)
            if count:
                moved[feature.name] = count
    return ordered, moved


def plan(root, names, stage_dir, game_dir):
    """Lines for build.sh: the directory to run tweego in, then its source arguments.

    Without patches the game directory is used where it is. With patches a mirror is laid
    out under stage_dir (game/ patched, features/<name>/... copied) so that the source paths
    tweego writes into the HTML stay the same as in an unpatched build. BUILD_FORCE_STAGE=1
    lays out the mirror even without patches (to test that both ways build the same file).
    """
    features = load(root)
    ordered = resolve(features, names)
    sources = [f for f in ordered if f.src]
    if not any(f.patch for f in ordered) and not os.environ.get("BUILD_FORCE_STAGE"):
        return [".", game_dir] + [os.path.relpath(f.src, root) + "/" for f in sources]
    stage(root, names, stage_dir, game_dir=game_dir if os.path.isabs(game_dir) else os.path.join(root, game_dir))
    rels = []
    for f in sources:
        rel = os.path.relpath(f.src, root)
        shutil.copytree(f.src, os.path.join(stage_dir, rel))
        rels.append(rel + "/")
    return [stage_dir, "game/"] + rels


HEADER_PATH_RE = re.compile(r"(?<![\w/])([ab])/(?:base|work)/")


def diff_trees(base_root, work_root):
    """Unified diff of base_root/game against work_root/game with a/game, b/game paths."""
    tmp = tempfile.mkdtemp(prefix="feature-diff-")
    try:
        os.symlink(os.path.abspath(base_root), os.path.join(tmp, "base"))
        os.symlink(os.path.abspath(work_root), os.path.join(tmp, "work"))
        res = subprocess.run(
            ["git", "-c", "core.quotepath=off", "-c", "core.autocrlf=false", "diff", "--no-index", "--no-color",
             "--no-renames", "--no-ext-diff", "-U3", "base/game", "work/game"],
            cwd=tmp, capture_output=True, env=ENV,
        )
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if res.returncode not in (0, 1):
        raise FeatureError("git diff failed: %s" % res.stderr.decode("utf-8", "replace").strip())
    text = res.stdout.decode("utf-8")
    if "\nBinary files " in "\n" + text or "GIT binary patch" in text:
        raise FeatureError("a binary file differs; a feature patch can hold text files only")
    out, in_header = [], False
    for line in text.splitlines(keepends=True):
        if line.startswith("diff --git "):
            in_header = True
        elif line.startswith("@@"):
            in_header = False
        if in_header:
            if line.startswith("index "):
                continue
            line = HEADER_PATH_RE.sub(r"\1/", line)
        out.append(line)
    return "".join(out)


def work_path(root, name):
    return os.path.join(root, WORK_DIR, name)


def edit(root, name):
    features = load(root)
    if name not in features:
        raise FeatureError("unknown feature: %s (make features/%s/ first)" % (name, name))
    out = work_path(root, name)
    if os.path.exists(out):
        raise FeatureError("%s already exists; capture it or delete it first" % os.path.relpath(out, root))
    os.makedirs(os.path.dirname(out), exist_ok=True)
    stage(root, [name], out)
    return out


def capture(root, name, work=None):
    """Rewrite features/<name>/game.patch from the editable copy. Returns the patch path, or "" if empty."""
    features = load(root)
    if name not in features:
        raise FeatureError("unknown feature: %s" % name)
    work = work or work_path(root, name)
    if not os.path.isdir(os.path.join(work, "game")):
        raise FeatureError("no editable copy at %s; run: features.py edit %s" % (work, name))
    base = tempfile.mkdtemp(prefix="feature-base-")
    try:
        stage(root, features[name].requires, base)
        text = diff_trees(base, work)
    finally:
        shutil.rmtree(base, ignore_errors=True)
    target = os.path.join(features[name].path, PATCH_NAME)
    if not text:
        if os.path.exists(target):
            os.remove(target)
        return ""
    with open(target, "w", encoding="utf-8", newline="") as fh:
        fh.write(text)
    return target


def git(root, *args, binary=False):
    res = subprocess.run(["git", "-C", root] + list(args), capture_output=True, env=ENV)
    if res.returncode != 0:
        raise FeatureError("git %s: %s" % (" ".join(args), res.stderr.decode("utf-8", "replace").strip()))
    return res.stdout if binary else res.stdout.decode("utf-8")


def tree_files(top):
    found = set()
    for dirpath, _dirs, files in os.walk(top):
        for name in files:
            found.add(os.path.relpath(os.path.join(dirpath, name), top))
    return found


def read_bytes(path):
    with open(path, "rb") as fh:
        return fh.read()


SEP = b"\x1e@@feature-line-sep@@\n"
NO_EOL = b"\x1e@@feature-no-eol@@"


def spread(data):
    """Put a separator line after every line, so neighbouring lines never touch in a merge."""
    out = []
    for line in data.splitlines(keepends=True):
        if not line.endswith(b"\n"):
            line += NO_EOL + b"\n"
        out.append(line)
        out.append(SEP)
    return b"".join(out)


def unspread(data):
    """Undo spread(); None if the separators no longer alternate with the lines."""
    lines = data.splitlines(keepends=True)
    if len(lines) % 2:
        return None
    out = []
    for content, sep in zip(lines[0::2], lines[1::2]):
        if sep != SEP or content == SEP:
            return None
        if content.endswith(NO_EOL + b"\n"):
            content = content[: -len(NO_EOL) - 1]
        out.append(content)
    if any(NO_EOL in line for line in out[:-1]):
        return None
    return b"".join(out)


def merge_line_by_line(base, theirs, ours, out):
    """Second try after a merge conflict: merge with every line kept apart from its neighbours.

    A plain three-way merge calls a change on the line right next to the feature's change a
    conflict. With a separator between all lines only changes to the very same line collide.
    Writes out and returns True when that merges cleanly; leaves out alone otherwise.
    """
    tmp = tempfile.mkdtemp(prefix="feature-merge-")
    try:
        paths = []
        for label, path in (("ours", ours), ("base", base), ("theirs", theirs)):
            target = os.path.join(tmp, label)
            with open(target, "wb") as fh:
                fh.write(spread(read_bytes(path)))
            paths.append(target)
        res = subprocess.run(["git", "merge-file", "-p"] + paths, capture_output=True, env=ENV)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if res.returncode != 0:
        return False
    merged = unspread(res.stdout)
    if merged is None:
        return False
    with open(out, "wb") as fh:
        fh.write(merged)
    return True


def rebase_one(root, name):
    """Re-fit one patch onto today's game/ by a three-way merge.

    base  = game/ as it was when the patch was last committed (with required features)
    theirs = base with the patch applied
    ours  = today's game/ (with required features)
    Returns the files left in conflict (empty when the patch was rewritten).
    """
    features = load(root)
    feature = features[name]
    rel_patch = os.path.relpath(feature.patch, root)
    if git(root, "status", "--porcelain", "--", rel_patch).strip():
        raise FeatureError("%s has uncommitted changes; commit or restore it before rebasing" % rel_patch)
    commit = git(root, "log", "-1", "--format=%H", "--", rel_patch).strip()
    if not commit:
        raise FeatureError("%s was never committed; there is no earlier game/ to merge from" % rel_patch)
    tmp = tempfile.mkdtemp(prefix="feature-rebase-")
    try:
        old_root = os.path.join(tmp, "old")
        os.makedirs(old_root)
        archive = git(root, "archive", commit, "game", "features", binary=True)
        subprocess.run(["tar", "-x", "-C", old_root], input=archive, check=True)
        base, theirs, ours = (os.path.join(tmp, d) for d in ("base", "theirs", "ours"))
        old_requires = load(old_root)[name].requires
        stage(old_root, old_requires, base)
        stage(old_root, [name], theirs)
        stage(root, feature.requires, ours)
        merged = os.path.join(tmp, "merged")
        shutil.copytree(ours, merged)
        conflicts = []
        base_files, their_files = tree_files(os.path.join(base, "game")), tree_files(os.path.join(theirs, "game"))
        for rel in sorted(base_files | their_files):
            b, t, o, m = (os.path.join(d, "game", rel) for d in (base, theirs, ours, merged))
            in_base, in_theirs, in_ours = rel in base_files, rel in their_files, os.path.isfile(o)
            if in_base and in_theirs and read_bytes(b) == read_bytes(t):
                continue
            if not in_base:  # the feature adds this file
                if in_ours and read_bytes(o) != read_bytes(t):
                    conflicts.append(rel)
                else:
                    os.makedirs(os.path.dirname(m), exist_ok=True)
                    shutil.copyfile(t, m)
            elif not in_theirs:  # the feature removes this file
                if in_ours and read_bytes(o) != read_bytes(b):
                    conflicts.append(rel)
                elif in_ours:
                    os.remove(m)
            elif not in_ours:
                conflicts.append(rel)
            else:
                res = subprocess.run(["git", "merge-file", "-p", "-L", "game", "-L", "base", "-L", name, o, b, t],
                                     capture_output=True, env=ENV)
                if res.returncode < 0 or res.returncode > 127:
                    raise FeatureError("git merge-file failed on %s: %s" % (rel, res.stderr.decode("utf-8", "replace")))
                with open(m, "wb") as fh:
                    fh.write(res.stdout)
                if res.returncode and not merge_line_by_line(b, t, o, m):
                    conflicts.append(rel)
        if conflicts:
            out = work_path(root, name)
            if os.path.exists(out):
                shutil.rmtree(out)
            os.makedirs(os.path.dirname(out), exist_ok=True)
            shutil.copytree(merged, out)
            return conflicts
        text = diff_trees(ours, merged)
        with open(feature.patch, "w", encoding="utf-8", newline="") as fh:
            fh.write(text)
        return []
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def rebase(root, names=None):
    """Rebase the named patches (default: every patch that no longer applies exactly)."""
    features = load(root)
    ordered = resolve(features, names or [n for n, f in features.items() if f.patch])
    report = {}
    for feature in ordered:
        if not feature.patch:
            continue
        if not names and not feature_problem(root, feature.name):
            continue
        report[feature.name] = rebase_one(root, feature.name)
        if report[feature.name]:
            break  # features that require this one cannot be judged until it is resolved
    return report


def feature_problem(root, name, names=None):
    """'' when the combination applies exactly, else a one-line description."""
    tmp = tempfile.mkdtemp(prefix="feature-check-")
    try:
        _ordered, moved = stage(root, names or [name], tmp)
    except FeatureError as err:
        return str(err)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    if moved:
        return "applies only with shifted lines (%s); run: features.py rebase" % ", ".join(
            "%s: %d hunk(s)" % item for item in sorted(moved.items()))
    return ""


def check(root):
    """Problems as (label, message). Each feature alone, each variant, and everything together."""
    features = load(root)
    problems = []
    combos = [(name, [name]) for name in features]
    variants = load_variants(root)
    for vname, spec in sorted(variants.items()):
        combos.append(("variant %s" % vname, list(spec.get("features", []))))
    combos.append(("all features", sorted(features)))
    seen = set()
    for label, names in combos:
        try:
            key = tuple(f.name for f in resolve(features, names))
        except FeatureError as err:
            problems.append((label, str(err)))
            continue
        if key in seen:
            continue
        seen.add(key)
        if not any(features[n].patch for n in key):
            continue
        message = feature_problem(root, label, names)
        if message:
            problems.append((label, message))
    return problems


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--root", default=REPO, help=argparse.SUPPRESS)
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("list")
    sub.add_parser("check")
    p_plan = sub.add_parser("plan")
    p_plan.add_argument("--stage", required=True)
    p_plan.add_argument("--game", default="game/")
    p_plan.add_argument("names", nargs="*")
    p_variant = sub.add_parser("variant")
    p_variant.add_argument("name")
    sub.add_parser("variants")
    sub.add_parser("default-variant")
    sub.add_parser("edit").add_argument("name")
    sub.add_parser("capture").add_argument("name")
    sub.add_parser("rebase").add_argument("names", nargs="*")
    args = parser.parse_args(argv)
    root = os.path.abspath(args.root)
    try:
        if args.command == "list":
            for name, f in load(root).items():
                parts = [p for p, on in (("patch", f.patch), ("src", f.src)) if on]
                needs = " requires " + ",".join(f.requires) if f.requires else ""
                print("%-16s %-10s%s  %s" % (name, "+".join(parts) or "-", needs, f.description))
        elif args.command == "check":
            problems = check(root)
            for label, message in problems:
                print("FAIL %s: %s" % (label, message))
            if problems:
                return 1
            print("OK (features)")
        elif args.command == "plan":
            for line in plan(root, args.names, os.path.abspath(args.stage), args.game):
                print(line)
        elif args.command == "variant":
            variants = load_variants(root)
            if args.name not in variants:
                raise FeatureError("unknown variant: %s (%s | all)" % (args.name, " | ".join(variants)))
            spec = variants[args.name]
            print(spec.get("suffix", ""))
            print(spec.get("format", "sugarcube-2"))
            print(" ".join(spec.get("features", [])))
        elif args.command == "variants":
            print(" ".join(load_variants(root)))
        elif args.command == "default-variant":
            print(default_variant(root))
        elif args.command == "edit":
            print(os.path.relpath(edit(root, args.name), root))
        elif args.command == "capture":
            target = capture(root, args.name)
            print(os.path.relpath(target, root) if target else "no difference: patch removed")
        elif args.command == "rebase":
            report = rebase(root, args.names)
            failed = False
            for name, conflicts in report.items():
                if conflicts:
                    failed = True
                    print("CONFLICT %s: %s" % (name, ", ".join(conflicts)))
                    print("  resolve the markers in %s/%s/game, then: features.py capture %s" % (WORK_DIR, name, name))
                else:
                    print("rebased %s" % name)
            if not report:
                print("nothing to rebase")
            return 1 if failed else 0
    except FeatureError as err:
        print("features: %s" % err, file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
