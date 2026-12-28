// Text that follows an earlier choice: every "swap" finds its paragraph, and the right version shows on each route.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const pg=await b.newPage({viewport:{width:390,height:844}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
const TX={en:{bemo:'a different lady but the same basket',lady:'A lady with a basket of salted fish',sure:'Alin was sure she already knew',told:'she had heard it that morning',itb:/Koko was (already )?(there|at ITB|already at ITB)/,par:'Koko was at Parahyangan',first:'the first letter from Leiden',faster:'promised to write back faster',lift:'She had lifted it once',thump:'thumped against her ribs',six:'seven pieces',star:['whether Indonesia','A rocket?','No. A star.','You could build a rocket','I think I’d be happy as a housewife','back of Oma Lies’s sketchbook']},
 id:{bemo:'ibu yang lain, tapi keranjangnya sama',lady:'Seorang ibu yang membawa keranjang ikan asin menyodorkan',sure:'aku yakin dia sudah tahu jawabannya',told:'tadi pagi dia sudah bilang',itb:/Koko sudah kuliah di (sana|ITB)/,par:'Koko kuliah di Parahyangan',first:'surat pertama dari Leiden',faster:'janji akan membalas lebih cepat',lift:'Tadi sempat kuangkat sekali',thump:'memukul-mukul dadaku',six:'menjadi tujuh',star:['apakah Indonesia','Roket?','Bukan. Bintang.','Koko bisa bikin roket','halaman belakang buku sketsa Oma Lies']}};
for(const lang of ['en','id']){const T=TX[lang];
 const lost=await pg.evaluate(lang=>{const all=JSON.stringify(STORY[lang]),o=[];for(const c of Object.values(BRANCHES[lang]))for(const [k,v] of Object.entries(c))if(v.swap)for(const [a] of Array.isArray(v.swap[0])?v.swap:[v.swap])if(!all.includes(JSON.stringify(a)))o.push(k+': '+a.slice(0,60));return o},lang);
 ok(!lost.length,lang+' swap without its paragraph: '+lost.join(' | '));
 for(const bp3 of 'ABCDE')for(const [i,bp1] of ['bemo','becak','walk'].entries())for(const [j,bp6] of ['write','canals','run'].entries()){
  const koko=['plane','car','country'][(i+j)%3],bp4=['hall','home'][(i+j)%2],pid={bp1,bp2:'o0',bp3,bp4,koko,hwa:'wife',bp5:{A:'sketchbook',B:'portrait',C:'recipes',D:'sol',E:'tin'}[bp3],bp6};
  if('CDE'.includes(bp3)&&i!==j)continue;
  // Read the scenes page by page, as a player would.
  const sc=Array(18).fill('');
  for(const s of [2,10,12,15,16,17]){
   await pg.evaluate(([lang,pid,s])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p:0,echo:null,notes:[],met:[],seen:['alin'],picks:{},pid,grams:500,tries:1,scaleDone:1,foldDone:1,angDone:1,devDone:1,sumDone:1,seqDone:1,hanDone:1,scaleStep:1,wts:[],nbIntro:1})),[lang,pid,s]);await pg.reload();
   sc[s]=await pg.evaluate(([s,picks])=>{let t='';for(let k=0;k<90;k++){const S=JSON.parse(localStorage.getItem('lanterns-proto-v2')),c=document.querySelector('.card');if(!c||S.view!=='play'||S.s!==s)return t;t+='\n'+c.innerText;const o=picks.map(k=>document.querySelector(`[data-o="${k}"]`)).find(Boolean)||document.querySelector('#next');if(!o)return t+' STUCK';o.click()}return t+' STUCK'},[s,Object.values(pid)]);
   ok(sc[s]&&!sc[s].includes('STUCK'),[lang,bp3,bp1,bp6,'scene',s+1,'plays through'].join(' '))}
  const at=k=>sc.findIndex(x=>x.includes(k))+1,w=[lang,bp3,bp1,koko,bp4,bp6].join(' ');
  ok(at(T.bemo)===(bp1==='bemo'?13:0)&&at(T.lady)===(bp1==='bemo'?0:13),w+' lady with the basket');
  ok(at(T.sure)===(bp1==='walk'?0:3)&&at(T.told)===(bp1==='walk'?3:0),w+' Yenny');
  ok(T.itb.test(sc[17])===(koko!=='country')&&at(T.par)===(koko==='country'?18:0),w+' Koko’s campus');
  ok(at(T.first)===(bp6==='write'?17:0),w+' first letter');ok(sc[17].includes(T.faster)===(bp6==='write'),w+' write back faster');
  ok(at(T.six)===17,w+' mooncake');
  if(bp3==='B')ok(at(T.lift)===(bp6==='run'?0:16)&&at(T.thump)===(bp6==='run'?16:0),w+' camera');
  if(bp3==='A'){const p=T.star.map(k=>sc[10].lastIndexOf(k)).filter(x=>x>=0);ok(p.length>=4&&(bp4==='hall'?p.slice(0,-1):p).every((x,i,a)=>!i||x>a[i-1]),w+' moon-night dinner order '+p)}}}
ok(!errs.length,errs.join(';'));console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
