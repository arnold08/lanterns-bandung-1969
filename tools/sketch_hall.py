# Draws the pencil drawing Alin makes in scene 11 (the school hall on moon-landing morning, seen from where she sat) on a page of
# Oma Lies's old sketchbook, for the sheet in ../prototype/index.html: python3 sketch_hall.py ../prototype/img/scene11-sketch.jpg
# The handwriting under it is live text in the game, so it follows the reader's language.
import sys, numpy as np
from PIL import Image, ImageDraw
rng=np.random.default_rng(21)
W,H=1600,1800; D=np.zeros((H,W),np.float32)          # D: how much graphite lies on each point of the page
def smooth(pts,step=1.0):
    p=np.array(pts,float)
    if len(p)==2: q=p
    else:
        e=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]); q=[]
        t=np.linspace(0,1,14,endpoint=False)[:,None]
        for i in range(len(p)-1):
            a,b,c,d=e[i:i+4]; q.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t**2+(3*b-a-3*c+d)*t**3))
        q=np.vstack(q+[p[-1:]])
    s=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; n=max(int(s[-1]/step),2); u=np.linspace(0,s[-1],n)
    return np.c_[np.interp(u,s,q[:,0]),np.interp(u,s,q[:,1])]
def wob(n,a,l=70): k=max(int(n/l)+3,4); return np.interp(np.linspace(0,k-1,n),np.arange(k),rng.normal(0,a,k))
def splat(q,w,p):
    r=int(np.ceil(w*1.6))+1; ix=np.round(q[:,0]).astype(int); iy=np.round(q[:,1]).astype(int)
    for dy in range(-r,r+1):
        for dx in range(-r,r+1):
            x=ix+dx; y=iy+dy; ok=(x>=0)&(x<W)&(y>=0)&(y<H)
            g=np.exp(-((x-q[:,0])**2+(y-q[:,1])**2)/(w*w*.7))*p; np.add.at(D,(y[ok],x[ok]),g[ok])
def st(*pts,w=1.7,p=.42,twice=True,a=1.1,clip=None):  # one pencil line, usually gone over a second time
    for k in range(2 if twice else 1):
        q=smooth(pts); n=len(q); q=q+np.c_[wob(n,a),wob(n,a)]+rng.normal(0,.7 if k else .2,2)
        f=p*(1 if k==0 else .5)*(1+wob(n,.16,50))*np.clip(np.minimum(np.arange(n)+4,n-np.arange(n)+2)/14,.25,1)
        if clip is not None: f=f*clip[np.clip(q[:,1].astype(int),0,H-1),np.clip(q[:,0].astype(int),0,W-1)]
        splat(q,w,np.clip(f,0,2))
def mask(poly,sm=True):
    q=smooth(list(poly)+[poly[0]]) if sm else np.array(poly)
    im=Image.new('L',(W,H)); ImageDraw.Draw(im).polygon([tuple(x) for x in q],fill=255); return np.asarray(im)>0
def rub(m): D[m]*=.03
def hatch(m,ang,gap,p=.2,w=1.5,bow=6):
    ys,xs=np.where(m)
    if not len(ys): return
    c=np.cos(ang); s=np.sin(ang); u=xs*c+ys*s; v=-xs*s+ys*c; k=v.min()
    while k<v.max():
        o=np.abs(v-k)<2
        if o.any():
            a,b=u[o].min()+rng.normal(0,3),u[o].max()+rng.normal(0,3); mid=(a+b)/2
            if b-a>5: st(*[(x*c-y*s,x*s+y*c) for x,y in ((a,k),(mid,k+rng.normal(0,bow/3)),(b,k+rng.normal(0,1.5)))],w=w,p=p*rng.uniform(.75,1.2),twice=False,a=.7,clip=m)
        k+=gap*rng.uniform(.7,1.3)
def poly(*pts,w=1.7,p=.42,fill=True):                 # straight-edged thing: rub out what is behind, then draw its edges a little past the corners
    if fill: rub(mask(pts,False))
    for i in range(len(pts)):
        a=np.array(pts[i],float); b=np.array(pts[(i+1)%len(pts)],float); u=(b-a)/max(np.hypot(*(b-a)),1); st(tuple(a-u*2),tuple(b+u*3),w=w,p=p)
ring=lambda x,y,r,n=12,end=6.6: [(x+r*np.cos(t),y+r*np.sin(t)) for t in np.linspace(0,end,n)]
# ------- What an architect's eye picks out: the tall shuttered window with the morning coming in, and the radio, where all the lines meet.
# Everything else is only placed, in a few loose strokes, to be filled in later.
VP=(955,700)                                          # her eye level; the lines of the room run to the radio
def line(a,b,p=.12,w=1.3): st(a,b,p=p,w=w,twice=False,a=1.6)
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
lid=[(x0+22,y0-26),(x1-22,y0-28),(x1,y0),(x0,y0)]
poly((x0,y0),(x1,y0-1),(x1,y1),(x0,y1),p=.62,w=2.3); poly(*lid,p=.5,w=1.9); hatch(mask(lid,False),.04,5,.3)
poly((x0+12,y0+12),(x1-12,y0+11),(x1-12,y1-11),(x0+12,y1-10),p=.42,w=1.5,fill=False)
g=[(x0+24,y0+24),(x1-24,y0+23),(x1-24,y0+122),(x0+24,y0+123)]; poly(*g,p=.5,w=1.7,fill=False)
gm=mask(g,False); hatch(gm,.78,8,.36,1.5,2); hatch(gm,-.78,8,.36,1.5,2); hatch(gm&mask([(1000,570),(1120,570),(1120,700),(930,700)],False),1.5,6,.26)
dl=[(x0+84,y0+142),(x1-84,y0+141),(x1-84,y0+184),(x0+84,y0+185)]; poly(*dl,p=.48,w=1.6,fill=False)
for k,x in enumerate(np.linspace(x0+96,x1-96,13)): st((x,y0+150),(x,y0+(168 if k%3==0 else 161)),p=.45,w=1.3,a=.2,twice=False)
line((x0+92,y0+174),(x1-92,y0+173),.36); st((x0+168,y0+144),(x0+168,y0+183),p=.75,w=2.1,a=.2)
for x in (x0+50,x1-50):
    c=(x,y0+163); st(*ring(*c,21),a=.3,w=2,p=.62); st(*ring(*c,13),a=.3,w=1.5,p=.42); hatch(mask(ring(*c,13,10,5.7)),.8,4,.34); st(c,(x+7,c[1]-13),p=.7,w=1.8,a=.1)
hatch(mask([(x1-12,y0),(x1,y0),(x1,y1),(x1-12,y1)],False),1.3,4,.36); hatch(mask([(x0,y1-10),(x1,y1-10),(x1,y1),(x0,y1)],False),.03,4,.3)
st((x1-34,y0-28),(1186,300),p=.5,w=1.7); st(*ring(1187,296,5,9),p=.5,w=1.4,a=.1)
# ------- the people, only placed
def loose(*q,p=.24,w=1.6): st(*q,p=p,w=w,a=2.6)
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
# ------- the drawing fades out towards the edges, as drawings do
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
bottom=1385+22*np.sin(xx/170)+14*np.sin(xx/61+1)
D*=np.clip((bottom-yy)/70,0,1)*np.clip((xx-62-10*np.sin(yy/90))/26,0,1)*np.clip((1545+9*np.sin(yy/75)-xx)/26,0,1)*np.clip((yy-62)/16,0,1)
# ------- graphite on paper: the tooth of the paper breaks the line, dark places stay dark
def blur(a,b):
    r=int(3*b)+1; k=np.exp(-np.arange(-r,r+1)**2/(2*b*b)); k=(k/k.sum()).astype(np.float32)
    for ax in (0,1): p=np.pad(a,[(r,r) if i==ax else (0,0) for i in (0,1)],mode='edge'); a=sum(k[i]*(p[i:i+H] if ax==0 else p[:,i:i+W]) for i in range(2*r+1))
    return a
def noise(k,b):
    n=rng.normal(0,1,(H//k+2,W//k+2)).astype(np.float32); a=blur(np.asarray(Image.fromarray(n).resize((W,H),Image.BICUBIC)),b); return (a-a.mean())/a.std()
tooth=.62*noise(1,.8)+.38*noise(3,1)
sm=blur(D,9)
g=1-np.exp(-1.15*D); g=np.clip(g*(1+.36*tooth),0,.8)+np.clip(sm*.09,0,.13)
paper=np.array([240,226,196],np.float32)*(1+.012*noise(180,20)+.007*noise(2,.7))[...,None]
edge=np.minimum(np.minimum(xx,W-xx),np.minimum(yy,H-yy)); paper-=(np.exp(-edge/75)+.45*np.exp(-edge/16))[...,None]*np.array([20,30,44],np.float32)
for _ in range(26):                                   # foxing
    x,y,r=rng.uniform(0,W),rng.uniform(0,H),rng.uniform(3,13); paper-=(np.exp(-((xx-x)**2+(yy-y)**2)/(r*r))*rng.uniform(.15,.5))[...,None]*np.array([26,44,58],np.float32)
out=paper*(1-g[...,None])+np.array([66,63,64],np.float32)*g[...,None]
Image.fromarray(np.clip(out,0,255).astype(np.uint8)).resize((1200,1350),Image.LANCZOS).save(sys.argv[1],quality=84)
