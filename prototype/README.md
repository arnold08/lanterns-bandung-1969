# Playable prototype · Acts One and Two

The game version of all three acts (scenes 1 to 17 and the epilogue): the scale game, the street pins, the side paths, the character cards, the notebook and the epilogue letter. At Pasar Baru the player picks a storyline: A (the sketchbook) is the main path, and B (the portrait), C (the bakery), D (the angklung) and E (the apotek) are all written to the end. Each has small games of its own: hanging a drawing on the wall (A), the darkroom (B), change at Rasa's counter (C), the angklung and the moon song (D), and folding medicine packets (E). Act Two scenes reuse Act One pictures, marked “Picture to come”, until their own are made. Open `index.html` in a browser to play it. It needs no build step.

## Where the words live

| File | What to edit there |
| --- | --- |
| [`people.js`](people.js) | The character cards: each person's name, who they are, the other names people call them (`aka`), and Alin's words about them (`voice`), in English (`en`) and Indonesian (`id`). |
| [`ui-text.js`](ui-text.js) | Buttons and labels, the scale game's instructions and Bu Imas's lines at the scale (`w1`, `w2`, `wHi`, `wOk`, `wOver`, `sE`, `scaleTry`), and the keepsakes in Alin's notebook (`NOTES`). |
| [`content.js`](content.js) | The story pages, choices, side paths and epilogue lines. It is made from the story's `content.py`, so ask Claude to change story text rather than editing this file by hand. |

To edit on GitHub, open a file, click the pencil icon, change only the text between the quotes, and commit. Keep the quotes, commas and brackets as they are: one missing quote stops the whole game from loading.

## Pictures

`img/` holds the scene pictures (`scene1.jpg`, `street.jpg`, `scene3.jpg`, `scene4.jpg`, `scene5.jpg`, `roof.jpg`, `title.jpg`, `leiden.jpg`) and the round portraits (`p-<name>.jpg`). A new picture with the same name replaces the old one. `thumbs.js` holds a tiny blurred copy of each one, shown while the real picture loads; run `tools/mkthumbs.py` after adding or replacing a picture.

`img/farewell.mp4` is the farewell film (December 1972, 22.3 seconds, silent) that follows the 1972 letter on every path, and `img/farewell.jpg` is its first frame, shown while it loads. `tools/mkact3.py` puts the page in after the letter. A new cut keeps the name: H.264, 720 by 1560, no sound, `-movflags +faststart`, about 5 MB. `tools/tests/tfilm.js` tests it.
