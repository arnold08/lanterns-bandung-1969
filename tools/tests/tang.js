// Plays the angklung game (storyline D, scene 10) in both languages: on time by mouse, touch and keyboard, then too early, too long, too short and not at all.
// The window sizes run side by side, because each song takes about seventeen seconds.
const {chromium}=require('playwright');const SHOT=process.env.SHOT;(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
const one=async(lang,w,h,how)=>{
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),pg=await ctx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(url);
 const id=`${lang} ${w}x${h} ${how}`,state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2'))),shot=k=>SHOT&&pg.screenshot({path:`${SHOT}-${lang}-${w}-${k}.png`});
 await pg.evaluate(lang=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:9,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},tries:1,pid:{bp1:'walk',bp2:'o0',bp3:'D'},scaleDone:1})),lang);await pg.reload();
 for(let i=0;i<12&&!await pg.$('#ang');i++)await pg.click('#next');
 const fits=m=>pg.evaluate(()=>{const k=document.querySelector('.card'),c=k.getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect();return k.scrollHeight<=k.clientHeight+1&&c.top>=t.bottom-1&&[...k.querySelectorAll('.btn')].every(b=>b.scrollWidth<=b.clientWidth+1)}).then(v=>ok(v,id+' fit '+m));
 // Presses inside the page, timed from the note that is sounding: from = the note to press on, wait and hold in ms (hold 0 = until sol ends).
 const play=async(from,wait,hold,kind='mouse')=>{await pg.click('#angGo');await pg.evaluate(([from,wait,hold,kind])=>{const box=document.getElementById('ang'),btn=document.getElementById('shake');let last='';
   const P=t=>kind==='key'?btn.dispatchEvent(new KeyboardEvent(t==='down'?'keydown':'keyup',{key:' ',bubbles:true,cancelable:true})):btn.dispatchEvent(new PointerEvent('pointer'+t,{pointerId:7,pointerType:kind,bubbles:true,cancelable:true}));
   new MutationObserver(()=>{const v=box.dataset.n;if(v===last)return;const was=last;last=v;if(v===from)setTimeout(()=>{P('down');if(hold)setTimeout(()=>P('up'),hold)},wait);if(was==='5'&&!hold)setTimeout(()=>P('up'),90)}).observe(box,{attributes:true})},[from,wait,hold,kind]);
  await pg.waitForTimeout(3300);await fits('playing');if(how==='good')await shot('play'+((await state()).ang||{round:0}).round);await pg.waitForSelector('#angGo,#next',{timeout:30000});await fits('after')};
 ok(await pg.$('#ang'),id+' shows');ok(!await pg.$('#next'),id+' no next yet');await fits('start');
 if(how==='good'){await shot('start');await play('5',80,0,'mouse');let s=await state();ok(s.ang.round===1&&!s.angDone,id+' first round '+JSON.stringify(s.ang));await shot('second');
  await play('5',100,0,w<700?'touch':'key');s=await state();ok(s.angDone===1,id+' done '+JSON.stringify(s.ang));await shot('done');
  await pg.click('#next');ok(/All the way home|Sepanjang jalan pulang/.test(await pg.innerText('.body')),id+' story goes on');await pg.click('#prev');ok(await pg.$('#next'),id+' stays done')}
 else{for(const [from,wait,hold,msg] of [['4',50,200,'angEarly'],['5',60,2900,'angLong'],['5',60,120,'angShort']]){await play(from,wait,hold);const s=await state();ok(s.ang.msg===msg&&s.ang.round===0,id+' '+msg+' '+JSON.stringify(s.ang));await shot(msg)}
  ok(await pg.$('#angSkip'),id+' can carry on');await play('9',0,1);ok((await state()).ang.msg==='angLate',id+' silent');
  await pg.click('#angGo');await pg.waitForTimeout(2500);await pg.click('#nb');await pg.waitForTimeout(200);ok(await pg.$('.sheet'),id+' notebook stays open');await pg.keyboard.press('Escape');await pg.waitForTimeout(100);ok(await pg.$('#angGo'),id+' notebook stops the song');
  await pg.click('#angGo');await pg.waitForTimeout(500);await pg.click('#home');await pg.waitForTimeout(300);ok(await pg.$('.title'),id+' home');await pg.click('#cont');
  await pg.click('#angSkip');ok(/All the way home|Sepanjang jalan pulang/.test(await pg.innerText('.body')),id+' carries on')}
 ok(!errs.length,id+' errors '+errs.join(';'));await ctx.close()};
const jobs=[];for(const lang of ['en','id'])for(const [w,h] of [[390,844],[360,640],[1536,730],[1280,600]])jobs.push([lang,w,h,'good']);jobs.push(['en',390,844,'bad'],['id',360,640,'bad']);
await Promise.all([0,1,2,3,4,5,6,7,8,9].map(async()=>{while(jobs.length)await one(...jobs.shift())}));
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
