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

## The Android app updates itself from the website
`LiveUpdatePlugin.kt` reads `sw.js` from the published site (GitHub Pages, `main`). When its `VERSION` number is higher than the one the app shows, it downloads the files listed in `FILES` and serves them in place of the copy bundled in the APK. So:
- Publishing the website (after approval) also updates every installed Android app that has this plugin (APKs built after it was added). A new APK is only needed when native code under `android/` changes.
- `VERSION` must stay `ember-vN` with N going up, and every web file the page needs must be in `FILES`. A change without a bump never reaches the Android app.
- The draft APK bundles the draft page. Its number is higher than the live site's, so the app keeps the draft until the site catches up.
- New web code must keep working inside older APKs: check that a native plugin or method exists before relying on it.

## Native features in the page
- Inside the Android app the page reaches a native plugin through `plug('Name')`, which reads `Capacitor.Plugins.Name`. `Capacitor.registerPlugin` does not exist there, because `@capacitor/core` is not bundled into the page. `plug()` returns null on the web and in APKs that lack the plugin, so always check before use.
- Reminders use `@capacitor/local-notifications`. The page plans them (`remPlan`) and schedules them as inexact alarms (`isExactNotification:false`), so no exact-alarm permission is needed.
- The home screen widget (`StreakWidget.kt`, `WidgetState.kt`) shows a snapshot the page saves through `WidgetPlugin`. `android/app/src/test` checks it with Robolectric; the Android workflow runs those tests.
- Quests and streak freezes are in both `index.html` and `berry/index.html`: keep the two in step.
- `ShareCardPlugin.file` also saves backups, because an Android web view can't download files. APKs older than version 19 don't have it, so the page points to Copy there.
- The share card (the "share card" block) is in both pages too. It draws a 1080×1350 canvas and sends it with the Web Share API. The video version animates the same drawing (`drawCard` with a time) on the preview canvas at 720×900 and records it with `MediaRecorder` before the user taps Share, because the share sheet only opens straight from a tap. Inside the Android app that API doesn't exist, so the page calls `ShareCardPlugin.kt` (`plug('ShareCard').image` or `.video`), which writes the file to the app's cache and opens the share sheet. APKs older than the plugin show a message asking to install the newest app.

## Logging, tabs and the update log (Ember)
- The log panel (`openLog`, `LOG`) edits a draft of one day. Nothing may change the log, XP, achievements or quests until `saveLog`. The panel closes before Ember's strike plays, so the strike is always in view.
- Today must fit on one phone screen (checked at 360×740 and up). Extra detail goes in folds (`.fd` sections with `.wx` parts). On phones the Ember, Stats and Awards tabs show one view at a time (`data-v`, `VIEW`); wide screens show everything.
- `render()` draws only the tab on screen (`CURT`). Call `showTab` or `render` after switching.
- `NEWS` holds the update log. Every version bump adds one entry at the top, and `NEWS[0].v` must equal the number in `sw.js`.
- Several tabs can be open: `freshen()` runs before every tap and takes over what another tab saved. New saved state must be added to `loadState`, `snapAll` and `putAll`.
- Berry still has the older layout; the owner wants to try this one in Ember first.

## Ember's art
- Ember is a comet, drawn in code by `COMET` in `index.html`. `F` holds each form's head size and flame tongues, `EXT` the extra parts of the forms after level 25, `WEAR` the outfits and `ANIM` the poses. `COMET.stage(o)` returns one finished frame, `COMET.still(line, form)` a still figure. The stage is 56×56 with the ground at y 44; a frame carries extra room around it (`MX`, `MY`) so flames aren't cut off on wide screens.
- Animations: `strike` (logging time), `feed`, `evolve` and `tap`, started with `play(view, id)`. With reduced motion nothing plays, Ember stands still, and one sound stands in for the animation.
- A frame should stay under about 4 ms on a desktop: up to three stages are drawn every 85 ms on a phone.
- The five tab icons are meant to stay simple 8×8 one-colour icons. The owner asked for that. Faces shouldn't look evil.
- App icons, splash screens and the widget and notification icons come from the same drawing: `node scripts/icons/dump.js`, then `python3 scripts/icons/make.py` (needs Pillow). They are native resources, so they only change with a new APK.
- Berry (`berry/`) still uses the older 8×8 drawing code.

## Levels and forms (Ember)
- `need(L)` is the XP for a level, `FORM_LV` the levels of the forms (index 10, `LASTF`, is the last evolution at level 70). `marksAt` gives the circling sparks, gold stars and the signs before level 70.
- `E.hold` keeps the old form on the page while an evolution plays in the level-up window.
- **The last evolution is a surprise for the owner.** They asked to see only its outline. Never show or describe its look, name, moves, effects or sounds to them, in messages, screenshots, commit messages, the update log or the README. The app shows only the outline and "???" before level 70. Its code is `LAST`; its sounds start with `z_`. Test it yourself and only report whether it works.

## Sound (Ember)
- `SFX` makes every sound in code (Web Audio, no files). `CUES` says which animation frame plays which sound, `LEVEL` balances loudness. When you add a sound, render it offline and keep its peak in line with the others.
- The setting (off, soft, full; soft at first) is in `ember.sound.v1`, per phone, not in backups. Scrolling, typing, syncing and anything in the background stay silent. The share card's preview and video have no sound.

## Other notes
- Bump `VERSION` in `sw.js` whenever a web file changes.
- Test over a local HTTP server (`python3 -m http.server`), not `file://`.
- Android signing key comes from repo secrets `EMBER_KEYSTORE_B64` and `EMBER_KEYSTORE_PASSWORD`. Never commit a keystore.
