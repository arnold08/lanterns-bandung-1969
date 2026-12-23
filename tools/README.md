# Build tools

The scripts that turn the story text into the game data. Run them from this folder.

## Story data

- `content.py`: the story data for both languages (Act One scenes, Act One branches, epilogue lines and Act Two). It's the master copy; a copy also lives in the project files.
- `act2.py`: the Act Two text (`ACT2`) for both languages: the main path, the moon-landing home branch, storylines B to E, and the 17 Agustus wayang show.
- `stB.py`, `stC.py`, `stD.py`: the Act Two text for storylines B (the portrait), C (the bakery) and D (the angklung), with a writer for each.
- `act3e.py`: Act Three on storyline E (the apotek), both languages: only what differs from the main path. Storylines B to D have no Act Three yet, and the main path's isn't in the game yet.
- `branches.py`: the Act One off-path branches (`ACT1_BRANCHES`).
- `epi.py`: the epilogue reflection lines, one per option at each choice.

## Building the game

1. `python3 mkproto2.py` reads `act2.py` and the story files and writes `act2proto.json` (not committed).
2. `python3 mkact3.py` joins `act3e.py` to the main path's Act Three from the story files and writes `act3proto.json` (not committed). With `--story` it also rewrites the "Act Three branches" section in both story files.
3. `node merge.js ../prototype/content.js` puts Act Two (scenes 6 to 12 and the moon-landing choice) and the epilogue lines into the game's `content.js`.

Other helpers:
- `mkact2.py` writes Act Two into `../story/lanterns-en.md` and `../story/lampion-id.md`.
- `mkbr.py` builds the Act One branch text for the reader.
- `mkmd.py` writes the epilogue lines out as Markdown.

## Tests

`tests/` has Playwright playthroughs of the prototype: `t3.js`, `t4.js` and `t5.js` play every storyline through Act Two in both languages; `tall.js` and `tpick.js` check the Act One choice pictures. Run with `node tests/tall.js`.

- `tests/tact3.js` plays Act Three on storyline E with every gift and every last word, in both languages.
- `tests/tfull.js` plays the whole game on every route, storyline and moon-landing branch, and checks that every keepsake can be found (nine by the end of Act Two, twelve with Act Three).
- `tests/tchoices.js` opens every choice list in both languages at eight window sizes and checks that no option is cut off.
- `tests/tfold.js` plays the puyer folding game (storyline E, scene 10) by mouse, touch and keyboard: a neat packet, a loose one that spills, and the fit at four window sizes.
- `tests/tang.js` plays the angklung game (storyline D, scene 10) by mouse, touch and keyboard: on time, too early, too long, too short and silent, and the fit at four window sizes.
- `tests/tnotebook.js` checks that Alin introduces her notebook once, at the first marked word.

These were working scripts, so some print debugging output. Text changes still have to go into the story files, `content.py` and the doc by hand, in both languages.
