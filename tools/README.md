# Build tools

The scripts that turn the story text into the game data. Run them from this folder.

## Story data

- `content.py`: the story data for both languages (Act One scenes, Act One branches, epilogue lines and Act Two). It's the master copy; a copy also lives in the project files.
- `act2.py`: the Act Two text (`ACT2`) for both languages: the main path, the moon-landing home branch, storylines B to E, and the 17 Agustus wayang show.
- `stB.py`, `stC.py`, `stD.py`: the Act Two text for storylines B (the portrait), C (the bakery) and D (the angklung), with a writer for each.
- `act3a.py` to `act3e.py`: Act Three on each storyline, both languages: only what differs from the main path.
- `act3shared.py`: the pieces storylines B, C and D have in common (the night talk, the diary, giving Mama the money, the pen box, the goodbye), and `GAME()`, which places a small game between two pages.
- `branches.py`: the Act One off-path branches (`ACT1_BRANCHES`).
- `epi.py`: the epilogue reflection lines, one per option at each choice.

## Building the game

1. `python3 mkproto2.py` reads `act2.py` and the story files and writes `act2proto.json` (not committed).
2. `python3 mkact3.py` joins `act3a.py` to `act3e.py` to the main path's Act Three from the story files and writes `act3proto.json` (not committed). With `--story` it also rewrites the "Act Three branches" section in both story files.
3. `node merge.js ../prototype/content.js` puts Acts Two and Three (scenes 6 to 17 and the moon-landing choice) and the epilogue lines into the game's `content.js`. At the end it runs `keybeats.js`, which puts the key-beat pictures of scenes 6, 8, 11, 12, 13, 16 and 17 on their pages (found by their words) and turns the page there; it can also be run alone: `node keybeats.js ../prototype/content.js`.

Other helpers:
- `mkact2.py` writes Act Two into `../story/lanterns-en.md` and `../story/lampion-id.md`.
- `mkbr.py` builds the Act One branch text for the reader.
- `sketch_hall.py` and `sketch_shop.py` draw Alin's pencil sketches for scene 11: the school hall (`img/scene11-sketch.jpg`), and the shop if she stayed at home (`img/scene11-sketch-shop.jpg`). `pencil.py` holds what they share. A page with `"sketch": "hall"` or `"shop"` shows one; the words under it are in `SKETCH` in `index.html`.
- `mkthumbs.py` rebuilds the game's `thumbs.js` (tiny stand-ins shown while pictures load). Run it after adding or replacing a picture.
- `mkmd.py` writes the epilogue lines out as Markdown.

## Tests

`tests/` has Playwright playthroughs of the prototype: `t3.js`, `t4.js` and `t5.js` play every storyline through Act Two in both languages; `tall.js` and `tpick.js` check the Act One choice pictures. Run with `node tests/tall.js`.

- `tests/tact3.js` plays Act Three on all five storylines with every gift and every last word, in both languages. `LANGS=id STS=BC` runs a part.
- `tests/tthree.js` plays the three Act Three games (the darkroom, change at Rasa's counter, writing down the moon song) in four window sizes: wins, misses, “Skip”, and that everything fits.
- `tests/twall.js` plays hanging a drawing on the wall (storyline A, scene 17) with a finger, the mouse and the keyboard, after every present, in five window sizes. The two drawings in it come from `sheet_ujang.py` and `sheet_station.js`.
- `tests/tfull.js` plays the whole game on every route, storyline and moon-landing branch, and checks that every keepsake can be found (twelve on every storyline).
- `tests/tchoices.js` opens every choice list in both languages at eight window sizes and checks that no option is cut off.
- `tests/tfold.js` plays the puyer folding game (storyline E, scene 10) by mouse, touch and keyboard: a neat packet, a loose one that spills, and the fit at four window sizes.
- `tests/tang.js` plays the angklung game (storyline D, scene 10) by mouse, touch and keyboard: on time, too early, too long, too short and silent, and the fit at four window sizes.
- `tests/tskip.js` skips each of the seven small games in four window sizes: the button is there from the start and fits, the story goes on, and going back opens the game again.
- `tests/ttouch.js` plays the darkroom game with a finger: taps, long presses, a click alone, and with animations off.
- `tests/tpictures.js` plays on a slow, failing and hanging connection: stand-ins show, pictures come back by themselves, and every picture named in the game exists.
- `tests/tswap.js` checks the text that follows an earlier choice (the way to school, Koko's campus, the last words) in both languages.
- `tests/tlady.js` checks that Bun Bun’s moon lady comes once in every scene 11 dinner, between Koko’s choice and Ci Hwa.
- `tests/tplane.js` checks that Papa and the small plane after the station come only if Alin told Koko “Then an aeroplane”, on every storyline in both languages.
- `tests/tnotebook.js` checks that Alin introduces her notebook once, at the first marked word.

These were working scripts, so some print debugging output. Text changes still have to go into the story files, `content.py` and the doc by hand, in both languages.
- `tests/tsketch.js` checks Alin's sketches in scene 11 (the hall, or the shop at home): on their own pages only, clear of the text card at six sizes, and that the scene ends where it should.
- `tests/tlights.js` checks that both faces in scene 5's lights-out picture clear the text card, the top bar and the portraits, on every page in both languages at seven sizes.
