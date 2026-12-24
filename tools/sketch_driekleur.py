# Draws the Driekleur (Aalbers, 1937, Jalan Dago) as Alin's pencil sketch, for the essay sheet in ../prototype/index.html (ESSAY.A.sketch): python3 sketch_driekleur.py
# Drawn from 1988 photos in the Atlas of Mutual Heritage (TG0378, TG0404), without the storey added later.
import random
random.seed(5)
P=[]
def add(d,w=.8,o=.95): P.append((d,w,o))
M=lambda p:((p[0]-115)*.196,(p[1]-8)*.18)
def path(q):
    d=f'M{q[0][0]:.1f} {q[0][1]:.1f}'
    for i in range(len(q)-1):
        p0=q[max(i-1,0)];p1=q[i];p2=q[i+1];p3=q[min(i+2,len(q)-1)]
        d+=f'C{p1[0]+(p2[0]-p0[0])/6:.1f} {p1[1]+(p2[1]-p0[1])/6:.1f} {p2[0]-(p3[0]-p1[0])/6:.1f} {p2[1]-(p3[1]-p1[1])/6:.1f} {p2[0]:.1f} {p2[1]:.1f}'
    return d
jit=lambda q,a=.28:[(x+random.uniform(-a,a),y+random.uniform(-a,a)) for x,y in q]
def cur(*pts,w=1,o=1,twice=True):
    q=[M(p) for p in pts]; add(path(jit(q)),w,o)
    if twice: add(path(jit(q)),.5,.55)
def lin(*pts,w=1,o=1,twice=True):
    q=[M(p) for p in pts]
    for k in range(2 if twice else 1):
        add('M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in jit(q)),w if k==0 else .5,o if k==0 else .55)
def at(pts,x):
    for (x0,y0),(x1,y1) in zip(pts,pts[1:]):
        if x0<=x<=x1: return y0+(y1-y0)*(x-x0)/(x1-x0)
    return pts[-1][1] if x>pts[-1][0] else pts[0][1]
def glass(top,bot,x0,x1,n):   # a dark strip of windows: frame, mullions, close pencil hatching
    cur(*[p for p in top],w=.7,twice=False)
    for k in range(n+1):
        x=x0+(x1-x0)*k/n; lin((x,at(top,x)),(x,at(bot,x)),w=.85,twice=False)
    x=x0+4
    while x<x1-6:
        a,b=at(top,x),at(bot,x); lin((x-3,b-3),(x+9,a+4),w=.45,o=.6,twice=False); x+=9
# left side: the wave
r1=[(150,150),(195,118),(250,88),(320,62),(395,53),(470,61),(530,83),(583,98)]; r2=[(152,160),(200,132),(255,106),(320,88),(395,79),(470,83),(530,96),(583,107)]
cur(*r1);cur(*r2,w=.8)
a1=[(150,252),(200,226),(260,202),(335,180),(420,171),(500,176),(555,189),(592,204)]; a2=[(152,304),(205,288),(265,273),(345,260),(440,256),(530,266),(594,281)]; a3=[(156,316),(210,300),(270,284),(350,271),(440,268),(530,278),(594,292)]
cur(*a1);cur(*a2,w=.7);cur(*a3);lin((150,252),(152,306))
b1=[(145,418),(240,399),(330,385),(420,378),(510,380),(592,390)]; b2=[(147,470),(300,464),(440,461),(592,466)]; b3=[(150,481),(300,475),(440,472),(592,477)]
cur(*b1);cur(*b2,w=.7);cur(*b3);lin((145,418),(148,474))
glass([(222,158),(320,118),(400,106),(470,110),(513,123)],a1,222,513,8)
glass([(222,332),(320,308),(400,299),(470,300),(519,306)],b1,222,519,8)
for p in ((200,136,224),(200,302,404)): lin((p[0],p[1]),(p[0],p[2]),w=.8,twice=False)
# the pier in the middle, and the flat roof behind (the storey on top was added later, so Alin doesn't draw it)
lin((592,60),(592,478));lin((662,80),(664,372));cur((330,56),(480,36),(630,16),(646,20));lin((646,20),(760,56),(800,80));lin((646,20),(652,80),w=.6,twice=False)
for k in range(17): y=100+k*22; lin((598,y+14),(612,y),w=.4,o=.45,twice=False)
# right side: straight balconies with a rounded corner
lin((655,83),(790,80),(931,158),(929,173),(790,106),(662,109))
c1=[(664,200),(800,190),(832,193),(860,206),(936,246)]; c2=[(664,280),(800,272),(832,275),(860,284),(938,321)]
cur(*c1);cur(*c2);lin((936,246),(938,321));cur((664,186),(800,174),(832,178),(860,190),(936,231),w=.6,twice=False)
for x in (700,760,820,870,934): lin((x,at(c1,x)),(x,at(c1,x)-14),w=.5,twice=False)
glass([(702,133),(780,126),(872,179)],c1,702,872,6)
d1=[(594,389),(780,379),(950,370),(985,373),(1040,398)]; d2=[(594,477),(720,473),(950,456),(985,458),(1040,478)]
cur(*d1);cur(*d2);lin((1040,398),(1040,478));lin((985,373),(985,458),w=.5,o=.6,twice=False);cur((672,369),(800,361),(950,353),w=.6,twice=False)
glass([(708,307),(790,304),(882,332)],d1,708,882,6)
# ground floor
for x in (395,430,463,476,526,538): lin((x,478),(x,590),w=.8,twice=False)
for x0,x1 in ((400,428),(478,524),(540,590)):
    x=x0
    while x<x1: lin((x,588),(min(x+8,x1),482),w=.5,o=.65,twice=False); x+=7
lin((592,478),(592,622));lin((715,474),(715,620))
for x in range(722,880,10): lin((x,472),(x,616),w=.5,o=.7,twice=False)
lin((884,462),(884,618));lin((150,482),(150,590));lin((150,590),(540,586),(540,622),w=.8)
for x0,y0 in ((170,600),(215,610),(258,599),(300,611),(345,600),(392,611),(436,600),(480,610),(515,599)): cur((x0-15,y0+5),(x0-4,y0-7),(x0+14,y0-4),(x0+16,y0+6),(x0,y0+9),(x0-15,y0+5),w=.5,o=.7,twice=False)
for x in (200,250,300,350): lin((x,490),(x,585),w=.6,o=.8,twice=False)
cur((118,624),(400,621),(700,624),(1130,620),w=1);cur((180,645),(420,641),(620,644),w=.5,o=.5,twice=False);cur((760,643),(1000,640),(1090,643),w=.5,o=.5,twice=False)
# a tall Dago tree
cur((1092,622),(1088,480),(1096,330));cur((1106,622),(1104,480),(1106,340),w=.7,twice=False)
cur((1050,340),(1028,290),(1052,240),(1040,190),(1085,150),(1125,175),(1130,235),(1134,300),(1118,345),(1050,340),w=.9)
for x,y in ((1062,300),(1085,265),(1065,230),(1095,215),(1080,320),(1105,290)): cur((x-10,y+8),(x,y-4),(x+12,y+4),w=.5,o=.6,twice=False)
g={}
for d,w,o in P: g.setdefault((w,o),[]).append(d)
print('<svg class="sk" viewBox="0 0 200 116" aria-hidden="true"><g fill="none" stroke="#5b5855" stroke-linecap="round" stroke-linejoin="round">'+''.join(f'<path stroke-width="{w}" opacity="{o}" d="{"".join(d)}"/>' for (w,o),d in g.items())+'</g></svg>',end='')
