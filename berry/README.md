# Berry Streak

A weekly workout streak tracker with a pixel-art strawberry that flies, talks and grows as you move. Made for iPhone as an installable web app: open it in Safari, tap Share, then "Add to Home Screen". It works without a connection.

- **Log:** three rows of your own, picked from 143 workouts with a search. Each tap adds 15 minutes to a draft; nothing counts before Save. There is also a timer that keeps running while the phone is locked.
- **Streak:** a week counts when it has 4 active days. Consecutive weeks make the streak. A streak freeze from the shop covers a missed week.
- **Growing:** workouts earn XP. Water Berry with it to level up. She grows up like in a fairy tale, with a new gown at every step: 35 forms in four flavours. Classic goes from a swaddled bud to the Starlight queen, Wild (running, walking, cycling) from an acorn baby to the Fairy of the woods, Choco (strength) from a cupcake baby to the Sugar queen, and Cream (yoga, pilates, dance, water) from a little egg to the Swan ballerina. All of them meet in one last form at level 70.
- **Opening film:** "Once upon a time", a storybook of eleven moving pages with a waltz of its own. It plays once, before anything else, turns its pages by itself or with a tap, can be skipped, and is in Settings to read again.
- **Gown closet:** every gown she grew through can be worn again. The gowns of the other three stories can be collected with petals, once she is as far as they are.
- **Looks:** 378 of them, all drawn for Berry: hats, faces, wings, trails, sparkles, auras, scenes, buddies, cheers, text boxes and titles. 219 are in the shop for petals, the rest come from achievements and secrets.
- **Achievements:** 65 with 206 medals on 11 branches, three quests every week, and twelve secrets.
- **Sound:** a song for every flavour, played live by the page (music box, harp, glockenspiel, flute), and soft effects.
- **Share:** a card of the week or month as a picture or a short video.
- **Visits:** Ember, the mascot of the sister app, can come over. See "Ember and Berry together" in the main README.
- Everything is saved on the phone. Settings has a backup file to keep or to move to a new phone.

Plain HTML, CSS and JavaScript in `index.html`; no build step. `sw.js` keeps it working offline: bump `VERSION` there whenever a file changes, set `PGV` in the page to the same number, rewrite `NOTES`, and add an entry to `NEWS` in the page.

Fonts: Fredoka and Nunito (SIL Open Font Licence, see `fonts/`). All drawings, songs and sounds were made for this app.
