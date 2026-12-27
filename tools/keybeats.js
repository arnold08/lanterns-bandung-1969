// Puts the key-beat pictures (scenes 6, 8, 12, 13, 16 and 17) on their pages, in both languages and on all five storylines.
// Pages are found by their words, so it also works after a rebuild; running it twice changes nothing.
//   node keybeats.js <game folder>/content.js      (merge.js runs it at the end)
const fs=require('fs'),vm=require('vm');
module.exports=function(STORY){
  const W={en:{flag:'In the middle of August the whole city',pawai:'Afterwards the school processions marched',wayang:'Then the gamelan started up',window:'On the walk back, Alin stopped',draw:'On the bemo home she took a pencil',nights:'Every night, while Cici was up on the roof',laundry:'The next evening, folding laundry together',cry:'She cried quietly all the way home on the bemo',
      mouth:/her hand over her mouth/,packets:'Then she found the packets',pen:'Inside, on a square of cotton wool',hug:/^(After that )?Alin couldn’t say anything/,gone:'Now she stepped back until she had them all',track:'Mama watched the empty track',shop:'At the bottom of the page she drew the shop'},
    id:{flag:'Pertengahan Agustus',pawai:'Sesudah itu barisan',wayang:'Lalu gamelan mulai berbunyi',window:'Dalam perjalanan pulang, aku berhenti',draw:'Di bemo pulang, aku mengambil pensil',nights:'Setiap malam, selagi Cici di atap',laundry:'Malam berikutnya, sambil melipat cucian',cry:'Sepanjang jalan pulang di bemo aku menangis',
      mouth:/menutup mulut dengan tangannya/,packets:'Lalu ia menemukan bungkus-bungkus',pen:'Di dalamnya, di atas segumpal kapas',hug:/^(Aku tidak bisa berkata apa-apa\.|Sesudah itu aku tidak bisa berkata)/,gone:'Sekarang aku mundur beberapa langkah',track:'Lama Mama memandangi rel',shop:'Di bagian bawah kertas kugambar toko'}};
  const hit=(p,w)=>w instanceof RegExp?w.test(p):p.startsWith(w);
  // the page that begins with these words, turning the page there first if the words come later on a page
  const start=(pages,w)=>{for(let i=0;i<pages.length;i++){const pg=pages[i];if(pg.kind!=='text')continue;const j=pg.paras.findIndex(p=>hit(p,w));if(j<0)continue;
    if(j){pages.splice(i,1,{...pg,paras:pg.paras.slice(0,j)},{...pg,paras:pg.paras.slice(j)});return i+1}return i}throw new Error('not found: '+w)};
  const set=(pages,a,b,k)=>{for(let i=a;i<b;i++)pages[i].bg=k};
  for(const L in W){const w=W[L],sc=STORY[L].scenes,each=(n,f)=>[['A',sc[n].pages],...Object.entries(sc[n].alt||{})].forEach(([st,p])=>f(p,st));
    sc[5].bg='bragawalk';each(5,p=>set(p,start(p,w.window),p.length,'braga')); // the street first; the pen only from the shop window
    each(7,p=>{ // turn the page inside the paragraph at the bemo
      p.forEach((pg,i)=>{if(pg.kind!=='text')return;const j=pg.paras.findIndex(x=>x.indexOf(w.draw)>0);if(j<0)return;const x=pg.paras[j],c=x.indexOf(w.draw);
        p.splice(i,1,{...pg,paras:[...pg.paras.slice(0,j),x.slice(0,c).trim()]},{...pg,paras:[x.slice(c),...pg.paras.slice(j+1)]})});
      const a=start(p,w.draw);set(p,a,p.findIndex(x=>x.opts),'drawing')});
    sc[11].bg='river';each(11,(p,st)=>{const f=start(p,w.flag);if(st==='A')set(p,0,f,'river');set(p,f,start(p,w.pawai),'flag')}); // the drawing path opens on the deliveries by the river; then the flag-raising, before the procession
    each(11,p=>{const y=start(p,w.wayang);start(p,w.nights);const b=start(p,w.laundry);set(p,y,y+1,'wayang');set(p,y+(p[y+1].bg==='wayang2'?2:1),b,'savings');
      const x=p[y].paras[0],c=['a flask of tea. ','termos teh. '].map(t=>x.indexOf(t)<0?-1:x.indexOf(t)+t.length).find(i=>i>0); // the stage first, then the family's faces
      if(c){p.splice(y,1,{...p[y],paras:[x.slice(0,c).trim()]},{...p[y],paras:[x.slice(c)],bg:'wayang2'})}
      set(p,start(p,w.laundry),p.findIndex(x=>x.bg==='piggy'),'laundry')});
    each(12,p=>{const a=start(p,w.cry);set(p,a,p.length,'bemorain')});
    sc[15].bg='board';for(const k in sc[15].altInfo)sc[15].altInfo[k].bg='board';
    each(15,(p,st)=>{
      if(st==='E'){const i=start(p,w.packets);if(p[i].paras.length===1&&L==='en'&&p[i+1].when.bp5==='tin'){p[i+1].paras.unshift(p[i].paras[0]);p.splice(i,1)}} // the packets line opens the next page
      p.forEach(x=>{if(x.kind==='text'&&x.paras.some(q=>hit(q,w.mouth)))x.bg='paparoof'});
      const a=start(p,w.pen),b=start(p,w.hug),c=p.findIndex(x=>x.opts);set(p,a,b,'penbox');set(p,b,c+1,'hug');
      const e=start(p,w.track),g=st==='B'?start(p,w.gone):e;set(p,c+1,g,'station');set(p,g,p.length,'track')});
    each(16,p=>{set(p,0,p.findIndex(x=>x.bg==='roof'),'justalin');const a=start(p,w.shop);set(p,a,p.length,'shopdraw')});
    sc[16].bg='justalin';for(const k in sc[16].altInfo)sc[16].altInfo[k].bg='justalin';
    // later pages at the counter (Oma Lies's sketchbook) keep the shop
    each(16,p=>p.forEach(x=>{if(!x.bg)x.bg='shop'}));
  }
};
if(require.main===module){const f=process.argv[2],src=fs.readFileSync(f,'utf8'),w={};vm.runInNewContext(src,{window:w});const old=JSON.stringify(w.STORY,null,1);if(!src.includes(old))throw new Error('unexpected layout');
  module.exports(w.STORY);fs.writeFileSync(f,src.replace(old,()=>JSON.stringify(w.STORY,null,1)))}
