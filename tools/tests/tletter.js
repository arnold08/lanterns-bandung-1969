// Alin's reply letter on its two pages, on every storyline in both languages: page one ends with Ci Hwa, page two starts with the chosen path over its own picture
// and is the only one signed; together they are the whole letter in the notebook's order; and what matters in the picture clears the card and the top buttons.
// SHOTS=/folder saves pictures. LOW: what must stay above the card, HIGH: the top of the highest face, both as a share of the picture's height.
const {chromium}=require('playwright');const LOW={A:.47,B:.545,C:.475,D:.45,E:.53},HIGH={A:.36,B:.385,C:.355,D:.355,E:.4};
(async()=>{const b=await chromium.launch();let bad=0,n=0;
for(const [w,h] of [[390,844],[360,640],[412,915],[375,667],[320,568]])for(const lang of ['en','id'])for(const st of 'ABCDE'){const pg=await b.newPage({viewport:{width:w,height:h}}),fail=[];pg.on('pageerror',e=>fail.push(e.message));
 await pg.goto(require('url').pathToFileURL(require('path').resolve(__dirname,'../../prototype/index.html')).href);
 await pg.evaluate(([lang,st])=>{const s=STORY[lang].scenes.length-1;localStorage.setItem('lanterns-proto-v2',JSON.stringify({lang,view:'play',s,p:0,notes:[],nbIntro:1,met:[],seen:['alin'],picks:{},pid:{bp1:'becak',bp2:'o2',bp3:st,bp4:'home',hwa:'business',bp5:'hug',bp6:'canals'}}))},[lang,st]);await pg.reload();
 let i=0;while(!await pg.$('#reply')&&i++<30)await pg.click('#next');
 const look=()=>pg.evaluate(()=>{const m=[...document.querySelectorAll('img.bg')].pop(),r=m.getBoundingClientRect(),y=document.querySelector('#reply');return {t:[...y.querySelectorAll('.letter p')].map(p=>p.textContent),pic:m.dataset.pic||m.getAttribute('src'),top:r.top,ht:Math.max(r.height,0),wd:r.width,nat:m.naturalHeight/m.naturalWidth,card:document.querySelector('.card').getBoundingClientRect().top,bar:document.querySelector('.top').getBoundingClientRect().bottom}});
 const one=await look();if(process.env.SHOTS&&st==='A')await pg.screenshot({path:`${process.env.SHOTS}/${lang}-${w}-1.png`});
 await pg.click('#next');await pg.waitForTimeout(900);const two=await look();if(process.env.SHOTS)await pg.screenshot({path:`${process.env.SHOTS}/${lang}-${w}-${st}.png`});
 const want=await pg.evaluate(([lang,st])=>{const E=EPILOGUE[lang],c=E.choices;return [[E.open,c.bp1.becak,c.bp2.o2,c.bp4.home,c.hwa.business],[c.bp3[st],c.bp5['hug_'+st],c.bp6.canals,E.close]]},[lang,st]);
 if(JSON.stringify([one.t,two.t])!==JSON.stringify(want))fail.push('wording or order');
 if(!one.pic.includes('reply72'))fail.push('page one '+one.pic);if(!two.pic.includes('/'+st.toLowerCase()+'18-'))fail.push('page two '+two.pic);
 const full=two.wd*two.nat,y0=two.top,low=y0+LOW[st]*full,high=y0+HIGH[st]*full;
 if(low>two.card)fail.push(`card covers ${Math.round(low-two.card)}px`);if(high<two.bar-20)fail.push(`cut at the top ${Math.round(high)}`);
 await pg.click('#next');if(await pg.$('#reply'))fail.push('a third page');
 n++;if(fail.length){bad++;console.log('FAIL',w+'x'+h,lang,st,fail.join(' | '))}await pg.close()}
console.log(n-bad,'of',n,'pass');await b.close();process.exit(bad?1:0)})();
