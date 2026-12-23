# The sound of the opening film

The code behind the soundtrack of Ember Streak's opening film. Nothing on this branch is part of the app or the website; only the finished tracks are, as `film/effects.webm` and `film/music.webm` on `draft` and `main`.

Three versions were made. The owner chose **C**.

- **A, chip**: played live by the app until commit `30b927a` on `draft`.
- **B, war drums**: `b.js` is the score, `b_mix.js` the balance.
- **C, night phonk**: `c.js` is the score, `c_mix.js` the balance.

## The tracks in the app

    ./make-app.sh

Music and effects are separate files, because the app has a volume for each. `masterSplit` in `mixdown.js` shares every step of the master between them, so together they are exactly version C.

| Seconds in the file | What it is |
|---|---|
| 0 to 48 | the film; from 44 it waits for the tap on Light it |
| 48 to 56 | the wait, a loop without a seam |
| 58 to 60.6 | the answer to the tap |

## The whole film as one file
Plain Node, no packages. The tap comes at 46 s:

    node b.js && node b_mix.js b.wav
    node c.js && node c_mix.js c.wav

`node b_mix.js b.wav b_` also writes the effects and the music as two files, for the two volume settings.

## Files
- `syn.js`: noise, waves, filters, shapes, reverb, limiter, WAV.
- `ins.js`: the instruments.
- `mixdown.js`: tracks, volume lines, equaliser, master.
- `times.json`: when things happen in the film. Moving a cut or a line of text in the film means moving it here, and in the score.
- `level.py`: brings a file to a given loudness (`python3 level.py b.wav out.wav -16`). The drafts were compared at -16 LUFS.
- `look.py`, `sync.py`, `notes_check.js`: loudness per shot, distance between a hit and its picture, notes that clash.
