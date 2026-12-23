# Draws Alin's pencil sketch of Gedung Sate as an SVG, for the essay sheet in ../prototype/index.html (ESSAY.A.sketch): python3 sketch.py
import random
random.seed(7)
P=[]
def j(v,a=.5): return round(v+random.uniform(-a,a),1)
def line(*pts,mirror=True,w=None,o=None,twice=True):
    for m in ([0,1] if mirror else [0]):
        for k in range(2 if twice else 1):
            q=[(200-x if m else x,y) for x,y in pts]
            d='M'+'L'.join(f'{j(x)} {j(y)}' for x,y in q)
            P.append((d,w or (.95 if k==0 else .55),o or (1 if k==0 else .6)))
def curve(d,w=.8,o=.95): P.append((d,w,o))
# spire: satay on a stick
curve('M100.2 21.5L99.8 2',1); 
for i,y in enumerate([17.5,14,10.8,7.8,5.2]): 
    r=[2.1,1.9,1.6,1.3,1][i]; curve(f'M{100-r} {y}a{r} {r*.75} 0 1 0 {2*r} 0a{r} {r*.75} 0 1 0 {-2*r} 0',.8)
# tiered roof
line((100,21),(92,22),(89,27)); line((100,27.5),(89,27.5),(86,27.5),(82,34)); line((100,34.5),(82,34.5),(78,34.5),(73,42.5),(75,43.5),(100,43.5))
for m in (0,1):
    for k in range(9):
        x=77+k*2.6; x0=200-x if m else x
        curve(f'M{j(x0)} 41.5L{j(x0+(1.8 if not m else -1.8))} 36',.45,.6)
    for k in range(5):
        x=86+k*2.8; x0=200-x if m else x
        curve(f'M{j(x0)} 33.4L{j(x0+(1.2 if not m else -1.2))} 29',.45,.6)
# tower
line((79,43.5),(79,51),(77,52),(100,52)); line((80,52),(80,72))
for x in (83.5,90,96.5,103,109.5): curve(f'M{x} 45.8h3.2v4.6h-3.2zM{x+.8} 46v4.2M{x+1.7} 46v4.2M{x+2.5} 46v4.2',.6,.9)
# niche above the door
line((94,72),(94,62),(100,56.5)); line((92.5,62),(100,62)); line((97.5,62.5),(97.5,71.5),twice=False)
# wings: two roofs, walls, windows, arches
line((79,59),(76,56),(8,56),(4,62),(79,62)); line((82,75),(72,69),(6,69),(1,76),(74,76)); line((8,62),(8,69)); line((5,76),(5,100))
for m in (0,1):
    for k in range(24):
        x=9+k*2.8; x0=200-x if m else x; curve(f'M{j(x0)} 61L{j(x0+(1 if not m else -1))} 57.3',.4,.5)
        if k<23: curve(f'M{j(x0-2)} 75L{j(x0-1)} 70.5',.4,.5)
    for k in range(6):
        x=12+k*10; a=200-x-4 if m else x; curve(f'M{a} 64.3h4v2.8h-4z',.55,.8)
        curve(f'M{a-.5} 79.5h4.6v4.4h-4.6zM{a+1.7} 79.7v4',.55,.85)
    for k in range(7):
        x=8+k*8.6; a=200-x-6 if m else x; curve(f'M{a} 100V92.2q3 -5 6 0V100',.75,.95); 
        for t in (1.5,3,4.5): curve(f'M{a+t} 99.5V91.5',.4,.5)
# porch
line((100,74),(88,74),(70,85),(100,85)); line((74,85),(74,100)); line((92,100),(92,89),(100,89))
for x in (94,96,98,100,102,104,106): curve(f'M{x} 99.5V90',.45,.6)
for m in (0,1):
    for k in range(9):
        x=76+k*2.7; x0=200-x if m else x; curve(f'M{j(x0)} 84L{j(x0+(1.6 if not m else -1.6))} {max(75.5,81-k*.9):.1f}',.4,.5)
# ground and a palm
curve('M0 100.6Q60 99.6 100 100.4T200 100.2',.9); curve('M12 104.5Q50 103.6 90 104.4M118 104Q150 103.4 186 104.2',.5,.5)
curve('M33 100Q31.6 84 33.4 72',1.1); 
for d in ('q-7 -6 -12 0','q-5 -9 -11 -7','q-1 -9 -5 -13','q3 -9 7 -11','q6 -7 12 -4','q7 -3 10 4','q-5 -1 -8 6','q4 1 6 7'): curve('M33.4 72'+d,.8)
g={}
for d,w,o in P: g.setdefault((w,o),[]).append(d)
print('<svg class="sk" viewBox="0 0 200 108" aria-hidden="true"><g fill="none" stroke="#5b5855" stroke-linecap="round" stroke-linejoin="round">'+''.join(f'<path stroke-width="{w}" opacity="{o}" d="{"".join(d)}"/>' for (w,o),d in g.items())+'</g></svg>',end='')
