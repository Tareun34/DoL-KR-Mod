import json
import os
import shutil
import subprocess
import tempfile
import unittest

from tools import features

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

GAME = {
    "game/a.twee": ":: A\n" + "".join("line %d\n" % i for i in range(1, 21)),
    "game/loc one/b.twee": ":: B\nalpha\nbeta\ngamma\n",
    "game/keep.js": "var keep = 1;\n",
}


def write(root, rel, text):
    path = os.path.join(root, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8", newline="") as fh:
        fh.write(text)


def read(root, rel):
    with open(os.path.join(root, rel), encoding="utf-8", newline="") as fh:
        return fh.read()


def git(root, *args):
    subprocess.run(["git", "-C", root, "-c", "user.name=t", "-c", "user.email=t@example.invalid"] + list(args),
                   check=True, capture_output=True)


class Fixture(unittest.TestCase):
    def setUp(self):
        self.root = tempfile.mkdtemp(prefix="features-test-")
        self.addCleanup(shutil.rmtree, self.root, True)
        for rel, text in GAME.items():
            write(self.root, rel, text)

    def feature(self, name, edits=None, requires=None, src=None):
        """Create features/<name>; edits is {rel: new text} captured as its patch."""
        os.makedirs(os.path.join(self.root, "features", name), exist_ok=True)
        if requires is not None:
            write(self.root, "features/%s/feature.json" % name, json.dumps({"requires": requires}))
        for rel, text in (src or {}).items():
            write(self.root, "features/%s/src/%s" % (name, rel), text)
        if edits:
            work = features.edit(self.root, name)
            for rel, text in edits.items():
                if text is None:
                    os.remove(os.path.join(work, rel))
                else:
                    write(work, rel, text)
            features.capture(self.root, name)
            shutil.rmtree(os.path.join(self.root, features.WORK_DIR))

    def staged(self, *names):
        out = os.path.join(self.root, "out")
        ordered, moved = features.stage(self.root, list(names), out)
        return out, [f.name for f in ordered], moved

    def commit(self, message="c"):
        if not os.path.isdir(os.path.join(self.root, ".git")):
            git(self.root, "init", "-q")
        git(self.root, "add", "-A")
        git(self.root, "commit", "-q", "-m", message)


class StageTests(Fixture):
    def test_no_features_gives_a_plain_copy(self):
        out, names, moved = self.staged()
        self.assertEqual(names, [])
        self.assertEqual(moved, {})
        for rel, text in GAME.items():
            self.assertEqual(read(out, rel), text)

    def test_patch_changes_adds_and_removes_files(self):
        self.feature("mod", edits={
            "game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n"),
            "game/loc one/b.twee": GAME["game/loc one/b.twee"] + "delta\n",
            "game/new/c.twee": ":: C\nnew\n",
            "game/keep.js": None,
        })
        out, _names, moved = self.staged("mod")
        self.assertEqual(moved, {})
        self.assertIn("line five\n", read(out, "game/a.twee"))
        self.assertTrue(read(out, "game/loc one/b.twee").endswith("delta\n"))
        self.assertEqual(read(out, "game/new/c.twee"), ":: C\nnew\n")
        self.assertFalse(os.path.exists(os.path.join(out, "game/keep.js")))
        self.assertEqual(read(self.root, "game/a.twee"), GAME["game/a.twee"], "game/ itself must stay untouched")

    def test_patch_paths_are_relative_to_the_repo(self):
        self.feature("mod", edits={"game/loc one/b.twee": ":: B\nalpha\nBETA\ngamma\n"})
        patch = read(self.root, "features/mod/game.patch")
        self.assertIn("--- a/game/loc one/b.twee", patch)
        self.assertIn("+++ b/game/loc one/b.twee", patch)
        self.assertNotIn("base/", patch)
        self.assertNotIn("work/", patch)
        self.assertNotIn("\nindex ", patch)

    def test_file_without_trailing_newline_round_trips(self):
        self.feature("mod", edits={"game/keep.js": "var keep = 2;"})
        out, _names, _moved = self.staged("mod")
        self.assertEqual(read(out, "game/keep.js"), "var keep = 2;")

    def test_required_feature_is_applied_first(self):
        self.feature("one", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.feature("two", requires=["one"],
                     edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five, twice\n")})
        out, names, _moved = self.staged("two")
        self.assertEqual(names, ["one", "two"])
        self.assertIn("line five, twice\n", read(out, "game/a.twee"))
        self.assertNotIn("line five\n", read(self.root, "features/two/game.patch").replace("-line five\n", ""))

    def test_independent_features_combine(self):
        self.feature("top", edits={"game/a.twee": GAME["game/a.twee"].replace("line 2\n", "line two\n")})
        self.feature("bottom", edits={"game/a.twee": GAME["game/a.twee"].replace("line 18\n", "line eighteen\n")})
        out, names, moved = self.staged("bottom", "top")
        self.assertEqual(names, ["bottom", "top"])
        self.assertEqual(moved, {})
        text = read(out, "game/a.twee")
        self.assertIn("line two\n", text)
        self.assertIn("line eighteen\n", text)

    def test_unknown_and_circular_requirements_are_errors(self):
        self.feature("a", requires=["b"])
        self.feature("b", requires=["a"])
        with self.assertRaisesRegex(features.FeatureError, "require each other"):
            features.resolve(features.load(self.root), ["a"])
        with self.assertRaisesRegex(features.FeatureError, "unknown feature: nope"):
            features.resolve(features.load(self.root), ["nope"])

    def test_patch_that_no_longer_fits_fails(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        write(self.root, "game/a.twee", GAME["game/a.twee"].replace("line 5\n", "LINE 5\n"))
        with self.assertRaisesRegex(features.FeatureError, "does not apply"):
            self.staged("mod")


class CheckTests(Fixture):
    def test_clean_tree_has_no_problems(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.assertEqual(features.check(self.root), [])

    def test_shifted_patch_is_reported(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 15\n", "line fifteen\n")})
        write(self.root, "game/a.twee", GAME["game/a.twee"].replace("line 2\n", "line 2\nextra\n"))
        problems = features.check(self.root)
        self.assertTrue(problems)
        self.assertIn("rebase", problems[0][1])
        out, _names, moved = self.staged("mod")
        self.assertEqual(moved, {"mod": 1}, "a build still goes through, with the shift counted")
        self.assertIn("line fifteen\n", read(out, "game/a.twee"))

    def test_clashing_features_in_a_variant_are_reported(self):
        self.feature("one", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.feature("two", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line V\n")})
        write(self.root, "features/variants.json", json.dumps({"both": {"features": ["one", "two"]}}))
        labels = [label for label, _message in features.check(self.root)]
        self.assertIn("variant both", labels)
        self.assertNotIn("one", labels)
        self.assertNotIn("two", labels)

    def test_variant_naming_an_unknown_feature_is_reported(self):
        write(self.root, "features/variants.json", json.dumps({"v": {"features": ["ghost"]}}))
        self.assertEqual([label for label, _m in features.check(self.root)], ["variant v"])


class DefaultVariantTests(Fixture):
    def test_needs_exactly_one_mark(self):
        write(self.root, "features/variants.json", json.dumps({"a": {}, "b": {}}))
        with self.assertRaisesRegex(features.FeatureError, "exactly one"):
            features.default_variant(self.root)
        write(self.root, "features/variants.json", json.dumps({"a": {}, "b": {"default": True}}))
        self.assertEqual(features.default_variant(self.root), "b")


class PlanTests(Fixture):
    def test_without_patches_the_game_is_used_in_place(self):
        self.feature("ui", src={"features.js": "setup.x = 1;\n"})
        os.makedirs(os.path.join(self.root, "features", "old-style"))
        write(self.root, "features/old-style/features.js", "setup.y = 1;\n")
        lines = features.plan(self.root, ["ui", "old-style"], os.path.join(self.root, "stage"), "game/")
        self.assertEqual(lines, [".", "game/", "features/old-style/", "features/ui/src/"])
        self.assertFalse(os.path.exists(os.path.join(self.root, "stage")))

    def test_with_a_patch_a_mirror_is_staged(self):
        self.feature("mod", src={"extra.twee": ":: X\n"},
                     edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        stage = os.path.join(self.root, "stage")
        lines = features.plan(self.root, ["mod"], stage, "game/")
        self.assertEqual(lines, [stage, "game/", "features/mod/src/"])
        self.assertIn("line five\n", read(stage, "game/a.twee"))
        self.assertEqual(read(stage, "features/mod/src/extra.twee"), ":: X\n")


class RebaseTests(Fixture):
    def test_patch_follows_a_change_next_to_it(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.commit()
        write(self.root, "game/a.twee", GAME["game/a.twee"].replace("line 4\n", "네 번째 줄\n"))
        self.assertTrue(features.check(self.root))
        self.assertEqual(features.rebase(self.root), {"mod": []})
        self.assertEqual(features.check(self.root), [])
        out, _names, _moved = self.staged("mod")
        text = read(out, "game/a.twee")
        self.assertIn("네 번째 줄\nline five\n", text)

    def test_conflict_leaves_the_patch_alone_and_an_editable_copy(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.commit()
        before = read(self.root, "features/mod/game.patch")
        write(self.root, "game/a.twee", GAME["game/a.twee"].replace("line 5\n", "다섯 번째 줄\n"))
        self.assertEqual(features.rebase(self.root), {"mod": ["a.twee"]})
        self.assertEqual(read(self.root, "features/mod/game.patch"), before)
        work = os.path.join(self.root, features.WORK_DIR, "mod")
        self.assertIn("<<<<<<<", read(work, "game/a.twee"))
        write(work, "game/a.twee", GAME["game/a.twee"].replace("line 5\n", "다섯 번째 줄, 개조\n"))
        features.capture(self.root, "mod")
        self.assertEqual(features.check(self.root), [])

    def test_requiring_feature_is_rebased_after_what_it_requires(self):
        self.feature("one", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.feature("two", requires=["one"],
                     edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n").replace("line 6\n", "line six\n")})
        self.commit()
        write(self.root, "game/a.twee", GAME["game/a.twee"].replace("line 3\n", "셋\n"))
        self.assertEqual(features.rebase(self.root), {"one": [], "two": []})
        out, _names, moved = self.staged("two")
        self.assertEqual(moved, {})
        self.assertIn("셋\nline 4\nline five\nline six\n", read(out, "game/a.twee"))

    def test_nothing_to_do_when_everything_fits(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.commit()
        self.assertEqual(features.rebase(self.root), {})

    def test_uncommitted_patch_is_refused(self):
        self.feature("mod", edits={"game/a.twee": GAME["game/a.twee"].replace("line 5\n", "line five\n")})
        self.commit()
        with open(os.path.join(self.root, "features/mod/game.patch"), "a", encoding="utf-8") as fh:
            fh.write("\n")
        with self.assertRaisesRegex(features.FeatureError, "uncommitted"):
            features.rebase(self.root, ["mod"])


class SpreadTests(unittest.TestCase):
    def test_round_trip(self):
        for data in (b"", b"a\n", b"a\nb", b"a\n\nb\n", b"\n", "한글\r\n끝".encode("utf-8")):
            self.assertEqual(features.unspread(features.spread(data)), data, data)

    def test_broken_alternation_is_rejected(self):
        self.assertIsNone(features.unspread(b"a\n" + features.SEP + b"b\n"))
        self.assertIsNone(features.unspread(b"a\n" + b"b\n"))


class RepoTests(unittest.TestCase):
    def test_build_rejects_an_unknown_variant(self):
        res = subprocess.run([os.path.join(REPO, "build.sh"), "no-such-variant"], capture_output=True, text=True)
        self.assertEqual(res.returncode, 2)
        self.assertIn("unknown variant", res.stderr)

    def test_build_reaches_tweego_for_a_variant_without_features(self):
        env = dict(os.environ, BUILD_BREAK="base")
        res = subprocess.run([os.path.join(REPO, "build.sh"), "base"], capture_output=True, text=True, env=env)
        self.assertEqual(res.returncode, 1)
        self.assertIn("build failed: 원본", res.stderr)

    def test_repo_features_apply_exactly(self):
        self.assertEqual(features.check(REPO), [])

    def test_exactly_one_default_variant(self):
        self.assertIn(features.default_variant(REPO), features.load_variants(REPO))

    def test_every_variant_names_known_features(self):
        known = features.load(REPO)
        for name, spec in features.load_variants(REPO).items():
            for feature in spec.get("features", []):
                self.assertIn(feature, known, "variant %s" % name)


if __name__ == "__main__":
    unittest.main()
