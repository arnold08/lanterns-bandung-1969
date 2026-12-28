// Skips each of the seven small games in both languages at four window sizes: the Skip button is there before any try and fits,
// the story goes on, going back opens the game again, and the last screen says so ("Still practising"). In the Rasa game, the customer says what they pay with.
const {chromium}=require('playwright');const SHOT=process.env.SHOT;(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
const G=[['scale',0,'A','.dial'],['fold',9,'E','#fold'],['ang',9,'D','#ang'],['dev',16,'B','#dev'],['sum',16,'C','.till'],['seq',16,'D','.sheet3'],['han',16,'A','.drw.wall']];
await Promise.all(['en','id'].flatMap(lang=>[[390,844],[360,640],[1536,730],[1280,600]].map(async([w,h])=>{
 const pg=await b.newPage({viewport:{width:w,height:h}}),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(url);
 const state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')));
 for(const [k,s,st,sel] of G){const id=`${lang} ${w}x${h} ${k}`;
  const load=async x=>{await pg.evaluate(o=>localStorage.setItem('lanterns-proto-v2',JSON.stringify(o)),Object.assign({lang,view:'play',s,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},grams:0,tries:0,scaleStep:0,wts:[],pid:{bp1:'walk',bp2:'o0',bp3:st,bp5:k==='han'?'sketchbook':'diary',bp6:'write'},scaleDone:1,foldDone:1,angDone:1,devDone:1,sumDone:1,seqDone:1,hanDone:1,[k+'Done']:0},x));await pg.reload()};
  const look=async m=>{const v=await pg.evaluate(()=>{const c=document.querySelector('.card'),r=c.getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect(),B=[...c.querySelectorAll('.row .btn,.row .back')].map(x=>x.getBoundingClientRect());
     return c.scrollHeight<=c.clientHeight+1&&c.scrollWidth<=c.clientWidth+1&&r.top>=t.bottom-1&&[...c.querySelectorAll('.btn')].every(x=>x.scrollWidth<=x.clientWidth+1&&x.scrollHeight<=x.clientHeight+1)&&B.every(x=>x.right<=r.right&&Math.abs(x.top-B[0].top)<2)&&Math.max(...B.map(x=>x.height))});
    ok(v&&v<=60,`${id} fit ${m} ${v}`);if(SHOT)await pg.screenshot({path:`${SHOT}/${lang}-${w}-${k}-${m}.png`})};
  await load();for(let i=0;i<30&&!await pg.$(sel);i++)await pg.click('#next');
  ok(await pg.$(sel)&&!await pg.$('#next'),id+' shows');const at=(await state()).p;await look('start');
  if(k==='scale'){for(const i of [1,2,3])await pg.click(`[data-w="${i}"]`);await pg.click('#wdone');await look('beans')}
  if(k==='sum'){ok(/100 rupiah/.test(await pg.innerText('.card h2')),id+' the customer names the money');await pg.click('[data-give="1"]');await look('given')}
  await pg.click(`#${k}Skip`);let x=await state();ok(x[k+'Done']===-1&&x.p===at+1&&await pg.$('#next'),id+' story goes on');
  await pg.click('#prev');x=await state();ok(x[k+'Done']===0&&x.p===at&&await pg.$(`#${k}Skip`)&&!await pg.$('#next'),id+' can be played after all');
  await pg.click(`#${k}Skip`);await load({view:'end',[k+'Done']:-1});ok((await pg.innerText('#app')).includes(k==='seq'?(lang==='en'?'Still writing':'Masih menulis'):k==='han'?(lang==='en'?'Still measuring':'Masih mengukur'):lang==='en'?'Still practising':'Masih berlatih'),id+' last screen')}
 ok(!errs.length,`${lang} ${w} errors ${errs.join(';')}`);await pg.close()})));
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
