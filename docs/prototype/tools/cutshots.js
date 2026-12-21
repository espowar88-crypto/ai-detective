// 사용: 위와 같은 서버를 띄우고 HS=hero,hero2 ONLY=1,2 node docs/prototype/tools/cutshots.js /tmp/shots  (모든 컷신 쪽을 칸을 다 켠 채로 찍음)
// 모든 컷신 쪽을 한 장씩 찍는다(전체 칸 켠 상태)
const {chromium}=require('playwright');const fs=require('fs');
const URL='http://127.0.0.1:8765/index.html',OUT=process.argv[2]||'/tmp/shots';fs.mkdirSync(OUT,{recursive:true});
const HS=(process.env.HS||'hero').split(',');const ONLY=(process.env.ONLY||'1,2,3,4,5').split(',').map(Number);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const er=[];p.on('pageerror',e=>er.push(e.message));
await p.goto(URL);await p.waitForTimeout(1200);
await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation:none!important}'});
await p.evaluate(()=>{S.sound=false;try{setReduce(true)}catch(e){};window.speak=()=>{};});
for(const c of ONLY)for(const h of HS){
 const keys=await p.evaluate(([c,h])=>{H=h;if(c===5){CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5};return ['end']}setCase(c);return ['open',...Object.keys(CC)]},[c,h]);
 for(const k of keys){const np=await p.evaluate(k=>{const P=k==='open'?CS.pages:CC[k]();playCut(P,{done:()=>{}});return P.length},k);
  for(let pi=0;pi<np;pi++){await p.evaluate(pi=>{cam.style.transform='none';const pgs=[...cam.querySelectorAll('.page')];pgs.forEach((g,i)=>{g.style.display=i===pi?'':'none';g.classList.remove('off','gone','focus');g.style.transform='none';g.style.opacity='1';g.style.filter='none'});
   const g=pgs[pi];g.querySelectorAll('.pn').forEach(x=>{x.classList.add('on');x.style.transform='none';x.style.filter='none'});g.querySelectorAll('svg.bo,svg.bt').forEach(s=>s.remove());decorBubs(g)},pi);await p.evaluate(()=>Promise.all([...cam.querySelectorAll("img")].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r}))));await p.waitForTimeout(700);
   await p.screenshot({path:`${OUT}/c${c}_${h}_${k}_${pi}.png`})}}}
console.log('errors',er);await b.close()})()
