# NTPC exam practice

Phone-first practice for the RRB NTPC Graduate CBT 1. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

- **Diagnostic:** 30 questions in 27 minutes with one-third negative marking.
- **Opportunity areas:** every answer is stored with its topic and time, and topics are ranked by the marks they could add.
- **Drills:** each topic has a method, a worked example, a warm-up and a timed set. Mistakes stay in a retry list until answered correctly.
- **Following progress:** the Sync tab gives a read-only follow link.

Progress saves on the device, then syncs to Firestore under a random code such as `RAIL-ABCDE-FGHJK`. Anyone who has the code can open that progress.

## Files

| File | What it holds |
| --- | --- |
| `js/gen.js` | Maths and reasoning question makers. The answer and the solution come from the same calculation. |
| `js/ga.js` | General awareness questions, one per line |
| `js/bank.js` | Loads the questions and holds the exam packs |
| `js/tips.js` | One method per topic |
| `js/sync.js` | Saving and syncing |
| `js/app.js` | Screens |
| `tools/check.js` | Question checks. Run `node tools/check.js`; deployment stops if they fail. |
