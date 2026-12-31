import runpy,json,subprocess
B=runpy.run_path('branches.py')['ACT1_BRANCHES']
opts={}
for L in ['en','id']:
    s=open(f'../reader/content-{L}.js',encoding='utf-8').read()
    d=json.loads(s[s.index('{'):s.rindex('}')+1])
    def walk(x):
        if isinstance(x,list): [walk(i) for i in x]
        elif isinstance(x,dict):
            if 'branch' in x: opts[(L,x['id'])]=x
            [walk(v) for v in x.values()]
    walk(d)
T={'en':dict(h='## Act One branches',intro='The off-path choices in Act One. Each replaces the rest of its scene, then the story rejoins the main path.',
   bp1='After *2. The way to school*',bp2='After *4. Seven at the table*',rej='Rejoins at',sw='In scene 5, Cici’s first whisper becomes:',
   names={'becak':'A becak','walk':'Walk with Yenny','o1':'Asking too loudly','o2':'The roof'},sc={'Scene 3':'3. Santa Angela','Scene 5':'5. The biscuit tin'}),
   'id':dict(h='## Cabang Bab I',intro='Pilihan di luar jalur utama di Bab I. Masing-masing menggantikan sisa adegannya, lalu cerita kembali ke jalur utama.',
   bp1='Sesudah *2. Sekolah*',bp2='Sesudah *4. Makan Malam*',rej='Kembali ke',sw='Di adegan 5, bisikan pertama Cici menjadi:',
   names={'becak':'Becak','walk':'Jalan kaki bersama Yenny','o1':'Bertanya terlalu keras','o2':'Atap'},sc={'Adegan 3':'3. Santa Angela','Adegan 5':'5. Kaleng Biskuit'})}
for L in ['en','id']:
    t=T[L]; out=[t['h'],'',t['intro'],'']
    for bp in ['bp1','bp2']:
        for k,v in B[L][bp].items():
            if k=='o0': continue  # main path: its page is in scene 4 itself
            o=opts[(L,k)]
            out+=[f"### {t[bp]}: {t['names'][k]}",'',f"*{o['label']}*",'',o['echo'],'']
            for i,pg in enumerate(v['pages']):
                if i: out+=['* * *','']
                for p in pg: out+=[p,'']
            out+=[f"{t['rej']} *{t['sc'][v['rejoin']]}*."+('' if 'swap' not in v else f" {t['sw']} {v['swap'][1]}"),'']
    open(f'br-{L}.md','w',encoding='utf-8').write('\n'.join(out))
