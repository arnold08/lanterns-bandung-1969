# Alin's pencil, for the drawings in her sketchbook (sketch_hall.py, sketch_shop.py): strokes, hatching, the radio they both turn on, and the old page.
import numpy as np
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
def loose(*q,p=.24,w=1.6): st(*q,p=p,w=w,a=2.6)
def line(a,b,p=.12,w=1.3): st(a,b,p=p,w=w,twice=False,a=1.6)
def radio(x0,y0):                                     # 310 wide, 212 high, from its top left corner: the darkest thing on the page
    x1,y1=x0+310,y0+212
    lid=[(x0+22,y0-26),(x1-22,y0-28),(x1,y0),(x0,y0)]
    poly((x0,y0),(x1,y0-1),(x1,y1),(x0,y1),p=.62,w=2.3); poly(*lid,p=.5,w=1.9); hatch(mask(lid,False),.04,5,.3)
    poly((x0+12,y0+12),(x1-12,y0+11),(x1-12,y1-11),(x0+12,y1-10),p=.42,w=1.5,fill=False)
    g=[(x0+24,y0+24),(x1-24,y0+23),(x1-24,y0+122),(x0+24,y0+123)]; poly(*g,p=.5,w=1.7,fill=False)
    gm=mask(g,False); hatch(gm,.78,8,.36,1.5,2); hatch(gm,-.78,8,.36,1.5,2); hatch(gm&mask([(x0+200,y0+10),(x0+320,y0+10),(x0+320,y0+140),(x0+130,y0+140)],False),1.5,6,.26)
    dl=[(x0+84,y0+142),(x1-84,y0+141),(x1-84,y0+184),(x0+84,y0+185)]; poly(*dl,p=.48,w=1.6,fill=False)
    for k,x in enumerate(np.linspace(x0+96,x1-96,13)): st((x,y0+150),(x,y0+(168 if k%3==0 else 161)),p=.45,w=1.3,a=.2,twice=False)
    line((x0+92,y0+174),(x1-92,y0+173),.36); st((x0+168,y0+144),(x0+168,y0+183),p=.75,w=2.1,a=.2)
    for x in (x0+50,x1-50):
        c=(x,y0+163); st(*ring(*c,21),a=.3,w=2,p=.62); st(*ring(*c,13),a=.3,w=1.5,p=.42); hatch(mask(ring(*c,13,10,5.7)),.8,4,.34); st(c,(x+7,c[1]-13),p=.7,w=1.8,a=.1)
    hatch(mask([(x1-12,y0),(x1,y0),(x1,y1),(x1-12,y1)],False),1.3,4,.36); hatch(mask([(x0,y1-10),(x1,y1-10),(x1,y1),(x0,y1)],False),.03,4,.3)
    st((x1-34,y0-28),(x0+386,y0-260),p=.5,w=1.7); st(*ring(x0+387,y0-264,5,9),p=.5,w=1.4,a=.1)
def blur(a,b):
    r=int(3*b)+1; k=np.exp(-np.arange(-r,r+1)**2/(2*b*b)); k=(k/k.sum()).astype(np.float32)
    for ax in (0,1): p=np.pad(a,[(r,r) if i==ax else (0,0) for i in (0,1)],mode='edge'); a=sum(k[i]*(p[i:i+H] if ax==0 else p[:,i:i+W]) for i in range(2*r+1))
    return a
def noise(k,b):
    n=rng.normal(0,1,(H//k+2,W//k+2)).astype(np.float32); a=blur(np.asarray(Image.fromarray(n).resize((W,H),Image.BICUBIC)),b); return (a-a.mean())/a.std()
def finish(f,low=1385):                               # fades the drawing out at the edges (low: its lower edge) and puts it on the page
    global D
    yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
    bottom=low+22*np.sin(xx/170)+14*np.sin(xx/61+1)
    D*=np.clip((bottom-yy)/70,0,1)*np.clip((xx-62-10*np.sin(yy/90))/26,0,1)*np.clip((1545+9*np.sin(yy/75)-xx)/26,0,1)*np.clip((yy-62)/16,0,1)
    tooth=.62*noise(1,.8)+.38*noise(3,1)
    sm=blur(D,9)
    g=1-np.exp(-1.15*D); g=np.clip(g*(1+.36*tooth),0,.8)+np.clip(sm*.09,0,.13)
    paper=np.array([240,226,196],np.float32)*(1+.012*noise(180,20)+.007*noise(2,.7))[...,None]
    edge=np.minimum(np.minimum(xx,W-xx),np.minimum(yy,H-yy)); paper-=(np.exp(-edge/75)+.45*np.exp(-edge/16))[...,None]*np.array([20,30,44],np.float32)
    for _ in range(26):                                   # foxing
        x,y,r=rng.uniform(0,W),rng.uniform(0,H),rng.uniform(3,13); paper-=(np.exp(-((xx-x)**2+(yy-y)**2)/(r*r))*rng.uniform(.15,.5))[...,None]*np.array([26,44,58],np.float32)
    out=paper*(1-g[...,None])+np.array([66,63,64],np.float32)*g[...,None]
    Image.fromarray(np.clip(out,0,255).astype(np.uint8)).resize((1200,1350),Image.LANCZOS).save(f,quality=84)
