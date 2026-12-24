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
A separate strawberry-themed app for iPhone, served at /ember-streak/berry/. Since version 8 it is a rebuild of Ember's page (version 24) with its own mascot, words, looks, sounds and style; it is edited on its own in `berry/index.html`. Same approval rules. It has its own `berry/sw.js` (bump its `VERSION`, `berry-vN`), stores data under `berry.` keys, and only clears `berry-` caches; Ember's `sw.js` ignores everything under `berry/` and only clears `ember-` caches. Keep it that way, since both apps share one origin. `scripts/build-www.mjs` doesn't copy `berry/` into the Android app. The Android workflow ignores pushes that only change `berry/`, so Berry drafts make no draft release: show the owner screenshots instead.
- **iPhone only:** no native plugins, heart rate, watch, widget, reminders or vibration. The code for them is still there but hidden; don't bring them back. Fields need at least 16 px text or Safari zooms in. Test at 320 to 430 px wide, and with popovers missing (older iOS).
- **Look:** girly on purpose: pink, round, bows, hearts and flowers, never dark. Nothing may look like a recoloured Ember: every look, box, sound and song is Berry's own.
- **Data:** version 7 and older saved under `berry.*.v1`. `OLD` in the page turns that into `berry.*.v2` once and leaves the old copy alone; it also converts old backup files. `LK` says which new look stands for each old one. `berry.xp0` pays the difference so nobody lost XP. Never remove any of this.
- **Rows:** all three rows are free to choose (`ROWS`). Strength workouts feed Choco, cardio feeds Wild, yoga, pilates, dance and water feed Cream (`TY[id].p`, and `.c` for the medals).
- **Drawing:** `COMET` draws her body, `ART` everything she wears. Her forms from level 5 are gowns, not a flame: `EVO` inside `ART` holds one object per form (`wings, under, head, mid, hair, over, top`, drawn in that order around the face) and hands it to `COMET.NEWF`. `HIDE` bit 16 marks hats that replace her hair, 32 hats that leave her own bow or crown on. `COMET.room` measures every form once, so she is centred and never cut off. Lines: `TKV` holds what two neighbouring forms share, `TKF` what each form says in its own words. `LOOK.gown` holds an earlier gown from the closet (`none` = the newest, `g0`, `g1`, `sun4` …); `gownOn()` checks that it is hers, and `formAt`, `E.f` and `E.line` follow it. Use `topF()` when you need the form of her level. A bought gown is `OWN['gown:run4']`, prices are in `GPRICE`. `look('bg:id', {fx, crest})` puts something on the stage; `bg:none` is the strawberry meadow whose sky follows the time of day. `HIDE` says what a hat covers. `INS` holds the instruments, `SONG` the songs, `S` the effects; `LEVEL` and `MLEV` are measured, so measure again after changing a sound.
- **Opening film:** `COMET.story.SC` holds one painter per page (`c0` is the cover), a picture of 132 by 150 for every moment: `draw(g, t, p)` with `t` in seconds. A page never shows the last form, only her outline. `STORY` has the texts, `STCUE` the sounds by second, `TALE` (inside `SFX`) the waltz: a bar is 1.25 s, a page four bars (page 8 and the last one six), and `STDUR` takes the length of a page from it. The first sound must start inside the tap itself, or an iPhone stays silent. `berry.story.v1` says that it was seen; every other window at the start waits while it is open. Don't centre a button with `transform`: the press effect replaces it and the tap misses.
- Her last form is a surprise too: show only its outline and "???".

## The Android app updates itself from the website
`WebFiles.kt` reads `sw.js` from the published site (GitHub Pages, `main`). When its `VERSION` number is higher than the one the app shows, it downloads the files listed in `FILES` and serves them in place of the copy bundled in the APK. So:
- Publishing the website (after approval) also updates every installed Android app that has this plugin (APKs built after it was added). A new APK is only needed when native code under `android/` changes.
- `VERSION` must stay `ember-vN` with N going up, and every web file the page needs must be in `FILES`. A change without a bump never reaches the Android app.
- The draft APK bundles the draft page. Its number is higher than the live site's, so the app keeps the draft until the site catches up.
- `NOTES` in `sw.js` holds up to five short lines about the version. The update pop-up and the Android notification show them: rewrite them with every version.
- The page tells about an update with a pop-up (`updOffer`, `updGo`). It never opens during a live session, while logging or feeding, or over another dialog, and **Later** hides it until the next day. There are three kinds: `web` (reload), `live` (files the Android app has downloaded) and `app` (a newer APK).
- `UpdateJob.kt` looks for updates about every 6 hours while the app is closed, and `UpdateNotice.kt` announces each version once. `AppFile.kt` installs a newer APK from the latest **published** GitHub release (tag `android-vN`, file `ember-streak.apk`), so publishing a release offers it to every phone. `UpdateTest.kt` covers this.
- New web code must keep working inside older APKs: check that a native plugin or method exists before relying on it.

## Native features in the page
- Inside the Android app the page reaches a native plugin through `plug('Name')`, which reads `Capacitor.Plugins.Name`. `Capacitor.registerPlugin` does not exist there, because `@capacitor/core` is not bundled into the page. `plug()` returns null on the web and in APKs that lack the plugin, so always check before use.
- **Back:** `MainActivity` asks the page first by calling `emberBack()` (`BackKey.kt`, tested by `BackTest.kt`). It closes the banner or the window on top (as a `cancel` event, so the log can ask about unsaved minutes), then goes to Today, then opens `#exit`, and returns true. When it returns false, is missing or takes longer than 0.7 seconds, the app goes to the background as before, so nobody can get stuck. **Exit** calls `LiveUpdate.leave`. An installed web app on Android catches Back with an extra history entry, which Chrome only honours after a touch; a browser tab is left alone. New windows need nothing special as long as they are `<dialog>`s.
- Reminders use `@capacitor/local-notifications`. The page plans them (`remPlan`) and schedules them as inexact alarms (`isExactNotification:false`), so no exact-alarm permission is needed.
- The home screen widget works from two things the page hands to `WidgetPlugin`: `set` saves the week's numbers (`wdgSync`, under 2,000 characters, read by `WidgetState`), and `look` saves Ember's pictures in four moods, the frame, the colours and the lines it can say (`wdgLook`, read by `WidgetLook`). `set` answers with the signature of the look it has, so the pictures are only sent when `wdgKey` changes. APKs older than version 22 answer nothing and keep their simple widget.
- `WidgetDraw` draws the whole widget into one picture (small, medium or large, by its size in dp) and says where the taps go; `StreakWidget` lays empty tap areas over it. The picture has the resolution of the screen up to `MAX_PIXELS`; above that it is coarser, its density says so, and the tap areas are scaled to match. A tap sends `today`, `log`, `live` or `day:YYYY-MM-DD` to the page (`wdgGo`), which only opens things and never saves. Fonts for it are TTF copies of the web fonts in `res/font`.
- `android/app/src/test` draws every state at many sizes with Robolectric and leaves the pictures in `android/app/build/widget`: look at them after a change. The Android workflow runs those tests. `res/drawable-nodpi/widget_preview.png`, shown in the phone's widget list, is one of them.
- Rules for streaks, XP, petals and cinders, quests and freezes are in both `index.html` and `berry/index.html`: keep the two in step. The rested bonus and everything else from a watch exist in Ember only.
- Automatic backup: the page (`abSave`) hands its backup text to `AutoBackupPlugin` 15 seconds after a change and when the app goes to the background; `BackupStore` writes it into the app's folder, to `Download/Ember Streak` (Android 10+, one file a day, four stay) and to the file the owner chose once with Android's "save as" window. One place failing never stops the others, and `ember.bk.v1` (per phone) remembers what was saved. An empty app never saves, and `wbAsk` offers the copy back before anything else on a phone that is empty but still has one. `backup_rules.xml` keeps downloaded web files out of Android's own backup. APKs older than version 24 don't have the plugin: the page then says that the newest app file is needed.
- `ShareCardPlugin.file` also saves backups, because an Android web view can't download files. APKs older than version 19 don't have it, so the page points to Copy there.
- The share card (the "share card" block) is in both pages too. It draws a 1080×1350 canvas and sends it with the Web Share API. The video version animates the same drawing (`drawCard` with a time) on the preview canvas at 720×900 and records it with `MediaRecorder` before the user taps Share, because the share sheet only opens straight from a tap. Inside the Android app that API doesn't exist, so the page calls `ShareCardPlugin.kt` (`plug('ShareCard').image` or `.video`), which writes the file to the app's cache and opens the share sheet. APKs older than the plugin show a message asking to install the newest app.

## Logging, tabs and the update log (Ember)
- The log panel (`openLog`, `LOG`) edits a draft of one day. Nothing may change the log, XP, achievements or quests until `saveLog`. The panel closes before Ember's strike plays, so the strike is always in view.
- `WK` lists every workout with its group, evolution path (`p`), MET values, search words and, for some, the sport whose achievements it counts for (`c`: run, gym or swim). Never change an id. Run and Gym always have their own row in the log and the live session; the owner wants only the third row (`THIRD`) to be a choice, made in `#pick`.
- A day keeps run, gym and swim as before (`run`, `runI`, …) and every other workout in `x` as `{id:[minutes, intensity]}`. Read days with `parts`, `getM`, `getL` and `bySport`, and change them with `put` or `addTo`. Adding workouts must not change XP, medals or calories of days already logged: compare old and new pages on random days.
- The watch sync maps Health Connect's own exercise types with `HCT`, in the page, so no new APK is needed. `H.more` keeps workouts that older versions skipped from being added afterwards.
- On Today, Ember, the buttons, this week's numbers and the week must fit on the first phone screen (checked at 360×740 and up). Quests and the closest awards come below. The owner wants dense information on every screen and turned down a simplified redesign. Extra detail goes in folds (`.fd` sections with `.wx` parts). On phones the Ember, Stats and Awards tabs show one view at a time (`data-v`, `VIEW`); wide screens show everything.
- `render()` draws only the tab on screen (`CURT`). Call `showTab` or `render` after switching.
- `NEWS` holds the update log. Every version bump adds one entry at the top, and `NEWS[0].v` must equal the number in `sw.js`.
- Several tabs can be open: `freshen()` runs before every tap and takes over what another tab saved. New saved state must be added to `loadState`, `mirror`, `snapAll`, `putAll`, `backup` and `restore`.

## Watch data: sleep, resting heart rate, reports (Ember)
- `HealthReader.kt` only hands over plain readings (`readHeart`, `readSleep`, `readRest`). What they mean is worked out in the page, in the block "the watch", so it can be corrected without a new app file. Keep it that way. Health Connect filters records by their start or end, so the reader looks a day further and cuts.
- Everything has to work without it: on the web, in older app files (`hcHas('readSleep')`), without permission, and with a watch that shares nothing. `bodyNeeds` says what is missing. Without a watch the Stats button reads **Weight** and nothing hints at the rest.
- `H.sl` holds the nights by the date of the morning, `H.rh` the resting heart rate, `H.sg` the goal. `nightsFrom` picks one app per night and never adds two together. A night with `g` was good and stays good, whatever the goal does later: XP and cinders hang on it. `H.rk` says where the resting heart rate comes from; the two sources are never mixed.
- Watch workouts are entries in `sessions` with `w` (1 done, 2 waiting for heart rate). `watchReports` makes them, `beats` turns readings into the graph and the zones. They count for the same achievements as live sessions.
- A workout on a day after a good night pays `RESTXP` and `COIN.rest`. A short night is named, never judged, and costs nothing.
- `usual()` is the owner's bedtime and wake time (the middle of 14 nights). `ZZ` is true while Ember sleeps: `paint` then draws the pose of heat 0 with `ART.night` over it, for every form. The poses `wake` and `stir` belong to it. The widget gets `bed` and `wake`.
- The Rest branch has number 11 and stands before Hidden on the screen (`BRO`). Never add achievements to a branch that exists: relics grow by the share of a branch's medals, so people would lose a stage.
- Watch face (`#wf`): `wfPaint` draws one pixel of Ember as a whole number of pixels in the exact size of the watch, black as real black. `paint` takes the pose, place and background from `v.face`. Sizes in `WFM` come from the makers' pages. `ShareCardPlugin.gallery` saves it on Android 10 and newer, otherwise the share sheet does.

## Ember's art
- Ember is a comet, drawn in code by `COMET` in `index.html`. `F` holds each form's head size and flame tongues, `EXT` the extra parts of the forms after level 25, `WEAR` the outfits and `ANIM` the poses. `SP` holds the two forms that stand apart from the paths (10 and 11). They bring their own figure, animations, interactions, sounds and camera (`cam`, `wide`). `COMET.stage(o)` returns one finished frame, `COMET.still(line, form)` a still figure. The stage is 56×56 with the ground at y 44; a frame carries extra room around it (`MX`, `MY`) so flames aren't cut off on wide screens.
- Animations: `strike` (logging time), `feed`, `evolve` and `tap`, started with `play(view, id)`. With reduced motion nothing plays, Ember stands still, and one sound stands in for the animation.
- `camera` decides how close the app's stages look at Ember: small forms from close by (`NEARBY`), the full 56 pixels from form 6 on, with a buddy or an aura that needs the room, and for the last form. Share cards, shop pictures and the level-up picture always show the full stage.
- A frame should stay under about 4 ms on a desktop: up to three stages are drawn every 85 ms on a phone.
- The five tab icons are meant to stay simple 8×8 one-colour icons. The owner asked for that. Faces shouldn't look evil.
- App icons, splash screens and the widget and notification icons come from the same drawing: `node scripts/icons/dump.js`, then `python3 scripts/icons/make.py` (needs Pillow). They are native resources, so they only change with a new APK.

- **Second moves:** `tapId(view)` plays `mv_sun`, `mv_run`, `mv_gym` or `mv_swim` on every second tap from form 2 on. A pose in `ANIM` can name an effect from `MV` (`mv`, with `u` from 0 to 1), leave the picture (`gone`), go under the ground (`dv`) or keep its impact frame for higher forms (`hi`). `n` (1 to 4) is the strength and grows with the form. Sounds: `mv_*`, played by `CUES`.
- **Words:** `TKF` holds six lines of every form's own (hi, tap, save, hit, feed, rest, at most 70 letters); `sayOf(line, form, key)` falls back to `TKV`, which two neighbouring forms share.
- The owner was shown a new evolution with new bodies (beasts, armoured fighters, forces of the sky) in December 2026 and chose to keep the original comet. Don't suggest replacing it.
- **Vault** (`#vaultsec`, `renderVault`): `LOOK.form` holds the form Ember wears: `none` is the newest one, else `g0`, `g1`, `sun4`, `run4` … `formOn()` checks that it is really yours, and `formAt`, `E.f` and `E.line` follow it on every stage, in the widget and on the share card. Use `topF()` when you need the form of Ember's level. A woken form is `OWN['form:run4']`, prices are in `VPRICE` (never raise one). Growing sets it back to `none`. `bay()` draws an alcove in Ember's own pixels: `on` burning, `own`, `stone` or `far` (chains). The last form is only a gate with "???" until level 70.

## Achievements, relics and the shop (Ember)
- `ACH` lists the achievements with their branch (`BR`), and `gstats` counts what they need from the log. Tiers with XP are the ones from before version 20 and pay 20 cinders; newer ones have XP 0 and pay by `PAY`. Never change a target or a payment that people already have.
- `game()` counts in two rounds, because two achievements depend on looks owned and cinders earned. Compare medals with `medals()` before and after a change and tell about them with `wonMsg` or `sayWon`. Cinder rates are in `COIN`: they may go up, never down. `coinsOf` works everything out from the log: minutes, weeks on goal, the streak bonus (`rowPay` for every place in `stats().seq`), first tries (`gstats().first`), levels, medals and secrets. **What pays** in the shop (`#paysec`), Help and the README name the rates, so change them together.
- With these rates four half-hour workouts a week earn about 34,000 cinders a year, and the 219 looks in the shop cost 209,000. Don't make training pay much more without asking the owner.
- Only the newest 40 live sessions are kept. `LIFE` holds what achievements need from the older ones.
- The achievements of the Hidden branch are secret: don't name them to the owner, in the update log or in the README.
- Relics (`COS` items with `'@Branch'`) belong to a branch and have four stages (`RS`), at 25, 50, 75 and 100% of its medals.
- Looks come in 11 kinds (`COS`): wear, spark, aura, bg, pet, face, back, trail, hit (strike effect), box (text box) and title. Index 2 says how a look is unlocked: `'$'` shop, an achievement id with a tier, `'@Branch'` relic or `'!id'` secret. Never change an id, a price upwards or a condition that people already met.
- `lookCheck` runs with every render and compares what is unlocked with what this phone knows (`ember.looks.v1`, per phone, not in backups). A look or a relic stage that is new gets a banner (`#lkb`, `lookBan`) and a New mark in the wardrobe until it was on screen. A restored backup stays quiet (`lnQuiet`), secrets have a banner of their own, and `OLDL` holds what version 20 had, so someone who updates hears about the rest once. In the first minute the banner waits until no window has been open for a few seconds (film, level jump, tutorial and news follow each other), and it comes back if a window cut it short. The banner covers the buttons at the top for up to nine seconds: a push upwards, **Later** or any window that opens sends it away.
- Every look has to sit right on every form, small and large, in every animation. Draw new ones on all forms and look at them before showing the owner.
- The preview in the wardrobe and the shop (`VIEWS[1]`) can be poked: `poke('tap'|'strike'|'feed')` plays the animation with the look being tried on. Nothing of it may count for the log, XP, cinders or taps.
- `ART` draws the looks that do more than sit on Ember. `LX` maps a look to its effects, its strike sound (`sd`) and how far Ember moves aside (`x`).
- Rarity follows the price (`rar`): common looks stand still, rare ones move, epic ones change the strike and have their own sound, legendary ones take over the stage and get a big arrival. Keep to that when adding items. Shop items need a line about what they do (index 5).

## If Ember goes on Google Play
Not started. The owner has the full plan in a private document: ask for the link. This repository is public, so keep plans and prices out of it. Technical points:
- The Play version may not update or install itself: leave out `AppFile.kt`, the APK part of the update pop-up and the permissions `REQUEST_INSTALL_PACKAGES` and `UPDATE_PACKAGES_WITHOUT_USER_ACTION`. Google makes an exception for web code that runs in a web view.
- It needs the same signing key as today's builds, so it can install over them and keep the data.
- Health Connect needs the health declaration in the Play Console and a privacy policy.

## Levels and forms (Ember)
- `need(L)` is the XP for a level, `FORM_LV` the levels of the forms (index 10, `LASTF`, is the last evolution at level 70). `marksAt` gives the circling sparks, gold stars and the signs before level 70.
- The owner wants everything within reach in one year: four half-hour workouts a week, with a missed week now and then, reach level 70 in about ten months. After changing XP, medals, quests or `need`, live through a simulated year with the page's own code and check that. `need` may only get cheaper, so nobody loses a level. When it changes, add the old formula to `PACES`, so people see once which levels they jump.
- `E.hold` keeps the old form on the page while an evolution plays in the level-up window.
- **The last evolution (form 10) is a surprise for the owner.** They asked to see only its outline. Never show or describe its name, colours, moves, effects, sounds, song or lines to them: not in messages, commands or their output, screenshots, commit messages, the update log, the README or here. The app shows only the outline and "???" before level 70. Its code is `TOPF`, its sounds start with `y_`, and its words are stored in ROT13 (`r13`) so they can't be read by accident. Its colours are in the page, so don't print those lines or a diff of them, and don't open a picture of it. Test it with numbers and outlines, and only report whether it works.
- Form 11 (`EGGF`, code `LAST`, sounds `z_`) was the last evolution before version 23. The owner has seen it. Now only secrets wake it.

## Secrets (Ember)
- `EGGS` lists the twelve secrets, `EGG` what this person found. Six wake form 11, which can then be switched on and off in the evolution view. Each pays `COIN.egg` and unlocks a look with `'!id'`.
- **Never write down how to find one** in the update log, the README, commit messages or here, and don't tell the owner unless they ask for that one. Settings › Secrets has a riddle for each.
- A secret must never add to the log, XP or an achievement for training.

## Settings (Ember)
- The gear in the header opens `#set`. `UI` (`ember.ui.v1`) holds the switches for animations, tap sparks, vibration and the question before exiting (`ask`), per phone and not in backups. Vibration needs an APK from version 23 on.
- Per phone as well: `ember.pace.v1`, `ember.greet.v1` and `ember.eggday.v1`. Found secrets are in backups.

## Sound (Ember)
- `SFX` makes the app's sounds in code (Web Audio, no files). Only the opening film has sound files. `CUES` says which animation frame plays which sound, `LEVEL` balances loudness. When you add a sound, render it offline and keep its peak in line with the others.
- The setting (off, soft, full; soft at first) is in `ember.sound.v1`, per phone, not in backups. Scrolling, typing, syncing and anything in the background stay silent. The share card's preview and video have no sound.

## Taps (Ember)
- There is no browser tap highlight. `tapFx` gives everything in `TAPS` a press, a spring back and a few pixels in the colours of Ember's path, on a popover canvas so it also shows over dialogs. New buttons get it by themselves; don't add `:active` transforms. With reduced motion only the brightness changes.

## Music, talking and tutorials (Ember)
- `SONG` holds the songs as notes: 16 steps a bar (12 for Tide), one chord per bar, and every bar of melody must add up to the bar's length. `mstep` plays one step; the tier (1 to 4) adds instruments. `MLEV` levels the songs: after changing one, render it offline and measure it above 250 Hz, as a phone speaker plays it. `musicSync` picks the song; music is off during a live session, in the level-up window, on a hidden page and after 150 seconds without a touch.
- `TKV` has 20 voices of 13 lines (order in `TKO`), `TKG` a first line for every form. The app adds the facts itself (`weekFact`). Keep Ember cool, never shame anyone for missed days, and never mention weight. The voice and song of the last form are part of the owner's surprise.
- The text box is `.sayb`, with its frame drawn by `drawFrame` in the material of the path (`FPAL`). It grows at the same forms as the voices. A `|` in a line splits what Ember says from the facts below it. Keep the facts to about 34 characters so they fit one line.
- `TUT` lists each tab's tutorial steps as a selector and a line. Steps whose target is hidden are skipped. Update them when a screen changes.
- Per phone, not in backups: `ember.music.v1`, `ember.talk.v1`, `ember.tut.v1`.

## The opening film (Ember)
- `introPlay` plays 16 shots in about 45 seconds, once, the first time the app opens. `ember.intro.v1` (per phone, not in backups) is `1` when it was seen or skipped and `0` when it was started but never ended, which gives it one more try. It never starts during a live session or when a link asks for a tab, and a tap on the widget stops it and keeps it for later. Help and Settings play it again.
- There is no video file. `filmMake()` builds the whole film when it starts, and it is thrown away when it ends. `shot(id, seconds, width, still, bake, draw, options)`: pictures are 84 or 126 pixels wide and twice as high. `bake` is a generator whose steps run between the pictures of earlier shots, so keep each step short and `yield` often.
- Pictures and sound share one clock with a beat every half second. The film ends by waiting for the tap on **Light it**.
- The sound is two tracks of a minute, `film/effects.webm` and `film/music.webm` (Opus), so both volumes in Settings count. Each holds the film, then a loop for the wait (48 to 56 s), then the answer to the tap (from 58 s). `sound()` keeps them in step with the picture. The code that makes them is on the branch `film-sounds` (version C, the one the owner chose): after moving a cut, a hit or a line of text in the film, make the tracks again. Without the files the film plays silently.
- `VIS` says what the screen cuts off. Words near the top move with `below()`, so they stay clear of the status bar and the Skip button. Check 360×640, 390×664, 390×844 and a wide window.
- No more than two flashes within any second (the accessibility limit is three). With animations off each shot is one still picture and the text appears at once.
- The gate shot shows only the outline of the last form. Keep it that way. The outline moves with the form's own animation: `GT.pose(t)` says how it stands at every moment, and `bake` keeps one outline picture for each time in `GT.T`.
- The small script after the style sheet keeps the page dark until the film starts. Its conditions must match `introDue`.

## Other notes
- Bump `VERSION` in `sw.js` whenever a web file changes.
- Test over a local HTTP server (`python3 -m http.server`), not `file://`.
- Android signing key comes from repo secrets `EMBER_KEYSTORE_B64` and `EMBER_KEYSTORE_PASSWORD`. Never commit a keystore.
