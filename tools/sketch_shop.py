# Draws the pencil sketch Alin makes in scene 11 when she stayed at home: the shop on moon-landing morning, seen from the stairs. For the sheet in
# ../prototype/index.html: python3 sketch_shop.py ../prototype/img/scene11-sketch-shop.jpg
# What she picks out is the folding doors, pushed back like a concertina, and the radio on the counter, where all the lines meet. The rest is only placed.
import sys, numpy as np
from pencil import *
VP=(805,800)
near=lambda x,y,k:(VP[0]+(x-VP[0])*k,VP[1]+(y-VP[1])*k)
# setting out
line((70,250),(1530,246),.1); line((474,70),(478,1000),.09); line((1126,70),(1122,1000),.09); line((90,VP[1]+4),(1500,VP[1]-2),.07)
for x,y in ((478,250),(1122,250)): line(near(x,y,.35),near(x,y,1.85),.12)
line((800,72),(803,560),.08)
# the opening: posts, lintel, a row of small lights above
for o,p in ((0,.5),(-14,.36)): st((478+o,920),(478+o,250+o),p=p); st((1122-o,250+o),(1122-o,920),p=p); st((478+o,250+o),(1122-o,250+o),p=p)
poly((464,112),(1136,110),(1136,224),(464,226),p=.45,w=1.8,fill=False)
for k in range(5):
    x=478+k*130; poly((x,124),(x+118,124),(x+118,213),(x,213),p=.36,w=1.5,fill=False)
    if k in (1,4): hatch(mask([(x,124),(x+118,124),(x+118,213),(x,213)],False),2.3,10,.13)
# the doors: narrow leaves folded on one another at each side
def leaf(xa,ka,xb,kb,shade):
    P=lambda u,v:(xa+(xb-xa)*u,VP[1]+(252+660*v-VP[1])*(ka+(kb-ka)*u))
    poly(P(0,0),P(1,0),P(1,1),P(0,1),p=.5,w=1.9)
    for lo,hi in ((.05,.36),(.41,.72),(.77,.97)):
        q=[P(.2,lo),P(.8,lo),P(.8,hi),P(.2,hi)]; poly(*q,p=.38,w=1.4,fill=False); st(P(.3,lo+.02),P(.3,hi-.02),p=.26,w=1.2,twice=False); st(P(.3,lo+.02),P(.7,lo+.02),p=.26,w=1.2,twice=False)
    if shade: hatch(mask([P(0,0),P(1,0),P(1,1),P(0,1)],False),1.25,10,.2)
    for v in (.1,.5,.88): st(P(1,v),P(1,v+.035),p=.6,w=2.8,a=.2)
for e,x in ((-1,464),(1,1136)):
    leaf(x+e*138,1.0,x+e*204,1.15,False); leaf(x+e*138,1.0,x+e*70,1.15,True); leaf(x,1.0,x+e*70,1.15,False)
# through them: the street, his becak, the light coming in
line((492,716),(1108,712),.2); st((1010,300),(1108,350),p=.18,w=1.3,twice=False); st((1010,300),(1010,470),p=.14,w=1.3,twice=False)
loose((968,606),(972,548),(946,498),(890,486),(846,512),(836,540),p=.25); loose((846,512),(900,520),(970,560),p=.18); loose((836,626),(872,632),(960,630),(970,606),p=.25); loose((836,626),(828,596),(848,588),p=.22)
for x,y,r in ((884,680,38),(1058,676,44)):
    st(*ring(x,y,r,13),p=.24,w=1.5,a=1.4)
    for t in np.linspace(.2,2.8,5): st((x+.9*r*np.cos(t),y+.9*r*np.sin(t)),(x-.9*r*np.cos(t),y-.9*r*np.sin(t)),p=.1,w=1.1,twice=False)
loose((960,632),(1010,664),(1058,676),p=.24); loose((1058,676),(1034,612),(1030,588),p=.24); st((1008,588),(1050,584),p=.32,w=2); loose((966,570),(992,562),(1000,574),p=.22)
# ------- the people, only placed
def head(x,y,r,tilt=0,p=.26):
    q=[(x+r*.8*np.cos(t)+tilt*r*np.sin(t)*.3,y+r*np.sin(t)) for t in np.linspace(-.3,6.3,14)]; rub(mask(q[:-1])); loose(*q,p=p,w=1.6)
def strokes(a,b,n,p=.2):                              # hair, or shade: n quick lines between two edges
    for t in np.linspace(0,1,n):
        t=np.clip(t+rng.normal(0,.04),0,1); f=lambda q:(np.interp(t,np.linspace(0,1,len(q)),[c[0] for c in q]),np.interp(t,np.linspace(0,1,len(q)),[c[1] for c in q]))
        (x,y),(u,v)=f(a),f(b); st((x,y),((x+u)/2+rng.normal(0,2),(y+v)/2),(u,v),p=p*rng.uniform(.7,1.2),w=1.5,twice=False,a=1.2)
# the becak driver in the doorway, his hat in his hands
rub(mask([(520,560),(650,560),(664,760),(650,930),(520,930),(506,760)],False))
head(585,508,38); strokes([(556,498),(566,474),(586,468),(606,475),(616,500)],[(558,512),(568,492),(586,488),(604,492),(613,512)],11)
loose((573,544),(570,560),(528,578),(508,640),(516,716),(556,722)); loose((598,544),(601,560),(642,576),(662,640),(655,714),(616,722))
loose((528,640),(530,780),(536,930),p=.18); loose((643,640),(640,740),p=.18)
hat=ring(586,704,66,14); hat=[(586+(x-586),704+(y-704)*.8-(x-586)*.12) for x,y in hat]; rub(mask(hat[:-1])); st(*hat,p=.42,w=1.7)
st(*ring(584,700,11,9),p=.32,w=1.4,a=.6)
for t in np.linspace(0,2*np.pi,15)[:-1]: st((584+15*np.cos(t),700+13*np.sin(t)),(586+58*np.cos(t),704+47*np.sin(t)-7*np.cos(t)),p=.18,w=1.2,twice=False)
for x in (522,650): loose((x-6,696),(x+6,704),(x+5,718),(x-5,722),p=.24)
# Bu Imas, her youngest on her hip
rub(mask([(150,770),(330,770),(400,860),(400,1000),(110,1000),(120,860)],False))
head(236,690,48,.1); st(*ring(186,684,20,10),p=.28,w=1.6,a=1.4)
strokes([(196,690),(204,652),(236,640),(268,652),(280,684)],[(190,690),(192,680),(196,676),(200,676),(204,672)],13)
loose((220,738),(216,758),(164,782),(136,860),(130,985)); loose((254,738),(260,760),(296,776),(318,806),p=.24); loose((222,762),(240,800),(262,762),p=.2)
rub(mask([(300,770),(386,770),(410,860),(380,930),(290,920)]))
head(344,772,32,-.1); strokes([(322,762),(332,744),(346,740),(362,748)],[(324,770),(334,756),(346,752),(360,760)],6)
loose((324,800),(302,836),(306,900),(350,926),(392,900),(394,842),(366,802),p=.24); loose((318,830),(280,846),p=.2); loose((158,850),(200,922),(300,934),(360,922),p=.26); loose((372,905),(392,950),(384,972),p=.2)
# Papa, leaning in to listen
rub(mask([(1150,790),(1290,800),(1450,900),(1480,1000),(1100,1000),(1120,880)],False))
head(1168,752,50,-.2,.3); strokes([(1140,722),(1160,700),(1190,706),(1214,732),(1216,764)],[(1148,734),(1166,722),(1186,728),(1198,748),(1202,774)],13,.24)
for x in (1146,1179): st(*ring(x,752,13,10),p=.4,w=1.5,a=.4)
st((1159,751),(1166,751),p=.4,w=1.4,twice=False); st((1192,751),(1210,756),p=.34,w=1.3,twice=False)
loose((1196,794),(1216,806),(1310,812),(1410,868),(1462,985),p=.28); loose((1152,800),(1160,826),(1200,836),(1222,808),p=.24)
loose((1240,850),(1218,930),(1190,968),(1100,962),(1032,952),p=.28); loose((1160,840),(1148,900),(1100,926),(1036,934),p=.26); loose((1036,934),(1012,938),(1008,950),(1032,952),p=.28); loose((1330,860),(1350,985),p=.16)
# three of the neighbours' children, at the edge of the counter
for x,y,r in ((456,872,26),(1496,905,27)): rub(mask([(x-40,y-10),(x+40,y-10),(x+44,y+110),(x-44,y+110)],False)); head(x,y,r,0,.18); strokes([(x-r*.7,y-4),(x-r*.4,y-r*.9),(x+r*.4,y-r*.9),(x+r*.7,y-4)],[(x-r*.6,y),(x-r*.3,y-r*.5),(x+r*.3,y-r*.5),(x+r*.6,y)],8,.15); loose((x-r*.4,y+r),(x-r*1.4,y+r*1.7),(x-r*1.6,y+r*3),p=.16); loose((x+r*.4,y+r),(x+r*1.4,y+r*1.7),(x+r*1.6,y+r*3),p=.16)
# ------- the counter, the buckets, the radio
top=[(120,966),(1490,962),(1540,1046),(66,1052)]; rub(mask(top,False)); rub(mask([(66,1052),(1540,1046),(1540,1400),(66,1400)],False))
st((120,966),(1490,962),p=.34); st((66,1052),(1540,1046),p=.5,w=1.9); st((66,1072),(1540,1066),p=.36)
for x in (330,640,980,1290): line(near(x,1072,1),near(x,1072,1.5),.14)
# the stairs she sat on, running down out of the page
st((250,1180),(196,1330),p=.22,w=1.7); st((1330,1176),(1392,1330),p=.22,w=1.7); st((226,1180),(168,1330),p=.14,w=1.4); st((1354,1176),(1420,1330),p=.14,w=1.4)
for y,a,b in ((1196,246,1336),(1236,232,1352),(1286,214,1372)): line((a,y),(b,y-3),.2); line((a+30,y+11),(b-420,y+9),.1)
line((150,1004),(640,1001),.12); line((1010,1000),(1430,998),.12)
def bucket(x,y,w,h,p=.3):
    rub(mask([(x-w,y),(x+w,y),(x+w*.8,y+h),(x-w*.8,y+h)],False)); rub(mask([(x+w*np.cos(t),y+w*.26*np.sin(t)) for t in np.linspace(0,5.8,11)]))
    st(*[(x+w*np.cos(t),y+w*.26*np.sin(t)) for t in np.linspace(0,6.6,14)],p=p,a=1.2); st((x-w,y+2),(x-w*.8,y+h),p=p); st((x+w,y+2),(x+w*.8,y+h),p=p); st((x-w*.8,y+h),(x,y+h+w*.2),(x+w*.8,y+h),p=p)
    st((x-w*.8,y-1),(x-w*.2,y-w*.32),(x+w*.3,y-w*.3),(x+w*.8,y),p=p*.8,w=1.4)
    for _ in range(9): u,v=x+rng.uniform(-.55,.6)*w,y+rng.uniform(-.14,.14)*w; st((u,v),(u+5,v+2),p=p*.8,w=1.6,twice=False,a=.2)
bucket(560,966,62,82); bucket(428,984,60,80,.24)
hatch(mask([(660,1012),(1010,1008),(1100,1034),(700,1040)],False),.04,6,.26)
radio(650,798)
finish(sys.argv[1],1325)
