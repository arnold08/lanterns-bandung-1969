// Alin's sketches (scene 11, drawing path): the hall, or the shop if she stayed at home. The sheet lies over the pages where she makes it and nowhere else, the whole page of the
// sketchbook clears the text card, and the scene ends at the dinner table after the choice about Ci Hwa. At home it ends on the shop sketch.
// SHOT=folder saves pictures.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
for(const [w,h,big] of [[390,844],[360,640],[412,915],[1280,600],[1536,730],[390,844,true]])for(const lang of ['en','id'])for(const [st,br] of [['A','hall'],['A','home'],['B','hall'],['E','hall']]){
 const at=`${lang} ${w}x${h}${big?' big':''} ${st} ${br}`,pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});pg.on('pageerror',e=>ok(0,at+' '+e.message));
 await pg.goto(url);await pg.evaluate(o=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({view:'play',s:10,p:0,notes:[],nbIntro:1,met:[],seen:['alin','koko','cici','hwa','bun','papa','mama','yenny','fransiska','imas'],picks:{},scaleDone:1,foldDone:1,angDone:1,...o})),{lang,big:!!big,pid:{bp3:st}});await pg.reload();
 const seen=[],last=[];
 for(let i=0;i<50;i++){const r=await pg.evaluate(()=>{const q=s=>document.querySelector(s),k=q('.sketch'),c=q('.card'),y=q('.body'),t=k&&k.getBoundingClientRect(),n=k&&k.querySelector('figcaption').getBoundingClientRect();
   return {m:q('.meta').innerText,t:y?y.innerText:'',src:[...document.querySelectorAll('img.bg')].pop().dataset.pic,scroll:!!y&&y.scrollHeight>y.clientHeight+1,k:!!k,w:t&&Math.round(k.offsetWidth),clear:!k||t.bottom<=c.getBoundingClientRect().top+4,cap:!k||n.bottom<t.bottom,pic:k&&k.querySelector('img').dataset.pic,fit:!k||t.left>=0&&t.right<=innerWidth}});
  if(/(SCENE|ADEGAN) 12/i.test(r.m))break;last.push(r);
  if(r.k){seen.push(r);ok(r.clear,at+' card covers the page');ok(r.cap,at+' note runs off the page');ok(r.fit,at+' too wide');ok(!r.scroll||h===600,at+' card scrolls');
   if(process.env.SHOT){await pg.waitForTimeout(1500);await pg.screenshot({path:`${process.env.SHOT}/${at.replace(/ /g,'-')}-${seen.length}.png`});
    if(seen.length===2){await pg.click('#peek');await pg.waitForTimeout(700);await pg.screenshot({path:`${process.env.SHOT}/${at.replace(/ /g,'-')}-full.png`});await pg.click('#peekShow')}}}
  const o=await pg.$(`[data-o="${br}"],[data-o="plane"],[data-o="wife"]`);if(o)await o.click();else await pg.click('#next')}
 const draw=st==='A';const line=lang==='id'?1:0; // the Indonesian keeps a line of its own after the drawing
 ok(seen.length===(draw?(br==='home'?2:1)+line:0),at+' sheets '+seen.length);
 if(draw){ok(seen.every(x=>x.pic===(br==='home'?'img/scene11-sketch-shop.jpg':'img/scene11-sketch.jpg')),at+' wrong sketch');ok((line?/^Gambar itu adalah halaman pertama/:/they walked on the moon/).test(seen[seen.length-1].t),at+' line after it');ok(seen[0].w<=seen[seen.length-1].w,at+' shrinks')}
 const e=last[last.length-1];if(br==='hall'){ok(/scene11-dinner/.test(e.src)&&/Ci Hwa/.test(e.t),at+' ends on '+e.t.slice(0,60))}
 else ok(/Only you were missing|halaman pertama/.test(e.t),at+' home ending');
 if(lang==='en'&&w===390&&!big)console.log(at,seen.map(x=>x.w),'| ends:',last.slice(-2).map(x=>x.src.slice(4)+': '+x.t.replace(/\n/g,' ').slice(0,90)));
 await pg.close()}
console.log(bad?bad+' failures':'pass');await b.close();process.exit(bad?1:0)})();
