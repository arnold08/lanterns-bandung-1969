# Builds Act Three for all five storylines from act3a.py to act3e.py (B, C and D share act3shared.py) and the main path in ../story/.
#   python3 mkact3.py          writes act3proto.json for merge.js (not committed)
#   python3 mkact3.py --story  also writes the "Act Three branches" section into both story files
import re,json,runpy,sys
ALL={k:runpy.run_path(f'act3{k.lower()}.py')['ACT3'+k] for k in 'ABCDE'}; E=runpy.run_path('epi.py')['EPILOGUE_REFLECTIONS']
CFG={'en':dict(f='../story/lanterns-en.md',start='## Act Three: The Departure',end='## Branch points to develop later',eb='Scene {n} of 17 · {t}',ti='Scene {n}: {t}',epi='Epilogue',
      head='## Act Three branches',sub={'A':'### Storyline A: The sketchbook (Act Three)','B':'### Storyline B: The portrait (Act Three)','C':'### Storyline C: The bakery (Act Three)','D':'### Storyline D: The angklung (Act Three)','E':'### Storyline E: The apotek (Act Three)'},intro='Storyline A is the main path; here are its other presents and last words. Any option not shown here is as on the main path.',
      one='*As the main path: the paragraph beginning “{a}”.*',many='*As the main path, from “{a}” to the paragraph beginning “{b}”.*',chg='*As the main path, the paragraph beginning “{a}”, but {w}, “{o}” becomes:*'),
     'id':dict(f='../story/lampion-id.md',start='## Panah\n',end=None,eb='Adegan {n} dari 17 · {t}',ti='Adegan {n}: {t}',epi='Epilog',
      head='## Cabang Panah',sub={'A':'### Cerita A: Buku sketsa (Panah)','B':'### Cerita B: Potret (Panah)','C':'### Cerita C: Toko Kue (Panah)','D':'### Cerita D: Angklung (Panah)','E':'### Cerita E: Apotek (Panah)'},intro='Cerita A adalah jalur utama; di sini ada hadiah-hadiah dan kata-kata terakhir yang lain. Pilihan yang tidak ditulis di sini sama dengan jalur utama.',
      one='*Sama dengan jalur utama: paragraf yang dimulai dengan “{a}”.*',many='*Sama dengan jalur utama, dari “{a}” sampai paragraf yang dimulai dengan “{b}”.*',chg='*Sama dengan jalur utama, paragraf yang dimulai dengan “{a}”, tapi {w}, “{o}” menjadi:*')}
strip=lambda t:t.replace('*','').strip()
def chunk(paras,maxc=430):  # the same page size as mkproto2.py
    pages=[];cur=[]
    for p in paras:
        if cur and (sum(map(len,cur))+len(p)>maxc or len(cur)>=2): pages.append(cur);cur=[]
        cur.append(p)
    if cur: pages.append(cur)
    return pages
# Places where the game turns the page inside or between paragraphs, so the picture stays in view. The story files keep the paragraphs whole.
TURN=('In the daytime, Cici was','Di siang hari, Cici-lah','Aku pura-pura tidur. Kadang-kadang')
def turns(paras):
    parts=[[]]
    for p in paras:
        for piece in re.split('(?='+'|'.join(map(re.escape,TURN))+')',p):
            if not piece.strip(): continue
            if piece.startswith(TURN) and parts[-1]: parts.append([])
            parts[-1].append(piece.strip())
    return parts
def quote(p): return re.sub('[“”]','',' '.join(strip(p).split()[:6])).rstrip(',.;:')
# Koko goes to Ci Maggie's campus, not to ITB, if Alin told him to help build the country (the dinner in scene 11). The epilogue follows with a "swap".
KOKO={'en':(r'Koko was (?:already there|already at ITB|at ITB), in his third year of engineering\.','Koko was at Parahyangan, Cici’s old campus, in his third year of civil engineering.'),
      'id':(r'Koko sudah kuliah di (?:sana|ITB), tahun ketiga di jurusan teknik\.','Koko kuliah di Parahyangan, kampus Cici dulu, tahun ketiga di jurusan teknik sipil.')}
SCN={'swaps':{}}
for L,c in CFG.items():
    s=open(c['f'],encoding='utf-8').read()
    i=s.index(c['start']); own=s.find('\n'+c['head']+'\n'); j=min(x for x in (own,s.find('\n'+c['end']) if c['end'] else -1,len(s)) if x>0)
    main=[x.strip() for x in s[i:j].split('\n\n') if x.strip()]
    def find(first,after=0):
        h=[k for k,x in enumerate(main) if k>=after and x.startswith(first)]
        assert h,(L,first); return h[0]
    md=[c['head'],'',c['intro'],'']; out=[]
    for ST,A in ALL.items():
        md+=[c['sub'][ST],'']
        for i,sc in enumerate(A[L]):
            n,t=sc['n'],sc['t']; epi=n==18
            o={'eyebrow':(c['epi']+' · '+t) if epi else c['eb'].format(n=n,t=t),'title':(c['epi']+': '+t) if epi else c['ti'].format(n=n,t=t),'bg':sc['bg'],'pages':[]}
            full=md; md=[] if sc.get('md') is False else full
            md+=['#### '+(c['epi']+': '+t if epi else f'{n}. {t}'),'']
            for p in sc['parts']:
                ex={k:p[k] for k in ('when','bg') if p.get(k)}
                add=lambda ps:o['pages'].extend(dict({'kind':'text','paras':[strip(x) for x in g]},**ex) for part in turns(ps) for g in chunk(part))
                # essay: in the game Alin's sheet of lined paper shows part of the text, so the card has its own shorter words, after a first page in the classroom; the story files keep the paragraph whole
                game=lambda ps:o['pages'].extend(dict({'kind':'text','paras':[strip(x)]},**({'essay':j} if j else {}),**ex) for j,x in enumerate(p['essay'])) if p.get('essay') else add(ps)
                k=p['k']
                if k=='head': md+=['**'+p['t']+'**','']
                elif k=='text':
                    game(p['paras'])
                    if p['md']:
                        for x in p['paras']: md+=[x,'']
                elif k=='main':
                    a=find(p['first']); b=find(p['last'],a); ps=main[a:b+1]
                    assert not any(x.startswith(('**◆','- ','#')) for x in ps),(L,p['first'])
                    game(ps)
                    if not p.get('when') or p.get('cond'): x=c['one' if a==b else 'many'].format(a=quote(ps[0]),b=quote(ps[-1])); md+=[x[:-2]+' ('+p['cond']+').*' if p.get('cond') else x,'']
                elif k=='sub':
                    x=main[find(p['first'])]; assert x.count(p['old'])==1
                    add([x.replace(p['old'],p['new'])]); md+=[c['chg'].format(a=quote(x),o=p['old'],w=p['cond']),'','*'+p['new']+'*','']
                elif k=='choice':
                    o['pages'].append({'kind':'list','bp':p['bp'],'q':p['q'],'opts':[{'id':i,'key':key,'label':strip(l),'hint':'','main':False,'written':True,'echo':strip(e)} for key,(i,l,e) in zip('ABC',p['opts'])]})
                    md+=[] if p['md'] is None else [p['md'],'']+['- '+l for _,l,_ in p['opts']]+['']
                elif k=='game': o['pages'].append({'kind':p['kind'],**ex})  # a small game; not in the story files
                elif k=='letter':
                    o['pages']+=[{'kind':'letter','bg':'reply72','part':1},{'kind':'letter','bg':'path72'+ST.lower(),'part':2},{'kind':'film','bg':'farewell'}]  # the farewell film follows the letter on every storyline; not in the story files
                    md+=[p['md'].format(**E[L]['choices']['bp5']),'']
            md=full
            # A's scenes are the scene itself; the other storylines hang on them as "alt", with their own name and picture ("altInfo")
            if ST=='A': out.append(dict(o,only=['A'],alt={},altInfo={}))
            else: out[i]['only'].append(ST); out[i]['alt'][ST]=o.pop('pages'); out[i]['altInfo'][ST]=o
    fam=dict.fromkeys(x for v in [out[-1]['pages'],*out[-1]['alt'].values()] for pg in v for x in pg.get('paras',[]) if re.search(KOKO[L][0],x))
    assert len(fam)==5,(L,len(fam))
    SCN['swaps'][L]={'koko':{'country':{'swap':[[x,re.sub(KOKO[L][0],KOKO[L][1],x)] for x in fam]}}}
    SCN[L]=out
    if '--story' in sys.argv:
        text=re.sub(r'\n{3,}','\n\n','\n'.join(md)).strip()+'\n'
        e=s.find('\n'+c['end']) if c['end'] else len(s)
        if own<0: own=e
        s=s[:own].rstrip('\n')+'\n\n'+text+('\n'+s[e:].lstrip('\n') if c['end'] else '')
        open(c['f'],'w',encoding='utf-8').write(s)
json.dump(SCN,open('act3proto.json','w'),ensure_ascii=False,indent=1)
for L in CFG:
    for o in SCN[L]: print(L,o['title'],len(o['pages']),{k:len(v) for k,v in o['alt'].items()})
