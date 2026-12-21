// 사용: 저장소 맨 위에서 (cd docs/prototype && python3 -m http.server 8765) 를 띄우고 node docs/prototype/tools/bubover.js http://127.0.0.1:8765/index.html /tmp/bubover
// 말풍선(몸통·꼬리)이 그림과 겹친 픽셀 수를 사건·쪽·칸별로 적는다. bg_·end_ 같은 장면 통그림은 겹칠 수밖에 없으니 눈으로 본다. pngjs 필요(npm i pngjs).
// 말풍선(몸통+꼬리)이 인물 그림의 불투명 픽셀과 겹치는지 장면마다 잰다.
const {chromium}=require('playwright');const {PNG}=require('pngjs');const fs=require('fs');
const URL=process.argv[2]||'http://127.0.0.1:8765/index.html',OUT=process.argv[3]||'/tmp/audbub';fs.mkdirSync(OUT,{recursive:true});
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(URL);await p.waitForTimeout(1200);
await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}.aud-hide *{visibility:hidden!important}.aud-hide .aud-on,.aud-hide .aud-on *{visibility:visible!important}'});
await p.evaluate(()=>{S.sound=false;try{setReduce(true)}catch(e){};window.speak=()=>{};});
const ONLY=process.env.ONLY?process.env.ONLY.split(',').map(Number):[1,2,3,4,5];const sets=[];for(const c of [1,2,3,4].filter(c=>ONLY.includes(c)))for(const h of ['hero','hero2'])sets.push([c,h]);if(ONLY.includes(5))sets.push([5,'hero'],[5,'hero2']);
const rep=[];const W=1280,Hh=720;function dil(a,r){const o=new Uint8Array(W*Hh);const t=new Uint8Array(W*Hh);for(let y=0;y<Hh;y++){let last=-1e9;for(let x=0;x<W;x++){if(a[y*W+x])last=x;if(x-last<=r)t[y*W+x]=1}last=1e9;for(let x=W-1;x>=0;x--){if(a[y*W+x])last=x;if(last-x<=r)t[y*W+x]=1}}for(let x=0;x<W;x++){let last=-1e9;for(let y=0;y<Hh;y++){if(t[y*W+x])last=y;if(y-last<=r)o[y*W+x]=1}last=1e9;for(let y=Hh-1;y>=0;y--){if(t[y*W+x])last=y;if(last-y<=r)o[y*W+x]=1}}return o}
async function mask(sel){/* sel = data-aud id; returns alpha array */
 await p.evaluate(id=>{document.body.classList.add('aud-hide');document.querySelectorAll('.aud-on').forEach(e=>e.classList.remove('aud-on'));document.querySelector(`[data-aud="${id}"]`).classList.add('aud-on')},sel);
 const buf=await p.screenshot({omitBackground:true});const png=PNG.sync.read(buf);const a=new Uint8Array(1280*720);for(let i=0;i<a.length;i++)a[i]=png.data[i*4+3]>128?1:0;return a}
for(const [c,h] of sets){
 const keys=await p.evaluate(([c,h])=>{H=h;if(c===5){CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5};return ['end']}setCase(c);return ['open',...Object.keys(CC)]},[c,h]);
 for(const k of keys){
  const np=await p.evaluate(k=>{const P=k==='open'?CS.pages:CC[k]();playCut(P,{done:()=>{}});voStop&&voStop();return P.length},k);await p.evaluate(()=>Promise.all([...cam.querySelectorAll('img')].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))));await p.waitForTimeout(700);
  for(let pi=0;pi<np;pi++){
   const items=await p.evaluate(pi=>{document.body.classList.remove('aud-hide');cam.style.transform='none';
    const pgs=[...cam.querySelectorAll('.page')];pgs.forEach((g,i)=>{g.style.display=i===pi?'':'none';g.classList.remove('off','gone','focus');g.style.transform='none';g.style.opacity='1';g.style.filter='none'});
    const g=pgs[pi];g.querySelectorAll('.pn').forEach(x=>{x.classList.add('on');x.style.transform='none';x.style.filter='none'});g.querySelectorAll('svg.bo,svg.bt').forEach(s=>s.remove());decorBubs(g);
    // 위로 조상 배경 투명
    let e=cam;while(e){e.style&&(e.style.background='transparent');e=e.parentElement}g.style.background='transparent';
    let n=0;const out=[];g.querySelectorAll('.pn').forEach((pn,pni)=>{pn.querySelectorAll('.bub,.sbx').forEach(bb=>{bb.dataset.aud='b'+n;out.push({t:'b',id:'b'+n++,pn:pni,txt:bb.innerText.replace(/\s+/g,' ').slice(0,40),style:bb.getAttribute('style')})});
     pn.querySelectorAll('img').forEach(im=>{if(im.closest('.bub,.sbx'))return;const s=im.getAttribute('src')||'';im.dataset.aud='i'+n;out.push({t:'i',id:'i'+n++,pn:pni,src:s.replace(/^.*\//,'').slice(0,40)})})});return out},pi);
   const bubs=items.filter(x=>x.t==='b'),imgs=items.filter(x=>x.t==='i');if(!bubs.length)continue;
   const im={};for(const x of imgs)im[x.id]=/^(bg_|end_|ic|symbol|stamp|phone|parcel|step|machine|pin)/.test(x.src)?await mask(x.id):dil(await mask(x.id),4);
   for(const bb of bubs){const m=await mask(bb.id);await p.evaluate(id=>{const e=document.querySelector(`[data-aud="${id}"]`);e.querySelectorAll('svg.bo polygon,svg.bt').forEach(x=>x.style.display='none')},bb.id);const mb=await mask(bb.id);await p.evaluate(id=>{const e=document.querySelector(`[data-aud="${id}"]`);e.querySelectorAll('svg.bo polygon,svg.bt').forEach(x=>x.style.display='')},bb.id);for(const x of imgs){if(x.pn!==bb.pn)continue;const a=im[x.id];let o=0,ob=0;for(let i=0;i<a.length;i++)if(a[i]&&m[i]){o++;if(mb[i])ob++}
     if(o>12){rep.push({c,h,k,pi,pn:bb.pn,txt:bb.txt,img:x.src,px:o,body:ob});}}}
   if(rep.some(r=>r.c===c&&r.h===h&&r.k===k&&r.pi===pi)){await p.evaluate(()=>document.body.classList.remove('aud-hide'));await p.screenshot({path:`${OUT}/c${c}_${h}_${k}_${pi}.png`})}
  }}}
fs.writeFileSync(OUT+'/report.json',JSON.stringify(rep,null,1));
for(const r of rep)console.log([r.c,r.h,r.k,r.pi,r.pn,'all '+r.px,'body '+r.body,r.img,r.txt].join(' | '));console.log('errors',er.length,er.slice(0,3));await b.close()})()
