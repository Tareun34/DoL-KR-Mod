"""Regression guard: importing a settings export made before 0.5.13 must not crash.

Exports from older versions carry no `general.settings.beastSettings` /
`namedBeasts` objects (beast settings were flat flags like `blackwolfmonster`).
Upstream 0.5.13.8 iterates those objects unguarded, so the import preview dies
with "<<for>>: unsupported range expression type: undefined" and the apply
step would throw. The KR build tolerates their absence: the preview loops fall
back to an empty object and applyBeastSettings skips missing entries.
"""
import os
import re
import unittest

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))


def read(rel):
    with open(os.path.join(REPO, rel), encoding="utf-8") as f:
        return f.read()


class SettingsImportLegacy(unittest.TestCase):
    def test_preview_loops_tolerate_missing_objects(self):
        src = read("game/04-Variables/presets.twee")
        start = src.index('<<widget "importDetailsDisplay">>')
        body = src[start : src.index("<</widget>>", start)]
        for expr in (
            "_importedSettings.general.settings.beastSettings",
            "_importedSettings.general.settings.namedBeasts",
            "_importedSettings.npc",
        ):
            with self.subTest(expr=expr):
                self.assertRegex(body, r"range \(%s \?\? \{\}\)" % re.escape(expr))

    def test_apply_beast_settings_skips_missing_entries(self):
        src = read("game/03-JavaScript/save.js")
        start = src.index("function applyBeastSettings(")
        body = src[start : src.index("\nfunction ", start + 1)]
        self.assertIn("settings.beastSettings?.[type]", body)
        self.assertIn("settings.namedBeasts?.[beast]", body)
        self.assertEqual(body.count("if (!incoming) return;"), 2)


if __name__ == "__main__":
    unittest.main()
