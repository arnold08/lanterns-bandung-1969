# Draws the pencil drawing Alin makes in scene 11 (the school hall on moon-landing morning, seen from where she sat) on a page of
# Oma Lies's old sketchbook, for the sheet in ../prototype/index.html: python3 sketch_hall.py ../prototype/img/scene11-sketch.jpg
# The handwriting under it is live text in the game, so it follows the reader's language.
import sys, numpy as np
from pencil import *
# ------- What an architect's eye picks out: the tall shuttered window with the morning coming in, and the radio, where all the lines meet.
# Everything else is only placed, in a few loose strokes, to be filled in later.
VP=(955,700)                                          # her eye level; the lines of the room run to the radio
away=lambda x,y,k: (VP[0]+(x-VP[0])*k,VP[1]+(y-VP[1])*k)   # the same point k times nearer to her
# setting out: floor and wall, floorboards, lines run past their ends
line((70,905),(1530,899),.17); line((80,880),(700,878),.1); line((90,VP[1]+4),(1500,VP[1]-3),.07)
for x in (130,420,690,1200,1480): line(away(x,900,.3 if x in (420,1200) else 1),away(x,900,1.75),.12)
line((1330,95),(1326,900),.17); line((1352,120),(1349,860),.1); line(away(1330,110,1),away(1330,110,1.22),.12)
line((150,118),(860,112),.1); line((160,300),(840,296),.08)
for x in (236,640): line((x,72),(x+2,960),.09)
# the window: frame, light above, one leaf shut, one swung open into the room
xl,xm,xr,yt,yr,yb=250,436,622,120,300,770
for o,p in ((0,.5),(-13,.34)): st((xl+o,yb+14),(xl+o,yt+o),p=p); st((xl+o,yt+o),(xr-o,yt+o),p=p); st((xr-o,yt+o),(xr-o,yb+14),p=p)
st((xl-34,yb+14),(xr+40,yb+12),p=.5,w=1.9); st((xl-34,yb+30),(xr+40,yb+28),p=.4); hatch(mask([(xl-30,yb+30),(xr+34,yb+28),(xr+20,yb+44),(xl-20,yb+46)],False),.04,5,.2)
st((xl,yr),(xr,yr),p=.45); st((xl,yr-12),(xr,yr-12),p=.38); st((xm,yt),(xm,yr-12),p=.45,w=2)
for a in (xl+14,xm+14):
    poly((a,yt+14),(a+158,yt+14),(a+158,yr-26),(a,yr-26),p=.36,w=1.5,fill=False); st((a+79,yt+14),(a+79,yr-26),p=.32,w=1.4); st((a,yt+82),(a+158,yt+82),p=.3,w=1.4)
hatch(mask([(xl+14,yt+14),(xl+93,yt+14),(xl+93,yt+82),(xl+14,yt+82)],False),2.3,10,.13); hatch(mask([(xm+93,yt+82),(xm+172,yt+82),(xm+172,yr-26),(xm+93,yr-26)],False),2.3,10,.13)
def leaf(P):                                          # P(u,v): u across the leaf, v down it
    poly(P(0,0),P(1,0),P(1,1),P(0,1),p=.5,w=1.9)
    for lo,hi in ((.035,.47),(.52,.965)):
        poly(P(.12,lo),P(.88,lo),P(.88,hi),P(.12,hi),p=.38,w=1.4,fill=False); n=13
        for k in range(1,n):
            v=lo+(hi-lo)*k/n; st(P(.14,v),P(.86,v),p=.36,w=1.4,twice=False,a=.7)
            st(P(.16,v+.008),P(rng.uniform(.6,.84),v+.0085),p=.2,w=1.6,twice=False,a=.6)
leaf(lambda u,v:(xl+6+(xm-xl-8)*u,yr+4+(yb-yr+6)*v))
swung=lambda u,v:(xr+138*u,VP[1]+(yr+4+(yb-yr+6)*v-VP[1])*(1+.24*u))
leaf(swung)
hatch(mask([swung(.89,0),swung(1,0),swung(1,1),swung(.89,1)],False),1.2,9,.22)
for v in (.12,.86): st((xr-7,yr+470*v),(xr+9,yr+470*v),p=.6,w=2.6,a=.3)
st((xr-8,yr+6),(xr-8,yb+10),p=.34,w=1.4)
for a,b in (((444,655),(500,596)),((500,596),(590,598)),((590,598),(612,628)),((452,650),(612,652)),((566,597),(566,572)),((566,572),(582,572)),((582,572),(582,597))): st(a,b,p=.2,w=1.3,twice=False)   # a roof outside
# the light it lets in, falling across the floor to the radio
for a,b in (((xm+30,yb+30),(560,1105)),((xr-14,yb+30),(830,1075))): line(a,b,.15)
line((560,1105),(830,1075),.15)
hatch(mask([(470,935),(615,925),(812,1068),(566,1096)],False),.72,24,.09)
# ------- the radio on its trolley: the darkest, most finished thing on the page
x0,x1,y0,y1=800,1110,560,772
for k in range(2):                                    # trolley, far side then near side
    d=(26,-34) if k==0 else (0,0)
    for x in (x0+4,x1-8): st((x+d[0]*(1 if x<900 else -1),794+d[1]),(x+d[0]*(1 if x<900 else -1),1012+d[1]),p=.3 if k==0 else .48,w=1.5 if k==0 else 1.9); st((x+10+d[0]*(1 if x<900 else -1),794+d[1]),(x+10+d[0]*(1 if x<900 else -1),1012+d[1]),p=.3 if k==0 else .42,w=1.4)
for y in (776,968):
    poly((x0-22,y),(x1+22,y-2),(x1-6,y-36),(x0+6,y-34),p=.4,w=1.6); poly((x0-22,y),(x1+22,y-2),(x1+22,y+15),(x0-22,y+17),p=.5,w=1.8)
hatch(mask([(x0+4,964),(x1+8,962),(x1-10,936),(x0+30,938)],False),.05,6,.24)
hatch(mask([(x0-20,792),(x1+20,790),(x1+4,806),(x0,808)],False),.03,5,.3)
for x in (x0+8,x1-2):
    rub(mask(ring(x,1031,20,10,5.7))); st(*ring(x,1031,20),a=.4,w=1.9,p=.55); st(*ring(x,1031,8),a=.3,w=1.7,p=.5)
hatch(mask([(x0+10,1050),(x1+14,1048),(x1+150,1082),(x0+130,1088)],False),.06,7,.24); hatch(mask([(x0+80,1052),(x1+10,1050),(x1+80,1070),(x0+150,1074)],False),.5,9,.18)
radio(x0,y0)
# ------- the people, only placed
# Suster Fransiska: veil, round glasses, her hands pressed together
sx,sy=1268,500
P=lambda x,y:(sx+x,sy+y)
loose(*[P(34*np.cos(t),52+44*np.sin(t)) for t in np.linspace(-.3,6.3,14)],p=.2)
loose(P(-36,30),P(-16,18),P(14,17),P(37,30),p=.3)
loose(P(-4,-14),P(-40,4),P(-54,50),P(-60,110),P(-84,160),p=.3); loose(P(-8,-13),P(34,-4),P(54,44),P(62,108),P(88,156),p=.3)
for e in (-12,13): st(*ring(sx+e,sy+50,8.5,9),p=.34,w=1.3,a=.4)
loose(P(-26,92),P(-30,124),P(0,146),P(32,122),P(28,92),p=.18)
loose(P(-84,150),P(-108,220),P(-96,268),P(-50,262),P(-14,226),p=.28); loose(P(88,150),P(112,222),P(98,270),P(54,264),P(18,226),p=.28)
loose(P(-62,214),P(-34,206),P(-13,194),p=.2); loose(P(66,214),P(38,206),P(17,194),p=.2)
for e in (-1,1): st(P(2+e*13,234),P(2+e*11,190),P(2+e*2,152),p=.5,w=1.8)
st(P(2,158),P(2,232),p=.34,w=1.3,twice=False)
loose(P(-84,276),P(-92,390),P(-104,520),p=.2); loose(P(88,278),P(94,380),P(104,500),p=.18)
for a,b in ((-40,-50),(8,4),(48,58)): st(P(a,290),P((a+b)/2,380),P(b,rng.uniform(440,500)),p=.13,w=1.4,twice=False)
# rows of girls from behind: the shape of the hair, a slope of shoulder, nothing more
def girl(x,y,r,hair,tilt=0,p=.24):
    P=lambda a,b:(x+a*r-tilt*b*r*.3,y+b*r)
    rub(mask([P(-.7,-.9),P(.7,-.9),P(.8,.8),P(1.9,1.6),P(2.1,3.4),P(-2.1,3.4),P(-1.9,1.6),P(-.8,.8)]))
    if hair=='bob': top=[P(-.86,1.05),P(-.92,.2),P(-.62,-.72),P(.02,-1),P(.66,-.7),P(.93,.25),P(.84,1.08)]; end=lambda t:P(t*.86,1.05+.06*np.sin(t*5))
    else: top=[P(-.62,.72),P(-.82,.05),P(-.6,-.7),P(.02,-1),P(.62,-.68),P(.82,.08),P(.6,.74)]; end=lambda t:P(t*.1,.12) if hair=='tail' else P(np.sign(t)*.62,.8)
    st(*top,p=p*1.25,w=1.7,a=1.8)
    for t in np.linspace(-.85,.85,int(5+r/7)):
        t+=rng.normal(0,.05); u=rng.uniform(.62,1); a,b=P(t*.35,-.93),end(t); mid=P(t*.86,-.1)
        st(a,mid,(mid[0]+(b[0]-mid[0])*u,mid[1]+(b[1]-mid[1])*u),p=p*rng.uniform(.6,1.1),w=1.5,twice=False,a=1.4)
    if hair=='tail':
        for t in (-.24,-.1,.06,.2): st(P(t*.3,.1),P(t*1.3,.9),P(t*.7,rng.uniform(1.7,2.2)),p=p,w=1.6,twice=False,a=1.6)
        for e in (-1,1): st(P(e*.6,.72),P(e*.3,1.0),p=p*.8,w=1.4,twice=False)
    if hair=='braids':
        for e in (-1,1):
            loose(*[P(e*.7+(.13 if k%2 else -.13),.8+.2*k) for k in range(8)],p=p*1.15); loose(P(e*.7-.17,.75),P(e*.7-.15,2.2),p=p*.7); loose(P(e*.7+.17,.75),P(e*.7+.15,2.2),p=p*.7)
            c=P(e*.7,2.32); Q=lambda a,b:(c[0]+a*r,c[1]+b*r)
            loose(Q(0,0),Q(-.42,-.2),Q(-.4,.2),Q(0,0),Q(.42,-.22),Q(.4,.18),Q(0,0),p=p*1.2); loose(Q(0,0),Q(-.2,.6),p=p); loose(Q(0,0),Q(.22,.55),p=p)
    n=1.12 if hair=='bob' else .95
    for e in (-1,1):
        st(P(e*.34,n),P(e*.48,1.32),P(e*1.2,1.55),P(e*1.72,2.05),P(e*1.95,rng.uniform(2.8,3.3)),p=p,w=1.6,a=2)
        st(P(e*.95,1.55),P(e*.86,2.1),P(e*1.12,rng.uniform(2.7,3.2)),p=p*.7,w=1.4,twice=False,a=1.6)     # the vest
B,T,C='bob','tail','braids'
for x,y,r,h,t in ((108,985,25,B,.3),(196,979,25,T,-.2),(290,988,26,B,.2),(1200,1010,26,T,.3),(1408,990,25,B,-.3),(1490,984,25,T,.1)): girl(x,y,r,h,t,.17)
for x,y,r,h,t in ((142,1065,34,T,-.2),(268,1074,35,B,.5),(1288,1075,35,B,-.3),(1428,1068,34,T,.3)): girl(x,y,r,h,t,.2)
girl(214,1190,50,T,.25,.23); girl(1140,1178,53,C,-.25,.27); girl(1352,1196,50,B,.35,.2)
finish(sys.argv[1])
