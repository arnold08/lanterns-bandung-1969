"""Writes prototype/thumbs.js: a tiny blurred copy of every picture in prototype/img/, built into the game.
The game shows it until the real picture has arrived, so a slow connection never means a black screen.
Run it from this folder after adding or replacing a picture: python3 mkthumbs.py [game folder]"""
import base64, io, json, pathlib, sys
from PIL import Image

game = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).parent.parent / 'prototype')
out = {}
for f in sorted((game / 'img').glob('*.jpg')):
    im = Image.open(f).convert('RGB')
    im.thumbnail((40, 40), Image.LANCZOS)
    b = io.BytesIO()
    im.save(b, 'JPEG', quality=45, optimize=True)
    out['img/' + f.name] = 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()
text = '// Made by tools/mkthumbs.py. Tiny stand-ins shown while the real pictures load.\nwindow.THUMBS=' + json.dumps(out, indent=0) + ';\n'
(game / 'thumbs.js').write_text(text)
print(len(out), 'pictures,', len(text) // 1024, 'KB')
