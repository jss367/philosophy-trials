# Philosophy Trials

Explore how your judgments change when one assumption shifts. Four trials cover population ethics, moral truth, rights and consequences, and anthropic reasoning.

[Play Philosophy Trials](https://jss367.github.io/philosophy-trials/) or open [dist/index.html](dist/index.html) in a browser to play locally. The site uses plain HTML, CSS, and JavaScript and needs no build step. Your notebook saves answers in browser storage when available.

The questions, follow-up cases, and reflections are in [dist/app.js](dist/app.js).

## Rights and consequences

The fourth question asks whether a duty can still bind you after you have weighed every consequence. The last question explores either how the severity of a privacy breach changes the stakes required to justify it, or whether outcomes can be better in more than one way. A notebook saved after the original three questions resumes at question four.

## Anthropic reasoning

A fair coin creates a world of 50 or 100 people. Everyone wakes up with the same evidence. How likely is it that you’re in the larger world? Compare your answer with Sleeping Beauty, the Doomsday Argument, and the Presumptuous Philosopher.

The reflection compares the Self-Indication Assumption (SIA) and the Self-Sampling Assumption (SSA) using [Joe Carlsmith’s account of the two approaches](https://joecarlsmith.com/2021/09/30/sia-ssa-part-1-learning-from-the-fact-that-you-exist/). It treats [Sleeping Beauty](https://www.princeton.edu/~adame/papers/sleeping/sleeping.html) as a separate question about whether to count multiple awakenings of the same person like separate observers.

## Browser tests

With Python and [Playwright](https://playwright.dev/python/) installed, run `python3 -m playwright install chromium` once, then `python3 -m unittest discover -s tests`. The tests open the local site directly.

## Publishing

GitHub Pages serves the contents of `dist/`. The [publishing workflow](.github/workflows/pages.yml) runs when changes to that directory or the workflow reach `main`. To republish the current version, run **Publish Philosophy Trials** from the Actions tab on `main`.
