# ISEE Launchpad

A single-file, fully offline study program for the **ISEE Lower Level** (grades 4–5 applying to 5–6).
Open `index.html` in any modern browser. No internet, install, or account needed.

## What it covers
- **Verbal Reasoning**: 244-word vocabulary bank (5 new words every session), synonym questions, sentence completions, prefixes/roots/suffixes.
- **Quantitative Reasoning & Math Achievement**: numbers & operations, fractions, decimals/percents/ratios, algebraic concepts, geometry, measurement, data analysis, probability, and quantitative-reasoning strategies. 36 math topics, each with a lesson and an endless randomized question generator with worked explanations.

## How it works
- 12 weeks × 4 sessions = 48 sessions, each 30–45 minutes: word warm-up → lesson → practice (instant feedback) → verbal drill → wrap-up review of misses.
- Weeks 10–12 add timed mini-tests, mixed reviews, a weak-spot session, and a test-day game plan.
- The **Practice** tab offers 10-question drills on any topic and timed sections matching the real test lengths.
- Progress (sessions, topic accuracy, word mastery, streak) is saved in the browser via localStorage. Use **Progress → Settings** to back it up or move it to another device.

## Using it on an iPad or phone
Tapping the `.html` file in the Files app only shows a preview, and previews do not run the app. Use one of these instead:

1. **Recommended: install it as a home-screen app.** Host the `isee-prep` folder on any static web host (GitHub Pages works: repo Settings → Pages → deploy from this branch, folder `/ (root)`, then open `https://<user>.github.io/newsbytes/isee-prep/`). Open that link once in Safari, tap Share → **Add to Home Screen**. The included service worker caches the app, so it keeps working with no internet and progress is kept on the device.
2. **Local viewer app.** Open the `.html` file in an app that runs local web pages, such as *Documents by Readdle* (free). Progress is saved inside that app.

## Rebuilding
The file is self-contained; edit `index.html` directly. Content sections are marked `// ===== ... =====` inside the script.
