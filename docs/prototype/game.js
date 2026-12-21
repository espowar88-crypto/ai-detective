/* ===== 상태 ===== */
const $=id=>document.getElementById(id);
const S={level:'가',rate:.75,sound:true,log:[],help:0,startedAt:null};
/* 빠르게 모드(12-17 선생님): 미리 보기용. 음성이 끝나기를 기다리지 않고 바로 다음으로 넘어갈 수 있다(속도는 그대로) */
S.fast=localStorage.getItem('casefile-fast')==='1';
function setFast(v){S.fast=v;if(v)cutWait(false);localStorage.setItem('casefile-fast',v?'1':'0');document.body.classList.toggle('fast',v)}
let reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function setReduce(v){reduce=v;document.body.classList.toggle('rm',v)}
setReduce(reduce);
const R=$('root');
function fit(){const k=Math.min(innerWidth/1280,innerHeight/720);R.style.transform=`translate(${(innerWidth-1280*k)/2}px,${(innerHeight-720*k)/2}px) scale(${k})`;R.style.transformOrigin='0 0'}
addEventListener('resize',fit);fit();

/* 음성: 녹음 파일이 없으므로 Web Speech API */
/* 음성: 녹음 파일(voice/*.mp3) 먼저, 없으면 브라우저 음성(ko-KR) */
const VO=/*VOMAP*/{};const VOX={};for(const k in VO){const x=k.replace(/[!?]/g,'');if(!(x in VO))VOX[x]=VO[k]}
const voKey=t=>String(t).replace(/[^가-힣0-9A-Za-z!?]/g,'');
function voFile(t){const k=voKey(String(t).replace(/^(하늘|반장님|다온):\s*/,''));const k2=k.replace(/[!?]/g,''),e=VO[CASE+'|'+k]||VO[k]||VO[CASE+'|'+k2]||VO[k2]||VOX[CASE+'|'+k2]||VOX[k2];if(!e)return null;const id=e[typeof H!=='undefined'?H:'hero']||e['*']||(e.nofb?null:e.hero);/* nofb: 다른 탐정 목소리로 대신하지 않음(기계음) */return id?'voice/'+id+'.mp3':null}
function voSplit(t){const ps=String(t).split(/(?<=[.!?])\s+/).filter(Boolean),out=[];let i=0;
 while(i<ps.length){let ok=false;for(let j=ps.length;j>i;j--){const f=voFile(ps.slice(i,j).join(' '));if(f){out.push(f);i=j;ok=true;break}}if(!ok)return null}return out}
let VA=null,VQ=0;const vRate=()=>S.rate<.8?.92:S.rate<.95?1:1.1;
function voStop(){VQ++;if(VA){try{VA.pause()}catch(e){}VA=null}try{speechSynthesis.cancel()}catch(e){}}
function voPlay(files,onEnd){const q=++VQ;let k=0;const nx=()=>{if(q!==VQ)return;if(k>=files.length){onEnd&&onEnd();return}const a=new Audio(files[k++]);VA=a;a.playbackRate=vRate();a.onended=()=>setTimeout(nx,120);a.onerror=nx;a.play().catch(nx)};nx()}
function tts(t,v,onEnd){try{const u=new SpeechSynthesisUtterance(t);u.lang='ko-KR';u.rate=S.rate*((v&&v.rate)||1);if(v&&v.pitch)u.pitch=v.pitch;if(onEnd){u.onend=onEnd;u.onerror=onEnd}speechSynthesis.speak(u)}catch(e){onEnd&&onEnd()}}
function speak(t,onEnd){if(!t){onEnd&&onEnd();return}voStop();let done=false,q0=-1;const fin=()=>{if(done)return;done=true;if(S.fast&&q0!==VQ)return;onEnd&&onEnd()};
 const fs=voSplit(String(t).replace(/^하늘:\s*/,''));if(fs)voPlay(fs,fin);else tts(t,null,onEnd?fin:null);q0=VQ;
 if(onEnd)setTimeout(fin,(fs?2500*fs.length:900+String(t).length*230/(S.rate/.75))+1500)}
/* 효과음 두 가지(등장·정답)만, 파일 없이 */
let AC=null;function tone(fs,dur){if(!S.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();let t=AC.currentTime;fs.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*dur);g.gain.linearRampToValueAtTime(.12,t+i*dur+.02);g.gain.exponentialRampToValueAtTime(.001,t+i*dur+dur*1.6);o.connect(g).connect(AC.destination);o.start(t+i*dur);o.stop(t+i*dur+dur*1.8)})}catch(e){}}
const sfxIn=()=>sfxFile('appear',()=>tone([660],.12)),sfxOk=()=>sfxFile('correct',()=>tone([784,1046],.14));
/* 12-17 효과음 더하기(선생님 허가). 모두 코드로 합성(파일·외부 요청 없음), 작게, 소리 끄기 따름. 오답 소리는 없음 */
function acx(){if(!S.sound)return null;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function noise(dur,f0,f1,vol,q,type){const a=acx();if(!a)return;const t=a.currentTime,n=Math.floor(a.sampleRate*dur),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type=type||'bandpass';f.Q.value=q||1.2;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+dur*.35);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f).connect(g).connect(a.destination);s.start(t);s.stop(t+dur+.02)}
function thump(f0,f1,dur,vol){const a=acx();if(!a)return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur+.02)}

/* 12-17 효과음 파일: sfx/<이름>.mp3가 있으면 그것을, 없으면 합성음. 이름 뒤 숫자(_1,_2…)는 번갈아 씀 */
const SFXF=/*SFXLIST*/[];
/* 효과음 크기(목소리보다 작게). 선생님 메뉴 '효과음 끔'이면 안 남 */
const SFXV={click:.5,type_key:.45,type_space:.45,type_bell:.4,page_turn:.75,whoosh:.45,iris:.5,stamp:.8,pin:.6,phone_ring:.45,pen:.25,pop:.4,appear:.45,correct:.55,solve:.55};
function sfxFile(name,fb){if(!S.sound)return;const c=SFXF.filter(f=>f===name||f.startsWith(name+'_'));if(!c.length){fb&&fb();return}const a=new Audio(`sfx/${c[Math.floor(Math.random()*c.length)]}.mp3`);a.volume=SFXV[name]||.55;a.play().catch(()=>fb&&fb())}
/* 타자기 합성음: 날카로운 쇠 딸깍 + 몸통 쿵 + 아주 짧은 울림 */
function synKey(){const a=acx();if(!a)return;const t=a.currentTime,r=.85+Math.random()*.3;
 const n=Math.floor(a.sampleRate*.05),b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(a.sampleRate*.004));
 const s=a.createBufferSource();s.buffer=b;const hp=a.createBiquadFilter();hp.type='highpass';hp.frequency.value=2200*r;const pk=a.createBiquadFilter();pk.type='peaking';pk.frequency.value=4200*r;pk.Q.value=4;pk.gain.value=10;const g=a.createGain();g.gain.value=.5;s.connect(hp).connect(pk).connect(g).connect(a.destination);s.start(t);
 const o=a.createOscillator(),og=a.createGain();o.type='triangle';o.frequency.setValueAtTime(210*r,t+.004);o.frequency.exponentialRampToValueAtTime(70,t+.06);og.gain.setValueAtTime(.0001,t);og.gain.linearRampToValueAtTime(.22,t+.006);og.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(og).connect(a.destination);o.start(t);o.stop(t+.08);
 const m=a.createOscillator(),mg=a.createGain();m.type='square';m.frequency.value=1650*r;mg.gain.setValueAtTime(.025,t+.002);mg.gain.exponentialRampToValueAtTime(.0005,t+.03);const mf=a.createBiquadFilter();mf.type='bandpass';mf.frequency.value=1650*r;mf.Q.value=8;m.connect(mf).connect(mg).connect(a.destination);m.start(t);m.stop(t+.035)}
function synBell(){const a=acx();if(!a)return;const t=a.currentTime;[[2093,.12],[4186,.04],[6280,.02]].forEach(([f,v])=>{const o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0005,t+1.1);o.connect(g).connect(a.destination);o.start(t);o.stop(t+1.15)})}
const sfxKey=()=>sfxFile('type_key',synKey),sfxSpace=()=>sfxFile('type_space',()=>{synKey();setTimeout(synKey,25)}),sfxBell=()=>sfxFile('type_bell',synBell);
const sfxWhoosh=()=>sfxFile('whoosh',()=>noise(.32,500,2600,.10,1.4)),            /* 컷 넘김: 휙 */
 sfxPage=()=>sfxFile('page_turn',()=>{noise(.55,1800,500,.09,.8);setTimeout(()=>noise(.12,3000,1500,.05,1),420)}), /* 책장 넘김 */
 sfxIris=()=>sfxFile('iris',()=>noise(.6,180,900,.10,.9,'lowpass')),             /* 돋보기 원이 닫히고 열림 */
 sfxStamp=()=>sfxFile('stamp',()=>{thump(140,55,.28,.32);noise(.08,1200,600,.08,1)}),  /* 도장 쾅 */
 sfxPin=()=>sfxFile('pin',()=>{thump(900,500,.06,.12);noise(.04,4000,3000,.05,2)}), /* 압정 톡 */
 sfxPen=()=>sfxFile('pen',()=>noise(.09,5000,3500,.025,3)),                     /* 펜 사각 (아주 작게) */
 sfxRing=()=>sfxFile('phone_ring',()=>{let k=0;const r=()=>{if(k++>=2)return;tone([880,988,880,988],.07);setTimeout(r,700)};r()}), /* 전화벨: 부드럽게 두 번 */
 sfxPop=()=>sfxFile('pop',()=>tone([523],.06)),                                 /* 말풍선 톡 */
 sfxFanfare=()=>sfxFile('solve',()=>tone([523,659,784,1046],.13));
/* 12-17 선생님: 버튼을 누르면 소리와 함께 꾹 눌리는 느낌. 누르는 순간(pointerdown) 아래로 내려가고 그림자가 줄어듦 */
const PRESS='button,.ch,.pol,.sg,.part,.card,.tLv,#desk,.aac button';
function synClick(){const a=acx();if(!a)return;const t=a.currentTime;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(900,t);o.frequency.exponentialRampToValueAtTime(320,t+.05);g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.08);noise(.025,3500,2500,.06,2)}
const sfxClick=()=>sfxFile('click',synClick);
let pressEl=null,pressT=0;
document.addEventListener('pointerdown',e=>{const el=e.target.closest(PRESS);if(!el||el.disabled||el.classList.contains('wait'))return;pressEl=el;pressT=performance.now();el.classList.add('press');sfxClick()},true);
const unpress=()=>{const el=pressEl;if(!el)return;pressEl=null;const w=Math.max(0,90-(performance.now()-pressT));setTimeout(()=>el.classList.remove('press'),w)};
['pointerup','pointercancel','pointerleave','blur'].forEach(ev=>(ev==='blur'?window:document).addEventListener(ev,unpress,true));
                 /* 사건 해결 */

/* 화면 전환 */
const SCR=['title','pick','desk','book','game'];
function show(id){SCR.forEach(s=>$(s).classList.toggle('hide',s!==id))}

/* ===== 표지 → 번호 → 단계 → 탐정 ===== */
$('startBtn').onclick=()=>{sfxIn();show('pick');setTimeout(()=>speak('누구와 함께 사건을 풀까요?'),500)};
document.querySelectorAll('#pick .who button').forEach(b=>b.onclick=()=>{H=b.dataset.h;$('deskHero').src=hero('happy');buildFiles();show('desk');speak((H==='hero'?'설록':'보라')+' 탐정과 함께해요! 사건 파일을 열어 볼까요?',()=>{if(mode!=='opening')speak('사건 파일을 골라요.')})});

/* ===== 12-17 선생님: 세 번째 화면 = 사건 파일 고르기 (4개. No.01·No.02, No.03·No.04는 준비 중) ===== */
const FILES=[{n:1,t:'수상한<br>택배 문자',img:'friend_worried'},{n:2,t:'공짜 날개의<br>비밀',img:'dao_worried'},{n:3,t:'수상한<br>엄마의 전화',img:'jun_worried'},{n:4,t:'수상한<br>친구의 부탁',img:'nae_worried'}];
function folderSVG(f){const lock=!f.img;return `<svg viewBox="0 0 250 300" width="250" height="300"><path d="M8 40V22q0-10 10-10h70q8 0 12 8l6 12h126q10 0 10 10v232q0 10-10 10H18q-10 0-10-10Z" fill="${lock?'#B9A57E':'#C99A3E'}" stroke="#10141B" stroke-width="6" stroke-linejoin="round"/>
<rect x="22" y="26" width="206" height="40" rx="4" fill="#F6F3EC" stroke="#10141B" stroke-width="4" transform="rotate(-2 125 46)"/>
<path d="M8 70h234v196q0 10-10 10H18q-10 0-10-10Z" fill="${lock?'#CDBB92':'#E7BC6C'}" stroke="#10141B" stroke-width="6" stroke-linejoin="round"/>
<path d="M24 92h200" stroke="${lock?'#E3D6B5':'#F6DFA6'}" stroke-width="6" stroke-linecap="round"/>${lock?'<g transform="translate(125 200)"><rect x="-34" y="-14" width="68" height="54" rx="8" fill="#56657B" stroke="#10141B" stroke-width="5"/><path d="M-20 -14v-14a20 20 0 0 1 40 0v14" fill="none" stroke="#10141B" stroke-width="7"/><circle cx="0" cy="10" r="7" fill="#10141B"/></g>':''}</svg>`}
function buildFiles(){mode='';const W=$('files');W.innerHTML=FILES.map((f,k)=>`<button class="file${f.img?'':' lock'}" data-n="${f.n}" style="left:${150+k*262}px;top:${f.img?78:92}px;--r:${[-4,3,-2,4][k]}deg">${folderSVG(f)}<span class="fno">No.0${f.n}</span>${f.img?`<img class="fimg" src="art/${f.img}.webp" alt="">`:''}<span class="ftt">${f.t}</span></button>`).join('');
W.querySelectorAll('.file').forEach(b=>b.onclick=e=>{e.stopPropagation();const f=FILES.find(x=>x.n===+b.dataset.n);if(!f.img){speak('이 사건 파일은 아직 준비 중이에요.');b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');return}openFile(f.n,b)})}

/* ===== 사건 파일 열기 → 컷신 ===== */
let mode='';
function openFile(n,el){if(mode==='opening')return;mode='opening';setCase(n);S.startedAt=new Date();S.log=[];S.help=0;voStop();sfxPage();
const r=el.getBoundingClientRect(),k=R.getBoundingClientRect().width/1280,cx=(r.left+r.width/2-R.getBoundingClientRect().left)/k,cy=(r.top+r.height/2-R.getBoundingClientRect().top)/k;
el.classList.add('open');$('files').querySelectorAll('.file').forEach(b=>{if(b!==el)b.classList.add('away')});
setTimeout(()=>{const c=$('deskCam');c.style.transformOrigin=`${cx}px ${cy}px`;c.style.transform='scale(5)';$('deskCap').style.opacity=0;$('deskHero').style.opacity=0},reduce?0:500);
setTimeout(()=>{$('whiteout').style.opacity=1},reduce?0:1100);
setTimeout(()=>playCut(CS.pages,{title:true,done:startGame}),reduce?0:1600)}
let steps=[];
function makeSteps(P,title){const st=[];P.forEach((pg,pi)=>{if(pi)st.push({turn:pi});pg.forEach((pn,i)=>st.push({pi,i}));st.push({over:pi})});if(title)st.push({title:1});return st}

/* 12-17 선생님: 얇은 종이를 넘기듯 — 페이지를 세로 띠 24개로 잘라 띠마다 조금씩 더 굽혀(중첩 3D) 휘어지며 넘어감 */
function curl(pg,ms,done){const host=pg.parentNode,W=pg.offsetWidth,H=pg.offsetHeight,N=CASE===5?10:24,w=W/N;/* 수료식은 장면이 무거워 띠를 줄임(아이폰 메모리) */
const root=document.createElement('div');root.className='curl';root.style.cssText=`position:absolute;left:0;top:0;width:${W}px;height:${H}px;perspective:3400px;perspective-origin:50% 50%;z-index:6;pointer-events:none`;
const cast=document.createElement('div');cast.style.cssText=`position:absolute;left:0;top:0;height:${H}px;width:${W}px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.28) 85%,rgba(0,0,0,0));opacity:0;transform-origin:0 50%`;root.appendChild(cast);
let par=root;const S=[];
for(let i=0;i<N;i++){const st=document.createElement('div');st.style.cssText=`position:absolute;left:${i?w:0}px;top:0;width:${w+.6}px;height:${H}px;transform-style:preserve-3d;transform-origin:0 50%`;
const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden';
const c=pg.cloneNode(true);c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));c.removeAttribute('id');c.classList.remove('gone','focus','off');c.classList.add('cclone');c.style.cssText=`position:absolute;left:${-i*w}px;top:0;width:${W}px;height:${H}px;transform:none;transition:none;visibility:visible;opacity:1`;f.appendChild(c);
const fs=document.createElement('div');fs.style.cssText='position:absolute;inset:0;background:#10141B;opacity:0';f.appendChild(fs);
const b=document.createElement('div');b.style.cssText='position:absolute;inset:0;background:linear-gradient(90deg,#E9E3D6,#F4F0E7);transform:rotateY(180deg);backface-visibility:hidden;-webkit-backface-visibility:hidden';
const bs=document.createElement('div');bs.style.cssText='position:absolute;inset:0;background:#10141B;opacity:0';b.appendChild(bs);
st.append(f,b);par.appendChild(st);par=st;S.push({st,fs,bs})}
host.appendChild(root);pg.style.visibility='hidden';
const t0=performance.now(),ez=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,BM=55;
const tick=now=>{const p=Math.min(1,(now-t0)/ms),e=ez(Math.max(0,(p-.14)/.86)),A=-178*e,bend=BM*Math.sin(Math.PI*Math.min(1,p*1.45));let phi=0;
S.forEach((o,i)=>{const d=i===0?A:-bend*2*i/(N*(N-1));phi+=d;o.st.style.transform=`rotateY(${d.toFixed(2)}deg)`;const c=Math.cos(phi*Math.PI/180),k=(1-Math.abs(c));o.fs.style.opacity=(k*.5).toFixed(3);o.bs.style.opacity=(k*.35+.05).toFixed(3)});
cast.style.opacity=(Math.sin(Math.PI*e)*.9).toFixed(3);root.style.opacity=p>.85?((1-p)/.15).toFixed(3):'1';cast.style.transform=`scaleX(${(1-e*.98).toFixed(3)})`;
if(p<1)requestAnimationFrame(tick);else{root.remove();pg.style.transition='none';pg.classList.add('gone');pg.style.opacity='0';pg.style.visibility='';done&&done()}};requestAnimationFrame(tick)}
/* 12-21 선생님: 꼬리는 말하는 사람 쪽을 가리키기만 하고 인물 그림에 닿지 않게. --tl을 짧게 주면 최소 길이보다도 짧아질 수 있다(인물과 말풍선 사이가 좁을 때). 검사: tools/bubfit.js */
function decorBubs0(root){root.querySelectorAll('.bub').forEach(b=>{if(b.querySelector('svg.bo'))return;const w=b.offsetWidth,h=b.offsetHeight;if(!w)return;const M=90,cs=getComputedStyle(b),NS='http://www.w3.org/2000/svg';
const sv=document.createElementNS(NS,'svg');sv.setAttribute('class','bo');sv.setAttribute('width',w+2*M);sv.setAttribute('height',h+2*M);sv.style.left=-M+'px';sv.style.top=-M+'px';
const rx=w/2,ry=h/2,cx=M+rx,cy=M+ry,shout=b.classList.contains('shout'),shapes=[];
if(shout){const P=[[0,8],[6,0],[20,6],[32,0],[48,7],[62,0],[78,6],[94,0],[100,10],[97,30],[100,52],[96,72],[100,92],[90,100],[74,94],[58,100],[42,94],[26,100],[10,94],[0,100],[4,76],[0,56],[4,34]];
const ex=14,ey=12;shapes.push(`<polygon points="${P.map(([x,y])=>[(M-ex+(w+2*ex)*x/100).toFixed(1),(M-ey+(h+2*ey)*y/100).toFixed(1)].join(',')).join(' ')}"/>`)}
else shapes.push(`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`);
const px=parseFloat(cs.getPropertyValue('--px')),py=parseFloat(cs.getPropertyValue('--py'));
if(!isNaN(px)){/* 꼬리: 말하는 사람(--px,--py, 화면 좌표) 쪽으로 */const tx=px-b.offsetLeft+M,ty=py-b.offsetTop+M,th=Math.atan2((ty-cy)/ry,(tx-cx)/rx),
E=a=>[cx+rx*Math.cos(a),cy+ry*Math.sin(a)],d=(shout?36:19)/Math.max(rx,ry)*1.25,inw=shout?20:10,
pin=([x,y])=>{const vx=cx-x,vy=cy-y,L=Math.hypot(vx,vy);return[x+vx/L*inw,y+vy/L*inw]},p1=pin(E(th-d)),p2=pin(E(th+d)),c=E(th),
TL=parseFloat(cs.getPropertyValue('--tl')),dx=tx-c[0],dy=ty-c[1],D=Math.hypot(dx,dy),Lt=Math.max(Math.min(shout?44:26,TL||99),Math.min(TL||(shout?84:72),D-(shout?6:14))),tip=[c[0]+dx/D*Lt,c[1]+dy/D*Lt];
shapes.push(`<polygon points="${p1.map(v=>v.toFixed(1))} ${p2.map(v=>v.toFixed(1))} ${tip.map(v=>v.toFixed(1))}"/>`)}
sv.innerHTML=`<g fill="#fff" stroke="#05070A" stroke-width="8" stroke-linejoin="round">${shapes.join('')}</g><g fill="#fff">${shapes.join('')}</g>`;b.prepend(sv)})
/* 12-18 디자인 검수: 네모 말풍선(sbx.pt)도 꼬리를 입(--px,--py) 쪽으로. --px/--py는 꼬리 끝이 닿을 곳(입 방향, 머리 바로 바깥). 길이는 필요한 만큼만(최대 72px, --tl로 줄임) */
root.querySelectorAll('.sbx.pt').forEach(b=>{if(b.querySelector('svg.bt'))return;const w=b.offsetWidth,h=b.offsetHeight;if(!w)return;const cs=getComputedStyle(b),px=parseFloat(cs.getPropertyValue('--px')),py=parseFloat(cs.getPropertyValue('--py'));if(isNaN(px))return;
const bw=4,cx=w/2,cy=h/2,tx=px-b.offsetLeft,ty=py-b.offsetTop,dx=tx-cx,dy=ty-cy,r=18,
hx=w/2-r,hy=h/2-r,t=Math.min(Math.abs(dx)>1e-6?hx/Math.abs(dx):1e9,Math.abs(dy)>1e-6?hy/Math.abs(dy):1e9),
ex=cx+dx*t,ey=cy+dy*t,side=Math.abs(dx*t)>=hx-0.5?'x':'y',E=side==='x'?[cx+Math.sign(dx)*w/2,ey]:[ex,cy+Math.sign(dy)*h/2],
D=Math.hypot(tx-E[0],ty-E[1]),TL=parseFloat(cs.getPropertyValue('--tl')),L=Math.max(Math.min(22,TL||99),Math.min(TL||72,D-14)),tip=[E[0]+(tx-E[0])/D*L,E[1]+(ty-E[1])/D*L],
a=side==='x'?[[E[0],E[1]-16],[E[0],E[1]+16]]:[[E[0]-16,E[1]],[E[0]+16,E[1]]],inn=side==='x'?[-Math.sign(dx)*8,0]:[0,-Math.sign(dy)*8],
P=[[a[0][0]+inn[0],a[0][1]+inn[1]],[a[1][0]+inn[0],a[1][1]+inn[1]],tip].map(v=>v.map(n=>n.toFixed(1)).join(',')).join(' ');
const sv=document.createElementNS('http://www.w3.org/2000/svg','svg');sv.setAttribute('class','bt');sv.setAttribute('width',w);sv.setAttribute('height',h);sv.style.left=-bw+'px';sv.style.top=-bw+'px';
const Q=f=>v=>[E[0]+(v[0]-E[0])*f,E[1]+(v[1]-E[1])*f],in2=[inn[0]*1.3,inn[1]*1.3],
P2=[Q(.65)(a[0]),Q(.65)(a[1])].map(v=>[v[0]+in2[0],v[1]+in2[1]]).concat([Q(.4)(tip)]).map(v=>v.map(n=>n.toFixed(1)).join(',')).join(' ');
/* 꼬리(테두리 포함) 위에, 이음매의 상자 테두리를 지우는 작은 흰 삼각형 */
sv.innerHTML=`<polygon points="${P}" fill="#fff" stroke="#05070A" stroke-width="4" stroke-linejoin="round"/><polygon points="${P2}" fill="#fff"/>`;b.appendChild(sv)})}
/* 12-21: 말풍선 크기가 그린 뒤에 바뀌면(글꼴이 늦게 들어오는 등) 꼬리·외곽선을 다시 그린다. 오른쪽 기준 상자는 이때 꼬리가 상자에서 떨어져 보였다 */
const BUB_RO=typeof ResizeObserver==='function'?new ResizeObserver(es=>es.forEach(e=>{const b=e.target,w=b.offsetWidth,h=b.offsetHeight;if(!w||(+b.dataset.dw===w&&+b.dataset.dh===h))return;b.querySelectorAll(':scope>svg.bo,:scope>svg.bt').forEach(s=>s.remove());decorBubs(b.parentElement)})):null;
function decorBubs(root){decorBubs0(root);root.querySelectorAll('.bub,.sbx.pt').forEach(b=>{if(b.querySelector(':scope>svg.bo,:scope>svg.bt')){b.dataset.dw=b.offsetWidth;b.dataset.dh=b.offsetHeight}if(BUB_RO&&!b._ro){b._ro=1;BUB_RO.observe(b)}})}
function playCut(P,o){cutWait(false);CUT={pages:P,title:!!o.title,done:o.done};steps=makeSteps(P,CUT.title);$('ttl').classList.remove('on');buildBook();dots();show('book');decorBubs(cam);mode='book';si=-1;step()}
function finishCut(){const d=CUT.done;CUT.done=null;if(mode!=='book'||!d)return;mode='';voStop();d()}
/* 화면 바꿈: 돋보기 모양 원이 닫혔다가(아이리스 아웃) 새 장면에서 열림(아이리스 인). 움직임 줄이기면 짧은 페이드 */
function iris(mid){sfxIris();const o=$('iris');const ring=o.firstChild;const D=reduce?260:620,F=1500;o.style.display='block';
const run=(a,b,t,cb)=>{const t0=performance.now();const f=now=>{let k=Math.min(1,(now-t0)/t);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const r=a+(b-a)*k;
 if(reduce){o.style.background=`rgba(16,20,27,${1-r/F})`;ring.style.display='none'}else{o.style.background=`radial-gradient(circle at 640px 330px,transparent ${r}px,#10141B ${r+1}px)`;ring.style.width=ring.style.height=(2*r+28)+'px';ring.style.opacity=r>40&&r<F-200?1:0}
 if(k<1)requestAnimationFrame(f);else cb()};requestAnimationFrame(f)};
run(F,0,D,()=>{mid();setTimeout(()=>run(0,F,D+200,()=>{o.style.display='none'}),120)})}
function cutThen(n,go){say(null);voStop();iris(()=>playCut(CC[n](),{done:()=>iris(()=>{show('game');mode='game';go()})}))}
let si=-1;const prog=$('prog'),next=$('next');
function dots(){prog.innerHTML=steps.filter(s=>s.i!==undefined).map(()=>'<i></i>').join('')}
function mark(){let n=0;steps.slice(0,si+1).forEach(s=>{if(s.i!==undefined)n++});[...prog.children].forEach((d,k)=>d.classList.toggle('on',k<n))}
function step(){si++;if(si>=steps.length){finishCut();return}
const s=steps[si];
if(s.turn!==undefined){const pg=pages[s.turn-1];pg.classList.remove('focus');sfxPage();pages[s.turn].classList.remove('off');focus(null);if(reduce){pg.classList.add('gone');setTimeout(step,0)}else if(document.body.classList.contains('lite5')&&CASE===5){pg.style.transition='opacity .45s';pg.style.opacity='0';setTimeout(()=>{pg.classList.add('gone');pg.style.opacity='';step()},480)}else curl(pg,1050,()=>setTimeout(step,80));return}
if(s.title){$('ttlL').innerHTML=speed(640,360,260,120,'rgba(241,238,230,.5)').replace('class="lines"','class="lines" style="opacity:1;transform:none"');$('ttl').classList.add('on');next.textContent='활동 시작 ▶';cutWait(true);speak(CASE===1?'첫 번째 사건, 시작!':CASE===3?'세 번째 사건, 수상한 엄마의 전화.':CASE===4?'네 번째 사건, 시작!':'두 번째 사건, 시작!',()=>cutWait(false));sfxIn();return}
if(s.over!==undefined){pages[s.over].classList.remove('focus');focus(null);next.textContent=s.over<CUT.pages.length-1?'다음 쪽 ▶':(CUT.title?'다음 ▶':'계속 ▶');mark();return}
const pn=CUT.pages[s.pi][s.i];pages[s.pi].classList.add('focus');CUT.pages[s.pi].forEach(q=>q.el.classList.remove('cur'));pn.el.classList.add('on','cur');
pn.el.querySelectorAll('.fx:not(.sp)').forEach(f=>{f.classList.add('sp');f.innerHTML=[...f.textContent].map((c,k)=>`<span style="--i:${k}">${c===' '?'&nbsp;':c}</span>`).join('')});
pn.fr.setAttribute('opacity','1');pn.fr.classList.add('on');focus(pn.poly,40);sfxWhoosh();if(pn.el.querySelector('.bub,.sbx'))setTimeout(sfxPop,380);next.textContent='다음 ▶';cutWait(true);mark();speak(pn.line,()=>cutWait(false))}
/* 12-17 선생님: 대사가 다 끝나야 다음으로 넘어감 */
let cutBusy=false;function cutWait(v){cutBusy=v&&!S.fast;v=cutBusy;next.classList.toggle('wait',v)}
next.onclick=e=>{e.stopPropagation();if(!cutBusy){if(S.fast)voStop();step()}};
$('book').onclick=()=>{if(mode==='book'&&!cutBusy){if(S.fast)voStop();step()}};
/* 12-19 선생님: 건너뛰기는 꾹 누르면 테두리에 빛이 한 바퀴 돈 뒤 넘어감(실수로 눌러도 넘어가지 않게). 키보드는 바로 넘어감 */
{const sk=$('skip'),HOLD=1200,NS='http://www.w3.org/2000/svg';let tm=0,hint=0;
 const st=document.createElement('style');st.textContent=`#bar #skip{position:relative;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;touch-action:none}
#skip .hold{position:absolute;left:-4px;top:-4px;overflow:visible;pointer-events:none}
#skip .hold rect{fill:none;stroke:#F6D27A;stroke-width:5;stroke-linecap:round;stroke-dasharray:100 100;stroke-dashoffset:100;transition:stroke-dashoffset .25s ease-out;filter:drop-shadow(0 0 4px #F6D27A) drop-shadow(0 0 10px rgba(217,164,58,.8))}
#skip.holding .hold rect{stroke-dashoffset:0;transition:stroke-dashoffset ${HOLD}ms linear}
#skip.done .hold rect{stroke:#fff}
#skip .lab{display:inline-block;transition:opacity .15s}`;document.head.appendChild(st);
 sk.innerHTML='<span class="lab">건너뛰기</span>';const sv=document.createElementNS(NS,'svg'),rc=document.createElementNS(NS,'rect');sv.setAttribute('class','hold');sv.setAttribute('aria-hidden','true');rc.setAttribute('pathLength','100');sv.appendChild(rc);sk.appendChild(sv);
 sk.setAttribute('aria-label','건너뛰기, 꾹 누르세요');
 const fit=()=>{const w=sk.offsetWidth,h=sk.offsetHeight;sv.setAttribute('width',w);sv.setAttribute('height',h);rc.setAttribute('x',2);rc.setAttribute('y',2);rc.setAttribute('width',w-4);rc.setAttribute('height',h-4);rc.setAttribute('rx',(h-4)/2)};
 const go=()=>{tm=0;sk.classList.add('done');setTimeout(()=>{sk.classList.remove('holding','done')},200);cutWait(false);finishCut()};
 const stop=()=>{if(!tm)return;clearTimeout(tm);tm=0;sk.classList.remove('holding');const l=sk.querySelector('.lab');l.textContent='꾹 눌러요';clearTimeout(hint);hint=setTimeout(()=>{l.textContent='건너뛰기'},1400)};
 sk.addEventListener('pointerdown',e=>{e.stopPropagation();if(e.button>0||tm)return;fit();void rc.getBoundingClientRect();sk.classList.add('holding');try{sk.setPointerCapture(e.pointerId)}catch(_){}tm=setTimeout(go,HOLD)});
 ['pointerup','pointercancel','lostpointercapture'].forEach(t=>sk.addEventListener(t,stop));sk.addEventListener('pointerleave',stop);window.addEventListener('blur',stop);
 sk.addEventListener('contextmenu',e=>e.preventDefault());
 sk.onclick=e=>{e.stopPropagation();if(e.detail===0){cutWait(false);finishCut()}}}

/* ===== 사건 No.01: 6개 장으로 이어지는 이야기 ===== */
const MSG_BAD={who:'010-0000-0000',lines:['[○○택배] 안녕하세요.','주소가 틀렸어요.','<b>지금 바로</b> 누르세요!','<u>http://example.com</u>']};
const MSG_OK={who:'아빠',lines:['비가 온대.','우산 챙겨 가.']};
/* 그림 아이콘이 오기 전 임시 SVG (기호는 글꼴 대신 SVG) */
const SVG={
clock:'<svg viewBox="0 0 64 64" width="120" height="120"><circle cx="32" cy="34" r="22" fill="#F1EEE6" stroke="#2B3A55" stroke-width="5"/><path d="M32 22v13l9 6" stroke="#2B3A55" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M14 14l8-6M50 14l-8-6" stroke="#2B3A55" stroke-width="5" stroke-linecap="round"/></svg>',
heart:'<svg viewBox="0 0 64 64" width="120" height="120"><path d="M32 54S8 40 8 24a12 12 0 0 1 24-4 12 12 0 0 1 24 4c0 16-24 30-24 30z" fill="#D9A43A" stroke="#2B3A55" stroke-width="4"/></svg>',
call:'<svg viewBox="0 0 64 64" width="110" height="110"><circle cx="32" cy="32" r="28" fill="#5E8C61" stroke="#10141B" stroke-width="3"/><path d="M22 18c-3 0-5 3-4 6 3 10 10 18 22 22 3 1 6-1 6-4v-5l-8-3-3 4c-5-2-9-6-11-11l4-3-3-8z" fill="#fff"/></svg>',
nocall:'<svg viewBox="0 0 64 64" width="110" height="110"><circle cx="32" cy="32" r="28" fill="#C8554B" stroke="#10141B" stroke-width="3"/><path d="M14 36c10-9 26-9 36 0l-4 6-8-3v-5c-4-1-8-1-12 0v5l-8 3z" fill="#fff"/></svg>',
scare:'<svg viewBox="0 0 64 64" width="72" height="72"><rect x="12" y="6" width="40" height="52" rx="3" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M20 18h24M20 26h24M20 34h14" stroke="#2B3A55" stroke-width="3"/><circle cx="42" cy="46" r="8" fill="none" stroke="#C8554B" stroke-width="4"/></svg>',
app:'<svg viewBox="0 0 64 64" width="72" height="72"><rect x="16" y="4" width="32" height="56" rx="6" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M32 16v24M22 30l10 10 10-10" stroke="#4A6FA5" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
secret:'<svg viewBox="0 0 64 64" width="72" height="72"><circle cx="32" cy="32" r="24" fill="#F1EEE6" stroke="#2B3A55" stroke-width="4"/><path d="M22 40q10 6 20 0" stroke="#2B3A55" stroke-width="4" fill="none"/><rect x="29" y="14" width="7" height="32" rx="3.5" fill="#D9A43A" stroke="#2B3A55" stroke-width="3"/></svg>',
check:'<svg viewBox="0 0 24 24" width="40" height="40"><circle cx="12" cy="12" r="11" fill="#5E8C61"/><path d="M6 12l4 4 8-8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'};
const pic=k=>k.startsWith('svg:')?SVG[k.slice(4)]:`<img src="art/${k}.webp" alt="">`;
const C={ /* 보기 카드: 그림 + 짧은 낱말 */
stop:{img:'symbol_stop',w:'멈춰요'},click:{img:'hand_phone',w:'링크 누르기'},reply:{img:'phone',w:'답장하기'},send:{img:'friend_show',w:'친구에게 보내기'},
adult:{img:'symbol_show_adult',w:'어른에게'},stranger:{img:'shadow_call',w:'모르는 사람'},secret:{img:'secret_box',w:'혼자 비밀로'},
hangup:{img:'friend_hangup',w:'전화를 끊어요'},tellcode:{img:'friend_listen',w:'번호를 말해요'},tellinfo:{img:'parcel',w:'이름·주소 말해요',h:'이름·주소<br>말해요'},
adult2:{img:'symbol_show_adult',w:'끊고 어른에게'},install:{img:'ic_install_app',w:'앱을 깔아요'},secret2:{img:'ic_secret',w:'비밀로 해요'}};
let ASK=[
 {id:'when',img:'ic_clock',w:'언제 왔어?',a:'아까 학교 끝나고 왔어요.'},
 {id:'parcel',img:'parcel',w:'택배 시켰어?',a:'아니요, 시킨 택배 없어요!',note:'택배 안 시켰음'},
 {id:'click',img:'ic_tap_link',w:'링크 눌렀어?',a:'아직 안 눌렀어요. 누를 뻔했어요.',note:'링크 아직 안 누름'},
 {id:'food',img:'svg:heart',w:'좋아하는 음식은?',a:'떡볶이요! 그런데 사건이랑은 상관없죠?',lv:'가'}];
/* 2장 돋보기: 휴대폰 화면 안 좌표 (620×450) */
const SPOTS=[
 {id:'num',x:96,y:50,w:300,h:60,note:'모르는 번호',ic:'ic_question'},
 {id:'now',x:20,y:284,w:580,h:76,note:'빨리 하래요',ic:'ic_clock'},
 {id:'link',x:20,y:364,w:580,h:76,note:'모르는 링크',ic:'ic_tap_link'}];
const DECOY=[{id:'time',x:8,y:4,w:110,h:38,say:'시계는 괜찮아요.'},{id:'bat',x:500,y:4,w:110,h:38,say:'배터리는 괜찮아요.'},{id:'hello',x:20,y:124,w:580,h:76,say:'인사는 이상하지 않아요.'}];
const SIGNALS=[
 {id:0,t:'여기는 ○○수사팀입니다.',ic:'scam_officer'},
 {id:1,t:'범죄에 쓰였어요. 체포될 수 있어요!',sig:'scare',note:'겁주기',ic:'ic_fake_doc'},
 {id:2,t:'휴대폰에 앱을 까세요.',sig:'app',note:'앱 깔래요',ic:'ic_install_app'},
 {id:3,t:'부모님께도 비밀로 하세요.',sig:'secret',note:'비밀로 하래요',ic:'ic_secret'},
 {id:4,t:'하늘 학생 맞지요?',ic:'friend_listen'}];
const CALLS={
 1:{who:'모르는 번호',num:'010-0000-0000',voice:{pitch:.6,rate:.95},lines:['○○택배입니다.','주소가 틀려서요.','문자로 보낸 번호 여섯 자리를 불러 주세요.']},
 2:{who:'○○수사팀',num:'02-000-0000',voice:{pitch:.45,rate:1.2},lines:['여기는 ○○수사팀입니다.','하늘 학생 이름으로 된 통장이 범죄에 쓰였어요.','지금 협조하지 않으면 체포될 수 있어요.','휴대폰에 앱을 깔고, 이 일은 부모님께도 비밀로 하세요.']}};
let CHAP={1:'의뢰 듣기',2:'현장 조사',3:'판정',4:'전화가 왔다',5:'보고',6:'정리'};
let FLOW=[
 {ch:1,type:'ask',key:'1장',ask:'하늘이에게 물어봐요. 카드를 눌러요.'},
 {ch:2,type:'search',key:'2장',ask:'돋보기로 비추고, 이상한 곳을 눌러요.'},
 {ch:3,type:'stamp',id:'3-1',msg:MSG_BAD,ask:'이 문자, 괜찮아요? 이상해요?',ans:'bad',clue:[2,3]},
 {ch:3,type:'stamp',id:'3-2',msg:MSG_OK,ask:'아빠가 보낸 문자는 어때요?',ans:'ok',clue:[]},
 {ch:4,type:'ring',call:1,ask:'하늘이에게 전화가 왔어요! 받을까요?'},
 {ch:4,type:'voice',call:1,ask:'스피커로 들어 봐요.'},
 {ch:4,type:'card',id:'4-1',ask:'하늘이는 어떻게 해야 해요?',ans:'hangup',pool:{'다':['hangup','tellcode'],'나':['hangup','tellcode'],'가':['hangup','tellcode','tellinfo']},praise:'잘했구나! 번호는 절대 말하면 안 된단다.',praiseBy:'chief'},
 {ch:4,type:'pick',key:'4장',skip:['다'],ask:'문자를 보낸 번호와 같은 번호를 찾아 눌러요.',ans:'010-0000-0000',pool:{'다':['010-0000-0000','02-000-0000'],'나':['010-0000-0000','02-000-0000','010-0000-1111'],'가':['010-0000-0000','02-000-0000','010-0000-1111']},note:'같은 번호!'},
 {ch:4,type:'ring',call:2,ask:'또 전화가 왔어요! 이번에는 수사팀이래요.'},
 {ch:4,type:'voice',call:2,ask:'무슨 말을 하는지 들어 봐요.'},
 {ch:4,type:'signals',key:'4장',ask:'이상한 말 세 가지를 찾아 눌러요.'},
 {ch:4,type:'card',id:'4-2',ask:'하늘이는 어떻게 해야 해요?',ans:'adult2',pool:{'다':['adult2','install'],'나':['adult2','install'],'가':['adult2','install','secret2']},praise:'그렇지! 끊고 어른에게 말하는 거란다.',praiseBy:'chief'},
 {ch:5,type:'card',id:'5-1',ask:'반장님: 이런 문자를 받으면 어떻게 해요?',ans:'stop',pool:{'다':['stop','click'],'나':['stop','click','reply'],'가':['stop','click','reply','send']},praise:'잘 멈췄구나!',praiseBy:'chief'},
 {ch:5,type:'card',id:'5-2',ask:'반장님: 누구에게 보여 줘요?',ans:'adult',pool:{'다':['adult','stranger'],'나':['adult','stranger','secret'],'가':['adult','stranger','secret']},praise:'어른에게 보여 주는 거란다!',praiseBy:'chief'}];
const NAMES={bad:'이상해요',ok:'괜찮아요'};
const HINT_AT={'다':1,'나':2,'가':3};
let NOTES=[];
function shuffle(a,seed){a=a.slice();let s=seed||7;for(let i=a.length-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

/* 음성: 사칭범 목소리는 높낮이·빠르기를 바꾼 브라우저 음성(녹음 전 임시) */
function speakSeq(lines,v,onLine,onDone){voStop();const q=VQ;let k=0,ended=false;
const go=()=>{if(ended||q!==VQ)return;if(k>=lines.length){ended=true;onDone&&onDone();return}const t=lines[k];onLine&&onLine(k,t);let fired=false;const nxt=()=>{if(fired)return;fired=true;k++;setTimeout(go,250)};
const f=voFile(t);if(f){const a=new Audio(f);VA=a;a.playbackRate=vRate();a.onended=nxt;a.onerror=nxt;a.play().catch(()=>{tts(t,v,nxt);setTimeout(nxt,600+t.length*170/(S.rate/.75))});return}
tts(t,v,nxt);setTimeout(nxt,600+t.length*170/(S.rate/.75))};go()}

/* ===== 진행 ===== */
let fi=0,cur=null,chShown=0;
function startGame(){mode='game';voStop();show('game');buildAAC();fi=0;chShown=0;NOTES=[];runStep()}
function setQ(text){$('qtext').textContent=text;speak(text)}
let CHLINE={1:'하늘이 이야기를 들어 보자.',2:'돋보기로 살펴보자.',3:'이 문자, 도장을 찍어 볼까?',4:'따르릉! 누구 전화지?',5:'찾은 것을 보고하자.',6:'단서를 이어 보자.'};
let chT=[];
function chapterCard(n,cb){chT.forEach(clearTimeout);chT=[];const P=$('play'),t=CHAP[n],ln=CHLINE[n],nn=`제${n}장`,at=(ms,f)=>chT.push(setTimeout(f,reduce?0:ms));
P.innerHTML=`<div class="chap"><div class="tabs6">${[1,2,3,4,5,6].map(k=>`<i class="${k<n?'done':k===n?'cur':''}"><b>${k}장</b>${CHAP[k]||'?'}${k<n?'<svg viewBox="0 0 24 24"><path d="M4 12l5 5L20 6" fill="none" stroke="#F1EEE6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}</i>`).join('')}</div><div class="fold" style="--gx:-358px;--gy:${34+(n-1)*69-12}px"><svg class="bk" viewBox="0 0 760 462"><defs><pattern id="ht" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.1" fill="#9C7426" opacity=".45"/></pattern></defs><path d="M30 58V22q0-16 16-16h170q14 0 20 12l14 30q5 10 18 10H742q14 0 14 14V446q0 12-12 12H16q-12 0-12-12V72q0-14 14-14Z" fill="#D9A95A" stroke="#10141B" stroke-width="7" stroke-linejoin="round"/><path d="M18 70H740" stroke="#B8893F" stroke-width="5" opacity=".6"/></svg>
<div class="ftab">사건 No.0${CASE}</div><div class="pclip"><div class="paper"><svg class="clip" viewBox="0 0 96 64"><path d="M14 30h68l-8 30H22Z" fill="#2B3A55" stroke="#10141B" stroke-width="4" stroke-linejoin="round"/><path d="M30 30V12q0-8 8-8h20q8 0 8 8v18" fill="none" stroke="#C9D1DB" stroke-width="6"/><path d="M30 30V12q0-8 8-8h20q8 0 8 8v18" fill="none" stroke="#10141B" stroke-width="2"/></svg>
<div class="cpn"><span id="cfn"></span><i class="caret" id="cc1"></i></div><div class="cpt" style="font-size:${t.length>4?108:128}px"><i class="hl" id="chl">${[...t].map(c=>`<span>${c}</span>`).join('')}</i></div><div class="cps"><span id="cfs"></span><i class="caret" id="cc3" style="display:none"></i></div></div></div>
<svg class="fr" viewBox="0 0 760 462"><path d="M4 372L756 352V446q0 12-12 12H16q-12 0-12-12Z" fill="#E7BC6C" stroke="#10141B" stroke-width="7" stroke-linejoin="round"/><path d="M420 362L756 353V446q0 12-12 12H520Z" fill="url(#ht)"/><path d="M24 392L380 383" stroke="#F6DFA6" stroke-width="6" stroke-linecap="round"/></svg></div></div>`;
$('actTag').textContent=`${n}장 · ${t}`;$('qtext').textContent='';const q=s=>document.getElementById(s);
if(reduce){q('cfn').textContent=nn;q('cfs').textContent=ln;q('cc1').style.display='none';P.querySelectorAll('#chl span').forEach(e=>e.classList.add('on'));q('chl').classList.add('go');speakSeq(CASE>=3?[`${n}장. ${ln}`]:[`${n}장, ${t}`,ln]);chGo(cb);return}
at(200,sfxWhoosh);at(950,()=>noise(.3,2200,700,.07,1));
let t0=1500;[...nn].forEach((c,i)=>at(t0+i*130,()=>{if(!q('cfn'))return;q('cfn').textContent+=c;sfxKey()}));
t0+=nn.length*130+250;at(t0,()=>{if(!q('cc1'))return;q('cc1').style.display='none';speakSeq(CASE>=3?[`${n}장. ${ln}`]:[`${n}장, ${t}`,ln])});
[...t].forEach((c,i)=>at(t0+i*170,()=>{const e=P.querySelectorAll('#chl span')[i];if(!e)return;e.classList.add('on');c===' '?sfxSpace():sfxKey()}));
t0+=t.length*170+120;at(t0,()=>{if(!q('chl'))return;q('chl').classList.add('go');noise(.4,900,2500,.05,1)});
t0+=600;at(t0,()=>{if(q('cc3'))q('cc3').style.display='inline-block'});
[...ln].forEach((c,i)=>at(t0+i*70,()=>{if(!q('cfs'))return;q('cfs').textContent+=c;c===' '?sfxSpace():sfxKey()}));
t0+=ln.length*70;at(t0+150,sfxBell);at(t0+600,()=>{if(q('cc3'))q('cc3').style.display='none';chGo(cb)})}
/* 12-17 선생님: 장 표지는 '시작' 버튼을 눌러야 넘어감 */
function chGo(cb){const b=$('nextBtn');b.textContent='시작 ▶';b.style.display='block';b.onclick=()=>{b.onclick=nextStep;b.textContent='다음 ▶';b.style.display='none';chT.forEach(clearTimeout);chT=[];cb()}}
function runStep(){const Q=FLOW[fi];say(null);$('nextBtn').style.display='none';
if(Q.ch!==chShown){const prev=chShown;chShown=Q.ch;const go=()=>chapterCard(Q.ch,()=>buildStep(Q));if(prev&&CC[prev])cutThen(prev,go);else go();return}buildStep(Q)}
function nextStep(){if(S.fast)voStop();fi++;while(fi<FLOW.length&&FLOW[fi].skip&&FLOW[fi].skip.includes(S.level))fi++;if(fi>=FLOW.length){CASE===1?board():CASE===4?finish4():CASE===3?finish3():finish2();return}runStep()}
function phoneHTML(m,x,y,clueIdx,show){return `<div class="phone" style="left:${x}px;top:${y}px"><div class="scr2"><div class="pwho"><i></i>${m.who}</div><div class="bb">${m.lines.map((l,i)=>`<span data-i="${i}" class="${show&&clueIdx.includes(i)?'clue':''}">${l}</span>`).join('<br>')}</div><img class="stampMark" id="stampMark" alt=""></div></div>`}
function buildStep(Q){const lv=S.level,P=$('play');P.innerHTML='';sfxIn();$('actTag').textContent=`${Q.ch}장 · ${CHAP[Q.ch]}`;
cur={Q,wrong:[],help:false,first:null,done:false,taps:0};
if(B2[Q.type]){B2[Q.type](Q,lv,P);if(Q.say!==false&&Q.ask)setTimeout(()=>setQ(Q.ask),reduce?0:350);return}
if(Q.type==='ask')buildAsk(Q,lv,P);
if(Q.type==='search')buildSearch(Q,lv,P);
if(Q.type==='stamp'){
 P.innerHTML=phoneHTML(Q.msg,120,12,Q.clue,lv==='다')+
 `<button class="ch" data-v="ok" style="left:540px;top:110px;width:300px;height:260px"><img src="art/stamp_green.webp" alt="">괜찮아요</button>
  <button class="ch" data-v="bad" style="left:880px;top:110px;width:300px;height:260px"><img src="art/stamp_red.webp" alt="">이상해요</button>`;
 if(lv==='다'&&Q.id==='3-1')P.querySelector(`.ch[data-v="${Q.ans}"]`).classList.add('spark');
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>answer(b.dataset.v,b));}
if(Q.type==='card'){
 const ids=shuffle(Q.pool[lv],fi*7+5),n=ids.length,w=n===4?260:300,gap=n===4?36:60,x0=(1280-(n*w+(n-1)*gap))/2;
 P.innerHTML=ids.map((id,k)=>`<button class="ch" data-v="${id}" style="left:${x0+k*(w+gap)}px;top:104px;width:${w}px;height:266px">${pic(C[id].img)}${C[id].h||C[id].w}</button>`).join('');
 P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>answer(b.dataset.v,b));
 if(lv==='다')P.querySelector(`.ch[data-v="${Q.ans}"]`).classList.add('clue');}
if(Q.type==='pick'){
 const ids=shuffle(Q.pool[lv],fi*3+1);
 P.innerHTML=`<div class="mini"><div class="k">문자를 보낸 번호</div><div class="v">${MSG_BAD.who}</div></div>`+ids.map((id,k)=>`<button class="part" data-v="${id}" style="left:560px;top:${10+k*118}px;width:560px;height:104px"><span>${id}</span></button>`).join('')+nbHTML([Q.note]);
 P.querySelectorAll('.part').forEach(b=>b.onclick=()=>answer(b.dataset.v,b));
 if(lv==='다')P.querySelector(`.part[data-v="${Q.ans}"]`).classList.add('clue');}
if(Q.type==='ring')buildRing(Q,lv,P);
if(Q.type==='voice')buildVoice(Q,lv,P);
if(Q.type==='signals')buildSignals(Q,lv,P);
if(Q.type==='chief')buildChief(Q,lv,P);
if(Q.type!=='voice'&&Q.type!=='chief')setTimeout(()=>setQ(Q.ask),reduce?0:350);
}
function infoDone(msg,kind){cur.done=true;S.log.push({key:cur.Q.key,info:true,taps:cur.taps,help:cur.help});if(msg)say(kind||'happy',msg);sfxOk();$('nextBtn').style.display='block'}

/* 1장 질문 카드: 틀린 질문 없음 */
function buildAsk(Q,lv,P){const list=ASK.filter(a=>!a.lv||a.lv.includes(lv)),n=list.length,w=n===4?200:220,gap=24,x0=1256-(n*w+(n-1)*gap);
P.innerHTML=`<img class="hn" id="hn" src="${CS.askImg('show')}" alt="">`+list.map((a,k)=>`<button class="ch ask" data-v="${a.id}" style="left:${x0+k*(w+gap)}px;top:16px;width:${w}px;height:224px">${pic(a.img)}<span>${a.w}</span></button>`).join('')+
`<div class="hbub" id="hbub"></div>`+(list.some(a=>a.note)?nbHTML(list.filter(a=>a.note).map(a=>a.note)):'');
const seen=new Set();
P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{const a=ASK.find(x=>x.id===b.dataset.v);cur.taps++;b.classList.add('seen');const hb=$('hbub');hb.textContent=a.a;hb.classList.add('on');$('hn').src=CS.askImg(a.img2||(a.id==='parcel'?'worried':'show'));
 if(CS.n===1)speak('하늘: '+a.a);else speak(a.a,()=>{if(cur&&cur.Q===Q&&a.reply)say('happy',a.reply)});if(a.note&&!NOTES.includes(a.note)){NOTES.push(a.note);writeNote(a.note)}seen.add(a.id);
 if(seen.size===list.length&&!cur.done)setTimeout(()=>{infoDone(null);if(CS.askDone){$('hbub').textContent=CS.askDone;speak(CS.askDone)}},reduce?200:(CS.n===1?2600:5200))});
cur.hint=()=>{const b=[...P.querySelectorAll('.ch')].find(x=>!x.classList.contains('seen'));if(b)b.classList.add('hint')}}

/* 2장 돋보기 탐색: 누르면 돋보기가 그 자리로, 끌어도 됨 */
function lensMap(D){const c=document.createElement('canvas');c.width=c.height=D;const x=c.getContext('2d'),im=x.createImageData(D,D),R=D/2,S=40,s=.30;
 for(let j=0;j<D;j++)for(let i=0;i<D;i++){const nx=(i-R)/R,ny=(j-R)/R,r2=nx*nx+ny*ny,k=(i+j*D)*4;let dx=0,dy=0;if(r2<1){const f=-s*(1-r2);dx=nx*f*R;dy=ny*f*R}
  im.data[k]=Math.max(0,Math.min(255,128+dx/S*255));im.data[k+1]=Math.max(0,Math.min(255,128+dy/S*255));im.data[k+2]=128;im.data[k+3]=255}
 x.putImageData(im,0,0);const f=$('dmap');f.setAttribute('href',c.toDataURL());f.setAttribute('width',D);f.setAttribute('height',D)}
function buildSearch(Q,lv,P){
P.innerHTML=`<div class="want">${SPOTS.map(s=>`<div class="w" id="w_${s.id}">${pic(s.ic)}<span>${s.note}</span></div>`).join('')}</div>
<div class="sph" id="sph"><div class="cnt" id="cnt"><div class="sb"><span>9:41</span><span class="bat"><i></i></span></div>
<div class="sh"><i></i><b>010-0000-0000</b></div>
${MSG_BAD.lines.map((l,i)=>`<div class="sl" style="top:${124+i*80}px">${l}</div>`).join('')}
${SPOTS.map(s=>`<div class="spot ${lv==='다'?'glow':''}" id="sp_${s.id}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px"></div>`).join('')}
<svg class="rings" id="rings" viewBox="0 0 620 450"></svg></div><div class="dark" id="dark"></div><div class="lens" id="lens"><div class="glass"><div class="bulge"><div class="zoom" id="zoom"></div></div></div></div></div>
<img class="hs" id="hs" src="${hero('search')}" alt="">`;
const ph=$('sph'),dark=$('dark'),lens=$('lens'),found=new Set();let pos=[310,225],drag=false,start=null,inLens=false,moved=0;
/* 볼록렌즈 돋보기(12-17): 지름 260, 렌즈 안 1.35배 확대 + 가운데가 부푼 휨. 움직임 줄이기면 휨은 빼고 확대만 */
const LR=130,LIR=LR-12,ZM=1.2,zoom=$('zoom'),cnt=$('cnt');/* 12-17 선생님: 굴절 빼고 1.2배 확대만 */
const sync=()=>{zoom.innerHTML=cnt.innerHTML.replace(/ id="[^"]*"/g,'')};sync();
const put=(p,anim)=>{pos=p;lens.style.transition='none';lens.style.left=(p[0]-LR)+'px';lens.style.top=(p[1]-LR)+'px';dark.style.setProperty('--mx',p[0]+'px');dark.style.setProperty('--my',p[1]+'px');
 zoom.style.transformOrigin=`${p[0]}px ${p[1]}px`;zoom.style.transform=`translate(${-(p[0]-LIR)}px,${-(p[1]-LIR)}px) scale(${ZM})`};
put(pos,false);
const loc=e=>{const r=ph.getBoundingClientRect(),k=r.width/620;return [Math.max(0,Math.min(620,(e.clientX-r.left)/k)),Math.max(0,Math.min(450,(e.clientY-r.top)/k))]};
const near=(p,s,m)=>p[0]>s.x-m&&p[0]<s.x+s.w+m&&p[1]>s.y-m&&p[1]<s.y+s.h+m;
const check=p=>{cur.taps++;const s=SPOTS.find(s=>!found.has(s.id)&&near(p,s,18));
 if(s){found.add(s.id);ring(s);$('w_'+s.id).classList.add('got');$('sp_'+s.id).classList.remove('glow','hint');sfxOk();if(!NOTES.includes(s.note))NOTES.push(s.note);speak(s.note+'!');
  if(found.size===SPOTS.length&&!cur.done){clearTimeout(cur.t);$('hs').src=hero('found');ph.classList.add('done');setTimeout(()=>infoDone('단서 세 개를 모두 찾았어요!','found'),reduce?200:900)}return}
 const d=DECOY.find(d=>near(p,d,6));if(SPOTS.some(s=>near(p,s,18)))return;if(d)say('thinking',d.say);else say('thinking','여기는 아니에요. 다른 곳을 비춰 봐요.')};
const ring=s=>{const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse');e.setAttribute('cx',s.x+s.w/2);e.setAttribute('cy',s.y+s.h/2);e.setAttribute('rx',s.w/2+14);e.setAttribute('ry',s.h/2+12);e.setAttribute('class','pen');$('rings').appendChild(e);if(!reduce){const L=e.getTotalLength();e.style.strokeDasharray=L;e.style.strokeDashoffset=L;e.getBoundingClientRect();e.style.transition='stroke-dashoffset .6s';e.style.strokeDashoffset=0}setTimeout(sync,reduce?0:650)};
/* 돋보기는 옮기기만 한다. 돋보기 안을 한 번 더 눌러야 찾은 것으로 친다(선생님 요청, 12-16). */
ph.onpointerdown=e=>{drag=true;try{ph.setPointerCapture(e.pointerId)}catch(_){};const p=loc(e);start=p;moved=0;inLens=Math.hypot(p[0]-pos[0],p[1]-pos[1])<=LIR;if(!inLens)put(p,true)};
ph.onpointermove=e=>{if(!drag)return;const p=loc(e);moved=Math.max(moved,Math.hypot(p[0]-start[0],p[1]-start[1]));if(!inLens||moved>12)put(p,false)};
ph.onpointerup=e=>{if(!drag)return;drag=false;if(inLens&&moved<=12){const q=loc(e);check([pos[0]+(q[0]-pos[0])/ZM,pos[1]+(q[1]-pos[1])/ZM])}};
ph.onpointercancel=ph.onlostpointercapture=()=>{drag=false};
cur.hint=()=>{const s=SPOTS.find(s=>!found.has(s.id));if(s){$('sp_'+s.id).classList.add('hint','glow');sync()}};
if(lv==='나')cur.t=setTimeout(()=>{if(!cur.done)cur.hint()},30000)}

/* 4장 전화 */
function phoneCall(c,state){return `<div class="cph"><div class="cw">${c.who}</div><div class="cn">${c.num}</div><div class="cs">${state}</div><div class="av"></div></div>`}
function buildRing(Q,lv,P){const c=CALLS[Q.call];sfxRing();
P.innerHTML=`<div class="ringwrap ${reduce?'':'shake'}">${phoneCall(c,'전화가 왔어요')}</div><img class="hn2" src="art/friend_ring.webp" alt="">`+
(Q.call===1?`<button class="ch" data-v="yes" style="left:820px;top:60px;width:200px;height:250px">${SVG.call}받아요</button><button class="ch" data-v="no" style="left:1050px;top:60px;width:200px;height:250px">${SVG.nocall}안 받아요</button>`:'');
if(Q.call===1)P.querySelectorAll('.ch').forEach(b=>b.onclick=()=>{if(cur.done)return;cur.done=true;cur.taps++;b.classList.add('ok');S.log.push({key:'4장 받기',info:true,pick:b.dataset.v==='yes'?'받아요':'안 받아요'});
 say('happy',b.dataset.v==='yes'?'받아 볼게요. 정보만 주지 않으면 돼요.':'받지 않아도 괜찮아요! 연습으로 들어 볼게요.');$('nextBtn').style.display='block'});
else setTimeout(()=>$('nextBtn').style.display='block',reduce?0:1200)}
function buildVoice(Q,lv,P){const c=CALLS[Q.call];$('qtext').textContent=Q.ask;
P.innerHTML=phoneCall(c,'통화 중 · 스피커')+`<img class="shd" src="art/${Q.call===2?'scam_officer':'scam_courier'}.webp" alt=""><div class="vbub" id="vbub"></div><img class="hn3" src="art/${Q.call===2?'friend_uneasy':'friend_listen'}.webp" alt=""><button class="btnS" id="replay">다시 듣기</button>`;
const play=()=>{$('vbub').innerHTML='';speakSeq(c.lines,c.voice,(k,t)=>{$('vbub').insertAdjacentHTML('beforeend',`<p>${t}</p>`)},()=>{if(!cur.done){cur.done=true;$('nextBtn').style.display='block'}});if(S.fast)$('nextBtn').style.display='block'};
$('replay').onclick=play;setTimeout(play,reduce?0:500)}
function buildSignals(Q,lv,P){const list=lv==='다'?SIGNALS.filter(s=>s.sig||s.id===0):SIGNALS;
const pos=[[24,10],[652,10],[24,120],[652,120],[338,230]];
P.innerHTML=`<img class="shd2" src="art/shadow_call.webp" alt="">`+shuffle(list,9).map((s,k)=>`<button class="part sg" data-v="${s.id}" style="left:${pos[k][0]}px;top:${pos[k][1]}px;width:604px;height:100px"><em><img src="art/${s.ic}.webp" alt=""></em><span>${s.t}</span></button>`).join('')+nbHTML(SIGNALS.filter(s=>s.note).map(s=>s.note));
const got=new Set();
P.querySelectorAll('.sg').forEach(b=>b.onclick=()=>{if(cur.done)return;const s=SIGNALS.find(x=>x.id===+b.dataset.v);cur.taps++;
 if(!s.sig){say('thinking','이 말은 이상하지 않아요.');return}
 if(got.has(s.id))return;got.add(s.id);b.classList.add('ok');sfxOk();if(!NOTES.includes(s.note)){NOTES.push(s.note);writeNote(s.note)}speak(s.note);
 if(got.size===3)setTimeout(()=>infoDone('이상한 말 세 가지를 다 찾았어요!','found'),reduce?200:1800)});
cur.hint=()=>{const b=[...P.querySelectorAll('.sg')].find(x=>SIGNALS.find(s=>s.id===+x.dataset.v).sig&&!x.classList.contains('ok'));if(b)b.classList.add('hint')}}
function buildChief(Q,lv,P){$('qtext').textContent=Q.ask;
P.innerHTML=`<img class="chf" src="art/chief_explain.webp" alt=""><div class="cbub" id="cbub"></div><img class="hn4" src="art/friend_relief.webp" alt="">`;
speakSeq(Q.lines,{pitch:.9,rate:1},(k,t)=>{$('cbub').insertAdjacentHTML('beforeend',`<p>${t}</p>`)},()=>{if(!cur.done){cur.done=true;$('nextBtn').style.display='block'}});if(S.fast)$('nextBtn').style.display='block'}

/* ===== 채점하는 장면(첫 시도 기준) ===== */
function okWhy(){const P=$('play');P.querySelectorAll('.ch').forEach(b=>b.style.visibility='hidden');
P.insertAdjacentHTML('beforeend',`<div class="why"><div class="t">괜찮은 까닭</div>
<div class="r"><img src="art/phone.webp" alt="">아빠 번호예요</div>
<div class="r"><span class="no"><img src="art/ic_tap_link.webp" alt=""></span>링크가 없어요</div>
<div class="r"><span class="no"><img src="art/symbol_secret_box.webp" alt=""></span>정보를 안 물어요</div>
<div class="r q"><img src="art/hand_phone.webp" alt="">아빠에게 전화해 봐요</div></div>`);
say('chief','괜찮은 문자란다!');setTimeout(()=>speak('아빠 번호이고, 링크도 없고, 내 정보도 묻지 않는구나. 그래도 헷갈리면 아빠에게 직접 전화해서 물어보렴.'),1600)}
function nameOf(v){const Q=cur.Q;if(Q.type==='stamp')return NAMES[v];if(Q.type==='pick')return v;return C[v].w}
function answer(v,el){if(cur.done)return;const Q=cur.Q,lv=S.level;cur.taps++;
if(v===Q.ans){cur.done=true;if(cur.first===null)cur.first=true;el.classList.add('ok');el.classList.remove('hint','spark');sfxOk();
 document.querySelectorAll('#play .ch,#play .part').forEach(b=>{if(b!==el)b.classList.add('dim')});
 if(lv==='가'||lv==='나')document.querySelectorAll('#play .phone span').forEach(s=>{if(Q.clue&&Q.clue.includes(+s.dataset.i))s.classList.add('clue')});
 if(Q.type==='pick'){if(!NOTES.includes(Q.note)){NOTES.push(Q.note);writeNote(Q.note)}S.log.push({key:Q.key+' 번호',info:true,taps:cur.taps,help:cur.help});say('found','문자와 같은 번호예요! 누가 전화했는지 더 살펴봐요.')}
 else{record();
 if(Q.type==='stamp'){sfxStamp();const m=$('stampMark');m.src='art/'+(v==='bad'?'stamp_red':'stamp_green')+'.webp';requestAnimationFrame(()=>m.classList.add('on'));if(v==='bad')say('happy','맞아요! 이상한 문자예요.');else okWhy()}
 if(Q.type==='card')say(Q.praiseBy||'happy',Q.praise)}
 $('nextBtn').style.display='block';return}
/* 오답: 실패 화면 없음 */
if(cur.first===null)cur.first=false;const nm=nameOf(v);if(!cur.wrong.includes(nm))cur.wrong.push(nm);
el.classList.add('nope');setTimeout(()=>el.classList.remove('nope'),420);
say(CASE===1&&Q.ch===4?'friend':'thinking',CASE===1&&Q.ch===4?'앗, 잠깐! 다시 생각해 볼게요.':'다시 해 볼까요?');
if(lv==='나'&&cur.wrong.length===1)showClue();
if(cur.wrong.length>=HINT_AT[lv])giveHint(false)}
function showClue(){const Q=cur.Q;document.querySelectorAll('#play .phone span').forEach(s=>{if(Q.clue&&Q.clue.includes(+s.dataset.i))s.classList.add('clue')});const t=document.querySelector(`#play [data-v="${Q.ans}"]`);if(Q.type!=='stamp'&&t)t.classList.add('clue')}
function giveHint(byAAC){if(!cur||cur.done)return;cur.help=true;if(cur.hint){cur.hint();speak('여기를 봐요.');return}const Q=cur.Q;showClue();const t=document.querySelector(`#play [data-v="${Q.ans}"]`);if(t)t.classList.add('hint');speak('여기를 봐요.')}
/* 수첩 손글씨: 자모 획순 뼈대 선으로 글꼴 글자를 가린 마스크를 드러내고, 펜 끝이 그 선을 따라감 */
const JM=(()=>{const C=(cx,cy,r)=>{const p=[];for(let i=0;i<=16;i++){const a=-Math.PI/2-(i/16)*Math.PI*2;p.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}return p};
const J={'ㄱ':[[[0,.1],[.9,.1],[.8,1]]],'ㄴ':[[[.1,0],[.1,.9],[1,.9]]],'ㄷ':[[[.05,.1],[.9,.1]],[[.1,.1],[.1,.9],[.95,.9]]],
'ㄹ':[[[.05,.05],[.9,.05],[.9,.45]],[[.1,.48],[.9,.48]],[[.1,.48],[.1,.95],[.98,.95]]],'ㅁ':[[[.1,.1],[.1,.92]],[[.1,.1],[.9,.1],[.9,.92]],[[.1,.92],[.9,.92]]],
'ㅂ':[[[.1,0],[.1,.95]],[[.9,0],[.9,.95]],[[.1,.45],[.9,.45]],[[.1,.95],[.9,.95]]],'ㅅ':[[[.5,0],[.05,1]],[[.45,.45],[.95,1]]],'ㅇ':[C(.5,.5,.42)],
'ㅈ':[[[.05,.08],[.9,.08],[.05,1]],[[.45,.5],[.95,1]]],'ㅊ':[[[.4,0],[.6,.06]],[[.05,.25],[.9,.25],[.05,1]],[[.45,.6],[.95,1]]],
'ㅋ':[[[0,.1],[.9,.1],[.82,1]],[[.05,.5],[.85,.5]]],'ㅌ':[[[.05,.05],[.9,.05]],[[.1,.45],[.85,.45]],[[.1,.05],[.1,.95],[.95,.95]]],
'ㅍ':[[[.05,.08],[.95,.08]],[[.3,.08],[.3,.92]],[[.7,.08],[.7,.92]],[[0,.92],[1,.92]]],'ㅎ':[[[.38,.02],[.62,.02]],[[.08,.22],[.92,.22]],C(.5,.64,.28)],
'ㅏ':[[[.3,0],[.3,1]],[[.3,.5],[.8,.5]]],'ㅐ':[[[.15,0],[.15,1]],[[.15,.5],[.5,.5]],[[.72,0],[.72,1]]],'ㅑ':[[[.3,0],[.3,1]],[[.3,.35],[.8,.35]],[[.3,.65],[.8,.65]]],
'ㅒ':[[[.15,0],[.15,1]],[[.15,.35],[.45,.35]],[[.15,.65],[.45,.65]],[[.72,0],[.72,1]]],'ㅓ':[[[.2,.5],[.7,.5]],[[.7,0],[.7,1]]],
'ㅔ':[[[.05,.5],[.4,.5]],[[.4,0],[.4,1]],[[.8,0],[.8,1]]],'ㅕ':[[[.2,.35],[.7,.35]],[[.2,.65],[.7,.65]],[[.7,0],[.7,1]]],
'ㅖ':[[[.05,.35],[.4,.35]],[[.05,.65],[.4,.65]],[[.4,0],[.4,1]],[[.8,0],[.8,1]]],'ㅣ':[[[.45,0],[.45,1]]],'ㅡ':[[[0,.5],[1,.5]]],
'ㅗ':[[[.5,.1],[.5,.55]],[[0,.55],[1,.55]]],'ㅛ':[[[.35,.1],[.35,.55]],[[.65,.1],[.65,.55]],[[0,.55],[1,.55]]],
'ㅜ':[[[0,.4],[1,.4]],[[.5,.4],[.5,.95]]],'ㅠ':[[[0,.4],[1,.4]],[[.35,.4],[.35,.95]],[[.65,.4],[.65,.95]]]};
const D={'ㄲ':'ㄱㄱ','ㄸ':'ㄷㄷ','ㅃ':'ㅂㅂ','ㅆ':'ㅅㅅ','ㅉ':'ㅈㅈ','ㄳ':'ㄱㅅ','ㄵ':'ㄴㅈ','ㄶ':'ㄴㅎ','ㄺ':'ㄹㄱ','ㄻ':'ㄹㅁ','ㄼ':'ㄹㅂ','ㄽ':'ㄹㅅ','ㄾ':'ㄹㅌ','ㄿ':'ㄹㅍ','ㅀ':'ㄹㅎ','ㅄ':'ㅂㅅ'};
for(const k in D){const[a,b]=D[k];J[k]=[...J[a].map(s=>s.map(([u,v])=>[u*.48,v])),...J[b].map(s=>s.map(([u,v])=>[.52+u*.48,v]))]}return J})();
const MIX={'ㅘ':'ㅗㅏ','ㅙ':'ㅗㅐ','ㅚ':'ㅗㅣ','ㅝ':'ㅜㅓ','ㅞ':'ㅜㅔ','ㅟ':'ㅜㅣ','ㅢ':'ㅡㅣ'};
const LI='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',VI='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',TI=' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
function sylStrokes(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;const L=LI[Math.floor(c/588)],V=VI[Math.floor((c%588)/28)],T=TI[c%28].trim();
const mix=MIX[V],vert=!mix&&'ㅏㅐㅑㅒㅓㅔㅕㅖㅣ'.includes(V);const parts=[];
if(mix){const B=T?{L:[.05,0,.5,.28],h:[.04,.28,.6,.55],v:[.62,0,.95,.6],T:[.15,.64,.85,.96]}:{L:[.05,.04,.55,.42],h:[.04,.42,.62,.75],v:[.62,.02,.95,.96]};parts.push([L,B.L],[mix[0],B.h],[mix[1],B.v]);if(T)parts.push([T,B.T])}
else{const B=T?(vert?{L:[.05,.05,.52,.5],V:[.58,0,.95,.58],T:[.12,.62,.88,.96]}:{L:[.22,0,.78,.3],V:[.05,.3,.95,.56],T:[.18,.62,.82,.96]}):(vert?{L:[.05,.14,.52,.86],V:[.58,.04,.95,.96]}:{L:[.2,.04,.8,.48],V:[.04,.5,.96,.86]});parts.push([L,B.L],[V,B.V]);if(T)parts.push([T,B.T])}
const out=[];for(const[j,b]of parts){if(!JM[j])continue;const[x0,y0,x1,y1]=b;for(const st of JM[j])out.push(st.map(([u,v])=>[x0+u*(x1-x0),y0+v*(y1-y0)]))}return out}
const SVGNS='http://www.w3.org/2000/svg';let nbSeq=0;
function nbLine(t,k,n){const id='nbm'+(++nbSeq),on=NOTES.includes(t);
/* 12-18 디자인 검수: 4개면 2줄×2칸으로(한 줄에 290px씩 놓으면 4번째가 수첩 밖으로 잘림) */
const pos=n>3?`left:${120+(k%2)*420}px;top:${k<2?-22:28}px`:`left:${120+k*290}px`;
return `<div class="ln" style="${pos}" data-t="${t}"><svg width="290" height="96" viewBox="0 0 290 96" overflow="visible"><defs><mask id="${id}" maskUnits="userSpaceOnUse" x="-20" y="-40" width="400" height="180"></mask></defs><text x="0" y="66" ${on?'':`mask="url(#${id})"`}>${t}</text></svg></div>`}
function nbHTML(list){return `<div id="nb"${list.length>3?' class="two"':''}><div class="lb">탐정 수첩</div>${list.map((t,k)=>nbLine(t,k,list.length)).join('')}</div>`}
let penQ=Promise.resolve();
function writeNote(t){penQ=penQ.then(()=>new Promise(res=>{try{penWrite(t,res)}catch(e){res()}}))}
function penWrite(t,done){const ln=document.querySelector(`#nb .ln[data-t="${t}"]`);if(!ln)return done();const tx=ln.querySelector('text'),mk=ln.querySelector('mask');
if(!tx||!mk||!tx.getAttribute('mask'))return done();if(reduce){tx.removeAttribute('mask');return done()}
const n=tx.getNumberOfChars(),plan=[],syls=[];let fs=parseFloat(getComputedStyle(tx).fontSize)||56;
for(let i=0;i<n;i++){const ch=t[i];if(!ch||ch===' ')continue;let e;try{e=tx.getExtentOfChar(i)}catch(_){continue}
const r=document.createElementNS(SVGNS,'rect');r.setAttribute('x',e.x-3);r.setAttribute('y',e.y-6);r.setAttribute('width',e.width+6);r.setAttribute('height',e.height+12);r.setAttribute('fill','#fff');r.setAttribute('opacity','0');mk.appendChild(r);
const bx=e.x+e.width*.06,bw=e.width*.88,by=e.y+e.height*.22,bh=e.height*.62,sw=Math.max(6,bh*.34);const sy={rect:r,strokes:[]};syls.push(sy);
const st=sylStrokes(ch)||[[[.5,.1],[.5,.9]]];
for(const s of st){const p=document.createElementNS(SVGNS,'path');p.setAttribute('d','M'+s.map(([u,v])=>(bx+u*bw).toFixed(1)+' '+(by+v*bh).toFixed(1)).join('L'));p.setAttribute('fill','none');p.setAttribute('stroke','#fff');p.setAttribute('stroke-width',sw.toFixed(1));p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');mk.appendChild(p);
const L=p.getTotalLength()||1;p.style.strokeDasharray=L;p.style.strokeDashoffset=L;sy.strokes.push({p,L})}}
const SPEED=.5,LIFT=110,SYL=150,ENTER=500,EXIT=550;let tt=ENTER;
syls.forEach((sy,si)=>{sy.strokes.forEach((s,k)=>{tt+=(k===0?(si===0?0:SYL):LIFT);s.s=tt;s.e=tt+s.L/SPEED;s.k0=k===0;tt=s.e;plan.push(s)});sy.end=tt});
const total=tt+EXIT,hand=$('hand'),TX=3,TY=20,OFF=[1400,760];
const pt=(p,l)=>{const q=p.getPointAtLength(l),m=p.getScreenCTM(),r=R.getBoundingClientRect(),k=r.width/1280,s=new DOMPoint(q.x,q.y).matrixTransform(m);return[(s.x-r.left)/k,(s.y-r.top)/k]};
const setH=(x,y,rot)=>{hand.style.transition='none';hand.style.left=(x-TX).toFixed(1)+'px';hand.style.top=(y-TY).toFixed(1)+'px';hand.style.transform=`rotate(${rot.toFixed(1)}deg)`;hand.style.transformOrigin='3px 20px'};
if(!plan.length){tx.removeAttribute('mask');return done()}
const t0=performance.now();const tick=now=>{if(!ln.isConnected){setH(OFF[0],OFF[1],0);return done()}const el=now-t0;let cur=null;
for(const s of plan){if(el>=s.e)s.p.style.strokeDashoffset=0;else if(el>=s.s){if(s.k0&&!s.sn){s.sn=1;sfxPen()}const f=(el-s.s)/(s.e-s.s);s.p.style.strokeDashoffset=s.L*(1-f);cur={s,f}}}
syls.forEach(sy=>{if(el>=sy.end+60)sy.rect.setAttribute('opacity','1')});
if(el<ENTER){const a=pt(plan[0].p,0),f=el/ENTER,e=1-Math.pow(1-f,3);setH(OFF[0]+(a[0]-OFF[0])*e,OFF[1]+(a[1]-OFF[1])*e,12*(1-e))}
else if(cur){const[x,y]=pt(cur.s.p,cur.s.L*cur.f);setH(x,y,Math.sin(el/55)*2)}
else if(el<total-EXIT){const nx=plan.find(s=>s.s>el),pv=plan.filter(s=>s.e<=el).pop();if(nx&&pv){const a=pt(pv.p,pv.L),b=pt(nx.p,0),f=(el-pv.e)/(nx.s-pv.e);setH(a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f-Math.sin(f*Math.PI)*12,0)}}
else if(el<total){const lp=plan[plan.length-1],a=pt(lp.p,lp.L),f=(el-(total-EXIT))/EXIT,e=f*f;setH(a[0]+(OFF[0]-a[0])*e,a[1]+(OFF[1]-a[1])*e,12*e)}
if(el<total)requestAnimationFrame(tick);else{tx.removeAttribute('mask');setH(OFF[0],OFF[1],0);done()}};requestAnimationFrame(tick)}

function record(){S.log.push({key:cur.Q.id,ask:cur.Q.ask,first:cur.first,wrong:cur.wrong.slice(),help:cur.help})}
/* 말풍선(12-17): 질문 줄 위에 겹치지 않고, 질문 글자 자리를 통째로 말풍선으로 바꿨다가 되돌림 */
function sayOff(){$('say').classList.remove('on');$('qbar').classList.remove('saying')}
function say(kind,text){const s=$('say');if(!kind){sayOff();return}
const a=$('actTag').getBoundingClientRect(),r=R.getBoundingClientRect(),k=r.width/1280;s.style.left=Math.round((a.right-r.left)/k+18)+'px';$('qbar').classList.add('saying');
$('sayImg').src=kind==='chief'?'art/chief_praise.webp':kind==='friend'?'art/friend_uneasy.webp':kind==='found'?hero('found'):hero(kind);$('sayB').textContent=text;s.classList.add('on');speak(text);
const tk=s.dataset.tk=String(Date.now());/* 말풍선이 질문 줄을 오래 가리지 않게 잠시 뒤 숨김 */
if(kind==='thinking'||kind==='friend')setTimeout(()=>{if(s.dataset.tk===tk&&(!cur||!cur.done))sayOff()},2600);else setTimeout(()=>{if(s.dataset.tk===tk)sayOff()},5000)}
$('nextBtn').onclick=nextStep;
$('spk').onclick=()=>speak($('qtext').textContent);

/* ===== AAC 줄 ===== */
const AAC=[['yes','네'],['no','아니에요'],['again','다시'],['help','도와주세요'],['rest','쉬고 싶어요'],['stop','그만할래요']];
function buildAAC(){$('aac').innerHTML=AAC.map(([k,w])=>`<button data-k="${k}"><img src="art/aac_${k}.webp" alt="">${w}</button>`).join('');
$('aac').querySelectorAll('button').forEach(b=>b.onclick=()=>aac(b.dataset.k,b.textContent.trim()))}
function aac(k,w){S.log.push({aac:w,at:cur?cur.Q.ch+'장':''});
if(k==='yes'||k==='no'){speak(w);flash(w+'!','말하기만 해요. 답으로 채점하지 않아요.');return}
if(k==='again'){speak($('qtext').textContent);return}
if(k==='help'){speak('도와주세요');if(cur&&!cur.done){S.help++;giveHint(true)}else if(boardState){boardHint()}return}
if(k==='rest'){speak('쉬고 싶어요');overlay(`<div class="card"><img src="art/aac_rest.webp" style="height:200px" alt=""><h2>잠깐 쉬어요</h2><div class="row"><button id="ovOk">다시 할래요</button></div></div>`,()=>{$('ovOk').onclick=closeOv});return}
if(k==='stop'){speak('그만할래요');overlay(`<div class="card"><img src="art/aac_stop.webp" style="height:180px" alt=""><h2>그만할까요?</h2><p style="margin:0;font-size:24px">선생님이 확인해 주세요.</p><div class="row"><button id="ovGo">계속하기</button><button id="ovEnd">저장하고 끝내기</button></div></div>`,()=>{$('ovGo').onclick=closeOv;$('ovEnd').onclick=()=>{save(true);closeOv();reset()}});}}
function flash(big,small){overlay(`<div class="card"><h2 style="font-size:80px">${big}</h2><p style="margin:0;font-size:22px;color:#56657B">${small}</p></div>`);setTimeout(closeOv,1800)}
function overlay(html,fn){const o=$('ovl');o.innerHTML=html;o.style.display='flex';if(fn)fn()}
function closeOv(){$('ovl').style.display='none';$('ovl').innerHTML=''}

/* ===== 사건 정리판 ===== */
let boardState=null;const NCLUE=4;
function board(){say(null);cutThen(5,()=>chapterCard(6,board2))}
function board2(){say(null);$('nextBtn').style.display='none';
const P=$('play');P.innerHTML=`<div class="board" id="bd"></div><svg id="str" viewBox="0 0 1252 480" style="position:absolute;left:24px;top:10px;width:1252px;height:480px;pointer-events:none;z-index:6"></svg><div id="pins" style="position:absolute;left:24px;top:10px;width:1252px;height:480px;pointer-events:none;z-index:7"></div>`;
const CARDS=[{id:'c',x:610,y:110,r:-1.5,img:'scam_courier',cap:'누가 했을까?',bg:'#2B3A55'},{id:'a',x:20,y:20,r:-5,img:'phone',cap:'모르는 링크',clue:1},{id:'b',x:300,y:250,r:4,img:'hand_phone',cap:'빨리 하래요',clue:1},(S.level==='다'?{id:'d',x:330,y:12,r:3,img:'symbol_secret_box',cap:'번호 달래요',clue:1,bg:'#F1EEE6'}:{id:'d',x:330,y:12,r:3,img:'symbol_unusual',cap:'같은 번호',clue:1,bg:'#F1EEE6'}),{id:'f',x:30,y:258,r:-3,img:'scam_officer',cap:'수사관인 척',clue:1,bg:'#2B3A55'},{id:'e',x:990,y:150,r:-3,img:'symbol_show_adult',cap:'어른에게',fin:1,bg:'#F1EEE6'}];
boardState={CARDS,sel:null,done:new Set(),el:{},pin:{}};const B=boardState;
CARDS.forEach(c=>{const d=document.createElement('button');d.className='pol';d.style.cssText=`left:${c.x}px;top:${c.y}px;transform:rotate(${c.r}deg)`;d.innerHTML=`<div class="ph" style="background:${c.bg||'#C9D1DB'}"><img src="art/${c.img}.webp" alt=""></div><div class="cp">${c.cap}</div>`;d.onclick=()=>btap(c);$('bd').appendChild(d);B.el[c.id]=d;
const pi=document.createElement('img');pi.className='pinimg';const [px,py]=bpin(c);pi.style.left=(px-20)+'px';pi.style.top=(py-20)+'px';pi.alt='';$('pins').appendChild(pi);B.pin[c.id]=pi});
bpins();$('actTag').textContent='6장 · 정리';setQ('단서를 누르고, 가운데 사진을 눌러 실로 이어요.')}
function bpin(c){return [c.x+106,c.y+6]}
function bpins(){const B=boardState;B.CARDS.forEach(c=>{let f=(c.id==='b')?'pin_red_tilt':'pin_red';if(c.fin&&!B.done.has('e'))f='pin_cream';if(B.sel===c.id)f='pin_yellow';B.pin[c.id].src='art/'+f+'.webp'})}
function bstring(a,b){const [x1,y1]=bpin(a),[x2,y2]=bpin(b);const len=Math.hypot(x2-x1,y2-y1),mx=(x1+x2)/2,my=(y1+y2)/2+Math.min(60,len*.12);const NS2='http://www.w3.org/2000/svg';const d=`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;const g=document.createElementNS(NS2,'g');
const mk=at=>{const p=document.createElementNS(NS2,'path');p.setAttribute('d',d);p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');for(const k in at)p.setAttribute(k,at[k]);g.appendChild(p);return p};
const sh=mk({stroke:'rgba(30,18,10,.38)','stroke-width':3,filter:'url(#sblur)',transform:'translate(4 9)'}),th=mk({stroke:'#A8382F','stroke-width':2.2});mk({stroke:'#E58A80','stroke-width':.9,'stroke-dasharray':'3 4'});$('str').appendChild(g);
if(!reduce)[sh,th].forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset .7s ease-out';p.style.strokeDashoffset=0})}
function btap(c){const B=boardState;speak(c.cap);
if(c.fin){if(B.done.size<NCLUE||B.done.has('e'))return;bstring(B.CARDS[0],c);B.done.add('e');B.el.e.classList.remove('wait');B.el.e.classList.add('done');sfxOk();bpins();setTimeout(ending,reduce?300:1100);return}
if(c.id==='c'){if(B.sel&&B.sel!=='c')blink(B.sel);else{B.sel='c';B.el.c.classList.add('sel')}bpins();return}
if(B.done.has(c.id))return;if(B.sel==='c'){blink(c.id);bpins();return}
Object.values(B.el).forEach(n=>n.classList.remove('sel'));B.sel=c.id;B.el[c.id].classList.add('sel');bpins()}
function blink(id){const B=boardState,c=B.CARDS.find(k=>k.id===id);Object.values(B.el).forEach(n=>n.classList.remove('sel','hint'));B.sel=null;if(!c||!c.clue||B.done.has(id))return;bstring(c,B.CARDS[0]);sfxPin();B.done.add(id);B.el[id].classList.add('done');sfxOk();if(B.done.size===NCLUE){B.el.e.classList.add('wait');const easy=S.level==='다';B.el.c.querySelector('.cp').textContent='정보 도둑!';B.el.c.querySelector('img').src='art/scam_two_roles.webp';say('found',easy?'문자도 전화도 내 번호를 달라고 했어요. 내 정보는 주지 않아요!':'문자도 전화도 내 정보를 노리고 있어요!');setTimeout(()=>speak('이제 어른에게 사진을 눌러요.'),2200)}}
function boardHint(){const B=boardState;const n=B.CARDS.find(c=>c.clue&&!B.done.has(c.id));if(n){B.el[n.id].classList.add('hint');speak('이 사진을 누르고, 가운데 사진을 눌러요.')}}

/* ===== 엔딩 → 학생 결과 ===== */
function ending(){boardState=null;say(null);save(false);$('actTag').textContent='사건 해결';$('qtext').textContent=`사건 No.0${CASE} 해결!`;cutThen('end',result)}
function result(){$('nextBtn').style.display='none';$('qtext').textContent=CASE===1?'오늘 찾은 것':'오늘 지킨 것';
$('play').innerHTML=`<div class="center" style="position:absolute;inset:0"><div class="badges"><div><img src="art/badge_find.webp" alt="">${CASE===1?`단서 ${NOTES.length}개`:'새는 곳 찾음'}</div><div><img src="art/badge_stop.webp" alt="">멈췄어요</div><div><img src="art/badge_protect.webp" alt="">정보 지킴</div><div><img src="art/badge_ask.webp" alt="">어른에게</div></div>
<div style="display:flex;gap:30px;align-items:center"><button class="btnY" id="again2">처음 화면으로 ▶</button>${wsA('wsEnd','학습지 받기')}</div></div>`;
speak(CASE===1?'오늘 찾은 것. 멈추고, 내 정보를 지키고, 어른에게 말했어요.':'오늘 지킨 것. 내 정보는 주지 않고, 올리기 전에 살피고, 무서운 쪽지는 어른에게!');sfxFanfare();if(!reduce){const bz=document.createElement('div');bz.className='burst';bz.innerHTML=Array.from({length:22},(_,k)=>`<i style="--a:${k*360/22}deg;--d:${180+(k%3)*70}px;--c:${['#D9A43A','#F1EEE6','#C8554B','#4A6FA5'][k%4]}"></i>`).join('');$('play').appendChild(bz)}$('again2').onclick=reset}
function reset(){closeOv();mode='';NOTES=[];boardState=null;cur=null;$('nextBtn').textContent='다음 ▶';$('nextBtn').onclick=nextStep;
$('deskCam').style.transform='';['deskCap','deskHero'].forEach(i=>$(i).style.opacity=1);$('whiteout').style.opacity=0;$('ttl').classList.remove('on');show('title')}

/* ===== 기록(localStorage에만) · 선생님 메뉴 ===== */
const KEY='casefile-proto-results';
/* 학습지: 선생님 아티팩트(인쇄·PDF). 실제 게임에서는 같은 파일을 함께 넣는다 */
/* 12-18 선생님: claude.ai 아티팩트 링크는 다른 사람에게 '페이지를 찾을 수 없음'으로 떠서, 시험판 안 worksheets/ 폴더로 바꿈 */
const WS_URL='worksheets/case-01/',WS_URLS={1:WS_URL,2:'worksheets/case-02/',3:'worksheets/case-03/',4:'worksheets/case-04/'};const wsA=(id,t,c)=>`<a class="btnW" id="${id}" href="${WS_URLS[c||CASE]||WS_URL}" target="_blank" rel="noopener">${t}</a>`;
function save(stopped){const all=JSON.parse(localStorage.getItem(KEY)||'[]');all.push({cs:CASE,lv:S.level,hero:H,at:(S.startedAt||new Date()).toLocaleString('ko-KR'),stopped,log:S.log.filter(x=>!x.aac),aac:S.log.filter(x=>x.aac).map(x=>x.aac)});localStorage.setItem(KEY,JSON.stringify(all))}
const QS={1:['1장','2장','3-1','3-2','4-1','4장 번호','4장','4-2','5-1','5-2'],2:['앱 순서','1장 멈춤 신호','1-판','프로필 찾기','프로필 도구','프로필 그림','프로필 별명','사진첩 찾기','사진첩 도구','사진 가리기','게시판 찾기','게시판 도구','게시판 지우기','쪽지1','쪽지2','쪽지3','5장 이상한 말','쪽지4','6-1','6-2','털어놓기'],3:['2장 확인','2장 덤','3장 암호','4장 멈춤','4장 요구','4장 열쇠','5장 메신저','5장 할머니','5장 영상통화','5장 알림장'],4:['2장 통장','2장 순서','2장 왜','3장 나누기','4장 수상한 말','4장 답장','4장 지우기','5장 순서','6장 역할표','6장 결론']};let TCASE=1;
function teacher(){const all=JSON.parse(localStorage.getItem(KEY)||'[]').filter(r=>(r.cs||1)===TCASE);const qs=QS[TCASE];
const cell=(r,q)=>{const e=[...r.log].reverse().find(x=>x.key===q);if(!e)return'<td>-</td>';if(e.order)return`<td style="white-space:nowrap">${e.order}</td>`;if(e.info)return`<td>찾음${e.help?' · 도움':''}${e.taps!==undefined?`<div class="wrongs">${e.taps}번 누름</div>`:''}</td>`;return`<td>${e.first?'○':'다시'}${e.help?' · 도움':''}${e.wrong.length?`<div class="wrongs">${e.wrong.join(', ')}</div>`:''}</td>`};
const rows=all.slice(-12).reverse().map(r=>`<tr><td>${r.hero==='hero2'?'보라':'설록'}</td><td>${r.lv}</td><td>${r.at}${r.stopped?'<br>(중간에 끝냄)':''}</td>${qs.map(q=>cell(r,q)).join('')}<td>${r.aac.join(', ')||'-'}</td></tr>`).join('');
overlay(`<div class="card" style="max-height:660px;overflow:auto"><h2>선생님 메뉴</h2>
<div class="row"><span style="font-size:24px;font-weight:700;color:#2B3A55">단계</span>${['다','나','가'].map(l=>`<button class="tLv ${S.level===l?'on':''}" data-l="${l}">${l}${l==='다'?' 기초':l==='가'?' 도전':''}</button>`).join('')}</div>
<p style="margin:0;font-size:18px;color:#56657B">바꾼 단계는 다음 문제부터 적용돼요. 처음 값은 가(도전)예요.</p>
<div class="row"><button id="tRm" class="${reduce?'on':''}">움직임 줄이기 ${reduce?'켬':'끔'}</button><button id="tFin" class="${localStorage.getItem('casefile-final-open')==='1'?'on':''}">수료식 열기 ${localStorage.getItem('casefile-final-open')==='1'?'켬':'끔'}</button><button id="tSnd" class="${S.sound?'on':''}">효과음 ${S.sound?'켬':'끔'}</button>
<button id="tFast" class="${S.fast?'on':''}">빠르게 ${S.fast?'켬':'끔'}</button><button id="tRate">말 빠르기: ${S.rate<.8?'느리게':S.rate<.95?'보통':'빠르게'}</button></div>
<div class="row">${[1,2,3,4].map(n=>`<button class="tCs ${TCASE===n?'on':''}" data-c="${n}">사건 No.0${n} 기록</button>`).join('')}</div>
<table class="res"><tr><th>탐정</th><th>단계</th><th>때</th>${qs.map(q=>`<th>${q}</th>`).join('')}<th>AAC</th></tr>${rows||'<tr><td colspan="${qs.length+4}">아직 기록이 없어요</td></tr>'}</table>
<p style="margin:0;font-size:18px;color:#56657B">반 전체 기록(한 판마다) · ○ = 첫 시도에 맞힘 · 다시 = 첫 시도에 틀림(아래는 고른 오답) · 도움 = 힌트를 받음 · 찾음 = 정보 수집 장면(채점&nbsp;안&nbsp;함). 기록은 이 기기에만 저장돼요.</p>
<div class="row">${wsA('wsSet','No.01 학습지',1)}${wsA('wsSet2','No.02 학습지',2)}${wsA('wsSet3','No.03 학습지',3)}${wsA('wsSet4','No.04 학습지',4)}<a class="btnW" id="tGuide" href="teacher/?doc=case-0${TCASE}" target="_blank" rel="noopener">교사용 지도안</a></div>
<div class="row"><button id="tClr">기록 지우기</button><button id="tHome">처음 화면</button><button id="tX">닫기</button></div></div>`,()=>{
document.querySelectorAll('.tCs').forEach(b=>b.onclick=()=>{TCASE=+b.dataset.c;teacher()});document.querySelectorAll('.tLv').forEach(b=>b.onclick=()=>{S.level=b.dataset.l;lvBadge();teacher()});$('tRm').onclick=()=>{setReduce(!reduce);teacher()};$('tFast').onclick=()=>{setFast(!S.fast);lvBadge();teacher()};$('tFin').onclick=()=>{localStorage.setItem('casefile-final-open',localStorage.getItem('casefile-final-open')==='1'?'0':'1');if($('files').children.length)buildFiles();teacher()};$('tSnd').onclick=()=>{S.sound=!S.sound;teacher()};$('tRate').onclick=()=>{S.rate=S.rate<.8?.9:S.rate<.95?1.05:.75;speak('말 빠르기');teacher()};
$('tClr').onclick=()=>{localStorage.removeItem(KEY);teacher()};$('tHome').onclick=()=>{closeOv();reset();show('title')};$('tX').onclick=closeOv})}
$('wsTitle')&&($('wsTitle').href=WS_URL);
function lvBadge(){$('lvb').textContent=S.level;document.body.classList.toggle('fast',S.fast)}lvBadge();$('gear').onclick=teacher;addEventListener('keydown',e=>{if(e.key==='Escape'){if($('ovl').style.display==='flex')closeOv();else teacher()}});

/* 12-18 선생님: 탐정·반장님이 대화 상대를 마주 보게. 그림은 모두 오른쪽을 보고 그려져 있어서,
   같은 칸(컷의 한 칸·활동 화면)에서 왼쪽에만 다른 인물·물건이 있으면 좌우를 뒤집는다.
   12-21 선생님: 컷신 칸에서는 인물이 칸의 어느 쪽에 있는지로 정한다. 칸 가운데에서 오른쪽(55% 넘음)에 있으면 왼쪽을,
   칸 왼쪽(45% 안 됨)에 있으면 오른쪽을 보게(칸 안쪽을 보게) 뒤집는다. 가운데면 그린 방향 그대로.
   FACE_DIR = 그림이 그려진 방향(R 오른쪽, L 왼쪽). 정면 그림(chief_cheer, 다온 정면 등)은 적지 않아 뒤집지 않는다. */
const FACE_DIR={hero_bored:'L',friend_worried:'L',friend_show:'R',friend_happy:'R',dao_game:'L',dao_puzzled:'L',dao_door:'L',op_laptop:'R',
 jun_homework:'L',jun_call:'L',jun_hesitant:'L',jun_surprised:'R',dp_avatar:'R',nae_card:'R',min_store:'R',min_smile:'R'};
function faceDir(src){const m=src.match(/\/([a-z0-9_]+)\.webp/);if(!m)return'';const n=m[1];if(n in FACE_DIR)return FACE_DIR[n];if(n==='chief_cheer')return'';return/^(hero2?|chief)_[a-z]+$/.test(n)?'R':''}
(function(){const FACE=/\/(hero2?|chief)_[a-z]+\.webp/;let q=0;
 const run=()=>{q=0;document.querySelectorAll('img').forEach(im=>{if(im.closest('button,.ch,.file,#say'))return;
  const pn=im.closest('.pn');
  if(pn){const d=faceDir(im.src);if(!d||im.closest('.bub,.sbx,.spol,.srow,.scard,.mph'))return;if(!im.offsetWidth){im.addEventListener('load',kick,{once:true});return}
   /* 칸 안 좌표(offset)로 잰다: 넘기는 중인 쪽은 3D 변형이 걸려 화면 좌표가 틀어진다 */
   const cp=pn.style.clipPath.match(/-?[\d.]+px/g);let x0=0,x1=1280;if(cp){const xs=cp.filter((v,i)=>i%2===0).map(parseFloat);x0=Math.min(...xs);x1=Math.max(...xs)}
   const cx=im.offsetLeft+im.offsetWidth/2,t=(cx-x0)/(x1-x0),want=t>0.55?'L':t<0.45?'R':d;im.style.scale=want!==d?'-1 1':'';return}
  if(!FACE.test(im.src))return;
  const box=im.parentElement;if(!box)return;const r=im.getBoundingClientRect();if(!r.width){im.addEventListener('load',kick,{once:true});return}
  const cx=r.left+r.width/2;let L=0,R=0;
  box.querySelectorAll(':scope>img,:scope>.c3i,:scope>svg').forEach(o=>{if(o===im)return;const b=o.getBoundingClientRect();if(b.height<120||b.width<40)return;const ox=b.left+b.width/2;if(ox<cx-20)L++;else if(ox>cx+20)R++});
  const flip=L>0&&R===0;im.style.scale=flip?'-1 1':''})};
 const kick=()=>{if(!q)q=requestAnimationFrame(run)};
 new MutationObserver(kick).observe(document.body,{childList:true,subtree:true});addEventListener('resize',kick)})();
