exec(open('epi.py').read())
L={"en":{"bemo":"Bemo","becak":"Becak","walk":"Walk with Yenny","o0":"Said congratulations","o1":"Asked too loudly","o2":"Left for the roof","A":"Her drawing (Storyline A)","B":"Photo studio (Storyline B)","C":"Rasa (Storyline C)","D":"Angklung (Storyline D)","E":"Apotek (Storyline E)","hall":"School hall","home":"At home","sketchbook":"Sketchbook","diary":"Tulip diary","hug":"Money to Mama","write":"“Write first”","canals":"The canals","run":"Ran alongside the train"},
"id":{"bemo":"Bemo","becak":"Becak","walk":"Jalan kaki bersama Yenny","o0":"Mengucapkan selamat","o1":"Bertanya terlalu keras","o2":"Naik ke atap","A":"Gambarnya sendiri (Cerita A)","B":"Studio foto (Cerita B)","C":"Rasa (Cerita C)","D":"Angklung (Cerita D)","E":"Apotek (Cerita E)","hall":"Aula sekolah","home":"Di rumah","sketchbook":"Buku sketsa","diary":"Buku harian tulip","hug":"Uang untuk Mama","write":"“Tulis surat duluan”","canals":"Kanal","run":"Berlari di samping kereta"}}
H={"en":("**◆ Her letter goes on with one passage for each choice the reader made:**","Choice {n}: {t}","After those lines, the letter ends:"),
   "id":("**◆ Suratku berlanjut dengan satu bagian untuk setiap pilihan yang dibuat pembaca:**","Pilihan {n}: {t}","Sesudah itu, suratku kututup:")}
import sys
def md(lang):
  d=EPILOGUE_REFLECTIONS[lang]; h=H[lang]; out=[d["intro"],"*"+d["open"]+"*",h[0]]
  for i,(k,v) in enumerate(d["choices"].items(),1):
    out.append("*"+h[1].format(n=i,t=v["title"])+"*")
    out.append("\n".join(f"- {L[lang][o]}: *{t}*" for o,t in v.items() if o!="title"))
  out+= [h[2],"*"+d["close"]+"*"]
  return "\n\n".join(out)
if __name__=="__main__":
  open('epi-en.md','w').write(md('en')); open('epi-id.md','w').write(md('id'))
