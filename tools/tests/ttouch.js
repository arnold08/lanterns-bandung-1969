// The darkroom game with a finger on an Android-sized screen: single taps, double taps (fast and slow), long presses, on the button and on the paper,
// a phone that only passes on the click, and "remove animations" switched on. Each must start the print, and the next tap must lift it.
const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0;const ok=(c,m)=>{n++;if(!c){bad++;console.log('FAIL',m)}};
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
await Promise.all([['#rock',60],['#rock',1500],['.paper',60],['.paper',1500],['#rock',0],['#rock',60,'reduce'],['#rock',60,undefined,120],['#rock',60,undefined,600],['.paper',60,undefined,250]].map(async([sel,ms,reducedMotion,twice])=>{
 const c=await b.newContext({...devices['Pixel 7'],reducedMotion}),p=await c.newPage(),id=`${sel} ${ms} ${reducedMotion||''} ${twice||''}`;await p.goto(url);
 await p.evaluate(()=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang:'id',view:'play',s:16,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},tries:1,pid:{bp1:'walk',bp2:'o0',bp3:'B',bp5:'diary',bp6:'write'},scaleDone:1,foldDone:1,angDone:1})));await p.reload();
 for(let i=0;i<40&&!await p.$('#dev');i++)await p.tap('#next');await p.waitForTimeout(500);
 const d=await c.newCDPSession(p),press=async()=>{if(!ms)return p.evaluate(s=>document.querySelector(s).click(),sel);const r=await (await p.$(sel)).boundingBox();
  await d.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r.x+r.width/2,y:r.y+r.height/2}]});await p.waitForTimeout(ms);await d.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})};
 await press();if(twice){await p.waitForTimeout(twice);await press();await p.waitForTimeout(300)}ok(await p.$('#rock.on')&&/Angkat/.test(await p.innerText('#rock')),id+' starts');
 await p.waitForFunction(()=>/Sekarang\. Angkat/.test(document.getElementById('sp').innerText),null,{timeout:9000});await press();await p.waitForTimeout(900);
 const s=await p.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')).dev);ok(s&&s.round===1&&s.tries===1,id+' lifted '+JSON.stringify(s));await c.close()}));
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
