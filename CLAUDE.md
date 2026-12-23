# Working rules

- Static site, no build step. Pushing `main` deploys to GitHub Pages. Run `node tools/check.js` first.
- When a JS or CSS file changes, raise its `?v=` number in `index.html`, or phones keep the old copy.
- Never rename a topic key or the storage field `sraj_ntpc_v1`: saved progress depends on both.
- The Firestore project also holds other apps' progress. Only touch documents under `progress/RAIL-...`.
- The repo is public: no names or personal details in it, and do not add the source PDFs.
- Write new questions in our own words and check every fact against a source. Unconfirmed general awareness questions wait in `tools/ga-held.txt`, which the app does not load.
