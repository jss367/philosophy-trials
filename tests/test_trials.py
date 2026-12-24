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
