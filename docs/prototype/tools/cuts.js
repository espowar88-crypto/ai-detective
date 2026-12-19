// 12-18 모든 사건 컷신(5 = 최종 엔딩 수료식): 말풍선끼리 겹침 + 화면 사진(OUT/<사건>_<컷>_<번호>.png)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const er=[];p.on('pageerror',e=>er.push(e.message));
const OUT=process.argv[2]||'/tmp/cuts';require('fs').mkdirSync(OUT,{recursive:true});
await p.goto('file:///home/user/ai-detective/docs/prototype/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{S.sound=false;setReduce(true);speak=(t,cb)=>{cb&&setTimeout(cb,10)}});
const bad=[];
for(const c of [1,2,3,4,5]){await p.evaluate(c=>{if(c===5){CASE=5;CC={end:END5}}else setCase(c)},c);
for(const k of (c===5?['end']:['open',1,2,3,4,5,'end'])){const ok=await p.evaluate(k=>{H='hero';const P=k==='open'?(CASE===1?PAGES:CS.pages):(CASE===1?CUTS:CC)[k];if(!P)return false;playCut(typeof P==='function'?P():P,{done:()=>{}});return true},k);if(!ok)continue;await p.waitForTimeout(400);
 for(let g=0;g<40;g++){await p.evaluate(()=>{cutWait(false);step()});await p.waitForTimeout(220);
  const over=await p.evaluate(()=>steps[si]&&steps[si].over!==undefined);
  if(over){await p.waitForTimeout(300);
   const r=await p.evaluate(()=>{const pg=[...document.querySelectorAll('.page:not(.gone):not(.off)')].pop();if(!pg)return [];const bs=[...pg.querySelectorAll('.pn.on .sbx,.pn.on .bub')].map(e=>{const r=e.getBoundingClientRect();return {t:e.textContent.slice(0,24),x:r.left,y:r.top,r:r.right,b:r.bottom}});const o=[];
    for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const A=bs[i],B=bs[j];const w=Math.min(A.r,B.r)-Math.max(A.x,B.x),h=Math.min(A.b,B.b)-Math.max(A.y,B.y);if(w>4&&h>4)o.push(A.t+' ⟷ '+B.t)}return o});
   if(r.length)bad.push(`${c} ${k} ${g}: `+r.join(' / '));await p.screenshot({path:`${OUT}/${c}_${k}_${String(g).padStart(2,'0')}.png`});}
  if(await p.evaluate(()=>mode!=='book'))break}
 await p.evaluate(()=>{try{finishCut()}catch(e){}mode=''});}}
console.log('겹침',bad.length);bad.forEach(x=>console.log(' ',x));console.log('오류',er);await b.close()})()
