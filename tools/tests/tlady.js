// Scene 11's dinner on every storyline and both branches: Bun Bun's moon lady (two pages) comes once, right after Koko's choice and before Ci Hwa speaks, and fits the card.
// LANGS=id runs one language. SHOTS=1 saves pictures of the pages in /tmp.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0;
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
const one=async(lang,st,br,h)=>{const cx=await b.newContext({viewport:{width:h<700?360:390,height:h}}),pg=await cx.newPage(),fail=[],seq=[];pg.on('pageerror',e=>fail.push(e.message));
await pg.goto(url);await pg.evaluate(([lang,st])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:10,p:0,notes:[],nbIntro:1,met:[],seen:['alin','koko','cici','hwa','bun','papa','mama','yenny','fransiska','imas'],picks:{},pid:{bp3:st},scaleDone:1,foldDone:1,angDone:1})),[lang,st]);await pg.reload();
for(let i=0;i<50;i++){const r=await pg.evaluate(()=>{const y=document.querySelector('.body');return {t:(y||{}).innerText||'',m:(document.querySelector('.meta')||{}).innerText||'',src:[...document.querySelectorAll('img.bg')].pop().getAttribute('src'),scroll:!!y&&y.scrollHeight>y.clientHeight+1}});
 if(/(SCENE|ADEGAN) 12/i.test(r.m))break;
 const k=/Emak/.test(r.t)?'L1':/Bun Bun ate his rice|menghabiskan nasinya/.test(r.t)?'L2':/housewife,” said|rumah tangga,” kata/.test(r.t)?'HWA':'';
 if(k){seq.push(k);if(r.scroll)fail.push(k+' scrolls');if(!/dinner/.test(r.src))fail.push(k+' picture '+r.src);
  if(process.env.SHOTS&&k!='HWA'&&st=='A'&&br=='hall'){await pg.waitForTimeout(1200);await pg.screenshot({path:`/tmp/lady-${lang}-${k}-${h}.png`})}}
 let hit=0;for(const x of ['plane','wife',br]){const o=await pg.$(`button.opt[data-o="${x}"]`);if(o){await o.click();if(x=='plane')seq.push('KOKO');hit=1;break}}
 if(!hit)await pg.click('#next')}
if(seq.join()!=='KOKO,L1,L2,HWA')fail.push('order '+seq);n++;if(fail.length){bad++;console.log('FAIL',lang,st,br,h,fail.join(' | '))}await cx.close()};
for(const lang of (process.env.LANGS||'en,id').split(','))for(const h of [844,640])await Promise.all([...'ABCDE'].flatMap(st=>['hall','home'].map(br=>one(lang,st,br,h))));
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
