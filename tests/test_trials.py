"""Exercise the static quiz and saved notebooks in Chromium."""

from pathlib import Path
import unittest

from playwright.sync_api import sync_playwright

SITE = (Path(__file__).resolve().parents[1] / "dist/index.html").as_uri()


class TrialsTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        playwright = sync_playwright().start()
        cls.addClassCleanup(playwright.stop)
        cls.browser = playwright.chromium.launch()
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page()
        self.addCleanup(self.page.close)
        self.page.set_default_timeout(3000)
        self.page.goto(SITE)

    def answer(self, *choices):
        for choice in choices:
            self.page.click(f'[data-answer="{choice}"]')

    def test_same_diary_decisions_can_have_different_reasons(self):
        self.page.click('nav [data-trial="2"]')
        self.answer(2, 1, 1)  # Respect the refusal until a catastrophe.
        self.assertIn("Question 4 of 5", self.page.text_content(".eyebrow"))
        self.answer(0, 0)
        self.assertEqual(self.page.inner_text("h1"), "Fixed-threshold deontology")
        self.page.click('[data-edit="4"]')
        self.answer(1)
        self.assertEqual(self.page.inner_text("h1"), "Sliding-scale threshold deontology")

        self.page.click('[data-edit="3"]')
        self.answer(1)
        self.assertEqual(self.page.inner_text("#count"), "0")
        self.assertIn("rescues", self.page.inner_text("h1"))
        self.answer(0)
        self.assertEqual(self.page.inner_text("h1"), "Pluralistic consequentialism")
        self.assertEqual(self.page.locator("[data-edit]").count(), 5)
        self.assertEqual(self.page.inner_text("#count"), "1")
        self.page.click("#next")
        self.assertIn("Anthropic reasoning", self.page.text_content(".eyebrow"))
        self.page.click("#notes")
        self.assertIn("Pluralistic consequentialism", self.page.inner_text("#entries"))

    def test_resume_old_notebook_and_keep_other_trials_complete(self):
        self.page.evaluate("""localStorage.setItem('thoughtTrials1',
            JSON.stringify([[0,1,1], [0,0,0], [0,0,0]]))""")
        self.page.reload()
        self.assertEqual(self.page.inner_text("#count"), "2")
        self.page.click("#notes")
        self.assertIn("Continue at question 4 of 5", self.page.inner_text("#entries"))
        self.page.click('#entries [data-trial="2"]')
        self.assertIn("tiny net gain", self.page.inner_text(".lead"))
        self.answer(1, 1)
        self.assertEqual(self.page.inner_text("h1"), "Welfare consequentialism")
        self.page.reload()
        self.assertEqual(self.page.inner_text("#count"), "3")
        self.page.click('nav [data-trial="2"]')
        self.assertEqual(self.page.inner_text("h1"), "Welfare consequentialism")

    def test_absolute_duty_and_open_answers(self):
        self.page.click('nav [data-trial="2"]')
        self.answer(1, 1, 0, 0, 2)
        self.assertEqual(self.page.inner_text("h1"), "An absolute duty of privacy")
        self.page.click('[data-edit="3"]')
        self.answer(2, 0)
        self.assertEqual(self.page.inner_text("h1"), "Does a separate duty remain?")
        self.assertIn("privacy alongside well-being", self.page.inner_text(".lead"))

    def test_extra_values_need_not_include_privacy(self):
        self.page.set_viewport_size({"width": 320, "height": 700})
        self.page.click('nav [data-trial="2"]')
        self.answer(0, 0, 0, 1, 2)
        self.assertEqual(self.page.inner_text("h1"), "Pluralistic consequentialism")
        self.assertIn("fairness", self.page.inner_text(".lead"))
        self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    def test_anthropic_trial_resumes_and_completes_an_existing_notebook(self):
        previous = [[0, 1, 1], [0, 0, 0], [0, 0, 0, 1, 1]]
        self.page.evaluate("a => localStorage.setItem('thoughtTrials1', JSON.stringify(a))", previous)
        self.page.reload()
        self.assertEqual(self.page.inner_text("#count"), "3")
        self.page.click('[data-edit="0"]')
        self.assertIn("welfare per person", self.page.inner_text(".worlds"))
        self.page.click('nav [data-trial="3"]')
        self.assertEqual([card.locator("i").count() for card in self.page.locator(".world").all()], [50, 100])
        self.assertNotIn("welfare", self.page.inner_text(".worlds"))
        self.answer(1)  # Two thirds for World B.
        self.assertEqual(self.page.inner_text("h1"), "Sleeping Beauty")
        self.answer(1, 0)  # One third for heads, then even odds in the colony.
        self.page.reload()
        self.page.click("#notes")
        self.assertIn("Continue at question 4 of 4", self.page.inner_text("#entries"))
        self.page.click('#entries [data-trial="3"]')
        self.assertEqual(self.page.inner_text("h1"), "The Presumptuous Philosopher")
        self.answer(1)
        self.assertIn("self-indication", self.page.inner_text("h1"))
        self.assertEqual(self.page.locator(".explanation").count(), 4)
        self.assertEqual(self.page.inner_text("#count"), "4")
        self.assertEqual(self.page.evaluate("JSON.parse(localStorage.thoughtTrials1)"), previous + [[1, 1, 0, 1]])
        self.page.click("#next")
        self.assertIn("self-indication", self.page.inner_text("dialog[open]"))

    def test_different_answers_for_people_and_awakenings(self):
        self.page.set_viewport_size({"width": 320, "height": 700})
        self.page.click('nav [data-trial="3"]')
        for choice in (0, 1, 1, 0):
            self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
            self.answer(choice)
        self.assertIn("self-sampling", self.page.inner_text("h1"))
        self.assertIn("breaks that pattern", self.page.inner_text(".lead"))
        self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
        self.page.click('[data-edit="1"]')
        self.answer(0)
        self.assertEqual(self.page.inner_text("#count"), "0")
        self.assertEqual(self.page.inner_text("h1"), "The Doomsday Argument")
        self.answer(1, 0)
        self.assertIn("follows the same pattern", self.page.inner_text(".lead"))

    def test_mixed_and_open_answers_do_not_force_a_label(self):
        self.page.click('nav [data-trial="3"]')
        self.answer(1, 2, 0, 0)
        self.assertIn("scale", self.page.inner_text("h1"))
        self.page.click('[data-edit="0"]')
        self.answer(2, 2, 2, 2)
        self.assertIn("When is population size a clue?", self.page.inner_text("h1"))
        self.assertIn("Self-Indication Assumption (SIA)", self.page.inner_text(".assumptions"))
        self.assertIn("Self-Sampling Assumption (SSA)", self.page.inner_text(".assumptions"))
