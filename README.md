# Philosophy Trials

Explore what your moral judgments imply. Choose between two possible worlds, then change one assumption and see whether your answer holds. Three branching trials cover population ethics, moral truth, and rights and consequences.

[Play Philosophy Trials](https://jss367.github.io/philosophy-trials/) or open [dist/index.html](dist/index.html) in a browser to play locally. The site uses plain HTML, CSS, and JavaScript and needs no build step. Your notebook saves answers in browser storage when available.

The questions, follow-up cases, and reflections are in [dist/app.js](dist/app.js).

## Rights and consequences

The fourth question asks whether a duty can still bind you after you have weighed every consequence. The last question explores either how the severity of a privacy breach changes the stakes required to justify it, or whether outcomes can be better in more than one way. A notebook saved after the original three questions resumes at question four.

## Browser tests

With Python and [Playwright](https://playwright.dev/python/) installed, run `python3 -m playwright install chromium` once, then `python3 -m unittest discover -s tests`. The tests open the local site directly.

## Publishing

GitHub Pages serves the contents of `dist/`. The [publishing workflow](.github/workflows/pages.yml) runs when changes to that directory or the workflow reach `main`. To republish the current version, run **Publish Philosophy Trials** from the Actions tab on `main`.
