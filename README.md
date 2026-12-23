# Sound drafts for the opening film

Two complete soundtracks (music and effects) for Ember Streak's opening film, waiting for a choice.
Nothing on this branch is part of the app or the website.

- **A, chip**: the one in the app now. It lives in `index.html` on the `draft` branch (`EV` in the film).
- **B, war drums**: `b.js` is the score, `b_mix.js` the balance.
- **C, night phonk**: `c.js` is the score, `c_mix.js` the balance.

## Render
Plain Node, no packages:

    node b.js && node b_mix.js b.wav
    node c.js && node c_mix.js c.wav

`node b_mix.js b.wav b_` also writes the effects and the music as two files, for the two volume settings.

## Files
- `syn.js`: noise, waves, filters, shapes, reverb, limiter, WAV.
- `ins.js`: the instruments.
- `mixdown.js`: tracks, volume lines, equaliser, master.
- `times.json`: when things happen in the film. Moving a cut in the film means moving it here too.
- `level.py`: brings a file to a given loudness (`python3 level.py b.wav out.wav -16`). The drafts were compared at -16 LUFS.
- `look.py`, `sync.py`, `notes_check.js`: loudness per shot, distance between a hit and its picture, notes that clash.
