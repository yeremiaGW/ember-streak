# Ember Streak: working rules

## Updates need the owner's approval
The owner approves every update before it goes live. Never push app changes straight to `main`.

1. Commit changes to the `draft` branch and push it. That builds the Android app as a **draft release** on GitHub, which only the owner can see.
2. Show the owner what changed (screenshots, and the APK from the draft release if it's an Android change) and wait for their approval.
3. Only after they approve:
   - Website: fast-forward `main` to `draft` and push. GitHub Pages serves `main`.
   - Android: the owner publishes the draft release on GitHub (Releases → the draft → Publish release). This session can't edit releases.

Workflow and docs-only changes that don't change the app can go to `main` with `[skip ci]`; say so to the owner.

## Other notes
- Bump `VERSION` in `sw.js` whenever a web file changes.
- Test over a local HTTP server (`python3 -m http.server`), not `file://`.
- Android signing key comes from repo secrets `EMBER_KEYSTORE_B64` and `EMBER_KEYSTORE_PASSWORD`. Never commit a keystore.
