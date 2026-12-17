const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});const er=[];p.on('pageerror',e=>er.push(e.message));
const OUT=process.argv[2]||'/tmp/bubs1';
await p.goto('file:///home/user/work/proto/index.html');await p.waitForTimeout(1000);
await p.evaluate(()=>{S.sound=false;setReduce(true)});
let n=0;
for(const k of ['open',1,2,3,4,5,'end']){await p.evaluate(k=>{H='hero';playCut(k==='open'?PAGES:CUTS[k](),{done:()=>{}})},k);await p.waitForTimeout(500);
 for(let g=0;g<30;g++){await p.evaluate(()=>{cutWait(false);step()});await p.waitForTimeout(250);
  const over=await p.evaluate(()=>steps[si]&&steps[si].over!==undefined);
  if(over){await p.evaluate(()=>document.querySelectorAll('.page').forEach(x=>x.classList.remove('focus')));await p.waitForTimeout(200);
   await p.screenshot({path:`${OUT}/full_${k}_${g}.png`});const els=await p.$$('.page:not(.gone):not(.off) .bub, .page:not(.gone):not(.off) .sbx');
   for(const e of els){const bb=await e.boundingBox();if(!bb||bb.width<5)continue;const x=Math.max(0,bb.x-50),y=Math.max(0,bb.y-50);await p.screenshot({path:`${OUT}/bb_${String(n).padStart(2,'0')}_${k}.png`,clip:{x,y,width:Math.min(1280-x,bb.width+100),height:Math.min(720-y,bb.height+110)}});n++}}
  if(await p.evaluate(()=>mode!=='book'))break}
 await p.evaluate(()=>{try{finishCut()}catch(e){}mode=''});}
console.log(n,er);await b.close()})()
