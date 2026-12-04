# KabelbauMeister

Single-file wiring harness design tool (a replacement for RapidHarness).

This repository is what GitHub Pages serves:

| File | What it is |
|---|---|
| `index.html` | the whole app (one file) |
| `sw.js` | offline support and the update gate (a new build waits until the user presses Install) |
| `version.json` | the newest build number, release notes and history; the app reads this to offer updates |
| `manifest.webmanifest`, `icons/` | lets Chrome install it as a program |
| `tools/` | how a new build is made and published (`release.js`), the database schema (`schema.sql`) |

Publishing a new build: see `tools/PUBLISHING.md`.
