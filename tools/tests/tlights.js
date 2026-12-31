// Scene 5, lights out: how much of the biscuit tin and postcards shows (tin%/cards%), and do both faces clear the text card, the top bar and the portraits on every page, in both languages?
// node tests/tlights.js [game folder] [screenshot folder]
const path=require('path'),{chromium}=require('playwright');
const G=path.resolve(process.argv[2]||__dirname+'/../../prototype'),OUT=process.argv[3];
const A={x0:.51,x1:.76,y0:.41,y1:.548},C={x0:.27,x1:.49,y0:.418,y1:.525}; // hair to chin, as parts of the picture (Cici's with her whispering hand)
(async()=>{const b=await chromium.launch();let bad=0;
await Promise.all([[360,780],[360,660],[360,612],[390,844],[412,915],[320,568],[1280,800]].map(async([w,h])=>{const pg=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:OUT?2:1});
await pg.goto(require('url').pathToFileURL(G+'/index.html').href);
for(const lang of ['en','id']){let out=[];for(let p=0;p<20;p++){
await pg.evaluate(([lang,p])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s:4,p,notes:[],met:[],seen:[],picks:{},pid:{},scaleDone:1,foldDone:1,angDone:1})),[lang,p]);await pg.reload();
const o=await pg.evaluate(()=>{const r=e=>e&&e.getBoundingClientRect().toJSON(),bg=[...document.querySelectorAll('img.bg')].pop();if(!bg)return{n:0};return{n:+((document.querySelector('.meta span:last-child')||{textContent:'/0'}).textContent.split('/')[1]),src:bg.dataset.pic||bg.getAttribute('src'),r:r(bg),fit:getComputedStyle(bg).objectPosition,card:r(document.querySelector('.card'))||{y:1e4},cast:[...document.querySelectorAll('.cast .fig')].map(r),phone:r(document.querySelector('.phone'))}});
if(p>=o.n)break;if(!o.src.includes('biscuit-tin')){out.push('other');continue}
const s=Math.max(o.r.width/1008,o.r.height/2190),iw=1008*s,ih=2190*s,x=o.r.x+(o.r.width-iw)/2,y=o.r.y+(o.r.height-ih)*parseFloat(o.fit.split(" ")[1])/100;
const v=[];for(const [n,f] of [['alin',A],['cici',C]]){const q={l:x+f.x0*iw,r:x+f.x1*iw,t:y+f.y0*ih,b:y+f.y1*ih};if(q.b>o.card.y)v.push(n+' card '+Math.round(q.b-o.card.y));if(q.t<o.phone.y+50)v.push(n+' top '+Math.round(q.t-o.phone.y));if(o.cast.some(c=>c.x<q.r&&c.x+c.width>q.l&&c.y<q.b&&c.y+c.height>q.t))v.push(n+' portrait')}
if(v.length)bad++;const see=(a,b)=>Math.max(0,Math.min(100,Math.round(100*(o.card.y-y-a*ih)/((b-a)*ih))));out.push((v.join('+')||'ok')+' '+see(.512,.619)+'/'+see(.582,.622));
if(OUT&&(w===360))await pg.screenshot({path:`${OUT}/${w}x${h}-${lang}-${p}.png`})}
console.log(w+'x'+h,lang,out.join(' | '))}await pg.close()}));
await b.close();console.log(bad?bad+' pages with a face covered':'every face clear');process.exit(bad?1:0)})();
