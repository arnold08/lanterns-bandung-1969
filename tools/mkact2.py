import runpy,re
A=runpy.run_path('act2.py')['ACT2']
L='../story/'
def pages_md(pages):
    out=[]
    for i,pg in enumerate(pages):
        if i: out+=['* * *','']
        for p in pg: out+=[p,'']
    return out
# ---------- EN ----------
f=L+'lanterns-en.md'; s=open(f,encoding='utf-8').read(); e=A['en']
old1="On Monday morning, the twenty-first of July, Suster Fransiska wheeled a radio into the school hall on a trolley. The whole school sat on the floor in rows, girls in white blouses, sisters along the walls."
choice_en="**◆ Branch point 4: Where does Alin hear the moon landing?**\n\n- **In the school hall at Santa Angela**\n- At home, pretending to be sick, around the shop radio with half the street"
assert s.count(old1)==1
s=s.replace(old1, e['moon_setup']+"\n\n"+choice_en+"\n\n"+e['moon_hall_lead'])
draw="That afternoon, in the back of Oma Lies’s sketchbook, she drew the hall: rows of girls, the radio on its trolley, Suster Fransiska with her hands pressed together. Under it she wrote: *21 Juli 1969. Cici, this is where I was when they walked on the moon.*\n\n"
assert s.count(draw)==1; s=s.replace(draw,'')
dinner="At dinner that night, Bun Bun wanted to know whether Indonesia would ever have its own thing up in space."
s=s.replace(dinner, draw.replace("That afternoon","After school")+dinner,1)
endchoice="\n\n**◆ Branch point 4: Where does Alin hear the moon landing?**\n\n- **In the school hall at Santa Angela (main path)**\n- At home, pretending to be sick, around the shop radio with half the street"
assert s.count(endchoice)==1; s=s.replace(endchoice,'')
out=['## Act Two branches','','Branch point 4 now comes at the start of scene 11. Picking an option off the main path replaces the rest of that scene. Storyline E leaves the main path at branch point 3 and has its own Act Two scenes.','',
 '### Branch point 4: At home for the moon landing','','*At home, pretending to be sick, around the shop radio with half the street*','']
out+=pages_md(e['home'])+['Rejoins at *12. Bun Bun’s piggy bank*.','',
 '### Storyline E: The apotek (Act Two)','','*The apotek next to the market, where a pharmacist is patiently explaining a prescription to an old woman*','',
 'Scene 8 is shared. Scenes 9 and 10 replace Koko’s bicycle and Oma Lies, who appears later in this storyline.','']
for k in ['E9','E10']:
    t,pg=e[k]; out+=['#### '+t,'']+pages_md(pg)
out+=['#### 11. The moon','','As the main path, including branch point 4 (school hall or home), up to “Nobody was really leaving forever.” The rest of the scene becomes:','']+pages_md(e['E11_coda'])
t,pg=e['E12_open']; out+=['#### '+t,'']+pages_md(pg)+['Then as the main path, from “She wrote every delivery in the book, as Papa had said” to the end of scene 12.','']
anchor='\n## Act Three: The Departure\n'; assert s.count(anchor)==1
s=s.replace(anchor,'\n'+'\n'.join(out)+anchor)
s=s.replace('| 4 | 11. The moon | School hall (main); at home around the shop radio | 12 |','| 4 | Start of 11. The moon | School hall (main); at home around the shop radio (written, see Act Two branches) | 12 |')
s=s.replace('### Storyline E: The apotek\n','### Storyline E: The apotek\n\nAct Two is written: see Act Two branches.\n',1)
open(f,'w',encoding='utf-8').write(s)
# ---------- ID ----------
f=L+'lampion-id.md'; s=open(f,encoding='utf-8').read(); d=A['id']
old1="Senin pagi, tanggal dua puluh satu Juli, Suster Fransiska mendorong sebuah radio di atas troli ke aula sekolah. Seluruh murid duduk di lantai, berbaris rapi dalam blus putih, dan para suster berdiri di sepanjang dinding seperti tiang-tiang penyangga."
choice_id="**◆ Pilihan 4: Di mana Alin mendengar pendaratan di bulan?**\n\n- **Di aula sekolah Santa Angela**\n- Di rumah, pura-pura sakit, berkerumun di depan radio toko bersama separuh tetangga"
assert s.count(old1)==1
s=s.replace(old1, d['moon_setup']+"\n\n"+choice_id+"\n\n"+d['moon_hall_lead'])
endchoice="\n\n**◆ Pilihan 4: Di mana Alin mendengar pendaratan di bulan?**\n\n- **Di aula sekolah Santa Angela (jalur utama)**\n- Di rumah, pura-pura sakit, berkerumun di depan radio toko bersama separuh tetangga"
assert s.count(endchoice)==1; s=s.replace(endchoice,'')
out=['## Cabang Hadiah','','Pilihan 4 sekarang ada di awal adegan 11. Pilihan di luar jalur utama menggantikan sisa adegannya. Alur E berpisah dari jalur utama di Pilihan 3 dan punya adegan-adegan Hadiah sendiri.','',
 '### Pilihan 4: Di rumah waktu pendaratan di bulan','','*Di rumah, pura-pura sakit, berkerumun di depan radio toko bersama separuh tetangga*','']
out+=pages_md(d['home'])+['Kembali ke *12. Celengan Bun Bun*.','',
 '### Alur E: Apotek (Hadiah)','','*Apotek di sebelah pasar, tempat seorang apoteker dengan sabar menjelaskan resep kepada seorang nenek*','',
 'Adegan 8 sama. Adegan 9 dan 10 menggantikan Sepeda Koko dan Oma Lies, yang muncul belakangan di alur ini.','']
for k in ['E9','E10']:
    t,pg=d[k]; out+=['#### '+t,'']+pages_md(pg)
out+=['#### 11. Bulan','','Sama dengan jalur utama, termasuk Pilihan 4 (aula sekolah atau di rumah), sampai “Tidak ada yang benar-benar pergi untuk selamanya.” Sisa adegannya menjadi:','']+pages_md(d['E11_coda'])
t,pg=d['E12_open']; out+=['#### '+t,'']+pages_md(pg)+['Lalu sama dengan jalur utama, dari “Kucatat setiap antaran di buku, seperti pesan Papa” sampai akhir adegan 12.','']
anchor='\n## Panah\n'; assert s.count(anchor)==1
s=s.replace(anchor,'\n'+'\n'.join(out)+anchor)
open(f,'w',encoding='utf-8').write(s)
print('done')
