const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const vps=JSON.parse(process.env.VP||'[[390,844]]');
for(const vp of vps){const pg=await b.newPage({viewport:{width:vp[0],height:vp[1]}});
await pg.goto(require('url').pathToFileURL('/home/user/lanterns-bandung-1969/prototype/index.html').href);
for(const lang of ['en','id'])for(const big of [0,1]){const nS=await pg.evaluate(l=>STORY[l].scenes.length,lang);const r=[];
for(let s=0;s<nS;s++){let N=99;for(let p=0;p<N;p++){
await pg.evaluate(([lang,big,s,p])=>localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p,notes:[],met:['cici','hwa','koko','bun','mama','papa','yenny','imas','fransiska'],seen:['alin','cici','hwa','koko','bun','mama','papa','yenny','imas','fransiska'],picks:{},scaleDone:1,foldDone:1,angDone:1,big:!!big})),[lang,big,s,p]);await pg.reload();
const o=await pg.evaluate(()=>{const m=document.querySelector('.meta span:last-child');const N=m&&+(m.textContent.split('/')[1]||0);const c=document.querySelector('.card:not(.up):not(.scale)');const t=c&&c.querySelector('.body');return {N,f:t?(innerHeight-c.getBoundingClientRect().top)/innerHeight:null,ch:t?t.textContent.length:0,np:t?t.querySelectorAll('p').length:0}});
if(o.N)N=o.N;if(o.f!==null)r.push({s,p,...o})}}
const fs=r.map(x=>x.f).sort((a,b)=>a-b);const pct=q=>Math.round(fs[Math.floor(q*(fs.length-1))]*100);
console.log(vp.join('x'),lang,big?'A+':'A ',`pages ${r.length} median ${pct(.5)}% p90 ${pct(.9)}% max ${pct(1)}% over-48% ${r.filter(x=>x.f>0.48).length}`);
if(process.env.LIST&&!big)console.log(r.filter(x=>x.f>0.48).map(x=>`s${x.s+1}p${x.p+1}:${Math.round(x.f*100)}%/${x.ch}c/${x.np}p`).join(' '));
}await pg.close()}await b.close()})();
