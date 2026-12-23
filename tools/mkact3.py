# Builds Act Three for Storyline E from act3e.py and the main path in ../story/.
#   python3 mkact3.py          writes act3proto.json for merge.js (not committed)
#   python3 mkact3.py --story  also writes the "Act Three branches" section into both story files
import re,json,runpy,sys
A=runpy.run_path('act3e.py')['ACT3E']; E=runpy.run_path('epi.py')['EPILOGUE_REFLECTIONS']
CFG={'en':dict(f='../story/lanterns-en.md',start='## Act Three: The Departure',end='## Branch points to develop later',eb='Scene {n} of 17 · {t}',ti='Scene {n}: {t}',epi='Epilogue',
      head='## Act Three branches',sub='### Storyline E: The apotek (Act Three)',intro='Storylines B to D still need their Act Three. Any option not shown here is as on the main path.',
      one='*As the main path: the paragraph beginning “{a}”.*',many='*As the main path, from “{a}” to the paragraph beginning “{b}”.*',chg='*As the main path, the paragraph beginning “{a}”, but if she filled the tin, “{o}” becomes:*'),
     'id':dict(f='../story/lampion-id.md',start='## Panah\n',end=None,eb='Adegan {n} dari 17 · {t}',ti='Adegan {n}: {t}',epi='Epilog',
      head='## Cabang Panah',sub='### Cerita E: Apotek (Panah)',intro='Cerita B sampai D belum punya bagian Panah. Pilihan yang tidak ditulis di sini sama dengan jalur utama.',
      one='*Sama dengan jalur utama: paragraf yang dimulai dengan “{a}”.*',many='*Sama dengan jalur utama, dari “{a}” sampai paragraf yang dimulai dengan “{b}”.*',chg='*Sama dengan jalur utama, paragraf yang dimulai dengan “{a}”, tapi kalau aku mengisi kaleng, “{o}” menjadi:*')}
strip=lambda t:t.replace('*','').strip()
def chunk(paras,maxc=430):  # the same page size as mkproto2.py
    pages=[];cur=[]
    for p in paras:
        if cur and (sum(map(len,cur))+len(p)>maxc or len(cur)>=2): pages.append(cur);cur=[]
        cur.append(p)
    if cur: pages.append(cur)
    return pages
def quote(p): return re.sub('[“”]','',' '.join(strip(p).split()[:6])).rstrip(',.;:')
SCN={}
for L,c in CFG.items():
    s=open(c['f'],encoding='utf-8').read()
    i=s.index(c['start']); own=s.find('\n'+c['head']+'\n'); j=min(x for x in (own,s.find('\n'+c['end']) if c['end'] else -1,len(s)) if x>0)
    main=[x.strip() for x in s[i:j].split('\n\n') if x.strip()]
    def find(first,after=0):
        h=[k for k,x in enumerate(main) if k>=after and x.startswith(first)]
        assert h,(L,first); return h[0]
    out=[];md=[c['head'],'',c['intro'],'',c['sub'],'']
    for sc in A[L]:
        n,t=sc['n'],sc['t']; epi=n==18
        o={'eyebrow':(c['epi']+' · '+t) if epi else c['eb'].format(n=n,t=t),'title':(c['epi']+': '+t) if epi else c['ti'].format(n=n,t=t),'bg':sc['bg'],'slot':c['ti'].format(n=n,t=t) if n==15 else None,'only':['E'],'pages':[]}
        md+=['#### '+(c['epi']+': '+t if epi else f'{n}. {t}'),'']
        for p in sc['parts']:
            ex={k:p[k] for k in ('when','bg') if p.get(k)}
            add=lambda ps:o['pages'].extend(dict({'kind':'text','paras':[strip(x) for x in g]},**ex) for g in chunk(ps))
            k=p['k']
            if k=='head': md+=['**'+p['t']+'**','']
            elif k=='text':
                # essay: in the game Alin's sheet of lined paper shows part of the text, so the card has its own shorter words, after a first page in the classroom; the story files keep the paragraph whole
                if p.get('essay'): o['pages']+=[dict({'kind':'text','paras':[strip(x)]},**({'essay':i} if i else {}),**ex) for i,x in enumerate(p['essay'])]
                else: add(p['paras'])
                for x in p['paras']: md+=[x,'']
            elif k=='main':
                a=find(p['first']); b=find(p['last'],a); ps=main[a:b+1]
                assert not any(x.startswith(('**◆','- ','#')) for x in ps),(L,p['first'])
                add(ps)
                if not p.get('when'): md+=[c['one' if a==b else 'many'].format(a=quote(ps[0]),b=quote(ps[-1])),'']
            elif k=='sub':
                x=main[find(p['first'])]; assert x.count(p['old'])==1
                add([x.replace(p['old'],p['new'])]); md+=[c['chg'].format(a=quote(x),o=p['old']),'','*'+p['new']+'*','']
            elif k=='choice':
                o['pages'].append({'kind':'list','bp':p['bp'],'q':p['q'],'opts':[{'id':i,'key':key,'label':l,'hint':'','main':False,'written':True,'echo':e} for key,(i,l,e) in zip('ABC',p['opts'])]})
                md+=[p['md'],'']+['- '+l for _,l,_ in p['opts']]+['']
            elif k=='letter':
                o['pages'].append({'kind':'letter','bg':'night'}); md+=[p['md'].format(**E[L]['choices']['bp5']),'']
        out.append(o)
    SCN[L]=out
    if '--story' in sys.argv:
        text=re.sub(r'\n{3,}','\n\n','\n'.join(md)).strip()+'\n'
        e=s.find('\n'+c['end']) if c['end'] else len(s)
        if own<0: own=e
        s=s[:own].rstrip('\n')+'\n\n'+text+('\n'+s[e:].lstrip('\n') if c['end'] else '')
        open(c['f'],'w',encoding='utf-8').write(s)
json.dump(SCN,open('act3proto.json','w'),ensure_ascii=False,indent=1)
for L in SCN:
    for o in SCN[L]: print(L,o['title'],len(o['pages']))
