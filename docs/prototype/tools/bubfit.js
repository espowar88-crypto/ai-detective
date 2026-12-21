// 사용: 위와 같은 서버를 띄우고 node docs/prototype/tools/bubfit.js  (ONLY=1,3 으로 사건 고르기, GAP=6 여유 픽셀)
// FIX 줄 = 꼬리가 인물에 닿음. fit 값보다 조금 짧게 --tl(또는 sbox 넷째 칸 [x,y,tl])을 준다. null이면 말풍선 몸통을 옮겨야 한다.
// 꼬리(.bub의 --px 꼬리, .sbx.pt 꼬리)마다 인물(설록·보라 그림 합침, 8px 여유)에 닿지 않는 가장 긴 --tl을 찾는다.
const {chromium}=require('playwright');const {PNG}=require('pngjs');const fs=require('fs');
const URL='http://127.0.0.1:8765/index.html';const ONLY=(process.env.ONLY||'1,2,3,4,5').split(',').map(Number);const GAP=+(process.env.GAP||8);
const W=1280,Hh=720;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:Hh}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(URL);await p.waitForTimeout(1200);
await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}.aud-hide *{visibility:hidden!important}.aud-hide .aud-on,.aud-hide .aud-on *{visibility:visible!important}'});
await p.evaluate(()=>{S.sound=false;try{setReduce(true)}catch(e){};window.speak=()=>{};});
async function shot(ids){await p.evaluate(ids=>{document.body.classList.add('aud-hide');document.querySelectorAll('.aud-on').forEach(e=>e.classList.remove('aud-on'));ids.forEach(id=>document.querySelector(`[data-aud="${id}"]`).classList.add('aud-on'))},ids);
 if(!ids.length)return new Uint8Array(W*Hh);const png=PNG.sync.read(await p.screenshot({omitBackground:true}));const a=new Uint8Array(W*Hh);for(let i=0;i<a.length;i++)a[i]=png.data[i*4+3]>100?1:0;return a}
function dil(a,r){const o=new Uint8Array(W*Hh);const t=new Uint8Array(W*Hh);for(let y=0;y<Hh;y++){let last=-1e9;for(let x=0;x<W;x++){if(a[y*W+x])last=x;if(x-last<=r)t[y*W+x]=1}last=1e9;for(let x=W-1;x>=0;x--){if(a[y*W+x])last=x;if(last-x<=r)t[y*W+x]=1}}
 for(let x=0;x<W;x++){let last=-1e9;for(let y=0;y<Hh;y++){if(t[y*W+x])last=y;if(y-last<=r)o[y*W+x]=1}last=1e9;for(let y=Hh-1;y>=0;y--){if(t[y*W+x])last=y;if(last-y<=r)o[y*W+x]=1}}return o}
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if(((yi>y)!=(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function tri(P,O){let n=0;const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]);for(let y=Math.max(0,Math.floor(Math.min(...ys)));y<=Math.min(Hh-1,Math.ceil(Math.max(...ys)));y++)for(let x=Math.max(0,Math.floor(Math.min(...xs)));x<=Math.min(W-1,Math.ceil(Math.max(...xs)));x++)if(O[y*W+x]&&inPoly(x+.5,y+.5,P))n++;return n}
async function setup(c,k,h,pi){await p.evaluate(([c,k,h])=>{H=h;if(c===5){CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5}}else setCase(c);window._P=k==='open'?CS.pages:CC[k]();playCut(window._P,{done:()=>{}})},[c,k,h]);
 await p.evaluate(()=>Promise.all([...cam.querySelectorAll('img')].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))));await p.waitForTimeout(500);
 return p.evaluate(pi=>{document.body.classList.remove('aud-hide');cam.style.transform='none';const pgs=[...cam.querySelectorAll('.page')];pgs.forEach((g,i)=>{g.style.display=i===pi?'':'none';g.classList.remove('off','gone','focus');g.style.transform='none';g.style.opacity='1';g.style.filter='none'});
  const g=pgs[pi];g.querySelectorAll('.pn').forEach(x=>{x.classList.add('on');x.style.transform='none';x.style.filter='none'});g.querySelectorAll('svg.bo,svg.bt').forEach(s=>s.remove());decorBubs(g);let e=cam;while(e){e.style&&(e.style.background='transparent');e=e.parentElement}g.style.background='transparent';
  let n=0;return window._P[pi].map((P,ni)=>{const pn=P.el;const xs=P.poly.map(q=>q[0]),ys=P.poly.map(q=>q[1]);const A=(Math.max(...xs)-Math.min(...xs))*(Math.max(...ys)-Math.min(...ys));const o={ni,bubs:[],chars:[]};
   pn.querySelectorAll('.bub,.sbx.pt').forEach(el=>{if(!el.querySelector('svg.bo polygon,svg.bt'))return;const id='t'+(n++);el.dataset.aud=id;const cs=getComputedStyle(el);o.bubs.push({id,txt:el.innerText.replace(/\s+/g,' ').slice(0,24),tl:cs.getPropertyValue('--tl').trim(),shout:el.classList.contains('shout'),sbx:el.classList.contains('sbx')})});
   pn.querySelectorAll('img,.g').forEach(el=>{if(el.closest('.bub,.sbx,.spol,.srow,.scard,.mph'))return;if(el.tagName==='IMG'&&el.closest('.g'))return;const r=el.getBoundingClientRect();if(r.width*r.height>A*0.5||r.height<100)return;const s=(el.getAttribute('src')||'');if(/(ic|ic2|ic3|symbol|stamp|parcel|phone|step|machine|pin)_?[a-z0-9_]*\.webp$/.test(s.replace(/^.*\//,''))&&!/chief|hero/.test(s))return;const id='c'+(n++);el.dataset.aud=id;o.chars.push(id)});return o})},pi)}
for(const c of ONLY){
 const keys=await p.evaluate(c=>{H='hero';if(c===5){CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5};return ['end']}setCase(c);return ['open',...Object.keys(CC)]},c);
 for(const k of keys){const np=await p.evaluate(k=>(k==='open'?CS.pages:CC[k]()).length,k);
  for(let pi=0;pi<np;pi++){let CH={},info;
   for(const h of ['hero','hero2']){info=await setup(c,k,h,pi);for(const o of info){if(!o.bubs.length)continue;const m=await shot(o.chars);CH[o.ni]=CH[o.ni]?CH[o.ni].map((v,i)=>v|m[i]):m}}
   for(const o of info){if(!o.bubs.length)continue;const O=dil(CH[o.ni],GAP);
    for(const bb of o.bubs){let fit=null,cur=null;const def=bb.sbx?72:bb.shout?84:72;
     for(let L=def;L>=10;L-=2){const poly=await p.evaluate(([id,L])=>{const el=document.querySelector(`[data-aud="${id}"]`);el.style.setProperty('--tl',L);el.querySelectorAll('svg.bo,svg.bt').forEach(s=>s.remove());decorBubs(el.parentElement);
       const s=el.querySelector('svg.bt')||el.querySelector('svg.bo');const pg=el.querySelector('svg.bt polygon')||s.querySelectorAll('polygon')[s.querySelectorAll('polygon').length-1];const ox=el.offsetLeft+parseFloat(s.style.left||0),oy=el.offsetTop+parseFloat(s.style.top||0);
       return pg.getAttribute('points').trim().split(/\s+/).map(v=>v.split(',').map(Number)).map(([x,y])=>[x+ox,y+oy])},[bb.id,L]);
      const ov=tri(poly,O);if(ov===0){fit=L;break}}
     const cs=bb.tl?+bb.tl:def;const need=fit===null||fit<cs;
     console.log([need?'FIX':'ok ',c,k,pi,o.ni,'tl now '+(bb.tl||'-'),'fit '+fit,bb.txt].join(' | '))}}}}}
console.log('errors',er);await b.close()})()
