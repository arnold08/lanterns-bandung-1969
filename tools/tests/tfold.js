// Plays the puyer folding game (storyline E, scene 10) with the mouse, by touch and by keyboard, in both languages:
// a careful packet passes, a loose fold spills and starts again, "Unfold" repairs one, and the card fits at every window size.
const {chromium}=require('playwright');const SHOT=process.env.SHOT;(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const TO=[[150,10],[150,64],[150,91],[180,100],[120,100]];
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
for(const lang of ['en','id'])for(const [w,h] of [[390,844],[360,640],[1536,730],[1280,600]]){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:true}),pg=await ctx.newPage(),errs=[];pg.on('pageerror',e=>errs.push(e.message));await pg.goto(url);
 const id=`${lang} ${w}x${h}`,state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')));
 const load=async()=>{await pg.evaluate(lang=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:9,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},tries:1,pid:{bp1:'walk',bp2:'o0',bp3:'E'},scaleDone:1})),lang);await pg.reload();
  for(let i=0;i<9&&!await pg.$('#fold');i++)await pg.click('#next')};
 const at=([x,y])=>pg.evaluate(([x,y])=>{const p=new DOMPoint(x,y).matrixTransform(document.querySelector('#fold svg').getScreenCTM());return [p.x,p.y]},[x,y]);
 const dot=()=>pg.evaluate(()=>{const r=document.querySelector('#fh .ring').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]});
 const drag=async(to,off=[0,0])=>{const a=await dot(),z=await at([to[0]+off[0],to[1]+off[1]]);await pg.mouse.move(...a);await pg.mouse.down();await pg.mouse.move((a[0]+z[0])/2+3,(a[1]+z[1])/2,{steps:4});if(SHOT&&off[2])await pg.screenshot({path:`${SHOT}-${lang}-${w}-mid${off[2]}.png`});await pg.mouse.move(...z,{steps:4});await pg.mouse.up()};
 const hold=async ms=>{await pg.mouse.move(...await dot());await pg.mouse.down();await pg.waitForTimeout(ms);await pg.mouse.up()};
 const fits=m=>pg.evaluate(()=>{const c=document.querySelector('.card').getBoundingClientRect(),t=document.querySelector('.top').getBoundingClientRect(),k=document.querySelector('.card');return k.scrollHeight<=k.clientHeight+1&&c.top>=t.bottom-1}).then(v=>ok(v,id+' fit '+m));
 await load();ok(await pg.$('#fold'),id+' game shows');await fits('start');
 ok(!await pg.$('#next'),id+' no next before done');
 for(let k=0;k<5;k++){if(SHOT)await pg.screenshot({path:`${SHOT}-${lang}-${w}-${k}.png`});await drag(TO[k],[2,1,k+1]);ok((await state()).fold.m.length===k+1,id+' fold '+k);await fits('step '+k)}
 ok(!(await state()).fold.loose.length,id+' neat');if(SHOT)await pg.screenshot({path:`${SHOT}-${lang}-${w}-5.png`});
 await hold(200);ok(!(await state()).foldDone&&(await state()).fold.msg==='foldShort',id+' short press');
 await hold(1100);await pg.waitForTimeout(1200);ok((await state()).foldDone===1,id+' done');await fits('done');if(SHOT)await pg.screenshot({path:`${SHOT}-${lang}-${w}-6.png`});
 await pg.click('#next');ok(/By Friday|Hari Jumat/.test(await pg.innerText('.body')),id+' story goes on');await pg.click('#prev');ok(await pg.$('#next'),id+' stays done');
 // loose top fold: spills, second try passes
 await load();await drag(TO[0]);await drag(TO[1],[14,2]);ok((await state()).fold.loose[0]===1,id+' loose');await fits('loose');if(SHOT)await pg.screenshot({path:`${SHOT}-${lang}-${w}-loose.png`});
 await pg.click('#unfold');ok(!(await state()).fold.loose.length&&(await state()).fold.m.length===1,id+' unfold');
 await drag(TO[1],[14,2]);for(const k of [2,3,4])await drag(TO[k]);await hold(1100);if(SHOT)await pg.screenshot({path:`${SHOT}-${lang}-${w}-spill.png`});await pg.waitForTimeout(1200);
 let s=await state();ok(!s.foldDone&&s.fold.tries===2&&!s.fold.m.length&&s.fold.msg===1,id+' spill');await fits('spill');
 await drag([150,120]);ok((await state()).fold.msg==='foldFar'&&!(await state()).fold.m.length,id+' far');
 // keyboard
 await pg.focus('#fh');for(let k=0;k<6;k++)await pg.keyboard.press('Enter');await pg.waitForTimeout(1200);ok((await state()).foldDone===2,id+' keyboard');
 // touch
 await load();const cdp=await ctx.newCDPSession(pg);{const a=await dot(),z=await at(TO[0]),T=(type,p)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:p?[{x:p[0],y:p[1]}]:[]});await T('touchStart',a);for(let i=1;i<=6;i++)await T('touchMove',[a[0]+(z[0]-a[0])*i/6,a[1]+(z[1]-a[1])*i/6]);await T('touchEnd')}
 ok((await state()).fold.m.length===1,id+' touch');
 // leaving in the middle of the shake does not break anything
 await pg.focus('#fh');for(let k=0;k<5;k++)await pg.keyboard.press('Enter');await pg.click('#home');await pg.waitForTimeout(1200);ok(await pg.$('.title'),id+' home during shake');
 ok(!errs.length,id+' errors '+errs.join(';'));await ctx.close()}
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
