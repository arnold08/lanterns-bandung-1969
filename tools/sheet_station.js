// Draws Alin's pencil sketch of the station for the wall game in scene 17 (storyline A, when Cici has the diary or the hug), and saves the small picture
// that goes into ../prototype/index.html as STATION (base64): node sheet_station.js station-sheet.jpg
// The page is 320 by 240. Everything lies on rays out of DV, the vanishing point: ray(x,y,s) is the point a share s of the way from DV to (x,y).
const DV=[136,120],ray=(x,y,s)=>[DV[0]+(x-DV[0])*s,DV[1]+(y-DV[1])*s];
const far=k=>1/(1+k); // how big a thing k steps away looks
// One pencil line: gone over twice, a little bowed. The wobble comes from the line's own numbers, so it is the same each time it is drawn.
function pen(a,b,w=1,o=.75){let r=Math.abs(Math.sin(a[0]*12.9+a[1]*78.2+b[0]*37.7+b[1]*4.1)*43758.5)%1;const rnd=()=>(r=(r*97.13+.317)%1)-.5,f=n=>n.toFixed(1),l=Math.hypot(b[0]-a[0],b[1]-a[1]),j=Math.min(1.5,l*.02);
  return [1,.5].map(k=>`<path pathLength="1" stroke-width="${f(w)}" opacity="${(o*k).toFixed(2)}" d="M${f(a[0]+rnd()*j)} ${f(a[1]+rnd()*j)}Q${f((a[0]+b[0])/2+rnd()*j*2)} ${f((a[1]+b[1])/2+rnd()*j*2)} ${f(b[0]+rnd()*j)} ${f(b[1]+rnd()*j)}"/>`).join('')}
const chain=(p,w,o)=>p.slice(1).map((q,i)=>pen(p[i],q,w,o)).join(''),shade=(p,o)=>`<polygon class="fl" opacity="${o}" points="${p.map(q=>q.map(n=>n.toFixed(1)).join()).join(' ')}"/>`;
const RAILS=[[4,244],[92,244]],EAVES=[[232,-8],[326,30],[-6,44],[-6,78]],LEAD=RAILS.concat(EAVES);
const HALF=.48; // the lines stop here until the point is found
const drwLead=(to,from=1)=>LEAD.map(([x,y],i)=>pen(ray(x,y,from),to?to.map?to:ray(x,y,to):DV,i<2?1.8:1.4,.8)).join('');
const PILLARS=[1.02,.66,.46,.34,.26,.2];
function drwDepth(){let h='';
  PILLARS.forEach(s=>{const a=ray(296,18,s),b=ray(296,226,s),w=7*s;h+=pen(a,b,1.5*s+.4)+pen([a[0]+w,a[1]],[b[0]+w,b[1]],1.2*s+.4)+shade([[a[0]+w*.5,a[1]],[a[0]+w,a[1]],[b[0]+w,b[1]],[b[0]+w*.5,b[1]]],.25);
    h+=pen(ray(296,46,s),ray(250,8,s),1.1*s+.3,.6)+pen(ray(232,-8,s),ray(326,30,s),1.2*s+.3,.6)});            // the posts, their brackets and the beams
  [.8,.52,.36,.27].forEach(s=>{const a=ray(-6,68,s),b=ray(-6,172,s);h+=pen([a[0]+20*s,a[1]],[b[0]+20*s,b[1]],2*s+.3,.65)}); // the platform across the track
  h+=pen(ray(-6,172,1),ray(-6,172,.16),1.1,.6)+pen(ray(-6,184,1),ray(-6,184,.16),.9,.45);
  h+=chain([[60,113],[76,104],[92,107],[108,99],[122,106],[134,103],[146,108],[158,104]],.9,.4);                 // trees and hills
  return h}
const BOX=[['62 96 150 112'],['0 118 160 120'],['148 0 150 112']];
const DRAW=[
  // the edge of the platform: off on its own, right, across the rails
  [()=>chain([[150,244],[186,182],[214,132]],2,.85)+chain([[128,244],[168,176],[206,132]],1.1,.6),
   ()=>pen(ray(150,244,1),ray(150,244,.13),2,.9)+pen(ray(126,244,1),ray(126,244,.13),1.2,.65)+[0,.35,.8,1.4,2.2,3.2,4.6].map(k=>{const s=far(k)*.93;return pen(ray(150,244,s),ray(176,244,s),1.2*s+.3,.6)}).join('')+pen(ray(176,244,1),ray(176,244,.13),.9,.45)+pen(ray(126,244,.13),ray(176,244,.13),1.2,.9),
   ()=>pen([150,244],[52,134],2,.85)+pen([126,244],[40,140],1.1,.6)],
  // the sleepers of the wet track: evenly spaced, crowded at the near end, right
  ...[[k=>1-k*.082,k=>Math.max(.13,1-Math.pow(k/10,2)*.87),k=>far(k*.27)*.97]].map(fs=>fs.map(f=>()=>{let h='';for(let k=0;k<24;k++){const s=f(k);if(s<.13||f(k-1)<=.13)continue;const a=ray(-22,244,s),b=ray(112,244,s),t=7*s;h+=pen(a,b,1.3*s+.3,.8)+pen([a[0]+t*.2,a[1]+t],[b[0]+t*.1,b[1]+t],1*s+.3,.6)+shade([a,b,[b[0],b[1]+t],[a[0],a[1]+t]],.16)}
    return h+[[36,.9,.7],[60,.62,.5],[44,.45,.37]].map(([x,p,q])=>pen(ray(x,244,p),ray(x,244,q),.8,.5)).join('')})),
  // the lamps: right, all one size, bigger the farther away
  ...[[s=>s,()=>.6,s=>.27/s+.05]].map(fs=>fs.map(f=>()=>[1,.62,.42,.3].map(s=>{const [x,y]=ray(262,4,s),z=f(s),l=22*z,w=11*z;return pen([x,y],[x,y+l],1*z+.3,.85)+chain([[x-w,y+l+9*z],[x-w*.3,y+l],[x+w*.3,y+l],[x+w,y+l+9*z],[x-w,y+l+9*z]],1.3*z+.3,.9)+shade([[x-w*.3,y+l],[x+w*.3,y+l],[x+w,y+l+9*z],[x-w,y+l+9*z]],.4)+chain([[x-w*.4,y+l+9*z],[x,y+l+14*z],[x+w*.4,y+l+9*z]],1*z+.2,.7)}).join('')))];
const FITS=[1,2,0]; // which of the three is right
// The last touches, which nobody has to choose: shadow under the roof, and the wet platform.
const drwLast=()=>shade([ray(232,-8,1),ray(326,30,1),ray(326,30,.1),ray(232,-8,.1)],.16)+Array.from({length:15},(_,i)=>{const s=far(i*.2);return pen(ray(240,-4,s),ray(322,29,s*.96),.8,.35)}).join('')+shade([ray(-6,44,1),ray(-6,78,1),DV],.2)
  +PILLARS.slice(0,4).map(s=>{const [x,y]=ray(296,226,s);return [0,1,2].map(i=>pen([x-2+i*3*s,y+4*s],[x-2+i*3*s,y+(26-i*5)*s],.8,.35)).join('')}).join('')+[[232,.95,20],[215,.62,13],[262,.46,9]].map(([x,p,r])=>{const [u,v]=ray(x,226,p);return chain(Array.from({length:11},(_,i)=>[u+r*Math.cos(i*.628),v+r*.2*Math.sin(i*.628)]),.7,.45)+pen([u-r*.5,v],[u+r*.35,v],.6,.35)}).join('')+`<text x="284" y="232" text-anchor="end">Stasiun Bandung, 1969</text>`;
const FIN=drwLead(0)+drwDepth()+DRAW.map((d,i)=>d[FITS[i]]()).join('')+drwLast();
(async()=>{const {chromium}=require('playwright'),b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:300}});
 await p.setContent(`<style>body{margin:0;background:radial-gradient(circle at 50% 45%,#f7efdc 55%,#eadfc4)}svg{display:block;width:400px;height:300px}path{fill:none;stroke:#3f3c3e;stroke-linecap:round;stroke-linejoin:round}.fl{fill:#3f3c3e}text{font:italic 11px Georgia,serif;fill:#3f3c3e}</style><svg viewBox="0 0 320 240">${FIN}</svg>`);
 await p.screenshot({path:process.argv[2],type:'jpeg',quality:72});await b.close()})();
