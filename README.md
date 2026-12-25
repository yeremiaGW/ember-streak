# Ember Streak

A weekly sport streak tracker with a pixel-art ember mascot. It installs on your phone like an app and works offline.

- Log workouts in 15-minute taps. Set each one as light, moderate or hard.
- A week counts when it has 4 active days. Your streak is the run of weeks that hit that goal.
- Workouts earn XP. Tap **Feed Ember** to give it to your ember, which levels up and evolves. How you train decides which of four paths it takes.
- 72 achievements on 12 branches track your bests and pay cinders and XP.
- See estimated calories, monthly totals and your weight history.
- **Sleep and heart (Android app with a watch):** your nights with their stages, your resting heart rate over the months, and a heart rate report for every workout your watch records.
- **More than 140 workouts:** Run and Gym always have a row in the log. The third row is yours: tap **Change** and search. Each workout has its own calorie estimate and feeds one of Ember's evolution paths.
- **Live session:** times a workout and reads live heart rate over Bluetooth from a watch, chest strap or armband. Each session is saved with a report: calories, XP, a heart rate graph, time in five heart rate zones and how it compares with the last ones of its kind. Workouts from your watch get the same report.
- **Insights:** a 12-month activity map, your most active weekday, average days a week and top sport.
- **Guide:** tap **How Ember Streak works** on the Today tab for a walkthrough of every feature. When you stop, the minutes go to today, with an intensity worked out from your heart rate.

The app has five tabs: **Today** (streak, week, day editor), **Workout** (live session, steps), **Stats** (monthly totals, weight, sleep, resting heart rate, last 16 weeks), **Ember** (looks, evolution paths) and **Awards** (achievements).

It's plain HTML, CSS and JavaScript, with no build step.

## XP, levels and achievements

- **Earning XP:** every 15 minutes of a sport gives 10 XP (light), 15 (moderate) or 20 (hard). A ticked day with no minutes gives 10. Each week that hits the goal adds 50.
- **Rested bonus:** after a night that reaches your sleep goal (7 hours, you can change it), the workout of that day pays 10 XP and 10 cinders more. A short night costs nothing.
- **Feeding:** earned XP waits until you tap **Feed Ember** on the Today tab. Fed XP is never lost, even if a streak breaks.
- **Levels:** level 2 needs 60 XP. Each level after that needs 5 more than the one before, up to 190. Four half-hour workouts a week reach level 70 in about ten months, and the end of the story about two months later.
- **Forms:** Spark (level 1) and Flicker (2), then Ember evolves along one of four paths:

  | Path | Chosen when | 5 | 10 | 18 | 25 | 31 | 37 | 43 | 50 |
  |---|---|---|---|---|---|---|---|---|---|
  | Sun | balanced mix | Flame | Blaze | Crowned blaze | Sun blaze | Corona | Nova | Eclipse | Supernova |
  | Wildfire | half or more is running, walking, cycling or other endurance | Dash | Wildfire | Firestorm | Comet | Meteor | Afterburn | Phoenix | Lightspeed |
  | Forge | half or more is strength or combat | Coal | Forge | Magma | Titan | Golem | Volcano | Obsidian | Worldforge |
  | Tide | half or more is in or on the water | Wisp | Tide | Riptide | Maelstrom | Tsunami | Leviathan | Abyss | Tempest |

  Every form adds something you can see from afar: a crown, a ring of fire, horns, stone fists, wings, a wave that breaks over Ember. While it blazes, a second fire burns behind it. From level 31 the strike ends in the path's own way, from 37 Ember carries a second flame in the colour of your other sport, and from 43 the ground reacts. Levels between forms add circling sparks, and later gold stars. All paths meet in one form at level 70, which stays an outline until you reach it. Five more come after it. One more form belongs to no path: only secrets wake it.

  The path is picked each time Ember evolves, from your minutes over the last 8 weeks, and that form is then kept. So Ember can change path between stages if your training changes.
- **Heat:** a 0 to 100 meter. Each day cools Ember by 12. A day with a workout adds 30, plus up to 20 more for long sessions (1 per 3 minutes). Heat sets Ember's mood: Smouldering (under 15), Glowing coals, Steady (40 and up) and Blazing (70 and up). Heat only changes how Ember looks and moves. Levels and forms are never lost.
- **Moves:** Ember is a small pixel-art comet that reacts to what you do. Logging time makes it leap and slam down, feeding it XP charges it up, a new form bursts out of the old one, and a tap on Ember makes it flare. If your phone is set to reduce motion, Ember stays still and the flashing frames are skipped.
- **Next form:** under the XP bar you see the dark shape of the next form and how many workouts it takes at the pace of your last four weeks.
- **Sound and music:** short sounds for saving, feeding, evolving, awards and buttons, and a theme song for every evolution path that gains instruments as Ember evolves. Tap the speaker next to Ember to set sounds and music to off, soft or full. Music pauses during a live session.
- **Back button:** in the Android app it closes the open window, then goes to Today, and only then asks if you want to exit.
- **Ember’s world:** on a phone Ember lives on the whole screen, behind your cards: the ridge where it fell, the valley, a lake, and far away the gate. The sky follows the clock, and the moon is the real one of that night. Ember’s light reaches further with every evolution, each evolution lights the fire on one more tower, and a stone counts the weeks of the streak. Zoom with two fingers: come closer, and only Ember grows while the land keeps its size, or go so far out that the cards slide away and only the land is left. A scene from the shop, an award or the journey fills the screen the same way.
- **Ember talks:** a text box says hello, tells you what the week still needs, reacts to workouts and suggests what to do. Every stage has its own voice.
- **Opening film:** the first time the app opens, a film of 64 seconds shows how the story began and what Ember can do, with its own soundtrack. **Skip** is on screen all the time, and **Help** and **Settings** play it again. With animations off it is 22 still pictures.
- **Tutorials:** Ember shows you around the first time you open each tab. **Help** starts them again.
- **Looks:** 397 of them in 11 kinds, on the Ember tab: headwear, faces, back items, spark colours, trails, strike effects, auras, scenes, buddies, text boxes and titles. **Mix** puts on a random outfit and **Undo** takes it back. Some unlock with one achievement tier, for example the Crown with Streak keeper II, and can't be bought. **Relics** belong to a whole branch of achievements: a relic appears when you have a quarter of the branch's medals and grows at half, three quarters and all of them. When an achievement unlocks a look, a banner shows it on Ember with a button to wear it at once, and it stays marked **New** until you've seen it. On the preview you can poke Ember or press **Strike** and **Feed** to see how a look moves before you get it.
- **Weekly quests:** three quests every Monday, sized to your last four weeks (for example "Run on 2 days" or "Log 2 h 30 min in total"). Each pays cinders and XP when you finish it, with a bonus for all three.
- **Streak freeze:** bought in the shop for 400 cinders (hold up to two). If a week ends below the goal, a freeze is used by itself and the streak carries on. Log the missing days later and the freeze comes back.
- **Cinders and shop:** workouts also earn cinders, Ember's shop currency: 20 for every 15 minutes (or a ticked day), 200 for a week on goal, 50 for each level, 10 for a workout after a good night and 20 to 250 for each medal. Every week in a row adds 20 to the goal, up to 200 more, and the first time you do a workout pays 50. **What pays** in the shop lists it all and shows what this week has brought so far. Spend them in the shop on the Ember tab, which has 219 looks and filters for kind and rarity. The price sets the rarity. Common looks stand still, rare ones (400 and up) move, epic ones (1,200 and up) change Ember's strike and have their own sound, and legendary ones (3,500 and up) take over the stage. Cinders are separate from XP, and bought looks are kept in backups.
- **Share card:** tap **Share** on the Today tab (or in Monthly totals on the Stats tab) for a picture of this week, last week, this month or last month: your streak, time, active days, calories and Ember in its current look. **Share** opens your phone's share sheet, so you can send it on WhatsApp; **Save picture** downloads it. Choose **Video** instead of **Picture** for a 7-second clip of the same card: Ember strikes, the streak number lands and the figures count up. The app records it while the preview plays, then the Share button unlocks. In the first week of a month the link reads “November recap” (or whichever month just ended) until you open it.
- **Achievements:** 72 achievements with 232 medals on 12 branches: Streak, Road, Iron, Deep, Time, Heart, Calendar, Mix, Body, Ember, Rest and Hidden. Rest needs a watch and the Android app. The first 54 medals pay 25 to 1,500 XP and 20 cinders each. The others pay cinders: 20 for bronze, 40 silver, 80 gold, 150 ember and 250 star. Everything you logged before counts. The six hidden ones show up once you find them.
- **Secrets:** twelve are hidden in the app. Each pays 150 cinders and unlocks a look, and six of them wake something old. **Settings → Secrets** has a riddle for each.
- **Tapping Ember:** it answers in the words of its form (every one of the 32 forms has lines of its own). From level 5 on, the first tap is a move only that form has, made with what it carries: Titan rams with its horns, Golem slams both fists, Volcano erupts, Phoenix burns to ash and rises again, Tide rides a wave, Abyss turns off the light. The largest ones are at level 50: Worldforge hammers a new planet, Lightspeed is back before its own light, Tempest stands in the eye of a hurricane, Supernova ends as a pulsar. The second tap is the move of the path: a wheel of fire on the Sun path, a dash through the picture on Wildfire, rocks that rise and fall on Forge, a dive into the floor on Tide. They get stronger with every form.
- **Vault:** on the Ember tab, a fighter select. Tap a form to see it large, moving and with its own words; tap once more and Ember wears it. Every form Ember grew through is yours. The forms of the other three paths stand there as stone; cinders wake them for good (300 to 4,000 each), once Ember has reached their level. What is still ahead waits in the dark, and only its eyes glow. When Ember grows, it puts on the new form by itself.
- **Level 70:** the gate on the mountain calls, and the change becomes a scene you play with your fingers: 70 steps along the ridge, each with one of your workouts cut into it, four signs that open to four different touches, two heavy doors, and a moment when you have to let go. It can wait: until you go up there, Ember keeps its form and a row on Today leads back. Afterwards the gate stays open on the mountain.
- **After level 70:** four visitors come to the ridge, one after another: Nobody, Always, Between and Already. Each stays for eight days with a workout and changes one more thing on every one of them: the land, the way from tab to tab, the hit after a workout, another tab, the home screen, what your fingers do, and one rule in your favour. Then it tells you why it came, leaves its form and its song, and something of it stays for good. **Settings → Visitors** lets them change everything, only Ember’s world, or nothing.
- **Space journey:** Ember fell from the sky once and wants to know where from. Every kilometre you move takes it further out: 1,400 steps are 1 km, 15 minutes of anything that makes no steps add 1 km, and a week on goal adds 5. Without a watch a workout stands in for the steps. The row under the week on Today opens the flight, a map and your postcards. There are twelve stops between 10 and 1,600 km, from the Moon to one that stays a secret, about eight to ten months of four workouts a week. Each one plays a scene that answers what Ember says, and then gives you a stamped postcard you can send, 100 to 1,000 cinders, and the place as a scene for Ember. A stop you have been to is yours for good.
- **Ember and Berry together:** tap **Together** on Today to send Ember over to Berry Streak, the sister app. The visit travels inside a chat message, with your words; the other one pastes it, and Ember crashes onto Berry's meadow in the outfit it wears that day. Berry visits Ember the same way and floats down in a cloud of petals. The guest stays for the day. Tap it and they greet each other, roast marshmallows, try on a flower crown or keep a night light on. Every week in which both reach their goal adds one of twelve parts to a bridge between their worlds and pays 100 cinders or petals. Three gifts can only be earned together. There is no account and no server: the apps learn about each other from the messages alone, which carry looks, words, level, streak and the weeks on goal, never weight, sleep or heart rate.
- **Sleeping:** once the app knows your nights, Ember sleeps when you usually do, in the app and in the widget. A tap makes it stir, a workout wakes it up, and in the morning it says how you slept.
- **Watch face:** on the Ember tab, **Wear this Ember on your watch** makes a picture of your Ember in the exact size of the watch (Redmi Watch 6 Active, 5, 5 Active, 5 Lite, or round), in four styles with room for the time. Save it, then add it in Mi Fitness under Device, Manage watch faces, All, Custom.
- **Settings:** the gear at the top opens sounds, music, movement, tap effects, vibration, the question before exiting, what Ember says, reminders, your details, backup, help and the update log.

## Install it on your phone

1. Open the app's web address in **Chrome on Android**.
2. Tap **Install** in the app's header, or Chrome's menu ⋮ → **Install app** / **Add to Home screen**.
3. It opens full screen from its own icon and works without a connection.

## Your data

Everything is saved **on the phone only**, in the browser's storage for this site. Nothing is sent anywhere, unless you add a place for backups yourself.

- **The Android app keeps copies by itself** (app files from version 24 on). After every change it saves everything to `Download/Ember Streak` on the phone; the last four days with a change stay there, even if you delete the app. In **Settings → Backup and restore** you can add a file in Google Drive (or another place) once. It is kept up to date from then on and survives a lost phone.
- **On a new phone**, tap **Had Ember before?** on the Today tab and choose the file. If the phone still has a copy, Ember asks at the first start.
- On the website, use **Backup → Download backup** now and then: a website can't save files by itself, and clearing Chrome's site data deletes everything.
- **Moving from the Claude version:** in the Claude artifact, tap **Copy data**. In this app, open **Backup**, paste the text and tap **Restore**.
- Restoring replaces days with the same date. **Undo** reverses a restore.

## Live heart rate over Bluetooth

This works in the Android app and in Chrome. It needs a device that **broadcasts heart rate over Bluetooth** (the standard Bluetooth heart-rate service). Most chest straps and armbands do this, and so do some watches once heart rate broadcast is turned on.

1. On the watch, or in its phone app (Mi Fitness for Xiaomi and Redmi), look for a setting called **Heart rate broadcast** or similar, and turn it on. Some models only broadcast while a workout is running on the watch. If your model has no such setting, it can't send live heart rate to any app outside Mi Fitness.
2. In Ember Streak, enter your **Age** in the Live session panel. It's used to estimate your max heart rate (208 − 0.7 × age), which the intensity rating needs.
3. Tap **Connect device** and pick your device.
   - **In the Android app:** the first time, allow the **Nearby devices** permission. The list shows devices sharing heart rate nearby (marked "heart rate"), devices connected to the phone and paired devices, with the last one you used at the top. If the connection drops, the app tries to reconnect three times.
   - **In Chrome:** pick the device from Chrome's Bluetooth list.
4. Choose a sport and tap **Start**. The screen stays on during the session. If you reload or switch apps, the session keeps its start time.
5. Tap **Stop** to add the time, rounded to 15 minutes. **Discard** (tap twice) throws the session away.

Intensity comes from your average heart rate as a share of your max: under 64 % is light, 64–76 % is moderate, and above that is hard.

## Hosting it free with GitHub Pages

1. In the repository on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, pick **Deploy from a branch**, choose `main` and `/ (root)`, and save.
3. After a minute the app is live at `https://<your-user>.github.io/<repo>/`.

**Updating the app:** after changing any file, change `VERSION` in `sw.js` (for example `ember-v292`, which people see as version 0.29.2) and the short `NOTES` below it. A pop-up then tells everyone who opens the app that a new version is there, and one tap moves to it.

## Android app (Health Connect)

The Android app is the same app, plus steps, workouts, sleep and heart rate from your watch through **Health Connect**. Mi Fitness (and many other fitness apps) write your watch's data there, and Ember Streak reads it. It never writes anything back.

**Install**
1. On your phone, open the [latest release](https://github.com/yeremiaGW/ember-streak/releases/latest) and download `ember-streak.apk`.
2. Open it and allow installing from your browser when Android asks.

**Connect your watch's data**
1. In **Mi Fitness**, turn on sharing with **Health Connect**: look for Health Connect or third-party data in its settings, and allow steps, exercise, heart rate, sleep and weight.
2. In Ember Streak, open the **Workout** tab, tap **Connect** in the Steps panel and allow everything on Health Connect's screen.
   - No Connect button? You're in the web app. Install the APK above.
   - No permission screen? Tap **Open permissions**, choose Ember Streak, and turn on Steps, Exercise, Heart rate, Resting heart rate, Sleep and Weight. You can also get there from your phone's Settings: search for Health Connect, then App permissions.
3. The app syncs when you open it (at most every 10 minutes) and when you tap **Sync now**.

**What it reads**
- **Steps:** daily totals for the last 14 days, with a 7-day average, this month's total and your best day.
- **Workouts:** the types your watch records, such as runs, strength, swims, rides, walks, badminton, football or yoga, are added to their day once, rounded to 15 minutes. Walks count from 10 minutes. The first sync looks back 30 days, later syncs 14 days. Rides, walks and other new types from before version 21 are not added afterwards.
- **Heart rate:** the readings during each workout set its intensity and make its report, with the zones once your age is entered in the Live session panel. If they arrive later than the workout, the report is filled in with a later sync. The first time, up to a month of workouts gets a report.
- **Sleep:** your nights with their stages, if your watch shares them. Pieces less than two hours apart count as one night, naps are added. When two apps write the same night, the one that saw the most sleep counts. The first sync looks back 30 days.
- **Resting heart rate:** the watch's own value if it shares one, otherwise the calmest half hour of each night.
- **Weight:** added to your weight history on days that have no entry yet.

**Good to know**
- Which of these work depends on what your watch's app shares. In Health Connect, open App permissions and choose Mi Fitness to see it. Anything that isn't shared simply stays empty.
- Everything stays on your phone, in the app and in its backups. A backup only leaves the phone if you choose a place such as Google Drive for it.
- Don't log a watch workout by hand as well, or it counts twice. The day editor shows how much of a day came from the watch.
- **Undo** reverses a sync, and those workouts are not imported again.
- The Android app keeps its own data, separate from the web app. Use **Backup** to move data between them.

**Updates and the signing key**

Updates are drafted first. Changes go to the `draft` branch, where GitHub builds the APK as a **draft release** that only you can see. Nothing goes live until you approve: publish the draft release on GitHub (Releases → the draft → **Publish release**) for Android, and the website updates when `draft` is merged into `main`.

The Android app also has **reminders** (a notification on days when the week is at risk; turn them on and pick the time on the Today tab) and a **home screen widget** (Today → Add widget, or long-press the home screen and choose Widgets). The widget shows your Ember in its current form, outfit and scene, and changes with the day: blazing after a workout, dim when the week is at risk, asleep when you usually sleep (from 23:00 to 5:00 until it knows your nights). Resize it for three layouts, from just Ember and the streak to the week's minutes, XP, **Log workout** and **Go live**. Its buttons only open the right place in the app; nothing is logged until you save.

The Android app also updates itself. It checks the published website when it opens, and about every six hours while it's closed. A newer version is downloaded, and a pop-up (or a notification, if you allow them under Reminders) offers it: **Update now** shows it in place of the copy inside the APK, and your data stays put. So publishing the website is enough for most updates. A new APK is only needed when the native parts change (Health Connect, Bluetooth heart rate, or the updater itself). When you publish one as a release, the app offers that too: it downloads the file and Android asks you to confirm. The first time, Android also asks you to allow Ember Streak as a source.

For each build to install over the previous one and keep your data, the builds must share one signing key. Add it as repository secrets under **Settings → Secrets and variables → Actions**:
- `EMBER_KEYSTORE_B64`: the keystore file, base64-encoded
- `EMBER_KEYSTORE_PASSWORD`: its password (the key alias is `ember-streak`)

Without these, each build uses a temporary key. Android then refuses to update the app in place, so you'd have to uninstall first (download a backup before you do).

**Building it yourself:** `npm ci`, then `npm run sync`, then `./gradlew assembleRelease` in `android/`. This needs Node 24, JDK 21 and the Android SDK.

## Berry Streak

A strawberry-themed sister app for iPhone lives in `berry/` and is served at https://yeremiagw.github.io/ember-streak/berry/. Open it in Safari, tap Share, then **Add to Home Screen**. It has the same rules as Ember with a pixel strawberry, her own 378 looks, songs and sounds, three workouts you choose, and no heart rate or watch sync (iPhone browsers have no Bluetooth). Its data is separate from Ember's. See `berry/README.md`. It has the same share card, so the two apps can trade cards.

## Credits

Fonts: Archivo and JetBrains Mono, under the SIL Open Font License (see `fonts/`).
