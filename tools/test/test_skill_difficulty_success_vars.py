"""Regression guard: every skill-check wrapper widget's display name must be a key
of `_successVars` in game/base-system/skill-difficulties.twee.

The wrappers (<<physiquedifficulty>>, <<tendingdifficulty>>, ...) pass a
translated skill name as the second argument of <<skill_difficulty>>, and that
widget looks the name up in `_successVars` to decide which `$...Success`
variable to set. If the keys are English (as upstream has them) while the
wrappers pass Korean names, no success variable is ever set and every such
check in the game fails. This happened in the 0.5.13.8 auto-merge.
"""
import os
import re
import unittest

REPO = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TWEE = os.path.join(REPO, "game", "base-system", "skill-difficulties.twee")

WRAPPERS = {
    "physiquedifficulty": "physiqueSuccess",
    "willpowerdifficulty": "willpowerSuccess",
    "dancedifficulty": "danceSuccess",
    "swimmingdifficulty": "swimmingSuccess",
    "athleticsdifficulty": "athleticsSuccess",
    "tendingdifficulty": "tendingSuccess",
    "housekeepingdifficulty": "housekeepingSuccess",
    "englishdifficulty": "englishSuccess",
    "pickaxedifficulty": "pickaxeSuccess",
}


class SkillDifficultySuccessVars(unittest.TestCase):
    def setUp(self):
        with open(TWEE, encoding="utf-8") as f:
            self.src = f.read()
        m = re.search(r"<<set _successVars to \{(.*?)\}>>", self.src, re.S)
        self.assertIsNotNone(m, "_successVars literal not found")
        self.success_vars = dict(re.findall(r'"([^"]+)":\s*"([^"]+)"', m.group(1)))

    def wrapper_name(self, widget):
        m = re.search(
            r'<<widget "%s">>\s*<<skill_difficulty [^"]*"([^"]+)"' % widget, self.src
        )
        self.assertIsNotNone(m, "wrapper %s not found" % widget)
        return m.group(1)

    def test_every_wrapper_name_maps_to_its_success_variable(self):
        for widget, var in WRAPPERS.items():
            name = self.wrapper_name(widget)
            with self.subTest(widget=widget, name=name):
                self.assertEqual(self.success_vars.get(name), var)


if __name__ == "__main__":
    unittest.main()
