# Ember Streak: working rules

## Updates need the owner's approval
The owner approves every update before it goes live. Never push app changes straight to `main`.

1. Commit changes to the `draft` branch and push it. That builds the Android app as a **draft release** on GitHub, which only the owner can see.
2. Show the owner what changed (screenshots, and the APK from the draft release if it's an Android change) and wait for their approval.
3. Only after they approve:
   - Website: fast-forward `main` to `draft` and push. GitHub Pages serves `main`.
   - Android: the owner publishes the draft release on GitHub (Releases → the draft → Publish release). This session can't edit releases.

Workflow and docs-only changes that don't change the app can go to `main` with `[skip ci]`; say so to the owner.

## Berry Streak (berry/)
A separate strawberry-themed app for iPhone, served at /ember-streak/berry/. It started as a copy of the Ember page and is now edited on its own in `berry/index.html`. Same approval rules. It has its own `berry/sw.js` (bump its `VERSION`, `berry-vN`), stores data under `berry.` keys, and only clears `berry-` caches; Ember's `sw.js` ignores everything under `berry/` and only clears `ember-` caches. Keep it that way, since both apps share one origin. `scripts/build-www.mjs` doesn't copy `berry/` into the Android app. The Android workflow ignores pushes that only change `berry/`, so Berry drafts make no draft release: show the owner screenshots instead.

## Other notes
- Bump `VERSION` in `sw.js` whenever a web file changes.
- Test over a local HTTP server (`python3 -m http.server`), not `file://`.
- Android signing key comes from repo secrets `EMBER_KEYSTORE_B64` and `EMBER_KEYSTORE_PASSWORD`. Never commit a keystore.
