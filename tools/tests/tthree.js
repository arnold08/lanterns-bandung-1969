// Plays the three games of Act Three's scene 17 in both languages, and checks that each card fits at every window size:
// the darkroom (storyline B), change at Rasa's counter (C) and writing down the moon song (D), with a miss, a clean run, the keyboard and "Carry on".
const {chromium}=require('playwright');const SHOT=process.env.SHOT;(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
await Promise.all((process.env.LANGS||'en,id').split(',').flatMap(lang=>[[390,844],[360,640],[1536,730],[1280,600]].map(async([w,h])=>{
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),pg=await ctx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(url);
 const id=`${lang} ${w}x${h}`,state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')));
 const load=async st=>{await pg.evaluate(([lang,st])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:16,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},tries:1,pid:{bp1:'walk',bp2:'o0',bp3:st,bp5:'diary',bp6:'write'},scaleDone:1,foldDone:1,angDone:1})),[lang,st]);await pg.reload();
  const k={B:'#dev',C:'.till',D:'.sheet3'}[st];for(let i=0;i<30&&!await pg.$(k);i++)await pg.click('#next');ok(await pg.$(k),id+' game shows '+st);ok(!await pg.$('#next'),id+' no next before done '+st)};
 const fits=m=>pg.evaluate(()=>{const k=document.querySelector('.card'),c=k.getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect();return k.scrollHeight<=k.clientHeight+1&&k.scrollWidth<=k.clientWidth+1&&c.top>=t.bottom-1}).then(v=>ok(v,id+' fit '+m));
 const shot=async m=>{await fits(m);if(SHOT)await pg.screenshot({path:`${SHOT}/${lang}-${w}-${m}.png`})};
 // hold until the print has reached a level, judged from inside the page so a slow machine doesn't matter
 const hold=async(lv,mid)=>{await pg.evaluate(([lv,mid])=>new Promise(res=>{const r=document.getElementById('rock'),q=r.getBoundingClientRect(),ev=(t,k)=>k.dispatchEvent(new PointerEvent(t,{bubbles:true,pointerId:7,clientX:q.x+5,clientY:q.y+5}));const round=JSON.parse(localStorage.getItem('lanterns-proto-v2')).dev?.round||0,s=round?4*Math.pow(lv,1/1.6):4.6*lv;ev('pointerdown',r);setTimeout(()=>{ev('pointerup',window);res()},s*1000)}),[lv,mid]);await pg.waitForTimeout(800)};
 await load('B');await shot('b0');await hold(.4);ok((await state()).dev.msg==='devPale',id+' pale');await shot('b1');await hold(1.02);let s=await state();ok(s.dev.round===1&&s.dev.tries===2,id+' first print');await shot('b2');
 await hold(1.6);ok((await state()).dev.msg==='devDark',id+' dark');await shot('b3');
 await pg.focus('#rock');await pg.keyboard.down(' ');await pg.waitForTimeout(3950);await pg.keyboard.up(' ');await pg.waitForTimeout(800);ok((await state()).devDone===3,id+' second print by key');await shot('b4');await pg.click('#next');ok(/Five people|Lima orang/.test(await pg.innerText('.body')),id+' B goes on');
 await load('B');for(let i=0;i<3;i++)await hold(.2);await shot('b5');await pg.click('#devSkip');ok((await state()).devDone===-1,id+' B skip');
 const give=async l=>{for(const v of l)await pg.click(`[data-give="${v}"]`);await pg.click('#sumGo')};
 await load('C');await shot('c0');await give([25]);ok((await state()).sum.msg==='sumMuch',id+' too much');await pg.click('[data-back="0"]');await give([10]);ok((await state()).sum.msg==='hint',id+' hint');await shot('c1');await give([5,5]);ok((await state()).sum.i===1,id+' order 1');
 await give([25,25,1]);ok((await state()).sum.msg==='sumLess',id+' too little');for(let i=0;i<8;i++)await pg.click('[data-give="1"]');ok((await state()).sum.given.length===8,id+' eight notes at most');await shot('c2');
 while((await state()).sum.given.length)await pg.click('[data-back="0"]');await give([25,25,5]);await shot('c3');await give([25,5,2.5]);s=await state();ok(s.sumDone===4,id+' C done '+s.sumDone);await shot('c4');await pg.click('#next');ok(/Bu Wati/.test(await pg.innerText('.body')),id+' C goes on');
 const play=async()=>{await pg.click('#seqGo');await pg.waitForFunction(()=>!document.querySelector('#ang.busy'),{timeout:9000})};
 await load('D');await shot('d0');await play();await pg.click('[data-note="1"]');await pg.click('[data-note="6"]');s=await state();ok(s.seq.msg==='seqNo'&&s.seq.got.length===1,id+' wrong note');await shot('d1');await play();for(const k of [3,4,5])await pg.click(`[data-note="${k}"]`);ok((await state()).seq.row===1,id+' line 1');
 await play();for(const k of [3,6,6,4,5])await pg.keyboard.press(String(k));ok((await state()).seq.row===2,id+' line 2 by key');await play();await shot('d2');for(const k of [3,2,3,2,1])await pg.click(`[data-note="${k}"]`);ok((await state()).seqDone===2,id+' D done');await shot('d3');await pg.click('#next');ok(/three short rows|tiga baris/.test(await pg.innerText('.body')),id+' D goes on');
 ok(!errs.length,id+' errors '+errs.join(';'));await ctx.close()})));
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
