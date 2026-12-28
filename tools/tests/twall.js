// Plays the wall game (storyline A, scene 17: Mang Ujang when Cici got the sketchbook, the station when it was the diary or the hug) in both languages at five window sizes, with a finger, the mouse and the keyboard:
// too far left or right, too high or low, the wrong papers, that it fits, and that Bun Bun's line comes after it.
const {chromium}=require('playwright');const SHOT=process.env.SHOT;(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
await Promise.all(['en','id'].flatMap(lang=>[[390,844],[360,640],[320,568],[1536,730],[1280,600]].map(async([w,h])=>{
 const touch=w<600,cx=await b.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch}),pg=await cx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(url);
 const state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')));
 for(const gift of ['sketchbook','diary','hug']){const id=`${lang} ${w}x${h} ${gift}`;
  await pg.evaluate(o=>localStorage.setItem('lanterns-proto-v2',JSON.stringify(o)),{lang,view:'play',s:16,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},grams:0,tries:0,scaleStep:0,wts:[],scaleDone:1,pid:{bp1:'walk',bp2:'o0',bp3:'A',bp5:gift,bp6:'write'}});await pg.reload();
  ok(await pg.evaluate(()=>P(16).map(p=>p.kind).filter(k=>k==='drw'||k==='han').join())==='han',id+' once');
  for(let i=0;i<30&&!await pg.$('.drw');i++)await pg.click('#next');ok(await pg.$('#drwPaper')&&!await pg.$('#next'),id+' shows');
  const look=async m=>{const v=await pg.evaluate(()=>{const c=document.querySelector('.card'),r=c.getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect(),d=c.querySelector('.drw').getBoundingClientRect(),L=[...c.querySelectorAll('.lines button')].map(x=>x.getBoundingClientRect());
     return [c.scrollHeight<=c.clientHeight+1&&c.scrollWidth<=c.clientWidth+1,r.top>=t.bottom-1,d.height>=150,Math.abs(d.width/d.height-4/3)<.03,L.every(x=>x.height>=44&&x.width>=60)].map(Number).join('')});
    ok(v==='11111',`${id} fit ${m} ${v}`);if(SHOT)await pg.screenshot({path:`${SHOT}/${lang}-${w}-${gift}-${m}.png`})};
  const at=async(x,y)=>{const r=await (await pg.$('#drwPaper')).boundingBox(),X=r.x+x/320*r.width,Y=r.y+y/240*r.height;if(touch)await pg.touchscreen.tap(X,Y);else await pg.mouse.click(X,Y)};
  const pick=async i=>{await pg.waitForTimeout(380);await pg[touch?'tap':'click'](`[data-line="${i}"]`)};
  await look('start');await at(80,90);let x=await state();ok(x.han.msg==='left'&&!await pg.$('.ring'),id+' left');await look('left');await pg.waitForTimeout(380);
  await at(205,90);x=await state();ok(x.han.msg==='right'&&await pg.$('.ring'),id+' right');await pg.waitForTimeout(380);
  await at(144,140);await at(144,140);x=await state();ok(x.han.step===1&&x.han.msg==='yes',id+' middle, and a double tap is one tap');await look('middle');await pg.waitForTimeout(380);
  await at(140,34);x=await state();ok(x.han.msg==='high',id+' high');await pg.waitForTimeout(380);await at(60,190);x=await state();ok(x.han.msg==='low'&&await pg.$('.ring'),id+' low');await look('low');await pg.waitForTimeout(380);
  if(!touch){await pg.focus('#drwPaper');for(let i=0;i<13;i++)await pg.keyboard.press('ArrowUp');await pg.keyboard.press('Enter')}else await at(200,68);
  x=await state();ok(x.han.step===2,id+' lined up');await look('frames');await pick(0);await look('wide');await pick(2);x=await state();ok(x.han.out.join()==='0,2',id+' wrong papers');await pick(1);
  x=await state();ok(x.hanDone===7&&await pg.$('#next')&&!await pg.$('#hanSkip'),`${id} done ${x.hanDone}`);await look('done');
  await pg.click('#next');ok((gift==='sketchbook'?/watching me eat|memandangi aku makan/:/Where’s the train|Keretanya mana/).test(await pg.innerText('.card')),id+' Bun Bun answers');await pg.click('#prev');ok(await pg.$('.drw.wall image'),id+' still there on going back');
  await pg.evaluate(()=>{const k='lanterns-proto-v2',s=JSON.parse(localStorage.getItem(k));s.view='end';localStorage.setItem(k,JSON.stringify(s))});await pg.reload();ok((await pg.innerText('#app')).includes(lang==='en'?'In the right place, after 7 tries':'Pas tempatnya, setelah 7 kali coba'),id+' last screen')}
 ok(!errs.length,`${lang} ${w} errors ${errs.join(';')}`);await cx.close()})));
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
