// Opens every choice list in both languages at several window sizes: every option and the back button can be seen
// (or scrolled to with the mouse wheel), and the card stays below the top bar.
// SHOT=folder saves a picture of the five-option choice at each size.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let bad=0,n=0,scrolled=[];
const url=require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href;
const SIZES=[[1280,600],[1366,680],[1280,720],[1536,730],[1920,950],[390,844],[375,667],[360,640]];
await Promise.all(SIZES.map(async([w,h])=>{const pg=await(await b.newContext({viewport:{width:w,height:h}})).newPage();let seen=0;await pg.goto(url);
 for(const lang of ['id','en'])for(const st of ['A','E']){
  await pg.evaluate(lang=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:0,p:0,echo:null,notes:[],met:[],seen:['alin'],picks:{},grams:500,tries:1,scaleDone:1,foldDone:1,angDone:1,scaleStep:1,wts:[],big:false})),lang);await pg.reload();
  for(let turn=0;turn<40;turn++){
   // Page on to the next choice list, taking a pin when the street asks for one.
   const k=await pg.evaluate(()=>{for(let i=0;i<200;i++){const o=document.querySelector('.opts');if(o)return o.children.length;const x=document.querySelector('.pin')||document.querySelector('#next');if(!x)return 0;x.click()}return 0});
   if(!k)break;const s=await pg.evaluate(()=>JSON.parse(localStorage.getItem('lanterns-proto-v2')).s+1);n++;seen++;
   const look=()=>pg.evaluate(()=>{const o=document.querySelector('.opts'),r=x=>x.getBoundingClientRect(),app=r(document.querySelector('#app')),box=r(o),hit=x=>{const q=r(x);return document.elementFromPoint(q.x+q.width/2,q.bottom-5)?.closest('button')===x&&q.bottom<=box.bottom+1&&q.top>=box.top-1};
     return {all:[...o.children].every(hit),last:hit(o.lastElementChild),back:r(document.querySelector('#prev')).bottom<=app.bottom,clear:r(document.querySelector('.card')).top>=r(document.querySelector('#nb')).bottom,x:box.x+box.width/2,y:box.y+box.height/2}});
   const a=await look();let last=a.last;
   if(!a.all){scrolled.push([w+'x'+h,lang,st,s,k].join(' '));await pg.mouse.move(a.x,a.y);await pg.mouse.wheel(0,2000);for(let i=0;i<20&&!last;i++){await pg.waitForTimeout(100);last=(await look()).last}}
   if(!last||!a.back||!a.clear){bad++;console.log('FAIL',w+'x'+h,lang,st,'scene',s,'options',k,JSON.stringify(a))}
   if(process.env.SHOT&&k===5&&st==='A')await pg.screenshot({path:`${process.env.SHOT}/${lang}-${w}x${h}.png`});
   await pg.evaluate(st=>(document.querySelector(`.opts [data-o="${st}"]`)||document.querySelector('.opt')).click(),st)}}
 if(seen<4*4){bad++;console.log('FAIL',w+'x'+h,'only saw',seen,'choices')}}));
console.log(n-bad,'of',n,'pass; needed scrolling:',scrolled.length?scrolled.join(', '):'none');await b.close();process.exit(bad?1:0)})();
