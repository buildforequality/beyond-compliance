from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / "index.html").read_text(encoding="utf-8")
APP = (ROOT / "app.js").read_text(encoding="utf-8")
SCENARIO = (ROOT / "scenario.js").read_text(encoding="utf-8")
README = (ROOT / "README.md").read_text(encoding="utf-8")


class LearningSiteTests(unittest.TestCase):
    def test_historical_evidence_and_modern_interpretation_remain_distinct(self):
        self.assertIn('href="#main">Skip to the lesson', PAGE)
        self.assertIn('<main id="main">', PAGE)
        self.assertIn("The historical record", PAGE)
        self.assertIn("Present-day interpretation", PAGE)
        self.assertIn(
            "An analogy can prompt better questions. It cannot prove two incidents",
            PAGE,
        )
        self.assertIn(
            "https://archive.org/details/losssteamshipti00titgoog", PAGE
        )
        self.assertIn(
            "https://archive.org/details/titanicdisasterh00kunt", PAGE
        )
        self.assertIn("The Titanic inquiries predate AI", PAGE)

    def test_business_tabletop_collects_context_roles_and_three_decisions(self):
        self.assertIn('id="tabletop-setup"', PAGE)
        for field in ("context-team", "context-service", "context-facilitator", "context-owner"):
            with self.subTest(field=field):
                self.assertIn(f'id="{field}"', PAGE)
        self.assertIn('id="tabletop-session"', PAGE)
        self.assertIn('id="stage-progress"', PAGE)
        self.assertIn('id="decision-form"', PAGE)
        self.assertIn("function getTabletopStage(index)", SCENARIO)
        self.assertEqual(len(re.findall(r'id: "(warning|impact|escalation)"', SCENARIO)), 3)

    def test_each_tabletop_decision_requires_owner_date_and_trigger(self):
        self.assertIn('id="decision-owner" name="owner" maxlength="60" required', PAGE)
        self.assertIn('id="decision-checkpoint" name="checkpoint" type="date" required', PAGE)
        self.assertIn('id="decision-trigger" name="trigger" maxlength="180" required', PAGE)
        self.assertIn('id="decision-concern" name="concern" maxlength="180"', PAGE)
        self.assertIn("Unresolved concern or dissent", APP)
        self.assertIn("function recordDecision(formData, choice)", APP)
        self.assertIn("No score: focus on the trade-off, owner, and trigger.", APP)

    def test_session_can_be_exported_without_persistent_or_remote_storage(self):
        self.assertIn('id="export-summary"', PAGE)
        self.assertIn('id="print-summary"', PAGE)
        self.assertIn("new Blob([lines.join", APP)
        self.assertIn('type: "text/markdown;charset=utf-8"', APP)
        self.assertNotIn("localStorage", APP)
        self.assertNotIn("sessionStorage", APP)
        self.assertNotRegex(APP, r"fetch\s*\(|XMLHttpRequest|sendBeacon")
        self.assertIn("Use roles, not personal or confidential data.", PAGE)

    def test_readme_describes_the_practical_exercise_and_privacy(self):
        self.assertIn("Facilitated tabletop", README)
        self.assertIn("accountable role, review date", README)
        self.assertIn("no backend", README)
        self.assertIn("sensitive information", README)
        self.assertIn("Facilitator prep and flow", PAGE)


if __name__ == "__main__":
    unittest.main()
