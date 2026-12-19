# Ember Streak

A weekly sport streak tracker with a pixel-art ember mascot. It installs on your phone like an app and works offline.

- Log Run, Gym and Swim in 15-minute taps. Set each session as light, moderate or hard.
- A week counts when it has 4 active days. Your streak is the run of weeks that hit that goal, and the ember grows from Spark to Sun blaze as it gets longer.
- See estimated calories, monthly totals, your weight history and personal records.
- **Live session:** times a workout and reads live heart rate from your watch over Bluetooth. When you stop, the minutes go to today, with an intensity worked out from your heart rate.

It's plain HTML, CSS and JavaScript, with no build step.

## Install it on your phone

1. Open the app's web address in **Chrome on Android**.
2. Tap **Install** in the app's header, or Chrome's menu ⋮ → **Install app** / **Add to Home screen**.
3. It opens full screen from its own icon and works without a connection.

## Your data

Everything is saved **on the phone only**, in the browser's storage for this site. Nothing is sent anywhere.

- Use **Backup → Download backup** now and then. Clearing Chrome's site data, or uninstalling the app, deletes your data.
- **Moving from the Claude version:** in the Claude artifact, tap **Copy data**. In this app, open **Backup**, paste the text and tap **Restore**.
- Restoring replaces days with the same date. **Undo** reverses a restore.

## Connecting your watch (live heart rate)

This needs Chrome on Android, and a watch that **broadcasts heart rate over Bluetooth** (the standard Bluetooth heart-rate service).

1. On the watch, or in its phone app (Mi Fitness for Xiaomi and Redmi), look for a setting called **Heart rate broadcast** or similar, and turn it on. Some models only broadcast while a workout is running on the watch. If your model has no such setting, it can't send live heart rate to any app outside Mi Fitness.
2. In Ember Streak, enter your **Age** in the Live session panel. It's used to estimate your max heart rate (208 − 0.7 × age), which the intensity rating needs.
3. Tap **Connect watch** and pick the watch from the list.
4. Choose a sport and tap **Start**. The screen stays on during the session. If you reload or switch apps, the session keeps its start time.
5. Tap **Stop** to add the time, rounded to 15 minutes. **Discard** (tap twice) throws the session away.

Intensity comes from your average heart rate as a share of your max: under 64 % is light, 64–76 % is moderate, and above that is hard.

## Hosting it free with GitHub Pages

1. In the repository on GitHub, go to **Settings → Pages**.
2. Under **Build and deployment**, pick **Deploy from a branch**, choose `main` and `/ (root)`, and save.
3. After a minute the app is live at `https://<your-user>.github.io/<repo>/`.

**Updating the app:** after changing any file, change `VERSION` in `sw.js` (for example `ember-v2`). Installed copies then pick up the new files the next time they open while online.

## Not possible in a web app yet

Importing workouts the watch recorded on its own, and daily steps, come from Mi Fitness through Android's **Health Connect**. Only a native Android app can read Health Connect. The planned next step is an Android version of this app that reads it.

## Credits

Fonts: Archivo and JetBrains Mono, under the SIL Open Font License (see `fonts/`).
