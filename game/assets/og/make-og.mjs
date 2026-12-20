import { chromium } from '/opt/node-tools/node_modules/playwright/index.mjs';
const b = await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const p = await b.newPage({viewport:{width:1280,height:720}});
await p.goto('http://localhost:8123/'); await p.waitForTimeout(3000);
const base = () => p.evaluate(()=>{
  for (const id of ['startBtn','wsTitle','gear','lvb']) { const e=document.getElementById(id); if(e) e.style.visibility='hidden'; }
  for (const t of document.querySelectorAll('#title text')) if (t.textContent.trim()==='No.01') t.style.display='none';
});
await base();
await p.screenshot({path:'A.png'});
await p.evaluate(()=>{
  const r=document.getElementById('root');
  const add=(src,css)=>{const i=new Image();i.src=src;i.style.cssText='position:absolute;z-index:50;'+css;r.appendChild(i);};
  add('art/hero_happy.webp','left:-10px;bottom:-40px;height:430px;');
  {const d=document.createElement('div');d.style.cssText='position:absolute;z-index:50;right:-10px;bottom:-40px;height:430px;transform:scaleX(-1);';const i=new Image();i.src='art/hero2_happy.webp';i.style.cssText='height:430px;display:block;';d.appendChild(i);r.appendChild(d);}
});
await p.waitForTimeout(800);
await p.screenshot({path:'B.png'});
await p.evaluate(()=>{
  const r=document.getElementById('root');
  const add=(src,css)=>{const i=new Image();i.src=src;i.style.cssText='position:absolute;z-index:49;'+css;r.appendChild(i);};
  
  const t=document.createElement('div');t.textContent='디지털 범죄 예방 추리 게임';
  t.style.cssText='position:absolute;z-index:60;left:0;right:0;top:505px;text-align:center;font:400 40px "Do Hyeon";color:#10141B;';
  // place on a paper strip
  t.style.cssText+='width:fit-content;margin:auto;background:#F1EEE6;padding:6px 22px;border:3px solid #10141B;border-radius:8px;';
  r.appendChild(t);
});
await p.waitForTimeout(800);
await p.screenshot({path:'C.png'});
await b.close();
