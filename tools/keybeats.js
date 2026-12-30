// Puts the key-beat pictures (scenes 6, 8, 11, 12, 13, 15, 16 and 17) on their pages, in both languages and on all five storylines.
// Pages are found by their words, so it also works after a rebuild; running it twice changes nothing.
//   node keybeats.js <game folder>/content.js      (merge.js runs it at the end)
const fs=require('fs'),vm=require('vm');
module.exports=function(STORY){
  const W={en:{record:'The record shop opposite',crouch:'Alin crouched down and put',write:'Write the notes down for me',flag:'In the middle of August the whole city',pawai:'Afterwards the school processions marched',wayang:'Then the gamelan started up',window:'On the walk back, Alin stopped',draw:'On the bemo home she took a pencil',nights:'Every night, while Cici was up on the roof',well:'By the third day the fever',fight:'Alin’s face went hot',laundry:'The next evening, folding laundry together',bench:'Papa went first.',row:'The children came out from behind',last:'The last note was still up there',glass:'Papa looked at his glass',shared:'They shared the first one',flour:'From then on, nothing was allowed',odd:'But the odd thing was',pas:/^“.{0,6}Pas,?.{0,6},?” said Alin/,sticky:'Last of all came the sticky cake',steamed:'In the morning Alin asked Mama how to make',five:'Five people came up out of the paper',window17:'So on Saturday it hung on Jalan Merdeka',cry:'She cried quietly all the way home on the bemo',
      mouth:/her hand over her mouth/,packets:'Then she found the packets',pen:'Inside, on a square of cotton wool',hug:/^(After that )?Alin couldn’t say anything/,gone:'Now she stepped back until she had them all',track:'Mama watched the empty track',shop:'At the bottom of the page she drew the shop'},
    id:{record:'Toko piringan hitam di seberang',crouch:'Aku berjongkok dan menepuk',write:'Tuliskan nada-nadanya',flag:'Pertengahan Agustus',pawai:/^Sesudah itu,? barisan/,wayang:'Lalu gamelan mulai berbunyi',window:'Dalam perjalanan pulang, aku berhenti',draw:'Di bemo pulang, aku mengambil pensil',nights:'Setiap malam, selagi Cici di atap',well:'Hari ketiga demamnya',fight:'Aku kaget, panik',laundry:'Malam berikutnya, sambil melipat cucian',bench:'Papa yang pertama kalah',row:'Anak-anak keluar dari balik',last:'Nada terakhirnya masih ada',glass:'Papa memandangi gelasnya',shared:'Mereka makan yang pertama berdua',flour:'Sejak itu tidak ada apa pun',odd:'Tapi anehnya, hasilnya',pas:/^“.{0,6}Pas,?.{0,6},?” kataku/,sticky:'Yang paling akhir, kue keranjang',steamed:'Paginya aku bertanya kepada Mama cara',five:'Lima orang muncul dari kertas itu',window17:'Jadi hari Sabtu foto itu',cry:'Sepanjang jalan pulang di bemo aku menangis',
      mouth:/menutup mulut dengan tangannya/,packets:'Lalu dia menemukan bungkus-bungkus',pen:'Di dalamnya, di atas segumpal kapas',hug:/^(Aku tidak bisa berkata apa-apa\.|Sesudah itu aku tidak bisa berkata)/,gone:'Sekarang aku mundur beberapa langkah',track:'Lama Mama memandangi rel',shop:'Di bagian bawah kertas kugambar toko'}};
  const hit=(p,w)=>w instanceof RegExp?w.test(p):p.startsWith(w);
  // the page that begins with these words, turning the page there first if the words come later on a page
  const start=(pages,w)=>{for(let i=0;i<pages.length;i++){const pg=pages[i];if(pg.kind!=='text')continue;const j=pg.paras.findIndex(p=>hit(p,w));if(j<0)continue;
    if(j){pages.splice(i,1,{...pg,paras:pg.paras.slice(0,j)},{...pg,paras:pg.paras.slice(j)});return i+1}return i}throw new Error('not found: '+w)};
  const set=(pages,a,b,k)=>{for(let i=a;i<b;i++)pages[i].bg=k};
  for(const L in W){const w=W[L],sc=STORY[L].scenes,each=(n,f)=>[['A',sc[n].pages],...Object.entries(sc[n].alt||{})].forEach(([st,p])=>f(p,st));
    {const p=sc[4].pages,l=p[p.length-1];if(l.paras.length===2)p.splice(p.length-1,1,{...l,paras:[l.paras[0]],bg:'ceiling'},{...l,paras:[l.paras[1]],bg:'ceiling2'})} // Cici is asleep, seen from the ceiling; then closer, on Alin alone
    sc[5].bg='bragawalk';each(5,p=>set(p,start(p,w.window),p.length,'braga')); // the street first; the pen only from the shop window
    each(5,p=>{const r=start(p,w.record),e=start(p,w.window);p.splice(r,e-r,{...p[r],paras:p.slice(r,e).flatMap(x=>x.paras)})}); // The Rollies: the three lines about the song share a page
    each(7,p=>{ // turn the page inside the paragraph at the bemo
      p.forEach((pg,i)=>{if(pg.kind!=='text')return;const j=pg.paras.findIndex(x=>x.indexOf(w.draw)>0);if(j<0)return;const x=pg.paras[j],c=x.indexOf(w.draw);
        p.splice(i,1,{...pg,paras:[...pg.paras.slice(0,j),x.slice(0,c).trim()]},{...pg,paras:[x.slice(c),...pg.paras.slice(j+1)]})});
      const a=start(p,w.draw);set(p,a,p.findIndex(x=>x.opts),'drawing')});
    each(10,p=>{const q=p.findIndex(x=>x.opts);p.splice(0,q,...p.slice(0,q).flatMap(g=>g.paras.map(x=>({...g,paras:[x]}))))}); // the opening: one paragraph a page, so nothing scrolls on small phones
    sc[10].bg='news';each(10,p=>{for(let i=p.findIndex(x=>x.opts)+1;i<p.length;i++)if(!p[i].bg)p[i].bg='hall'}); // the hall only once the reader has chosen school; before that, Alin hears the morning news
    sc[11].bg='river';each(11,(p,st)=>{const f=start(p,w.flag);if(st==='A')set(p,0,f,'river');const g=start(p,w.pawai);set(p,f,g,'flag');if(st==='C'||st==='E')set(p,g,g+1,'d12');const o={B:'b10',D:'d10'}[st];if(o){set(p,0,start(p,w.flag),o);sc[11].altInfo[st].bg=o}if(st==='E'){set(p,0,start(p,w.well),'ill');sc[11].altInfo.E.bg='ill'}}); // the drawing path opens on the deliveries by the river; then the flag-raising, before the procession; the bakery and apotek paths borrow the parade picture
    each(11,p=>{const y=start(p,w.wayang);start(p,w.nights);const b=start(p,w.laundry);set(p,y,y+1,'wayang');set(p,y+(p[y+1].bg==='wayang2'?2:1),b,'savings');
      const x=p[y].paras[0],c=['a flask of tea. ','termos teh. '].map(t=>x.indexOf(t)<0?-1:x.indexOf(t)+t.length).find(i=>i>0); // the stage first, then the family's faces
      if(c){p.splice(y,1,{...p[y],paras:[x.slice(0,c).trim()]},{...p[y],paras:[x.slice(c)],bg:'wayang2'})}
      set(p,start(p,w.fight),start(p,w.laundry),'stairs'); // the fight, until the new list
      set(p,start(p,w.laundry),p.findIndex(x=>x.bg==='piggy'),'laundry')});
    each(12,p=>{const a=start(p,w.cry);set(p,a,p.length,'bemorain')});
    {const p=sc[14].alt.B,a=start(p,w.bench);p[a].bg='bench'} // the portrait: only the page where everyone laughs
    {const p=sc[14].alt.C,a=start(p,w.flour);start(p,w.odd);const b=start(p,w.pas);set(p,a,b+1,'flour'); // Mama's handful on the scale: the recipes, then the steamed cakes with the other two presents
      const c=start(p,w.sticky);for(let i=c;p[i].bg==='shop'||p[i].bg==='flour';i++)p[i].bg='flour';
      p.forEach((x,i)=>{if(x.kind==='text'&&x.paras.some(q=>hit(q,w.steamed)))for(let j=i;j<p.length&&(p[j].bg==='shop'||p[j].bg==='flour')&&p[j].when&&p[j].when.bp5===x.when.bp5;j++)p[j].bg='flour'})}
    sc[15].bg='board';for(const k in sc[15].altInfo)sc[15].altInfo[k].bg='board';
    each(15,(p,st)=>{
      if(st==='E'){const i=start(p,w.packets);if(p[i].paras.length===1&&L==='en'&&p[i+1].when.bp5==='tin'){p[i+1].paras.unshift(p[i].paras[0]);p.splice(i,1)}} // the packets line opens the next page
      p.forEach(x=>{if(x.kind==='text'&&x.paras.some(q=>hit(q,w.mouth)))x.bg='paparoof'});
      if(st==='D')set(p,start(p,w.row),start(p,w.last),'song'); // the children play, until the present
      const a=start(p,w.pen),b=start(p,w.hug),c=p.findIndex(x=>x.opts);set(p,a,b,'penbox');set(p,b,c+1,'hug');
      const e=start(p,w.track),g=st==='B'?start(p,w.gone):e;set(p,c+1,g,'station');set(p,g,p.length,'track')});
    each(16,p=>{set(p,0,p.findIndex(x=>x.bg==='roof'),'justalin');const a=start(p,w.shop);set(p,a,p.length,'shopdraw')});
    {const p=sc[16].alt.B;set(p,start(p,w.five),start(p,w.window17),'trackprint')} // the print of the empty track, until it hangs in the shop window
    {const p=sc[16].alt.C,a=start(p,w.glass);start(p,w.shared);set(p,a,p.findIndex(x=>x.bg==='lantern'),'icecreams')} // Papa and Mama share the first glass
    {const p=sc[16].alt.D;set(p,start(p,w.crouch),start(p,w.write),'newest')} // Alin and the newest boy, until the rain stops
    sc[16].bg='justalin';for(const k in sc[16].altInfo)sc[16].altInfo[k].bg='justalin';
    // later pages at the counter (Oma Lies's sketchbook) keep the shop
    each(16,p=>p.forEach(x=>{if(!x.bg)x.bg='shop'}));
  }
};
if(require.main===module){const f=process.argv[2],src=fs.readFileSync(f,'utf8'),w={};vm.runInNewContext(src,{window:w});const old=JSON.stringify(w.STORY,null,1);if(!src.includes(old))throw new Error('unexpected layout');
  module.exports(w.STORY);fs.writeFileSync(f,src.replace(old,()=>JSON.stringify(w.STORY,null,1)))}
