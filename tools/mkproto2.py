import re,json,runpy
A=runpy.run_path('act2.py')['ACT2']
R='../'
def strip(t): return t.replace('*','').strip()
def scenes_md(path,start,end):
    s=open(path,encoding='utf-8').read(); s=s[s.index(start):s.index(end)]
    parts=re.split(r'\n### ',s)[1:]
    out=[]
    for p in parts:
        lines=p.split('\n'); title=lines[0].strip(); body='\n'.join(lines[1:])
        paras=[x.strip() for x in body.split('\n\n') if x.strip()]
        out.append((title,paras))
    return out
def chunk(paras,maxc=430):
    pages=[];cur=[]
    for p in paras:
        if cur and (sum(len(x) for x in cur)+len(p)>maxc or len(cur)>=2): pages.append(cur);cur=[]
        cur.append(p)
    if cur: pages.append(cur)
    return pages
def tp(pages,bg=None): return [{"kind":"text","paras":[strip(x) for x in pg],**({"bg":bg} if bg else {})} for pg in pages]
def rc(groups): return [c for g in groups for c in chunk(g)]
CH={
'en':{'bp3':{"kind":"list","q":"What from Pasar Baru stays in Alin’s mind?","opts":[
  {"id":"A","key":"A","label":"Her own drawing of Mang Ujang","hint":"Main path","main":True,"echo":"On the bemo home Alin looks at the drawing again. It really does look like him."},
  {"id":"B","key":"B","label":"A second parcel from Mang Ujang, for the bakery next to a photo studio","hint":"","main":False,"written":True,"echo":"The little parcel sits in Alin’s lap all the way home. Jalan Merdeka, next to the photo studio."},
  {"id":"C","key":"C","label":"A Rasa bakery van loading spices at the market gate","hint":"","main":False,"written":True,"echo":"Alin keeps thinking of the cream van with RASA on its side, being loaded with Mang Ujang’s spices."},
  {"id":"D","key":"D","label":"Children playing angklung outside a bamboo stall","hint":"","main":False,"written":True,"echo":"The sound of bamboo follows Alin home, from the stall where the children were playing angklung."},
  {"id":"E","key":"E","label":"The apotek next to the market, where a pharmacist is patiently explaining a prescription to an old woman","hint":"","main":False,"written":True,"echo":"Alin keeps thinking of the pharmacist, explaining it slowly, twice over."}]},
 'bp4':{"kind":"list","q":"Where does Alin spend the morning?","opts":[
  {"id":"hall","key":"A","label":"At school, hoping for the best","hint":"Main path","main":True,"echo":"Alin does up the other buckle and goes to school. Her arithmetic book is inside."},
  {"id":"home","key":"B","label":"At home, close to the radio, with a pretend stomach ache","hint":"","main":False,"echo":"Alin clutches her stomach, and Mama looks at the calendar."}]}},
'id':{'bp3':{"kind":"list","q":"Apa yang paling berkesan buatku dari Pasar Baru?","opts":[
  {"id":"A","key":"A","label":"Gambarku sendiri, gambar Mang Ujang","hint":"Jalur utama","main":True,"echo":"Di bemo aku memandangi gambar itu lagi. Ternyata memang mirip sekali."},
  {"id":"B","key":"B","label":"Bungkusan kedua dari Mang Ujang, untuk toko roti di sebelah studio foto","hint":"","main":False,"written":True,"echo":"Bungkusan kecil itu ada di pangkuanku sepanjang jalan pulang. Jalan Merdeka, sebelah studio foto."},
  {"id":"C","key":"C","label":"Mobil antaran toko kue Rasa yang sedang dimuati rempah di gerbang pasar","hint":"","main":False,"written":True,"echo":"Aku terus teringat mobil krem bertulisan RASA yang dimuati rempah-rempah Mang Ujang."},
  {"id":"D","key":"D","label":"Anak-anak bermain angklung di depan sebuah lapak bambu","hint":"","main":False,"written":True,"echo":"Bunyi bambu itu mengikutiku sampai ke rumah, dari lapak tempat anak-anak bermain angklung."},
  {"id":"E","key":"E","label":"Apotek di sebelah pasar, tempat seorang apoteker dengan sabar menjelaskan resep kepada seorang nenek","hint":"","main":False,"written":True,"echo":"Aku terus teringat apoteker itu, yang menjelaskan pelan-pelan, dua kali."}]},
 'bp4':{"kind":"list","q":"Di mana aku pagi itu?","opts":[
  {"id":"hall","key":"A","label":"Di sekolah, siapa tahu boleh dengar","hint":"Jalur utama","main":True,"echo":"Kukancingkan yang sebelah lagi, lalu aku berangkat ke sekolah. Buku berhitungku ada di dalamnya."},
  {"id":"home","key":"B","label":"Di rumah, dekat radio, pura-pura sakit perut","hint":"","main":False,"echo":"Aku memegangi perut, dan Mama melirik kalender."}]}}}
DONE={'braga','store','pasar','bike','veranda','hall','piggy'}
ALTBG={9:'street',10:'title'}  # storylines B-E keep the old picture until theirs is made
CODAPIC={'E':'e11','B':'b11','C':'c11','D':'d11'}  # scene 11 codas with their own picture
CODAHOME={'E':'e11home'}  # and another one when Alin stayed at home (a cotton dress, not the school blouse)
CODAFROM={'B':{'en':'At four o’clock she was in the darkroom','id':'Jam empat sore aku sudah di kamar gelap'}}  # picture starts at this page, not the coda's first
OPEN12={'B':'b12','C':'c12','D':'d12','E':'e12'}
WORK={'B':'Seni Abadi','C':'Rasa','E':'Sumber Waras'}  # where Alin goes at half past three on the stay-home branch
PIGGY={'en':'carrying his clay piggy bank','id':'membawa celengan tanahnya'}
ALTPIC={(9,'B'):'b9',(9,'C'):'c9',(9,'D'):'d9',(10,'D'):'d10',(10,'C'):'c10',(10,'B'):'b10',(9,'E'):'e9',(10,'E'):'e10'}  # storyline pictures that are in (no 'Picture to come' tag)  # Act 2 scenes whose own picture is in
# Papa says yes to the second job (scene 9, B, C and E): the scene 7 storeroom, darker because it is night, from this paragraph on
PAPA9=('That night she told Papa','That night Papa listened','That night she went to find Papa','Malam itu aku bilang kepada Papa','Malam itu Papa mendengarkan','Malam itu aku mencari Papa lagi')
def papa9(paras):
    k=next((i for i,x in enumerate(paras) if x.startswith(PAPA9)),None)
    return tp(chunk(paras)) if k is None else tp(chunk(paras[:k]))+[dict(p,bg='store2') for p in tp(chunk(paras[k:]))]
BGS={6:'braga',7:'store',8:'pasar',9:'bike',10:'veranda',11:'hall',12:'piggy'}
cfg={'en':(R+'story/lanterns-en.md','## Act Two: The Gift','## Act Two branches','Scene {n} of 17 · {t}','Scene {n}: {t}','Nobody was really leaving forever.','Every night, while Cici was up on the roof with her flowers'),
     'id':(R+'story/lampion-id.md','## Hadiah\n','## Cabang Hadiah','Adegan {n} dari 17 · {t}','Adegan {n}: {t}','Tidak ada yang benar-benar pergi untuk selamanya.','Setiap malam, selagi Cici di atap')}
def dinner(a,alt=False):  # the moon-night dinner in every version of scene 11: Koko and Alin's answer, Bun Bun's moon lady (two pages), then Ci Hwa and Alin's answer
    d=a['dinner']; t=lambda ps,**k:{"kind":"text","paras":[strip(x) for x in ps],"bg":"dinner",**k}
    ask=lambda bp,q,os:{"kind":"list","bp":bp,"bg":"dinner","q":q,"opts":[{"id":o[0],"key":k,"label":o[1],"hint":"","main":False,"written":True,"echo":o[2]} for k,o in zip('ABC',os)]}
    return [t([d['open_alt' if alt else 'open']]+d['koko'],one=1),ask('koko',d['koko_q'],d['koko_opts']),*[t(pg,one=1) for pg in d['lady']],t(d['hwa']),ask('hwa',d['q'],d['opts'])]
STAR={'en':'At dinner that night, Bun Bun','id':'Waktu makan malam, Bun Bun'}  # the main dinner opens here
def withdinner(paras,L,a):  # pages from the dinner on; the paragraphs after the talk go back to the scene's own picture
    k=[i for i,x in enumerate(paras) if x.startswith(STAR[L])][0]; end=[i for i,x in enumerate(paras) if x==a['dinner']['open']]
    m=end[0] if end else k+3; rest=[x for x in paras[m:] if not end]
    if end: n=[i for i,x in enumerate(paras) if x.startswith('- ')][-1]; rest=paras[n+1:]
    return k,[dict(p,bg='dinner') for p in tp(chunk(paras[k:m]))]+dinner(a)+tp(chunk(rest))
GATE='court'  # Yenny in the school courtyard (scene 11, school option)
def gate(a,S):  # three short pages, split before Yenny speaks, so the text fits a short window without scrolling
    g=a['gate']; k=g['open'].index(' “'); return [{"kind":"text","paras":[strip(x) for x in ps],"bg":GATE} for ps in ([g['open'][:k]],[g['open'][k:],g['ask']],[g['jobs'][S],g['end']])]
def withgate(paras,a):  # the main path's pages after the choice, with the courtyard on its own picture
    g=a['gate']; full=[g['open'],g['ask'],g['jobs']['A'],g['end']]; k=paras.index(full[0]); assert paras[k:k+4]==full
    return tp(chunk(paras[:k]))+gate(a,'A')+tp(chunk(paras[k+4:]))
# the drawing path: Alin's drawing (the hall, or the shop if she stayed at home) lies over the picture on the page where she makes it, which is a page of its own; in Indonesian also on the line after it, on another page
DRAWN={'en':('After school, in the back of Oma Lies’s sketchbook','Later, in the back of Oma Lies’s sketchbook'),'id':()}
FIRST={'en':None,'id':'Gambar itu adalah halaman pertama'}
def withsketch(pages,L,name='hall'):
    out=[]
    for p in pages:
        ps=p.get('paras',[])
        if L=='en':
            k=next((i for i,x in enumerate(ps) if x.startswith(DRAWN[L])),None)
            if k is None: out.append(p); continue
            for part,sk in ((ps[:k],0),([ps[k]],1),(ps[k+1:],0)):
                if part: out.append({**p,'paras':part,**({'sketch':name} if sk else {})})
            continue
        k=next((i for i,x in enumerate(ps) if x.startswith(FIRST[L])),None)
        if k is None: out.append(p); continue
        assert k==1 and len(ps)==2; out+=[{**p,'paras':[x],'sketch':name} for x in ps]
    return out
NEW={};BR={}
for L,(path,st,en,eb,ti,cut11,rejoin12) in cfg.items():
    a=A[L]; out=[]
    for title,paras in scenes_md(path,st,en):
        n=int(title.split('.')[0]); t=title.split('. ',1)[1]
        sc={"eyebrow":eb.format(n=n,t=t),"title":ti.format(n=n,t=t),"bg":BGS[n],"slot":None if BGS[n] in DONE else ti.format(n=n,t=t),"pages":[]}
        tail=[]
        if n==11:
            q=[z for x in paras for z in ([x] if not x.startswith('- ') else x.split('\n'))]
            k,tail=withdinner(q,L,a); paras=q[:k]
        before=[];after=[];choice=None
        i=0
        while i<len(paras):
            p=paras[i]
            if p.startswith('**◆'):
                choice='bp3' if n==8 else 'bp4'; i+=1
                while i<len(paras) and paras[i].startswith('- '): i+=1
                continue
            (after if choice else before).append(p); i+=1
        pages=tp(chunk(before))
        if choice: pages.append(CH[L][choice])
        pages+=withsketch(withgate(after,a),L) if n==11 else tp(chunk(after))
        sc['pages']=pages
        if n in (9,10):
            sc['alt']={}; sc['altInfo']={}
            for S in 'BCDE':
                tt,pg=a[f'{S}{n}']; sc['alt'][S]=[p for g in pg for p in papa9(g)] if n==9 else tp(rc(pg))
                t2=tt.split('. ',1)[1]; sc['altInfo'][S]={k:v.format(n=n,t=t2) for k,v in (('eyebrow',eb),('title',ti),('slot',ti))}
                if n in ALTBG: sc['altInfo'][S]['bg']=ALTBG[n]
                if (n,S) in ALTPIC: sc['altInfo'][S].update(bg=ALTPIC[(n,S)],slot=None)
        if n==11:
            # E: shared pages up to the cut sentence, then the apotek coda
            alt=[];done=False
            for pgo in pages:
                if done: break
                if pgo.get('kind')=='text' and any(cut11 in x for x in pgo['paras']):
                    idx=[j for j,x in enumerate(pgo['paras']) if cut11 in x][0]
                    alt.append({"kind":"text","paras":pgo['paras'][:idx+1]}); done=True
                else: alt.append(pgo)
            # Yenny in the courtyard comes before the coda; in B the photograph is taken in the hall first
            sc['alt']={}
            for S in 'BCDE': c=tp(rc(a[S+'11_coda'])); m=1 if S=='B' else 0; sc['alt'][S]=alt+c[:m]+gate(a,S)+c[m:]
            for S,k in CODAPIC.items():  # the coda gets its own picture from its first page on (or from CODAFROM)
                on=S not in CODAFROM
                for pgo in sc['alt'][S][len(alt):]:
                    on=on or any(CODAFROM[S][L] in x for x in pgo.get('paras',[]))
                    if on and pgo.get('bg')!=GATE: pgo['bg']=k
                if S=='D': next(x for x in sc['alt'][S] if x.get('bg')==k)['bg']='d11r'  # the page with the radio sits lower in the frame
            pages+=tail
            for v in sc['alt'].values(): v+=dinner(a,True)
        if n==12:
            j=[k for k,x in enumerate(after or before) if x.startswith(rejoin12[:20])]
            src=before; j=[k for k,x in enumerate(src) if x.startswith(rejoin12[:20])][0]
            sc['alt']={S:tp(rc(a[S+'12_open'][1]))+tp(chunk(src[j:])) for S in 'BCDE'}
            sc['altInfo']={S:{k:v.format(n=n,t=a[S+'12_open'][0].split('. ',1)[1]) for k,v in (('eyebrow',eb),('title',ti),('slot',ti))} for S in 'BCDE'}
            if BGS[n] in DONE:
                for S in 'BCDE': sc['altInfo'][S]['slot']=None  # every storyline reaches the piggy bank
            # a storyline's own scene 12 picture, until Bun Bun comes in with the piggy bank
            # (its title page shows it too)
            for S,k in dict(OPEN12,A='d12').items():  # the drawing path borrows the parade from D
                (sc if S=='A' else sc['altInfo'][S])['bg']=k; cur=k
                for pgo in (pages if S=='A' else sc['alt'][S]):
                    if any(PIGGY[L] in x for x in pgo.get('paras',[])): cur=BGS[n]
                    pgo['bg']=cur
        out.append(sc)
    NEW[L]=out
    hs=[x for g in a['home'] for x in g]; k,ht=withdinner(hs,L,a)
    yn=tp(a['home_yenny'],'visit')  # Yenny's visit has its own picture
    home=[[strip(x) for x in pg] for pg in rc(a['home'][:-1])+chunk(hs[sum(map(len,a['home'][:-1])):k])]+yn+[p if p.get('bg') or p.get('sketch') else p['paras'] for p in withsketch(ht,L,'shop')]
    hp=rc(a['home'][:-1])+[[a['home'][-1][0]]]
    # B to E: Mama notices Alin is well again in time to go out; in B the photograph is taken before the tea
    def homealt(S):
        c=rc(a[S+'11_coda']); tea=[[x.replace('{place}',WORK.get(S,'')) for x in a['home_tea']['D' if S=='D' else 'work']]]; n=1 if S=='B' else 0
        st=lambda pgs:[[strip(x) for x in pg] for pg in pgs]
        return st(hp[:-1]+c[:n]+[tea[0][:1]])+yn+tp([tea[0][1:]],'shoes')+(tp(c[:1],'d11r')+st(c[1:]) if S=='D' else st(c[n:]))  # half past three: Mama at the credit book, Alin tying her shoes
    alts={S:homealt(S) for S in 'BCDE'}
    # a storyline's coda keeps its own picture on the stay-home branch too: [first coda page, picture]
    coda={S:rc(a[S+'11_coda']) for S in CODAPIC}
    cbg={S:[len(hp)+len(yn)+1+next((j for j,pg in enumerate(coda[S]) if S not in CODAFROM or any(CODAFROM[S][L] in x for x in pg)),0),CODAHOME.get(S,k)] for S,k in CODAPIC.items()}
    for v in alts.values(): v+=dinner(a,True)
    BR[L]={'bp4':{'home':{'rejoin':'12','pages':home,'alt':alts,'bg':cbg}}}
json.dump({'scenes':NEW,'branches':BR,'epilogue':runpy.run_path('epi.py')['EPILOGUE_REFLECTIONS']},open('act2proto.json','w'),ensure_ascii=False,indent=1)
for L in NEW:
    for sc in NEW[L]: print(L,sc['title'],[p['kind'][0]+str(len(p.get('paras',p.get('opts',[])))) for p in sc['pages']],{k:len(v) for k,v in sc.get('alt',{}).items()})
