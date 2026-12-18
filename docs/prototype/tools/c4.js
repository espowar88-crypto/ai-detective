/* 사건 No.04 시험판 자동 진행: node tools/c4.js 가 [hero|hero2]
   브라우저 음성은 0.3초 뒤 끝난 것으로 바꿔 빨리 돈다. 장면마다 /tmp/c4<단계>/에 화면을 찍는다 */
const {chromium}=require('playwright');const path=require('path');(async()=>{
const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({viewport:{width:1280,height:720}});
await p.addInitScript(()=>{try{speechSynthesis.speak=u=>(window.__tts=window.__tts||[]).push(u.text)&&setTimeout(()=>{u.onend&&u.onend()},300);speechSynthesis.cancel=()=>{};HTMLMediaElement.prototype.play=function(){(window.__au=window.__au||[]).push(this.getAttribute('src')||this.src);setTimeout(()=>{this.onended&&this.onended()},300);return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){}}catch(e){}});
const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error')er.push(m.text())});
const lv=process.argv[2]||'가',HR=process.argv[3]||'hero',D='/tmp/c4'+lv;require('fs').rmSync(D,{recursive:true,force:true});require('fs').mkdirSync(D,{recursive:true});let n=0;const W=t=>p.waitForTimeout(t);
const scw=new Set();const shot=async(t)=>{(await p.evaluate(()=>{const o=[];document.querySelectorAll('*').forEach(e=>{if(e.scrollTop||e.scrollLeft){o.push(e.id||e.className);e.scrollTop=0;e.scrollLeft=0}});if(scrollX||scrollY){o.push('window');scrollTo(0,0)}return o})).forEach(x=>scw.add(x));await p.screenshot({path:`${D}/${String(n++).padStart(3,'0')}_${t||''}.png`})};
const drain=async(tag)=>{await W(900);for(let g=0;g<60;g++){const vis=await p.evaluate(()=>!document.getElementById('book').classList.contains('hide'));if(!vis)break;await W(1200);await shot('cut'+(tag||''));await p.click('#next',{timeout:3000}).catch(()=>{});}await W(1200)};
const nextVisible=()=>p.evaluate(()=>getComputedStyle(document.getElementById('nextBtn')).display!=='none'&&document.getElementById('nextBtn').textContent.includes('다음'));
const waitNext=async(ms)=>{for(let t=0;t<(ms||40000);t+=300){if(await nextVisible())return true;await W(300)}er.push('다음 버튼이 안 나옴: '+await p.evaluate(()=>FLOW[fi].type+' '+(FLOW[fi].id||FLOW[fi].key)));return false};
const nxt=async()=>{await p.click('#nextBtn');await W(500);await drain()};
const cl=async(sel,t)=>{await p.click(sel,{timeout:8000});await W(t||600)};
await p.goto('file://'+path.resolve(__dirname,'../index.html'));
await p.evaluate(()=>setInterval(()=>{const b=document.getElementById('nextBtn');if(b&&b.textContent.includes('시작')&&b.style.display==='block')b.click()},400));await W(1000);
await p.click('#gear');await W(300);await p.click(`.tLv[data-l="${lv}"]`);await W(200);await p.click('#tX');
await p.click('#startBtn');await W(700);await p.click(`#pick button[data-h="${HR}"]`);await W(1200);await shot('files');
await cl('.file[data-n="4"]',1800);await drain('op');
let guard=0;
while(guard++<60){const st=await p.evaluate(()=>({fi,n:FLOW.length,mode,t:FLOW[fi]&&FLOW[fi].type,id:FLOW[fi]&&(FLOW[fi].id||FLOW[fi].key),ans:FLOW[fi]&&FLOW[fi].ans,pool:FLOW[fi]&&FLOW[fi].pool&&FLOW[fi].pool[S.level],q:document.getElementById('qtext').textContent}));
 if(await p.evaluate(()=>!!document.getElementById('again5')))break;
 const tag=(st.id||st.t||'').replace(/\s/g,'');await W(1300);await shot(tag);
 if(st.t==='talk3'||st.t==='call4'||st.t==='msg4'){if(st.t==='msg4'&&(await p.evaluate(()=>FLOW[fi].m))===1){await p.waitForSelector('#bs',{timeout:40000});await W(400);await shot(tag+'_stop');await cl('#bs',600)}await waitNext();await shot(tag+'_end');await nxt();continue}
 if(st.t==='ask'){for(const a of await p.$$('#play .ch.ask')){await a.click();await W(1500)}await waitNext();await shot(tag+'_end');await nxt();continue}
 if(st.t==='bank4'){const rows=await p.$$('#play .c4row');await rows[0].click();await W(900);await shot(tag+'_wrong');await rows[2].click();await W(900);await rows[3].click();await W(1500);await shot(tag+'_ok');await waitNext();await shot(tag+'_end');await nxt();continue}
 if(st.t==='order4'){const n=await p.$$eval('#play .c4card',e=>e.length);const wrongK=n-1;await cl(`#play .c4card[data-k="${wrongK}"]`,700);await shot(tag+'_wrong');
  for(let k=0;k<n;k++){await cl(`#play .c4card[data-k="${k}"]`,1300);if(k===1)await shot(tag+'_mid')}await waitNext();await shot(tag+'_end');await nxt();continue}
 if(st.t==='pick3'||st.t==='opt4'){const sel=st.t==='pick3'?'.ch':'.c4opt';const wrong=st.pool.find(v=>v!==st.ans);if(wrong){await cl(`#play ${sel}[data-v="${wrong}"]`,900);await shot(tag+'_wrong')}await cl(`#play ${sel}[data-v="${st.ans}"]`,800);await waitNext();await shot(tag+'_ok');await nxt();continue}
 if(st.t==='sort4'){await p.waitForSelector('#play .c4item',{timeout:30000});let wrongDone=false;for(let g=0;g<20;g++){const it=await p.$('#play .c4item');if(!it)break;await W(500);
   const ok=await p.evaluate(()=>{const l=document.querySelector('#play .c4item').textContent;return /연필|지우개|책|우산/.test(l)&&!/카드|가입|비밀번호/.test(l)});
   if(!wrongDone){await cl(ok?'#bNo':'#bOk',700);await shot(tag+'_wrong');wrongDone=true}await cl(ok?'#bOk':'#bNo',900);if(g===2)await shot(tag+'_mid');
   for(let t=0;t<30;t++){if(await p.$('#play .c4item')||await nextVisible())break;await W(300)}if(await nextVisible())break}
  await waitNext();await shot(tag+'_end');await nxt();continue}
 if(st.t==='org4'){await cl('#play .c4role[data-k="0"]',500);for(let k=0;k<4;k++){await cl(`#play .c4ev[data-k="${k}"]`,700);if(k===0){await cl(`#play .c4role[data-k="1"]`,700);await shot(tag+'_wrong')}await cl(`#play .c4role[data-k="${k}"]`,900)}await shot('org_done');await waitNext();await shot('org_end');await nxt();continue}
 if(st.t==='habit4'){for(let k=0;k<5;k++){await cl(`#play .c4hab[data-k="${k}"]`,900)}await waitNext();await shot('hab_end');await nxt();continue}
 er.push('모르는 장면 '+JSON.stringify(st));break}
await W(1500);await shot('result');if(!await p.$('#again5'))er.push('결과 화면이 안 나옴');
const log=await p.evaluate(()=>JSON.parse(localStorage.getItem('casefile-proto-results')||'[]').pop());
console.log(lv,HR,'오류',er.length,er.slice(0,8),'스크롤된 곳(검사 도구 클릭 탓)',[...scw]);console.log(JSON.stringify(log&&log.log.filter(x=>!x.info)));
const tts=await p.evaluate(()=>[...new Set(window.__tts||[])]);console.log('녹음 없이 기계음으로 읽은 문장',tts.length);tts.forEach(t=>console.log('  TTS:',t));
const au=await p.evaluate(()=>[...new Set(window.__au||[])]);const fs=require('fs');const bad=au.filter(s=>/voice\//.test(s)&&!fs.existsSync(require('path').join(__dirname,'..',decodeURI(s.replace(/^.*?(voice\/)/,'$1')))));console.log('녹음 재생',au.filter(s=>/voice\//.test(s)).length,'개, 없는 파일',bad);
await b.close()})();
