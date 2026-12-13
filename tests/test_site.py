from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / "index.html").read_text(encoding="utf-8")
SCENARIO = (ROOT / "scenario.js").read_text(encoding="utf-8")


class LearningSiteTests(unittest.TestCase):
    def test_landmarks_and_evidence_interpretation_are_distinguished(self):
        self.assertIn('href="#main">Skip to the lesson', PAGE)
        self.assertIn('<main id="main">', PAGE)
        self.assertIn("The historical record", PAGE)
        self.assertIn("Present-day interpretation", PAGE)
        self.assertIn(
            "An analogy can prompt better questions. It cannot prove two incidents",
            PAGE,
        )

    def test_historical_claims_link_to_the_digitized_inquiry(self):
        self.assertIn(
            "https://archive.org/details/losssteamshipti00titgoog", PAGE
        )
        for claim in (
            "1,178",
            "2,201",
            "11:40 p.m.",
            "2:20 a.m.",
            "equivalent to about 962 places on a ship like Titanic",
        ):
            with self.subTest(claim=claim):
                self.assertIn(claim, PAGE)
        self.assertIn(
            "https://archive.org/details/titanicdisasterh00kunt", PAGE
        )

    def test_scenario_has_accessible_choices_and_clear_fiction_label(self):
        self.assertIn("This is a fictional scenario", PAGE)
        self.assertIn("<fieldset>", PAGE)
        self.assertIn("<legend>What would you do next?</legend>", PAGE)
        self.assertIn('aria-live="polite"', PAGE)
        self.assertEqual(len(re.findall(r'type="radio" name="decision"', PAGE)), 3)

    def test_each_choice_has_a_qualitative_response_and_unknown_choices_fail(self):
        for choice in ("pause", "monitor", "launch"):
            with self.subTest(choice=choice):
                self.assertRegex(SCENARIO, rf"(?m)^\s+{choice}: \{{")
        self.assertIn("return responses[choice] || null;", SCENARIO)
        self.assertNotIn("score", SCENARIO.lower())


if __name__ == "__main__":
    unittest.main()
