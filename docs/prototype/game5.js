/* ===================================================================
   최종 엔딩 「케이스 파일 수료식」 (12-18 선생님 결정: 수료식 엔딩, 만화 컷신 + 움직이는 만화)
   기획: docs/cases/ending.md. 네 사건을 모두 마친 반(이 기기 기록 기준)에서만 책상에 수료식 봉투가 열린다.
   선생님 메뉴 '수료식 열기'로 다른 기기에서 사건을 마친 반도 열 수 있다.
   녹음 키는 '5|문장'. 의뢰인 인사는 사건 01~04 녹음을 그대로 쓴다(아래 voAlias5).
   =================================================================== */
document.head.insertAdjacentHTML('beforeend',`<style>
#fin5{position:absolute;left:460px;top:392px;width:360px;height:196px;padding:0;border:0;background:none;transform:rotate(-2deg);filter:drop-shadow(8px 12px 6px rgba(0,0,0,.5));transition:transform .45s cubic-bezier(.3,1.4,.5,1),opacity .4s}
#fin5 .env{position:absolute;inset:0;background:#F6F3EC;border:6px solid #10141B;border-radius:12px;box-sizing:border-box;overflow:hidden}
#fin5 .env:before{content:"";position:absolute;left:-6px;right:-6px;top:-6px;height:96px;background:#E9E3D6;border-bottom:5px solid #10141B;clip-path:polygon(0 0,100% 0,50% 100%)}
#fin5 .seal{position:absolute;left:50%;top:46px;width:76px;height:76px;margin-left:-38px;border-radius:50%;background:#C8554B;border:5px solid #10141B;box-sizing:border-box;display:flex;align-items:center;justify-content:center}
#fin5 .seal img{width:50px;height:50px;object-fit:contain}
#fin5 .t{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:400 40px 'Black Han Sans';color:#2B3A55}#fin5.lock .t{font-size:30px;bottom:18px}
#fin5.lock .env{background:#E3D6B5}#fin5.lock .seal{background:#56657B}#fin5.lock .t{color:#56657B}
#fin5:not(.lock){animation:fin5glow 2.4s ease-in-out infinite}
@keyframes fin5glow{0%,100%{filter:drop-shadow(8px 12px 6px rgba(0,0,0,.5))}50%{filter:drop-shadow(8px 12px 6px rgba(0,0,0,.5)) drop-shadow(0 0 18px rgba(217,164,58,.95))}}
#fin5.open{transform:rotate(0) translateY(-20px) scale(1.06);z-index:3}#fin5.away{opacity:0}#fin5.nope{animation:nope .4s}
body.rm #fin5{animation:none}
/* 움직이는 만화 2판(12-19 선생님: 들썩임 빼고, 겹 배경 깊이감 + 표정 바뀌기 + 자연스러운 눈 깜빡임).
   움직임은 네 가지만: 겹마다 다른 속도로 천천히 흐르는 카메라, 짧은 등장(260ms), 도장(220ms), 표정 바꾸기(240ms, 살짝 흐림으로 이음).
   곡선은 Emil Kowalski 기준: 등장 cubic-bezier(.23,1,.32,1), 화면 위 이동 cubic-bezier(.45,0,.25,1). */
.e5L{position:absolute;background-repeat:no-repeat;background-size:cover;transform:translate3d(0,0,0) scale(var(--s0,1.06));will-change:transform}
.pn.on .e5L{animation:e5cam var(--dur,11s) cubic-bezier(.45,0,.25,1) forwards}
@keyframes e5cam{to{transform:translate3d(var(--dx,0px),var(--dy,0px),0) scale(var(--s1,1.06))}}
.e5ch{position:absolute;width:0;filter:drop-shadow(0 12px 16px rgba(16,20,27,.28))}
.e5ch img{position:absolute;bottom:0;left:0;height:100%;max-width:none}
.e5ch .s1{opacity:0}
.pn.on .e5ch.sw .s0{animation:e5out .24s ease forwards;animation-delay:var(--at)}
.pn.on .e5ch.sw .s1{animation:e5inx .24s ease forwards;animation-delay:var(--at)}
@keyframes e5out{50%{filter:blur(2px)}to{opacity:0;filter:blur(2px)}}
@keyframes e5inx{from{opacity:0;filter:blur(2px)}to{opacity:1;filter:none}}
.e5ch img.bl{opacity:0;animation:none!important}.e5ch img.bl.on{opacity:1}
.e5in{opacity:0;transform:translateY(16px)}
.pn.on .e5in{animation:e5in .26s cubic-bezier(.23,1,.32,1) forwards;animation-delay:var(--d,0s)}
@keyframes e5in{to{opacity:1;transform:none}}
.e5stamp{opacity:0;transform:scale(1.2) rotate(var(--r,-6deg))}
.pn.on .e5stamp{animation:e5stamp .22s cubic-bezier(.23,1,.32,1) forwards;animation-delay:var(--d,0s)}
@keyframes e5stamp{to{opacity:1;transform:scale(1) rotate(var(--r,-6deg))}}
.e5str path{stroke-dasharray:1;stroke-dashoffset:1}
.pn.on .e5str path{animation:e5str .7s cubic-bezier(.23,1,.32,1) forwards;animation-delay:var(--d,0s)}
@keyframes e5str{to{stroke-dashoffset:0}}
.e5card{position:absolute;width:168px;box-sizing:border-box;background:#fff;border:4px solid #10141B;border-radius:6px;box-shadow:0 10px 18px rgba(16,20,27,.3);padding:12px 10px 8px;text-align:center;font:900 24px 'Noto Sans KR';color:#2B3A55}
.e5card img{position:static;width:120px;height:120px;object-fit:contain;display:block;margin:0 auto 4px}
.e5card .pin{position:absolute;left:50%;top:-22px;width:40px;height:40px;margin-left:-20px}
.e5tag{position:absolute;font:400 26px 'Black Han Sans';color:#F1EEE6;background:rgba(16,20,27,.72);border-radius:8px;padding:4px 12px;letter-spacing:.5px}
/* 움직임 줄이기: 카메라·등장·도장 움직임은 멈추고, 표정 바꾸기는 흐림 없이 투명도만 */
body.rm .pn.on .e5L,body.rm .pn.on .e5in,body.rm .pn.on .e5stamp,body.rm .pn.on .e5str path{animation:none}
body.rm .e5in,body.rm .e5stamp{opacity:1;transform:rotate(var(--r,0deg))}body.rm .e5str path{stroke-dashoffset:0}
body.rm .pn.on .e5ch.sw .s0,body.rm .pn.on .e5ch.sw .s1{animation-name:e5fade;animation-duration:.2s}
@keyframes e5fade{to{opacity:var(--o,0)}}body.rm .e5ch .s1{--o:1}
/* 수료증 */
.cert5{position:absolute;left:160px;top:4px;width:960px;height:412px;box-sizing:border-box;padding:26px 56px 22px;display:flex;flex-direction:column;align-items:center;gap:10px;background:#F6F3EC;border-radius:18px;color:#2B3A55;text-align:center;
 box-shadow:inset 0 0 0 6px #B07F1E,inset 0 0 0 12px #F6F3EC,inset 0 0 0 15px #B07F1E,0 18px 40px rgba(0,0,0,.45)}
.cert5 h3{margin:0;font:400 54px/1.05 'Black Han Sans';letter-spacing:1px}
.cert5 .cls{display:flex;align-items:center;gap:14px;font:900 32px 'Noto Sans KR'}
.cert5 input{width:280px;height:52px;box-sizing:border-box;border:0;border-bottom:4px solid #2B3A55;background:transparent;font:900 36px 'Noto Sans KR';color:#2B3A55;text-align:center;outline:none}
.cert5 input::placeholder{color:#9AA3AF;font-size:28px}
.cert5 p{margin:0;font:700 26px/1.3 'Noto Sans KR';color:#56657B}
.cert5 .bs{display:flex;justify-content:center;gap:30px;margin-top:4px}
.cert5 .bs div{display:flex;flex-direction:column;align-items:center;gap:4px;font:900 20px/1.2 'Noto Sans KR';width:116px}
.cert5 .bs img{height:80px}
.cert5 .ft{margin-top:auto;width:100%;display:flex;justify-content:space-between;font:700 22px 'Noto Sans KR';color:#56657B}
.row5{position:absolute;left:0;right:0;top:428px;display:flex;justify-content:center;gap:32px}.row5 .btnW{font-size:30px;padding:6px 28px}
@media print{body *{visibility:hidden}.cert5,.cert5 *{visibility:visible}.cert5{position:fixed;left:0;top:0;width:100vw;height:auto;min-height:95vh}.cert5 input{border-bottom-color:transparent}}
</style>`);

/* 기록에서 네 사건을 모두 마쳤는지 (중간에 끝낸 판은 빼고) */
const FIN5_KEY='casefile-final-open';
function fin5Done(){try{const all=JSON.parse(localStorage.getItem(KEY)||'[]');const s=new Set(all.filter(r=>!r.stopped).map(r=>r.cs||1));return [1,2,3,4].every(n=>s.has(n))}catch(e){return false}}
const fin5Open=()=>fin5Done()||localStorage.getItem(FIN5_KEY)==='1';

/* 책상: 사건 파일 네 개 아래에 수료식 봉투 */
const _buildFiles5=buildFiles;
buildFiles=function(){_buildFiles5();const W=$('files');const open=fin5Open();
 W.insertAdjacentHTML('beforeend',`<button id="fin5" class="${open?'':'lock'}" aria-label="수료식"><div class="env"><div class="seal"><img src="art/${open?'reward_solved':'magnifier'}.webp" alt=""></div><div class="t">${open?'수료식':'네 사건을 풀면 열려요'}</div></div></button>`);
 $('fin5').onclick=e=>{e.stopPropagation();const b=$('fin5');if(!fin5Open()){speak('네 사건을 모두 해결하면 열려요.');b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');return}openFinal(b)}};

/* 의뢰인 인사 녹음은 사건 01~04 것을 그대로 */
function voAlias5(){for(const k in VO){const m=k.match(/^([1-4])\|(.*)$/);const x=m?m[2]:k;if(/^[a-z]+:/.test(x))continue;if(!(('5|'+x) in VO))VO['5|'+x]=VO[k]}}

function openFinal(el){if(mode==='opening')return;mode='opening';CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5};
 voStop();sfxPage();
 el.classList.add('open');$('files').querySelectorAll('.file').forEach(b=>b.classList.add('away'));
 const r=el.getBoundingClientRect(),R0=R.getBoundingClientRect(),k=R0.width/1280,cx=(r.left+r.width/2-R0.left)/k,cy=(r.top+r.height/2-R0.top)/k;
 setTimeout(()=>{const c=$('deskCam');c.style.transformOrigin=`${cx}px ${cy}px`;c.style.transform='scale(5)';$('deskCap').style.opacity=0;$('deskHero').style.opacity=0},reduce?0:500);
 setTimeout(()=>{$('whiteout').style.opacity=1},reduce?0:1100);
 const ready=prep5();setTimeout(()=>ready.then(()=>playCut(END5(),{title:false,done:()=>iris(()=>{show('game');mode='game';buildAAC();result5()})})),reduce?0:1600)}

/* ===== 컷신 2판: 큰 장면 5개 + 의뢰인 네 칸 =====
   새 그림(docs/production/prompts/ending-image-prompts.md)이 있으면 그것을, 없으면 지금 있는 그림을 쓴다.
   깜빡임은 '<그림>_blink' 파일이 있을 때만 켜진다(같은 자세에서 눈만 감은 그림). */
const FULL5=[[24,24],[1256,24],[1256,696],[24,696]];
/* 지금 있는 그림의 머리 가운데(가로) — 표정을 바꿀 때 머리 자리를 맞춘다. [가로, 세로, 머리 가운데 x] */
const HX5={friend_worried:[408,500,237],friend_happy:[402,500,188],dao_worried:[768,512,393],dao_happy:[768,512,348],jun_worried:[768,512,430],jun_relieved:[768,512,331],
 min_sorry:[361,496,214],min_smile:[408,495,181],chief_think:[473,500,240],chief_explain:[512,475,226],chief_cheer:[521,500,250],chief_hello:[444,500,189],
 hero_default:[450,498,248],hero_happy:[475,502,262],hero_thinking:[450,498,225],hero2_default:[447,493,220],hero2_happy:[483,499,231],hero2_thinking:[447,493,220]};
/* 쓸 그림: [새 그림, 지금 그림] */
const PICK5={chiefRead:['end_chief_read','chief_think'],chiefReadSmile:['end_chief_read_smile','chief_explain'],chiefStand:['end_chief_stand','chief_hello'],chiefProud:['end_chief_stand_proud','chief_cheer'],
 heroSide:()=>['end_'+H+'_side',H+'_thinking'],heroFront:()=>['end_'+H+'_front',H+'_default'],heroCheer:()=>['end_'+H+'_front_cheer',H+'_happy'],
 sky:['end_sky','friend_worried'],skyS:['end_sky_smile','friend_happy'],dao:['end_dao','dao_worried'],daoS:['end_dao_smile','dao_happy'],
 jun:['end_jun','jun_worried'],junS:['end_jun_smile','jun_relieved'],min:['end_min','min_sorry'],minS:['end_min_smile','min_smile']};
const HAVE5={};/* 파일 이름 → [가로, 세로] (불러와진 것만) */
function probe5(n){return new Promise(r=>{if(n in HAVE5)return r();const im=new Image();const t=setTimeout(()=>{im.onload=im.onerror=null;r()},1200);
 im.onload=()=>{clearTimeout(t);HAVE5[n]=[im.naturalWidth,im.naturalHeight];r()};im.onerror=()=>{clearTimeout(t);r()};im.src=`art/${n}.webp`})}
function prep5(){const ns=new Set();Object.values(PICK5).forEach(v=>{const [a]=typeof v==='function'?v():v;ns.add(a);ns.add(a+'_blink')});
 Object.keys(HX5).forEach(k=>ns.add(k+'_blink'));return Promise.all([...ns].map(probe5))}
const pic5=k=>{const v=typeof PICK5[k]==='function'?PICK5[k]():PICK5[k];return v[0] in HAVE5?v[0]:v[1]};
/* 인물: cx = 머리 가운데 x, by = 발밑(칸 아래로 잘려도 됨), h = 높이. to/at = 바뀔 표정과 때(초) */
function CH5(k,o){const one=(n,cls)=>{const d=HAVE5[n]||HX5[n]||[1,1],hx=(HX5[n]||[0,0,d[0]/2])[2],w=d[0]/d[1]*o.h,off=-(hx/d[1]*o.h);
  const fl=o.flip?`transform:scaleX(-1);transform-origin:${-off}px 50%;`:'';const bl=(n+'_blink') in HAVE5?`<img class="bl ${cls}" src="art/${n}_blink.webp" alt="" style="left:${off}px;width:${w}px;${fl}">`:'';
  return `<img class="${cls}" src="art/${n}.webp" alt="" style="left:${off}px;width:${w}px;${fl}">`+bl};
 const a=pic5(k),b=o.to&&pic5(o.to);
 return `<div class="e5ch e5L${b?' sw':''}" style="left:${o.cx}px;top:${o.by-o.h}px;height:${o.h}px;--s0:1;--s1:${o.s1||1.02};--dx:${o.dx||0}px;--dy:${o.dy||0}px;--at:${o.at||0}s;transform-origin:0 100%">${one(a,'s0')}${b?one(b,'s1'):''}</div>`}
/* 겹 배경 한 장: 상자(x,y,w,h), 그림 위치, 흐림, 카메라가 흐르는 양 */
const LAY5=(src,o)=>`<div class="e5L" style="left:${o.x||0}px;top:${o.y||0}px;width:${o.w||1280}px;height:${o.h||720}px;background-image:url(art/${src}.webp);background-position:${o.pos||'50% 50%'};${o.blur?`filter:blur(${o.blur}px)${o.sat?` saturate(${o.sat})`:''};`:''}--s0:${o.s0||1.06};--s1:${o.s1||1.1};--dx:${o.dx||0}px;--dy:${o.dy||0}px;transform-origin:${o.org||'50% 50%'}"></div>`;
const EV5=[['ic_tap_link','택배 문자',190,150],['ic2_gift','공짜 날개',330,370],['ic3_otp','엄마 전화',920,150],['ic4_card','카드 빌리기',800,370]];
const THANK5=[
 {k:'sky',to:'skyS',n:1,b:'badge_stop',bg:'bg_office_day',pos:'85% 50%',t:'고마워요! 링크 안 누를게요.',h:'고마워요!<br>링크 안 누를게요.'},
 {k:'dao',to:'daoS',n:2,b:'badge_protect',bg:'bg_daon_room',pos:'30% 45%',t:'고마워요! 이제 제 정보는 제가 지킬게요.',h:'이제 제 정보는<br>제가 지킬게요.'},
 {k:'jun',to:'junS',n:3,b:'badge_check',bg:'bg_jun_living',pos:'60% 45%',t:'고마워요! 이제 달라는 연락이 오면 꼭 확인할게요.',h:'달라는 연락이 오면<br>꼭 확인할게요.'},
 {k:'min',to:'minS',n:4,b:'badge_nolend',bg:'bg_school_mid',far:'bg_school_far',pos:'40% 50%',t:'고맙습니다. 이제 아무한테도 카드 안 빌려줄게요.',h:'이제 아무한테도<br>카드 안 빌려줄게요.'}];
/* 네 칸의 상자(왼쪽, 위, 오른쪽, 아래) — L4 다각형의 안쪽 */
const BOX5=[[24,24,625,350],[654,24,1256,350],[24,364,545,696],[574,364,1256,696]];
function thank5(i){const c=THANK5[i],[x0,y0,x1,y1]=BOX5[i],h=(y1-y0)*.98,cx=Math.round(x0+(x1-x0)*.3),by=y1+Math.round(h*.06),top=by-h,
 bx=cx+Math.round(h*.24),bw=x1-bx-36,mouth=[cx+Math.round(h*.13),Math.round(top+h*.3)];
 return {poly:L4[i],line:c.t,html:()=>`${c.far?LAY5(c.far,{x:x0,y:y0,w:x1-x0,h:y1-y0,blur:2,dx:-6}):''}${LAY5(c.bg,{x:x0-20,y:y0-10,w:x1-x0+40,h:y1-y0+20,pos:c.pos,blur:1.6,sat:.9,dx:-14})}
<div style="position:absolute;left:${x0}px;top:${y0}px;width:${x1-x0}px;height:${y1-y0}px;background:linear-gradient(180deg,rgba(246,243,236,.0),rgba(246,243,236,.28))"></div>
${CH5(c.k,{cx,by,h,to:c.to,at:1.3,dx:-26})}
<img class="e5stamp" src="art/${c.b}.webp" style="left:${cx-60}px;top:${Math.round(top+h*.6)}px;height:112px;--d:1.15s;--r:-4deg;filter:drop-shadow(0 6px 8px rgba(16,20,27,.3))">
<div class="e5tag" style="left:${x0+28}px;top:${y0+24}px">사건 No.0${c.n}</div>
${sbox(bx,y0+36,bw,c.h,28,'',[mouth[0]+14,mouth[1]-26])}`}}
const FOLD5=(x,y,n,d)=>`<div class="e5in" style="position:absolute;left:${x}px;top:${y}px;width:96px;height:120px;background:#E9C46A;border:4px solid #10141B;border-radius:5px 14px 5px 5px;box-sizing:border-box;box-shadow:0 8px 12px rgba(16,20,27,.28);font:400 26px 'Black Han Sans';color:#2B3A55;text-align:center;padding-top:34px;--d:${d}s">No.0${n}</div>`;
const END5=()=>[
/* 1. 사무소: 앞의 탐정 어깨 너머로 반장님 */
[{poly:FULL5,line:'며칠 뒤, 탐정 사무소. 반장님에게 경찰서 소식이 왔어요.',html:()=>`${LAY5('bg_office_day',{pos:'50% 55%',blur:1.2,s0:1.08,s1:1.14,dx:-10,org:'60% 50%'})}
${CH5('chiefRead',{cx:860,by:690,h:440,dx:-22,s1:1.04})}
${CH5('heroSide',{cx:230,by:860,h:700,dx:-46,s1:1.05})}
<div class="cap" style="left:56px;top:52px;font-size:30px">며칠 뒤, 탐정 사무소.</div>`}],
/* 2. 반장님 가까이: 편지를 읽다가 안심한 얼굴로 */
[{poly:FULL5,line:'경찰이 딥페이커 조직을 모두 찾았단다. 이제부터는 어른들이 해결할 테니 안심하렴.',html:()=>`${LAY5('bg_office_day',{pos:'72% 40%',blur:5,s0:1.35,s1:1.4,dx:8})}
<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 70% 40%,rgba(255,236,200,.25),rgba(16,20,27,.18))"></div>
<div class="e5in" style="position:absolute;left:120px;top:250px;width:300px;height:340px;background:#F6F3EC;border:4px solid #10141B;border-radius:6px;box-shadow:0 18px 30px rgba(16,20,27,.3);transform-origin:50% 100%;rotate:-5deg;--d:.3s">
<img src="art/ic4_police.webp" style="position:absolute;left:100px;top:34px;width:100px"><i style="position:absolute;left:40px;right:40px;top:170px;height:10px;border-radius:5px;background:#C9D1DB"></i><i style="position:absolute;left:40px;right:70px;top:200px;height:10px;border-radius:5px;background:#C9D1DB"></i><i style="position:absolute;left:40px;right:40px;top:230px;height:10px;border-radius:5px;background:#C9D1DB"></i>
<div class="e5stamp" style="position:absolute;left:84px;top:260px;font:400 36px 'Black Han Sans';color:#5E8C61;border:5px solid #5E8C61;border-radius:10px;padding:0 12px;--d:1.6s;--r:-8deg">찾았어요</div></div>
${CH5('chiefRead',{cx:860,by:820,h:760,to:'chiefReadSmile',at:3.2,dx:-12,s1:1.03})}
${sbox(470,150,300,'이제 안심하렴.',36,'',[700,300])}`}],
/* 3. 증거판: 네 단서가 붉은 실로 한 조직에 */
[{poly:FULL5,line:'택배 문자, 공짜 날개, 가짜 엄마 전화, 카드 빌리기. 네 사건은 모두 한 조직이 한 일이었어요.',html:()=>`${LAY5('bg_evidence_far',{blur:2,dx:-8})}
<div class="e5L" style="left:0;top:0;width:1280px;height:720px;--s0:1.02;--s1:1.05;--dx:-22px">${LAY5('bg_evidence_mid',{pos:'50% 45%',s0:1,s1:1})}
<svg class="e5str" viewBox="0 0 1280 720" style="position:absolute;left:0;top:0;width:1280px;height:720px;overflow:visible">${EV5.map(([,,x,y],k)=>`<path d="M${x+84} ${y+8} Q${(x+84+640)/2} ${(y+8+330)/2+60} 640 330" pathLength="1" fill="none" stroke="#C8554B" stroke-width="6" stroke-linecap="round" style="--d:${.5+k*.55}s"/>`).join('')}</svg>
${EV5.map(([im,w,x,y],k)=>`<div class="e5card e5in" style="left:${x}px;top:${y}px;rotate:${[-3,2,3,-2][k]}deg;--d:${.3+k*.55}s"><img class="pin" src="art/pin_red.webp" alt=""><img src="art/${im}.webp" alt="">${w}</div>`).join('')}
<img src="art/dp_silhouette.webp" style="left:545px;top:250px;height:220px;filter:drop-shadow(0 10px 14px rgba(16,20,27,.35))"><img src="art/pin_red.webp" style="left:620px;top:310px;width:40px">
<div class="e5stamp" style="position:absolute;left:560px;top:390px;font:400 52px 'Black Han Sans';color:#C8554B;border:6px solid #C8554B;border-radius:12px;padding:0 18px;background:rgba(246,243,236,.9);--d:3.2s;--r:-8deg">해결</div></div>
${LAY5('bg_evidence_near',{y:70,pos:'50% 100%',s0:1.02,s1:1.06,dx:-40,org:'50% 100%'})}
<div class="cap" style="left:56px;top:52px;font-size:28px">네 사건은 모두 한 조직이 한 일이었어요.</div>`}],
/* 4. 의뢰인 넷: 걱정하던 얼굴이 배지를 받으며 웃는다 */
[0,1,2,3].map(thank5),
/* 5. 사무소: 반장님이 다섯 약속 */
[{poly:FULL5,line:'멈추고, 주지 않고, 확인하고, 빌려주지 않기. 그리고 어른에게 말하기. 모두 정말 잘했구나.',html:()=>`${LAY5('bg_office_day',{pos:'40% 50%',blur:2,s0:1.1,s1:1.14,dx:-8})}
<div class="e5L" style="left:0;top:0;width:1280px;height:720px;--s0:1;--s1:1.02;--dx:-14px">${FOLD5(900,120,1,.2)}${FOLD5(1008,120,2,.3)}${FOLD5(900,256,3,.4)}${FOLD5(1008,256,4,.5)}</div>
${CH5('chiefStand',{cx:640,by:800,h:620,to:'chiefProud',at:6,dx:-20,s1:1.03})}
${['badge_stop','badge_protect','badge_check','badge_nolend','badge_ask'].map((b,k)=>`<img class="e5stamp" src="art/${b}.webp" style="left:${300+k*140}px;top:${k===4?500:520}px;height:${k===4?130:110}px;--d:${[.5,1.6,2.7,3.8,5.2][k]}s;--r:0deg;filter:drop-shadow(0 8px 10px rgba(16,20,27,.3))">`).join('')}
${sbox(56,56,470,'멈추고, 주지 않고,<br>확인하고, 빌려주지 않기.<br>그리고 어른에게 말하기.',34,'',[560,250])}`}],
/* 6. 탐정 가까이: 수료! */
[{poly:FULL5,line:'모두 너희 덕분이야. 이제 너희도 케이스 파일 탐정이야!',html:()=>`${LAY5('bg_office_day',{pos:'60% 40%',blur:7,s0:1.3,s1:1.36,dx:10})}
<div style="position:absolute;inset:0;background:radial-gradient(circle at 72% 45%,rgba(217,164,58,.35),rgba(217,164,58,.75))"></div>${speed(880,380,170,140,'rgba(16,20,27,.18)')}
${CH5('heroFront',{cx:890,by:860,h:780,to:'heroCheer',at:2.4,dx:-10,s1:1.04})}
<div class="bub shout" style="left:80px;top:90px;width:470px;font-size:40px;--px:700;--py:330">모두 너희 덕분이야.<br>이제 너희도<br>케이스 파일 탐정이야!</div>
<div class="fx" style="left:120px;top:470px;font-size:96px;transform:rotate(-6deg)">수료!</div>`}]];

/* 눈 깜빡임: 보이는 칸의 인물마다 2.5~6초에 한 번, 110ms 감았다 뜸. 가끔 두 번. 움직임 줄이기면 끔 */
(()=>{const nx=new WeakMap();setInterval(()=>{if(reduce||mode!=='book'||CASE!==5)return;const now=performance.now();
 document.querySelectorAll('.pn.on.cur .e5ch').forEach(ch=>{let t=nx.get(ch);if(t===undefined){nx.set(ch,now+1200+Math.random()*2500);return}if(now<t)return;
  const s=[...ch.querySelectorAll('img:not(.bl)')].filter(im=>getComputedStyle(im).opacity>.5).pop();const bl=s&&s.nextElementSibling;
  nx.set(ch,now+2500+Math.random()*3500);if(!bl||!bl.classList.contains('bl'))return;
  const once=(d)=>setTimeout(()=>{bl.classList.add('on');setTimeout(()=>bl.classList.remove('on'),110)},d);once(0);if(Math.random()<.15)once(260)})},60)})();

/* ===== 수료증 ===== */
function result5(){hideNext();$('actTag').textContent='수료식';$('qtext').textContent='수료식';
 const d=new Date(),ds=`${d.getFullYear()}년 ${d.getMonth()+1}월 ${d.getDate()}일`,cls=localStorage.getItem('casefile-class-name')||'';
 const B=[['badge_stop','멈춰요'],['badge_protect','주지 않아요'],['badge_check','확인해요'],['badge_nolend','빌려주지 않아요'],['badge_ask','어른에게 말해요']];
 $('play').innerHTML=`<div class="cert5"><h3>케이스 파일 탐정 수료증</h3>
<div class="cls"><input id="cls5" maxlength="12" placeholder="우리 반 이름" value="${cls.replace(/"/g,'')}" aria-label="우리 반 이름"><span>탐정단</span></div>
<p>네 사건을 모두 해결하고 다섯 가지 약속을 지켰어요.</p>
<div class="bs">${B.map(([b,w],k)=>`<div class="e5stamp" style="--d:${.4+k*.45}s;--r:0deg"><img src="art/${b}.webp" alt="">${w}</div>`).join('')}</div>
<div class="ft"><span>${ds}</span><span>탐정 사무소 반장 · ${H==='hero'?'홍설록':'허보라'} 탐정</span></div></div>
<div class="row5"><button class="btnW" id="print5">인쇄하기</button><button class="btnW" id="again6">처음 화면으로</button></div>`;
 /* .e5stamp 는 칸(.pn.on) 밖이라 직접 켠다 */
 $('play').querySelectorAll('.e5stamp').forEach((e,k)=>{if(reduce){e.style.opacity=1;e.style.transform='none';return}setTimeout(()=>{e.style.transition='opacity .25s,transform .42s cubic-bezier(.3,1.6,.5,1)';e.style.opacity=1;e.style.transform='none';sfxStamp()},400+k*450)});
 $('cls5').oninput=e=>localStorage.setItem('casefile-class-name',e.target.value);
 $('print5').onclick=()=>window.print();$('again6').onclick=reset;
 sp3('nar','케이스 파일 탐정 수료증을 받아요!');setTimeout(sfxFanfare,2700);
 if(!reduce){const bz=document.createElement('div');bz.className='burst';bz.innerHTML=Array.from({length:22},(_,k)=>`<i style="--a:${k*360/22}deg;--d:${180+(k%3)*70}px;--c:${['#D9A43A','#F1EEE6','#C8554B','#4A6FA5'][k%4]}"></i>`).join('');setTimeout(()=>$('play').appendChild(bz),2700)}}
/* 무대(#root)는 스크롤되면 안 된다: 수료증 뒤 무대가 638px 밀려 올라가는 것 막기(12-18 검수) */
(()=>{const r=$('root');if(r)r.addEventListener('scroll',()=>{if(r.scrollTop||r.scrollLeft){r.scrollTop=0;r.scrollLeft=0}})})();
