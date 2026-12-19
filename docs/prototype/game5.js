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
body[data-cs="5"] .page.off,body[data-cs="5"] .page.gone{display:none}.cclone *{will-change:auto!important}
/* 아이폰·아이패드 가벼운 모드(12-19): 그림자·흐림 움직임·먼지·햇살 빼고, 장 넘김은 부드러운 전환으로 */
body.lite5 .e5ch,body.lite5 .e5L.fg{filter:none!important}body.lite5 .pn.on .e5ch.fin,body.lite5 .pn.on .e5ch.fout{animation:e5cam var(--dur,11s) cubic-bezier(.45,0,.25,1) forwards!important}
body.lite5 .pn.on .e5ch.sw .g0{animation-name:e5outL}body.lite5 .pn.on .e5ch.sw .g1{animation-name:e5inL}
@keyframes e5outL{to{opacity:0}}@keyframes e5inL{from{opacity:0}to{opacity:1}}
body.lite5 .e5dust,body.lite5 .e5beam{display:none}body.lite5 .e5L{will-change:auto}
.e5L{position:absolute;background-repeat:no-repeat;background-size:cover;transform:translate3d(0,0,0) scale(var(--s0,1.06));will-change:transform}
.pn.on .e5L{animation:e5cam var(--dur,11s) cubic-bezier(.45,0,.25,1) forwards}
@keyframes e5cam{to{transform:translate3d(var(--dx,0px),var(--dy,0px),0) scale(var(--s1,1.06))}}
.e5ch{position:absolute;filter:drop-shadow(0 14px 18px rgba(16,20,27,.3))}
.e5ch .g{position:absolute;inset:0}.e5ch .g img{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none}
.e5ch .g1{opacity:0}.e5ch img.pt{opacity:0}.e5ch img.pt.on{opacity:1}
.pn.on .e5ch.sw .g0{animation:e5out .24s ease forwards;animation-delay:var(--at)}
.pn.on .e5ch.sw .g1{animation:e5inx .24s ease forwards;animation-delay:var(--at)}
@keyframes e5out{50%{filter:blur(2px)}to{opacity:0;filter:blur(2px)}}
@keyframes e5inx{from{opacity:0;filter:blur(2px)}to{opacity:1;filter:none}}
/* 초점 옮기기: 앞 인물은 흐려지고(out) 뒤 인물은 또렷해짐(in) */
.e5ch.fin{filter:blur(3px) drop-shadow(0 14px 18px rgba(16,20,27,.3))}
.pn.on .e5ch.fin{animation:e5cam var(--dur,11s) cubic-bezier(.45,0,.25,1) forwards,e5fin .9s cubic-bezier(.45,0,.25,1) var(--fd) forwards}
.pn.on .e5ch.fout{animation:e5cam var(--dur,11s) cubic-bezier(.45,0,.25,1) forwards,e5fout .9s cubic-bezier(.45,0,.25,1) var(--fd) forwards}
@keyframes e5fin{to{filter:blur(0) drop-shadow(0 14px 18px rgba(16,20,27,.3))}}
@keyframes e5fout{to{filter:blur(4px) drop-shadow(0 14px 18px rgba(16,20,27,.3))}}
.e5L.fg{filter:drop-shadow(0 -6px 14px rgba(16,20,27,.25))}
.e5beam{position:absolute;top:-120px;width:150px;height:980px;background:linear-gradient(90deg,rgba(255,240,205,0),rgba(255,240,205,.22),rgba(255,240,205,0));mix-blend-mode:screen;pointer-events:none;transform-origin:50% 0}
.e5dust{position:absolute;pointer-events:none}.e5dust i{position:absolute;width:7px;height:7px;border-radius:50%;background:rgba(255,246,222,.9);filter:blur(1px);opacity:0;scale:var(--z);animation:e5dust var(--t) linear var(--dl) infinite}
@keyframes e5dust{0%{opacity:0;transform:translate(0,0)}20%{opacity:.7}80%{opacity:.5}100%{opacity:0;transform:translate(36px,-90px)}}
body.rm .e5dust{display:none}body.rm .e5ch.fin{filter:drop-shadow(0 14px 18px rgba(16,20,27,.3))}body.rm .pn.on .e5ch.fin,body.rm .pn.on .e5ch.fout{animation:none}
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
body.rm .pn.on .e5ch.sw .g0,body.rm .pn.on .e5ch.sw .g1{animation-name:e5fade;animation-duration:.2s}
@keyframes e5fade{to{opacity:var(--o,0)}}body.rm .e5ch .g1{--o:1}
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
 setTimeout(()=>Promise.resolve().then(()=>playCut(END5(),{title:false,done:()=>iris(()=>{show('game');mode='game';buildAAC();result5()})})),reduce?0:1600)}

/* ===== 컷신 3판(12-19): 선생님 새 그림 49장 =====
   인물은 1024×1024 캔버스 그대로 쓰고, 같은 자리에 겹치는 조각으로 눈 깜빡임(_blink)·말하는 입(_talk / 웃는 얼굴은 _shut)을 붙인다(tools/mkend.py).
   깊이감: 먼 배경(흐림) · 인물 · 가까운 물건(_near)이 카메라를 따라 서로 다른 속도로 흐르고, 1장면은 앞 인물 → 뒤 인물로 초점이 옮겨 간다. */
const FULL5=[[24,24],[1256,24],[1256,696],[24,696]];
/* 입 가운데(캔버스 좌표) — 말풍선 꼬리 방향 */
const MOUTH5={end_chief_read:[498,453],end_chief_stand:[550,378],end_hero_side:[460,376],end_hero_front:[572,498],end_hero2_side:[436,386],end_hero2_front:[547,493],end_sky:[521,525],end_dao:[523,465],end_jun:[529,470],end_min:[538,451]};
const SMILE5={end_chief_read:'end_chief_read_smile',end_chief_stand:'end_chief_stand_proud',end_hero_side:'end_hero_side_smile',end_hero_front:'end_hero_front_cheer',end_hero2_side:'end_hero2_side_smile',end_hero2_front:'end_hero2_front_cheer',end_sky:'end_sky_smile',end_dao:'end_dao_smile',end_jun:'end_jun_smile',end_min:'end_min_smile'};
const hn5=k=>k.replace('HERO',H==='hero2'?'end_hero2':'end_hero');
/* 인물: 캔버스 왼쪽 위(x,y)와 한 변(s). smile = 표정 바뀌는 때(초), talk = 말할 때 입 움직임, flip = 좌우 뒤집기, focus = 'in'|'out'(초점 옮김, fd 초) */
function CHN(k,o){const n=hn5(k),sm=SMILE5[n],flip=o.flip?'transform:scaleX(-1);':'';
 const g=(m,cls,tk)=>`<div class="g ${cls}" style="${flip}"><img src="art/${m}.webp" alt=""><img class="pt tk" src="art/${m}${tk}.webp" alt=""><img class="pt bl" src="art/${m}_blink.webp" alt=""></div>`;
 return `<div class="e5ch e5L${o.smile!=null?' sw':''}${o.focus?' f'+o.focus:''}"${o.talk?' data-talk="1"':''} style="left:${o.x}px;top:${o.y}px;width:${o.s}px;height:${o.s}px;--s0:1;--s1:${o.s1||1.03};--dx:${o.dx||0}px;--dy:${o.dy||0}px;--at:${o.smile||0}s;--fd:${o.fd||0}s;transform-origin:50% 100%">${g(n,'g0','_talk')}${o.smile!=null?g(sm,'g1','_shut'):''}</div>`}
const mouth5=(k,o)=>{const n=hn5(k),m=MOUTH5[n],f=o.s/1024;return [Math.round(o.x+(o.flip?1024-m[0]:m[0])*f),Math.round(o.y+m[1]*f)]};
/* 겹 배경 한 장 */
const LAY5=(src,o)=>`<div class="e5L${o.cls?' '+o.cls:''}" style="left:${o.x||0}px;top:${o.y||0}px;width:${o.w||1280}px;height:${o.h||720}px;background-image:url(art/${src}.webp);background-position:${o.pos||'50% 50%'};background-size:${o.size||'cover'};${o.blur?`filter:blur(${o.blur}px)${o.sat?` saturate(${o.sat})`:''};`:''}${o.flip?'scale:-1 1;':''}--s0:${o.s0||1.06};--s1:${o.s1||1.1};--dx:${o.dx||0}px;--dy:${o.dy||0}px;transform-origin:${o.org||'50% 50%'}"></div>`;
/* 햇살 속 먼지: 천천히 떠오르며 나타났다 사라짐(번쩍임 없음, 움직임 줄이기면 숨김) */
const DUST5=(x,y,w,h,n)=>`<div class="e5dust" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${Array.from({length:n},(_,k)=>{const r=(k*73%97)/97,q=(k*37%89)/89;return `<i style="left:${Math.round(r*w)}px;top:${Math.round(q*h)}px;--t:${7+Math.round(q*6)}s;--dl:${-(k*1.3).toFixed(1)}s;--z:${(.6+r*.9).toFixed(2)}"></i>`}).join('')}</div>`;
const BEAM5=(x,deg)=>`<div class="e5beam" style="left:${x}px;rotate:${deg}deg"></div>`;
const EV5=[['ic_tap_link','택배 문자',190,150],['ic2_gift','공짜 날개',330,370],['ic3_otp','엄마 전화',920,150],['ic4_card','카드 빌리기',800,370]];
const THANK5=[
 {k:'end_sky',n:1,b:'badge_stop',t:'고마워요! 링크 안 누를게요.',h:'고마워요!<br>링크 안 누를게요.'},
 {k:'end_dao',n:2,b:'badge_protect',t:'고마워요! 이제 제 정보는 제가 지킬게요.',h:'이제 제 정보는<br>제가 지킬게요.'},
 {k:'end_jun',n:3,b:'badge_check',t:'고마워요! 이제 달라는 연락이 오면 꼭 확인할게요.',h:'달라는 연락이 오면<br>꼭 확인할게요.'},
 {k:'end_min',n:4,b:'badge_nolend',t:'고맙습니다. 이제 아무한테도 카드 안 빌려줄게요.',h:'이제 아무한테도<br>카드 안 빌려줄게요.'}];
const BOX5=[[24,24,625,350],[654,24,1256,350],[24,364,545,696],[574,364,1256,696]];
function thank5(i){const c=THANK5[i],[x0,y0,x1,y1]=BOX5[i],W=x1-x0,Hh=y1-y0,s=Math.round(Hh*1.02),x=Math.round(x0+W*.3-s/2),y=Math.round(y0+Hh*.06),o={x,y,s},m=mouth5(c.k,o),
 bx=Math.round(x+s*.78),bw=x1-bx-32,nm=c.k.slice(4);
 return {poly:L4[i],line:c.t,html:()=>`${LAY5('bg_end_'+nm+'_far',{x:x0-30,y:y0-20,w:W+60,h:Hh+40,blur:1.6,sat:.95,s0:1.04,s1:1.08,dx:-10})}
${BEAM5(x0+W*.62,24)}${DUST5(x0+W*.45,y0+20,W*.5,Hh-40,8)}
${CHN(c.k,{...o,smile:1.45,talk:1,dx:-22,s1:1.03})}
<img class="e5stamp" src="art/${c.b}.webp" style="left:${Math.round(x+s*.5-46)}px;top:${Math.round(y+s*.775-46)}px;height:92px;--d:1.3s;--r:0deg;filter:drop-shadow(0 6px 8px rgba(16,20,27,.35))">
${LAY5('bg_end_'+nm+'_near',{x:x0-40,y:y0-20,w:W+80,h:Hh+40,pos:'50% 100%',s0:1.06,s1:1.12,dx:-44,org:'50% 100%'})}
<div class="e5tag" style="left:${x0+28}px;top:${y0+24}px">사건 No.0${c.n}</div>
${sbox(bx,y0+40,bw,c.h,28,'',[m[0]+18,m[1]-34])}`}}
const FOLD5=(x,y,n,d)=>`<div class="e5in" style="position:absolute;left:${x}px;top:${y}px;width:96px;height:120px;background:#E9C46A;border:4px solid #10141B;border-radius:5px 14px 5px 5px;box-sizing:border-box;box-shadow:0 8px 12px rgba(16,20,27,.28);font:400 26px 'Black Han Sans';color:#2B3A55;text-align:center;padding-top:34px;--d:${d}s">No.0${n}</div>`;
const END5=()=>{const c2={x:40,y:40,s:980},m2=mouth5('end_chief_read',c2),c5={x:250,y:110,s:780},m5=mouth5('end_chief_stand',c5),h6={x:400,y:40,s:940},m6=mouth5('HERO_front',h6);return [
/* 1. 사무소: 앞의 탐정(오른쪽)에서 편지 읽는 반장님(왼쪽)으로 초점이 옮겨 감 */
[{poly:FULL5,line:'며칠 뒤, 탐정 사무소. 반장님에게 경찰서 소식이 왔어요.',html:()=>`${LAY5('bg_office_day',{pos:'45% 55%',blur:2.2,sat:.95,s0:1.1,s1:1.16,dx:-14,org:'40% 50%'})}
${BEAM5(520,22)}${BEAM5(700,22)}${DUST5(380,80,520,520,16)}
${CHN('end_chief_read',{x:130,y:150,s:640,dx:-26,s1:1.04,focus:'in',fd:1.6})}
${CHN('HERO_side',{x:690,y:96,s:900,dx:-58,s1:1.05,focus:'out',fd:1.6})}
${LAY5('bg_end_dao_near',{pos:'0% 100%',s0:1.08,s1:1.16,dx:-80,org:'0% 100%',cls:'fg'})}
<div class="cap" style="left:56px;top:52px;font-size:30px">며칠 뒤, 탐정 사무소.</div>`}],
/* 2. 반장님 가까이: 편지를 읽다가 안심한 웃음으로 */
[{poly:FULL5,line:'경찰이 딥페이커 조직을 모두 찾았단다. 이제부터는 어른들이 해결할 테니 안심하렴.',html:()=>`${LAY5('bg_office_day',{pos:'30% 40%',blur:7,s0:1.35,s1:1.42,dx:16})}
<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 40% 35%,rgba(255,236,200,.3),rgba(16,20,27,.2))"></div>${BEAM5(860,18)}${DUST5(760,60,420,560,12)}
${CHN('end_chief_read',{...c2,smile:3.4,talk:1,dx:-14,s1:1.035})}
<div class="e5stamp" style="position:absolute;left:${c2.x+Math.round(c2.s*.6)}px;top:${c2.y+Math.round(c2.s*.6)}px;font:400 34px 'Black Han Sans';color:#5E8C61;border:5px solid #5E8C61;border-radius:10px;padding:0 12px;background:rgba(246,243,236,.6);--d:1.8s;--r:-8deg">찾았어요</div>
${CHN0('end_letter',{x:-70,y:430,s:420,dx:-60,blur:2.5})}
${sbox(880,70,330,'이제 안심하렴.',38,'',[m2[0]+60,m2[1]-60])}`}],
/* 3. 증거판: 네 단서가 붉은 실로 한 조직에 */
[{poly:FULL5,line:'택배 문자, 공짜 날개, 가짜 엄마 전화, 카드 빌리기. 네 사건은 모두 한 조직이 한 일이었어요.',html:()=>`${LAY5('bg_evidence_far',{blur:2.5,dx:-8})}
<div class="e5L" style="left:0;top:0;width:1280px;height:720px;--s0:1.02;--s1:1.06;--dx:-26px">${LAY5('bg_evidence_mid',{pos:'50% 45%',s0:1,s1:1})}
<svg class="e5str" viewBox="0 0 1280 720" style="position:absolute;left:0;top:0;width:1280px;height:720px;overflow:visible">${EV5.map(([,,x,y],k)=>`<path d="M${x+84} ${y+8} Q${(x+84+640)/2} ${(y+8+330)/2+60} 640 330" pathLength="1" fill="none" stroke="#C8554B" stroke-width="6" stroke-linecap="round" style="--d:${.5+k*.55}s"/>`).join('')}</svg>
${EV5.map(([im,w,x,y],k)=>`<div class="e5card e5in" style="left:${x}px;top:${y}px;rotate:${[-3,2,3,-2][k]}deg;--d:${.3+k*.55}s"><img class="pin" src="art/pin_red.webp" alt=""><img src="art/${im}.webp" alt="">${w}</div>`).join('')}
<img src="art/dp_silhouette.webp" style="left:545px;top:250px;height:220px;filter:drop-shadow(0 10px 14px rgba(16,20,27,.35))"><img src="art/pin_red.webp" style="left:620px;top:310px;width:40px">
<div class="e5stamp" style="position:absolute;left:560px;top:390px;font:400 52px 'Black Han Sans';color:#C8554B;border:6px solid #C8554B;border-radius:12px;padding:0 18px;background:rgba(246,243,236,.9);--d:3.2s;--r:-8deg">해결</div></div>
${LAY5('bg_evidence_near',{y:70,pos:'50% 100%',s0:1.04,s1:1.1,dx:-60,org:'50% 100%',cls:'fg'})}
<div class="cap" style="left:56px;top:52px;font-size:28px">네 사건은 모두 한 조직이 한 일이었어요.</div>`}],
/* 4. 의뢰인 넷: 배지를 받으며 웃는 얼굴로 */
[0,1,2,3].map(thank5),
/* 5. 사무소: 반장님이 다섯 약속 */
[{poly:FULL5,line:'멈추고, 주지 않고, 확인하고, 빌려주지 않기. 그리고 어른에게 말하기. 모두 정말 잘했구나.',html:()=>`${LAY5('bg_office_day',{pos:'40% 50%',blur:2.5,s0:1.12,s1:1.17,dx:-12})}
${BEAM5(300,20)}${DUST5(180,60,400,520,12)}
<div class="e5L" style="left:0;top:0;width:1280px;height:720px;filter:blur(1px);--s0:1;--s1:1.03;--dx:-18px">${FOLD5(930,110,1,.2)}${FOLD5(1038,110,2,.3)}${FOLD5(930,246,3,.4)}${FOLD5(1038,246,4,.5)}</div>
${CHN('end_chief_stand',{...c5,smile:6,talk:1,dx:-26,s1:1.03})}
${['badge_stop','badge_protect','badge_check','badge_nolend','badge_ask'].map((b,k)=>`<img class="e5stamp" src="art/${b}.webp" style="left:${330+k*130}px;top:${k===4?556:572}px;height:${k===4?124:104}px;--d:${[.5,1.6,2.7,3.8,5.2][k]}s;--r:0deg;filter:drop-shadow(0 8px 10px rgba(16,20,27,.35))">`).join('')}
${LAY5('bg_end_jun_near',{pos:'50% 100%',s0:1.08,s1:1.15,dx:-70,org:'50% 100%',cls:'fg'})}
${sbox(56,70,470,'멈추고, 주지 않고,<br>확인하고, 빌려주지 않기.<br>그리고 어른에게 말하기.',34,'',[m5[0]-70,m5[1]-40])}`}],
/* 6. 탐정 가까이: 수료! */
[{poly:FULL5,line:'모두 너희 덕분이야. 이제 너희도 케이스 파일 탐정이야!',html:()=>`${LAY5('bg_office_day',{pos:'60% 40%',blur:8,s0:1.3,s1:1.38,dx:14})}
<div style="position:absolute;inset:0;background:radial-gradient(circle at 70% 42%,rgba(255,226,160,.35),rgba(217,164,58,.78))"></div>${speed(880,380,190,150,'rgba(16,20,27,.14)')}${DUST5(560,40,700,600,14)}
${CHN('HERO_front',{...h6,smile:2.6,talk:1,dx:-16,s1:1.045})}
<div class="bub shout" style="left:70px;top:90px;width:470px;font-size:40px;--px:${m6[0]-120};--py:${m6[1]-70}">모두 너희 덕분이야.<br>이제 너희도<br>케이스 파일 탐정이야!</div>
<div class="fx" style="left:110px;top:470px;font-size:96px;transform:rotate(-6deg)">수료!</div>`}]]};
/* 소품 한 장(캔버스 그대로) */
function CHN0(n,o){return `<div class="e5ch e5L" style="left:${o.x}px;top:${o.y}px;width:${o.s}px;height:${o.s}px;--s0:1;--s1:1.04;--dx:${o.dx||0}px;transform-origin:50% 100%;${o.blur?`filter:blur(${o.blur}px) drop-shadow(0 14px 18px rgba(16,20,27,.3));`:''}"><div class="g"><img src="art/${n}.webp" alt=""></div></div>`}

/* 눈 깜빡임·말하는 입: 보이는 칸(.pn.on.cur) 인물만. 움직임 줄이기면 끔 */
const spk5=()=>!!(window.__spk5||(typeof VA!=='undefined'&&VA&&!VA.paused&&!VA.ended)||(window.speechSynthesis&&speechSynthesis.speaking));
(()=>{const nb=new WeakMap(),nt=new WeakMap();setInterval(()=>{if(mode!=='book'||CASE!==5)return;const now=performance.now(),talking=spk5();
 document.querySelectorAll('.e5ch .pt.on').forEach(p=>{if(!p.closest('.pn.on.cur'))p.classList.remove('on')});
 if(reduce)return;
 document.querySelectorAll('.pn.on.cur .e5ch').forEach(ch=>{const gs=[...ch.querySelectorAll('.g')].filter(g=>+getComputedStyle(g).opacity>.5),g=gs.pop();if(!g)return;
  ch.querySelectorAll('.g').forEach(o=>{if(o!==g)o.querySelectorAll('.pt.on').forEach(p=>p.classList.remove('on'))});
  const bl=g.querySelector('.bl'),tk=g.querySelector('.tk');
  /* 깜빡임: 2.5~6초마다 110ms, 가끔 두 번 */
  if(bl){let t=nb.get(ch);if(t===undefined){nb.set(ch,now+900+Math.random()*2200)}else if(now>=t){nb.set(ch,now+2500+Math.random()*3500);
   const once=d=>setTimeout(()=>{bl.classList.add('on');setTimeout(()=>bl.classList.remove('on'),110)},d);once(0);if(Math.random()<.18)once(280)}}
  /* 입: 목소리가 나는 동안만, 고르지 않은 박자로 열고 닫음 */
  if(tk&&ch.dataset.talk){if(!talking){tk.classList.remove('on');return}let t=nt.get(ch)||0;if(now>=t){const open=!tk.classList.contains('on');tk.classList.toggle('on',open);
   nt.set(ch,now+(open?90+Math.random()*90:60+Math.random()*80)+(Math.random()<.1?220:0))}}})},30)})();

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

/* 아이폰·아이패드(사파리)는 무거운 효과를 견디지 못해 가벼운 모드로. 주소 끝에 ?lite=1이면 어디서나 가벼운 모드 */
(()=>{const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(ios||/[?&]lite=1/.test(location.search))document.body.classList.add('lite5')})();
