// Alin introduces her notebook once, at the first marked word, in both languages; it fits the screen, closes, and doesn't come back.
// SHOT=folder saves a picture of it at each size.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
await Promise.all([[1280,600],[1536,730],[390,844],[360,640]].flatMap(([w,h])=>['en','id'].map(async lang=>{const at=`${lang} ${w}x${h}`,pg=await(await b.newContext({viewport:{width:w,height:h}})).newPage();pg.setDefaultTimeout(8000);
 await pg.goto(url);if(lang==='id')await pg.click('#lang');await pg.click('#go');
 for(let i=0;i<12&&!await pg.$('#ni');i++){
  // The scale game comes first: load it as already solved.
  if(await pg.$('.card.scale')&&!await pg.$('#next')){await pg.evaluate(()=>{const k='lanterns-proto-v2',s=JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(Object.assign(s,{scaleDone:1,foldDone:1,angDone:1,scaleStep:1,grams:500,tries:1})))});await pg.reload()}
  await pg.click('#next')}
 ok(await pg.$('#ni'),at+' never introduced');ok(await pg.$('.note'),at+' no marked word behind it');
 const fit=await pg.evaluate(()=>{const d=document.querySelector('.sheet>div');return d.scrollHeight<=d.clientHeight+1});ok(fit,at+' intro needs scrolling');
 ok(await pg.evaluate(()=>document.querySelector('#app').scrollTop===0),at+' screen shifted');
 if(process.env.SHOT){await pg.waitForTimeout(600);await pg.screenshot({path:`${process.env.SHOT}/intro-${lang}-${w}x${h}.png`})}
 await pg.click('#ni');ok(!await pg.$('.sheet'),at+' did not close');await pg.click('.note');ok(await pg.textContent('#nb b')!=='0/6',at+' word not kept');
 await pg.click('#next');await pg.click('#prev');await pg.reload();ok(!await pg.$('#ni'),at+' came back')})));
console.log(bad?bad+' failures':'pass');await b.close();process.exit(bad?1:0)})();
