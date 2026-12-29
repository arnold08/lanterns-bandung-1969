# What the Act Threes of Storylines B, C and D share: the kinds of parts from act3e.py, the scenes that are the same on every path, and
# the pages for the tulip diary and the money for Mama. act3b.py, act3c.py and act3d.py add their own text to these.
import runpy
_e = runpy.run_path('act3e.py')
M, T, SUB, Q, H, first_word = (_e[k] for k in ('M', 'T', 'SUB', 'Q', 'H', 'first_word'))
DIARY, HUG, RUN = _e['DIARY'], _e['HUG'], _e['RUN']
E = _e['ACT3E']
def GAME(kind, bg): return dict(k='game', kind=kind, bg=bg)  # a small game (see index.html); the story files don't show it
def parts(L, n): return next(s['parts'] for s in E[L] if s['n'] == n)
def pick(L, n, when, bg): return next(p for p in parts(L, n) if p['k'] == 'text' and p['when'] == when and p['bg'] == bg)
NIGHT = {'en': [_e['night_en']], 'id': [_e['night_id'], _e['sleep_id']]}
TITLE = {'en': {13: "The empty window", 14: "The Alun-alun at night", 16: "Stasiun Bandung"},
         'id': {13: "Etalase yang Kosong", 14: "Alun-alun di Malam Hari", 16: "Stasiun Bandung"}}
START = {'en': {15: ("With the money she bought",)}, 'id': {15: ("Dengan uangku kubeli",)}}
def scene13(L): return next(s for s in E[L] if s['n'] == 13)
def rest_of_money(L, when): return M(START[L][15][0], when=when)
def buy_diary(L): return pick(L, 15, DIARY, 'braga')
def give_mama(L): return pick(L, 15, HUG, 'shop')
# The box with the pen, up to Cici's "I saw you looking at it".
def pen_box(L): return next(p for p in parts(L, 16) if p['k'] == 'main' and p['first'].startswith(('Then she reached', 'Lalu ia merogoh')))
# From "And water my flowers" to Papa's aeroplane. `after` goes in once the train has left, before Mama speaks.
def goodbye(L, after=()):
    ps = parts(L, 16)
    a = next(i for i, p in enumerate(ps) if p['k'] == 'main' and p['first'].startswith(('“And water', '“Terus siram')))
    return ps[a:-2] + list(after) + ps[-2:]  # the last two: Mama and the bow, then Papa and the plane
PHOTO = {'en': ("Inside was a photograph.", "Under her arm was a sketchbook with a marbled cover, worn soft at the corners."),
         'id': ("Di dalamnya ada selembar foto.", "Di kepitan lengannya ada buku sketsa bersampul marmer, sudut-sudutnya sudah lembut karena sering dipegang.")}
def photo(L, new, when, cond): return SUB(*PHOTO[L], new, when, 'leiden', cond)
WANT = {'en': ("*Dear Cici,*", "I have decided what I want to be."), 'id': ("*Ci tersayang,*", "Aku sudah tahu aku mau jadi apa.")}
def first_letter(L, extra, cond): return SUB(*WANT[L], extra + ' ' + WANT[L][1], None, 'night69', cond)
