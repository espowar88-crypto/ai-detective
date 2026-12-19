/* 최종 엔딩(수료식) 자동 진행: node tools/c5.js [hero|hero2] [rm]
   기록 네 개를 넣고 책상 → 수료식 봉투 → 컷신 → 수료증까지. 화면은 /tmp/c5/ */
const {chromium}=require('playwright');const path=require('path'),fs=require('fs');(async()=>{
const HR=process.argv[2]||'hero',RM=process.argv[3]==='rm',D='/tmp/c5'+(RM?'rm':'');fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D,{recursive:true});
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});
await p.addInitScript(()=>{try{speechSynthesis.speak=u=>(window.__tts=window.__tts||[]).push(u.text)&&setTimeout(()=>{u.onend&&u.onend()},300);speechSynthesis.cancel=()=>{};HTMLMediaElement.prototype.play=function(){(window.__au=window.__au||[]).push(this.getAttribute('src')||this.src);setTimeout(()=>{this.onended&&this.onended()},300);return Promise.resolve()};HTMLMediaElement.prototype.pause=function(){};window.print=()=>{window.__printed=1}}catch(e){}});
const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_FILE_NOT_FOUND|Failed to load resource/.test(m.text()))er.push(m.text())});
let n=0;const W=t=>p.waitForTimeout(t),shot=async t=>p.screenshot({path:`${D}/${String(n++).padStart(2,'0')}_${t}.png`});
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await W(600);
await p.evaluate(()=>localStorage.clear());await p.reload();await W(600);
if(RM)await p.evaluate(()=>setReduce(true));
/* 잠김 확인 */
await p.click('#startBtn');await W(700);await p.click(`#pick button[data-h="${HR}"]`);await W(1400);await shot('desk_lock');
await p.click('#fin5');await W(600);const lockedOk=await p.evaluate(()=>document.getElementById('book').classList.contains('hide'));if(!lockedOk)er.push('잠긴 봉투가 열림');
await p.evaluate(()=>{localStorage.setItem('casefile-proto-results',JSON.stringify([1,2,3,4].map(cs=>({cs,lv:'가',hero:'hero',at:'',stopped:false,log:[],aac:[]}))));reset()});await W(500);
await p.click('#startBtn');await W(700);await p.click(`#pick button[data-h="${HR}"]`);await W(1400);await shot('desk_open');
await p.click('#fin5');await W(2600);
for(let g=0;g<40;g++){const vis=await p.evaluate(()=>!document.getElementById('book').classList.contains('hide'));if(!vis)break;await W(RM?600:3200);await shot('cut');await p.click('#next',{timeout:3000}).catch(()=>{});await W(400)}
await p.evaluate(()=>{window.__sc=[];const r=document.getElementById('root');let last=0;setInterval(()=>{if(r.scrollTop!==last){last=r.scrollTop;window.__sc.push([performance.now()|0,last,document.activeElement&&(document.activeElement.id||document.activeElement.tagName)])}},50)});await W(4500);console.log('sc',JSON.stringify(await p.evaluate(()=>window.__sc)));await shot("cert");console.log("scrolled",JSON.stringify(await p.evaluate(()=>{const o=[];document.querySelectorAll("*").forEach(e=>{if(e.scrollTop||e.scrollLeft)o.push((e.id||e.className)+":"+e.scrollTop)});return o})));
await p.fill('#cls5','햇살반');await p.click('#print5');await W(300);await shot('cert_name');
const info=await p.evaluate(()=>({tts:window.__tts||[],au:(window.__au||[]).filter(x=>/voice/.test(x)),printed:window.__printed,cls:localStorage.getItem('casefile-class-name')}));
console.log(JSON.stringify(info,null,1));console.log('오류',er.length,er);await b.close()})();
