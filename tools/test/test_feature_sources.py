"""Source-level guards for the features kept out of game/ (futa, wall).

The feature lives in features/futa/game.patch. game/ alone must carry none of it, so the
translation-only builds behave like the plain translation; the patched copy must carry all of it.
The game JS cannot run outside SugarCube, so these tests pin source text.
"""
import os
import shutil
import subprocess
import tempfile
import unittest

from tools import features

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KEYS = ("femaleNPCHermChance", "maleNPCHermChance")


def read(root, rel):
    with open(os.path.join(root, rel), encoding="utf-8") as fh:
        return fh.read()


class FutaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.mkdtemp(prefix="futa-test-")
        cls.staged = os.path.join(cls.tmp, "stage")
        features.stage(REPO, ["futa"], cls.staged)

    @classmethod
    def tearDownClass(cls):
        shutil.rmtree(cls.tmp, ignore_errors=True)

    def test_game_alone_has_no_futa_code(self):
        res = subprocess.run(
            ["git", "-C", REPO, "grep", "-l", "-E", "HermChance|_hermRoll|npcReleaseGenitalLocation|setup\\.features", "--", "game"],
            capture_output=True, text=True,
        )
        self.assertEqual(res.stdout, "")

    def test_settings_are_imported_exported_randomised_and_named(self):
        save = read(self.staged, "game/03-JavaScript/save.js")
        for key in KEYS:
            self.assertIn("V.settings.%s = settings.%s ?? V.settings.%s;" % (key, key, key), save)
            self.assertIn("%s: V.settings.%s," % (key, key), save)
            self.assertIn("V.settings.%s = random(0, 100);" % key, save)
            self.assertIn('case "%s":' % key, save)

    def test_new_games_and_old_saves_get_a_zero_default(self):
        start = read(self.staged, "game/04-Variables/variables-start.twee")
        update = read(self.staged, "game/04-Variables/variables-versionUpdate.twee")
        for key in KEYS:
            self.assertIn("<<set $settings.%s to 0>>" % key, start)
            self.assertIn("<<set $settings.%s ??= 0>>" % key, update)
            self.assertNotIn("<<set $settings.%s to 0>>" % key, update)

    def test_settings_screen_has_sliders_and_the_named_npc_choice(self):
        settings = read(self.staged, "game/base-system/settings.twee")
        for key in KEYS:
            self.assertIn('<<numberslider "$settings.%s"' % key, settings)
        self.assertIn('| <label><<radiovar "$NPCName[_npcId].gender" "h">>', settings)

    def test_generation_rolls_futa_after_the_single_genital_chance(self):
        for rel, count in (
            ("game/base-combat/npc-generation.twee", 2),
            ("game/base-combat/beast-generation.twee", 2),
            ("game/base-system/named-npcs.twee", 2),
            ("game/base-system/persistent-npcs.twee", 2),
        ):
            self.assertEqual(read(self.staged, rel).count("HermChance || 0)"), count, rel)

    def test_game_alone_has_no_wall_code(self):
        res = subprocess.run(
            ["git", "-C", REPO, "grep", "-l", "-E", "npcWallFront|npcWallIdle|wallSide|npcCanMove", "--", "game"],
            capture_output=True, text=True,
        )
        self.assertEqual(res.stdout, "")

    def test_genital_slot_is_released_through_the_helper(self):
        for rel in ("game/base-combat/effects.twee", "game/base-system/disable.twee", "game/base-combat/man-combat.twee"):
            self.assertIn("npcReleaseGenitalLocation(", read(self.staged, rel), rel)


if __name__ == "__main__":
    unittest.main()
