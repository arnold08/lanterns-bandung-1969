# Build tools

The scripts that turn the story text into the game data. Run them from this folder.

## Story data

- `content.py`: the story data for both languages (Act One scenes, Act One branches, epilogue lines and Act Two). It's the master copy; a copy also lives in the project files.
- `act2.py`: the Act Two text (`ACT2`) for both languages: the main path, the moon-landing home branch, storylines B to E, and the 17 Agustus wayang show.
- `stB.py`, `stC.py`, `stD.py`: the Act Two text for storylines B (the portrait), C (the bakery) and D (the angklung), with a writer for each.
- `branches.py`: the Act One off-path branches (`ACT1_BRANCHES`).
- `epi.py`: the epilogue reflection lines, one per option at each choice.

## Building the game

1. `python3 mkproto2.py` reads `act2.py` and the story files and writes `act2proto.json` (not committed).
2. `node merge.js ../prototype/content.js` puts Act Two (scenes 6 to 12 and the moon-landing choice) and the epilogue lines into the game's `content.js`.

Other helpers:
- `mkact2.py` writes Act Two into `../story/lanterns-en.md` and `../story/lampion-id.md`.
- `mkbr.py` builds the Act One branch text for the reader.
- `mkmd.py` writes the epilogue lines out as Markdown.

## Tests

`tests/` has Playwright playthroughs of the prototype: `t3.js`, `t4.js` and `t5.js` play every storyline through Act Two in both languages; `tall.js` and `tpick.js` check the Act One choice pictures. Run with `node tests/tall.js`.

- `tests/tfull.js` plays the whole game on every route, storyline and moon-landing branch, and checks that all six keepsakes can be found.

These were working scripts, so some print debugging output. Text changes still have to go into the story files, `content.py` and the doc by hand, in both languages.
