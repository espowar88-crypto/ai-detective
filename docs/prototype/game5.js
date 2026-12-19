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
img:not([src]),img[src=""]{visibility:hidden}body[data-cs="5"] .sbx,body[data-cs="5"] .cap{white-space:nowrap}body[data-cs="5"] .page.off,body[data-cs="5"] .page.gone{display:none}
/* 4판: 편지·두루마리·날아와 붙는 수료증 */
.e5let{position:absolute;width:560px;box-sizing:border-box;background:#FBF8F0;border:4px solid #2B3A55;border-radius:6px;box-shadow:6px 8px 0 rgba(16,20,27,.25);padding:12px 24px 10px;color:#2B3A55;font-family:'Noto Sans KR';rotate:-1.5deg}
.e5let b{display:block;font-weight:900;font-size:34px;margin-bottom:2px}.e5let span{display:block;font-weight:700;font-size:30px;line-height:1.32}.e5let i{display:block;font-style:normal;font-weight:700;font-size:26px;text-align:right;margin-top:2px}
.e5roll{position:absolute;width:180px;height:66px;box-sizing:border-box;background:linear-gradient(#FBF8F0,#EFE6D0);border:4px solid #10141B;border-radius:33px;box-shadow:0 8px 10px rgba(16,20,27,.3);display:flex;align-items:center;justify-content:center;font:400 30px 'Black Han Sans';color:#2B3A55}
.e5roll:after{content:"";position:absolute;left:78px;top:-4px;width:20px;height:66px;background:#C8554B;border-left:3px solid #10141B;border-right:3px solid #10141B}.e5roll span{position:relative;z-index:1;background:#FBF8F0;padding:0 6px;border-radius:6px}
.e5cert{position:absolute;left:548px;top:372px;width:560px;box-sizing:border-box;background:#FBF8F0;border:10px double #B07F1E;border-radius:10px;box-shadow:0 18px 30px rgba(16,20,27,.4);padding:18px 20px;text-align:center;color:#2B3A55;opacity:0;transform:translate(520px,-420px) rotate(28deg) scale(1.9);z-index:6}
.e5cert h4{margin:0;font:400 46px 'Black Han Sans'}.e5cert p{margin:6px 0 10px;font:700 28px 'Noto Sans KR'}.e5cert div{display:flex;justify-content:center;gap:14px}.e5cert img{position:static;width:76px;height:76px}
.pn.on .e5cert{animation:e5slam .42s cubic-bezier(.3,1.25,.5,1) 1.5s forwards}
@keyframes e5slam{0%{opacity:0;transform:translate(520px,-420px) rotate(28deg) scale(1.9)}60%{opacity:1}100%{opacity:1;transform:rotate(-4deg) scale(1)}}
.pn.on.e5hit{animation:e5shake .3s linear}@keyframes e5shake{25%{translate:-7px 4px}50%{translate:6px -4px}75%{translate:-3px 2px}100%{translate:0 0}}
.e5cert.go{transition:transform .45s cubic-bezier(.45,0,.25,1),opacity .45s;transform:rotate(0) scale(2.4)!important;opacity:0!important;animation:none!important}
body.rm .e5cert{animation:none!important;opacity:1;transform:rotate(-4deg)}body.rm .pn.on.e5hit{animation:none}.cclone *{will-change:auto!important}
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
/* 12-19 선생님: 인쇄는 A4 세로 수료증 양식으로(화면 카드를 그대로 찍지 않음) */
#cert5P{display:none}
@page{size:A4 portrait;margin:0}
@media print{html,body{background:#fff!important;width:auto!important;height:auto!important;overflow:visible!important;margin:0!important}
body>*:not(#cert5P){display:none!important}#cert5P{display:block!important}}
#cert5P{position:relative;width:210mm;height:296mm;box-sizing:border-box;padding:9mm;background:#FBF8F1;color:#2B3A55;font-family:'Noto Sans KR';-webkit-print-color-adjust:exact;print-color-adjust:exact;overflow:hidden;text-align:center}
#cert5P .fr{position:absolute;inset:9mm;border:2.4mm solid #2B3A55;border-radius:2mm}
#cert5P .fr2{position:absolute;inset:13.2mm;border:.5mm solid #B07F1E}
#cert5P .fr3{position:absolute;inset:14.6mm;border:.25mm solid #B07F1E}
#cert5P .cn{position:absolute;width:20mm;height:20mm;fill:none;stroke:#B07F1E;stroke-width:.9}
#cert5P .in{position:absolute;inset:20mm 22mm 19mm;display:flex;flex-direction:column;align-items:center}
#cert5P .no{align-self:flex-start;margin-left:12mm;font:700 10.5pt 'Noto Sans KR';color:#56657B}
#cert5P .em{width:27mm;height:27mm;margin-top:3mm}
#cert5P h1{margin:3mm 0 0;font:400 52pt/1 'Black Han Sans';letter-spacing:9mm;padding-left:9mm}
#cert5P .en{margin-top:2.5mm;font:400 11pt 'Anton';letter-spacing:1.6mm;color:#B07F1E}
#cert5P .who{margin-top:11mm;display:flex;align-items:flex-end;gap:3mm;font:900 21pt 'Noto Sans KR'}
#cert5P .who b{display:inline-block;min-width:62mm;padding:0 2mm .5mm;border-bottom:.6mm solid #2B3A55;font:900 25pt 'Noto Sans KR'}
#cert5P .txt{margin-top:9mm;font:500 14.5pt/1.95 'Noto Sans KR';word-break:keep-all}
#cert5P .cs{margin-top:8mm;display:grid;grid-template-columns:1fr 1fr;gap:2.4mm 8mm;width:150mm}
#cert5P .cs div{display:flex;align-items:center;gap:2.4mm;font:700 11pt 'Noto Sans KR';text-align:left}
#cert5P .cs i{flex:none;width:5.5mm;height:5.5mm;border-radius:50%;background:#5E8C61;display:flex;align-items:center;justify-content:center}
#cert5P .cs em{font:400 10pt 'Anton';color:#B07F1E;font-style:normal;letter-spacing:.3mm}
#cert5P .bg{margin-top:8mm;display:flex;gap:5mm;padding:4mm 6mm;border-top:.3mm dashed #B07F1E;border-bottom:.3mm dashed #B07F1E}
#cert5P .bg div{width:25mm;display:flex;flex-direction:column;align-items:center;gap:1.4mm;font:900 9.5pt/1.2 'Noto Sans KR'}
#cert5P .bg img{width:19mm;height:19mm;object-fit:contain}
#cert5P .dt{margin-top:auto;font:700 15pt 'Noto Sans KR'}
#cert5P .sg{margin-top:7mm;position:relative;display:flex;align-items:center;gap:4mm;font:900 18pt 'Noto Sans KR'}
#cert5P .sg small{display:block;font:700 10.5pt 'Noto Sans KR';color:#56657B;margin-top:1mm}
#cert5P .seal{width:24mm;height:24mm;margin-left:-3mm;transform:rotate(-8deg);opacity:.9}
</style>`);

/* 기록에서 네 사건을 모두 마쳤는지 (중간에 끝낸 판은 빼고) */
const FIN5_KEY='casefile-final-open';
function fin5Done(){try{const all=JSON.parse(localStorage.getItem(KEY)||'[]');const s=new Set(all.filter(r=>!r.stopped).map(r=>r.cs||1));return [1,2,3,4].every(n=>s.has(n))}catch(e){return false}}
const fin5Open=()=>fin5Done()||localStorage.getItem(FIN5_KEY)==='1';
/* 12-19 선생님: 네 사건을 모두 끝내면 결과 화면 안내가 끝난 뒤 수료식이 저절로 시작된다 */
function autoFin5(){const t0=performance.now();let quiet=0;const tick=setInterval(()=>{if(mode==='opening'||mode==='book'||CASE===5){clearInterval(tick);return}
 if(performance.now()-t0<4000)return;quiet=spk5()?0:quiet+250;if(quiet<1500)return;clearInterval(tick);startFin5()},250)}
function startFin5(){if(mode==='opening')return;mode='opening';voStop();CASE=5;document.body.dataset.cs=5;voAlias5();CC={end:END5};
 iris(()=>playCut(END5(),{title:false,done:end5Done}))}
{const _save5=save;save=function(stopped){const before=fin5Done();_save5(stopped);if(!stopped&&CASE!==5&&fin5Done()&&(!before||CASE===4))autoFin5()}}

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
 setTimeout(()=>Promise.resolve().then(()=>playCut(END5(),{title:false,done:end5Done})),reduce?0:1600)}
/* 컷신 끝: 붙어 있던 수료증이 커지며 수료증 화면으로 */
function end5Done(){const go=()=>{show('game');mode='game';buildAAC();result5()};const c=document.getElementById('e5cert');if(reduce||!c){iris(go);return}c.classList.add('go');setTimeout(go,460)}

/* ===== 컷신 3판(12-19): 선생님 새 그림 49장 =====
   인물은 1024×1024 캔버스 그대로 쓰고, 같은 자리에 겹치는 조각으로 눈 깜빡임(_blink)·말하는 입(_talk / 웃는 얼굴은 _shut)을 붙인다(tools/mkend.py).
   깊이감: 먼 배경(흐림) · 인물 · 가까운 물건(_near)이 카메라를 따라 서로 다른 속도로 흐르고, 1장면은 앞 인물 → 뒤 인물로 초점이 옮겨 간다. */
const FULL5=[[24,24],[1256,24],[1256,696],[24,696]];
/* 입 가운데(캔버스 좌표) — 말풍선 꼬리 방향 */
const MOUTH5={end_chief_give:[560,384],end_chief_read:[498,453],end_chief_stand:[550,378],end_hero_side:[460,376],end_hero_front:[572,498],end_hero2_side:[436,386],end_hero2_front:[547,493],end_sky:[521,525],end_dao:[523,465],end_jun:[529,470],end_min:[538,451]};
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
/* ===== 4판(12-19 선생님): 4쪽 11칸. 앞 사건처럼 칸을 따라 카메라가 옮겨 가고, 반장님 대사를 늘리고, 말풍선을 크게.
   가볍게: 흐린 배경은 미리 흐리게 만든 그림(_soft), 먼지·햇살·초점 옮기기 없음. 눈 깜빡임·입·표정 바뀜은 그대로 */
const P5A=[[[24,24],[612,24],[590,260],[24,260]],[[626,24],[1256,24],[1256,260],[604,260]],[[24,274],[1256,274],[1256,696],[24,696]]];
const P5D=[[[24,24],[520,24],[490,696],[24,696]],[[534,24],[1256,24],[1256,696],[504,696]]];
const BOX5B=[[24,24,640,350],[654,24,1256,350],[24,364,560,696],[574,364,1256,696]];
const REC5=[
 {k:'end_sky',n:1,b:'badge_stop',t:'하늘이는 이상한 문자를 보고 멈췄지.',h:'하늘이는 이상한 문자를<br>보고 멈췄지.'},
 {k:'end_dao',n:2,b:'badge_protect',t:'다온이는 무서운 쪽지를 어른에게 보여 줬고.',h:'다온이는 무서운 쪽지를<br>어른에게 보여 줬고.'},
 {k:'end_jun',n:3,b:'badge_check',t:'준호는 진짜 엄마인지 확인했단다.',h:'준호는 진짜 엄마인지<br>확인했단다.'},
 {k:'end_min',n:4,b:'badge_nolend',t:'그리고 민재는 카드를 빌려준 일을 어른에게 말했지.',h:'그리고 민재는 카드를<br>빌려준 일을 어른에게 말했지.'}];
/* 2쪽 한 칸: 의뢰인이 웃으며 배지를 들고, 반장님 목소리는 노란 설명 칸으로 */
function rec5(i){const c=REC5[i],[x0,y0,x1,y1]=BOX5B[i],W=x1-x0,Hh=y1-y0,s=Math.round(Hh*1.08),right=i%2===1,x=Math.round(right?x0+W*.62-s/2:x0+W*.38-s/2),y=Math.round(y0+Hh*.1),o={x,y,s},nm=c.k.slice(4);
 return {poly:L4[i],line:c.t,html:()=>`${LAY5('bg_end_'+nm+'_far_soft',{x:x0-30,y:y0-20,w:W+60,h:Hh+40,s0:1.04,s1:1.08,dx:right?10:-10})}
${CHN(c.k,{...o,smile:.9,dx:right?14:-14,s1:1.03})}
<img class="e5stamp" src="art/${c.b}.webp" style="left:${Math.round(x+s*.5-50)}px;top:${Math.round(y+s*.77-50)}px;height:100px;--d:1.2s;--r:0deg;filter:drop-shadow(0 6px 8px rgba(16,20,27,.35))">
<div class="e5tag" style="${right?`right:${1280-x1+20}px`:`left:${x0+20}px`};top:${y1-64}px">사건 No.0${c.n}</div>
<div class="cap e5cap" style="${right?`left:${x0+22}px`:`right:${1280-x1+22}px`};top:${y0+20}px;font-size:30px">${c.h}</div>`}}
/* 편지(글이 보이게). 기관 이름은 지어낸 것(○○경찰서) */
const LET5=(x,y)=>`<div class="e5let e5in" style="left:${x}px;top:${y}px;--d:.3s"><b>반장님께</b><span>딥페이커 조직을 모두 찾았습니다.</span><span>탐정들 덕분입니다. 고맙습니다.</span><i>○○경찰서</i></div>
<div class="e5stamp" style="position:absolute;left:${x+356}px;top:${y-26}px;font:400 38px 'Black Han Sans';color:#5E8C61;border:6px solid #5E8C61;border-radius:12px;padding:0 14px;background:rgba(246,243,236,.75);--d:2.4s;--r:-10deg">찾았어요</div>`;
/* 수료증(작은 판): 4쪽 마지막 칸에 날아와 붙는다 */
const CERT5S=`<div class="e5cert" id="e5cert"><h4>케이스 파일 탐정 수료증</h4><p>네 사건을 모두 해결했어요</p><div>${['badge_stop','badge_protect','badge_check','badge_nolend','badge_ask'].map(b=>`<img src="art/${b}.webp" alt="">`).join('')}</div></div>`;
const END5=()=>{const ca={x:60,y:34,s:520},hb={x:820,y:20,s:600},mb=mouth5('HERO_side',hb),cc={x:-90,y:236,s:900},mc=mouth5('end_chief_read',cc),
 cs={x:640,y:86,s:640},ms=mouth5('end_chief_stand',cs),cd={x:-70,y:120,s:620},md=mouth5('end_chief_give',cd),hd={x:780,y:80,s:560},mh=mouth5('HERO_front',hd);return [
/* 1쪽: 소식이 왔어요 */
[{poly:P5A[0],line:'며칠 뒤, 탐정 사무소.',html:()=>`${LAY5('bg_office_day_soft',{x:0,y:0,w:640,h:330,pos:'40% 55%',s0:1.08,s1:1.14,dx:-12})}
${CHN('end_chief_read',{...ca,dx:-10,s1:1.03})}
<div class="cap" style="left:330px;top:44px;font-size:30px">며칠 뒤,<br>탐정 사무소.</div>`},
 {poly:P5A[1],line:'반장님, 무슨 편지예요?',html:()=>`${LAY5('bg_office_day_soft',{x:600,y:0,w:680,h:330,pos:'80% 50%',s0:1.08,s1:1.14,dx:-12})}
${CHN('HERO_side',{...hb,talk:1,dx:-24,s1:1.03})}
${sbox(650,60,250,'반장님,<br>무슨 편지예요?',32,'',[mb[0]-20,mb[1]-10])}`},
 {poly:P5A[2],line:'경찰서에서 온 편지란다. 딥페이커 조직을 모두 찾았다는구나!',html:()=>`${LAY5('bg_office_day_soft',{x:0,y:250,w:1280,h:470,pos:'30% 40%',s0:1.12,s1:1.18,dx:14})}
${CHN('end_chief_read',{...cc,smile:2.4,talk:1,dx:-10,s1:1.03})}
${sbox(600,300,520,'딥페이커 조직을<br>모두 찾았다는구나!',38,'',[mc[0]+30,mc[1]-10])}
${LET5(612,442)}`}],
/* 2쪽: 네 사건을 돌아봐요 */
[0,1,2,3].map(rec5),
/* 3쪽: 어른에게 말했기 때문이에요 */
[{poly:L2[0],line:'모두 어른에게 말해 준 덕분에 조직을 찾을 수 있었단다.',html:()=>`${LAY5('bg_evidence_far_soft',{x:0,y:0,w:700,h:720,dx:-8})}
${LAY5('bg_evidence_mid',{x:-20,y:40,w:720,h:600,pos:'50% 45%',s0:1.02,s1:1.05,dx:-10})}
<svg class="e5str" viewBox="0 0 1280 720" style="position:absolute;left:0;top:0;width:1280px;height:720px;overflow:visible">${[[110,110],[430,110],[110,370],[430,370]].map(([x,y],k)=>`<path d="M${x+84} ${y+8} Q${(x+84+320)/2} ${(y+8+330)/2+50} 320 330" pathLength="1" fill="none" stroke="#C8554B" stroke-width="6" stroke-linecap="round" style="--d:${.4+k*.4}s"/>`).join('')}</svg>
${EV5.map(([im,w],k)=>{const [x,y]=[[110,110],[430,110],[110,370],[430,370]][k];return `<div class="e5card e5in" style="left:${x}px;top:${y}px;rotate:${[-3,2,3,-2][k]}deg;--d:${.2+k*.4}s"><img class="pin" src="art/pin_red.webp" alt=""><img src="art/${im}.webp" alt="">${w}</div>`}).join('')}
<img src="art/dp_silhouette.webp" style="left:230px;top:250px;height:200px">
<div class="e5stamp" style="position:absolute;left:250px;top:380px;font:400 52px 'Black Han Sans';color:#C8554B;border:6px solid #C8554B;border-radius:12px;padding:0 18px;background:rgba(246,243,236,.9);--d:2.4s;--r:-8deg">해결</div>
<div class="cap" style="left:50px;top:560px;font-size:34px">모두 어른에게 말해 준 덕분에<br>조직을 찾을 수 있었단다.</div>`},
 {poly:L2[1],line:'이제부터는 경찰과 어른들이 해결할 거야. 너희는 안심하렴.',html:()=>`${LAY5('bg_office_day_soft',{x:600,y:0,w:680,h:720,pos:'70% 50%',s0:1.08,s1:1.14,dx:-12})}
${CHN('end_chief_stand',{...cs,smile:2.2,talk:1,dx:-16,s1:1.03})}
${sbox(700,60,520,'이제부터는 경찰과 어른들이<br>해결할 거야.<br>너희는 안심하렴.',38,'',[ms[0],ms[1]-30])}`}],
/* 4쪽: 수료! */
[{poly:P5D[0],line:'자, 이건 너희 반에게 주는 거란다.',html:()=>`${LAY5('bg_office_day_soft',{x:0,y:0,w:560,h:720,pos:'20% 50%',s0:1.08,s1:1.14,dx:-10})}
${CHN('end_chief_give',{...cd,dx:-10,s1:1.03})}
${sbox(60,50,400,'자, 이건<br>너희 반에게<br>주는 거란다.',38,'',[md[0],md[1]-30])}`},
 {poly:P5D[1],line:'너희도 이제 케이스 파일 탐정이야!',html:()=>`<div style="position:absolute;left:500px;top:0;width:780px;height:720px;background:radial-gradient(circle at 60% 40%,#F6E2A8,#D9A43A)"></div>${speed(940,340,200,150,'rgba(16,20,27,.12)')}
${CHN('HERO_front',{...hd,smile:.5,talk:1,dx:-10,s1:1.03})}
${sbox(560,46,380,'너희도 이제<br>케이스 파일<br>탐정이야!',44,'',[mh[0]-30,mh[1]-20])}
${CERT5S}`}]]};

/* 소품 한 장(캔버스 그대로) */
function CHN0(n,o){return `<div class="e5ch e5L" style="left:${o.x}px;top:${o.y}px;width:${o.s}px;height:${o.s}px;--s0:1;--s1:1.04;--dx:${o.dx||0}px;transform-origin:50% 100%;${o.blur?`filter:blur(${o.blur}px) drop-shadow(0 14px 18px rgba(16,20,27,.3));`:''}"><div class="g"><img src="art/${n}.webp" alt=""></div></div>`}

/* 눈 깜빡임·말하는 입: 보이는 칸(.pn.on.cur) 인물만. 움직임 줄이기면 끔 */
const spk5=()=>!!(window.__spk5||(typeof VA!=='undefined'&&VA&&!VA.paused&&!VA.ended)||(window.speechSynthesis&&speechSynthesis.speaking));
(()=>{const nb=new WeakMap(),nt=new WeakMap();setInterval(()=>{if(mode!=='book'||CASE!==5)return;const now=performance.now(),talking=spk5();
 const ce=document.querySelector('.pn.on.cur #e5cert');if(ce&&!ce.dataset.s){ce.dataset.s=1;const pn=ce.closest('.pn');setTimeout(()=>{sfxStamp();if(!reduce){pn.classList.add('e5hit');setTimeout(()=>pn.classList.remove('e5hit'),320)}},reduce?0:1800)}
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


/* 인쇄용 수료증(A4 세로). 화면에는 보이지 않고 인쇄할 때만 나온다 */
window.addEventListener('beforeprint',()=>{const c=document.getElementById('cls5');if(c&&!document.getElementById('cert5P'))c.oninput({target:c})});
function cert5P(ds,cls){document.getElementById('cert5P')?.remove();
 const esc=t=>t.replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));
 const d=new Date(),no=`제 ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}${String(d.getDate()).padStart(2,'0')} 호`;
 const B=[['badge_stop','멈춰요'],['badge_protect','주지 않아요'],['badge_check','확인해요'],['badge_nolend','빌려주지 않아요'],['badge_ask','어른에게 말해요']];
 const CS=[['No.01','수상한 택배 문자'],['No.02','공짜 날개의 비밀'],['No.03','수상한 엄마의 전화'],['No.04','수상한 친구의 부탁']];
 const ck='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
 const corner=(st)=>`<svg class="cn" viewBox="0 0 40 40" style="${st}"><path d="M2 38V14Q2 2 14 2H38"/><path d="M8 38V18Q8 8 18 8H38"/><circle cx="14" cy="14" r="3.2" fill="#B07F1E" stroke="none"/></svg>`;
 const em=`<svg class="em" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="#2B3A55"/><circle cx="50" cy="50" r="41" fill="none" stroke="#D9A43A" stroke-width="2.4" stroke-dasharray="1 4.2" stroke-linecap="round"/><circle cx="45" cy="44" r="17" fill="#F6F3EC" stroke="#D9A43A" stroke-width="6"/><path d="M57 56l15 15" stroke="#D9A43A" stroke-width="9" stroke-linecap="round"/><path d="M36 44a9 9 0 0 1 9-9" stroke="#B9C3D3" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
 const seal=`<svg class="seal" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="#C8554B" stroke-width="5"/><circle cx="50" cy="50" r="37" fill="none" stroke="#C8554B" stroke-width="1.6"/><text x="50" y="46" text-anchor="middle" font-family="Black Han Sans" font-size="18" fill="#C8554B">탐정</text><text x="50" y="67" text-anchor="middle" font-family="Black Han Sans" font-size="18" fill="#C8554B">사무소</text></svg>`;
 const el=document.createElement('div');el.id='cert5P';
 el.innerHTML=`<div class="fr"></div><div class="fr2"></div><div class="fr3"></div>
${corner('left:16.5mm;top:16.5mm')}${corner('right:16.5mm;top:16.5mm;transform:scaleX(-1)')}${corner('left:16.5mm;bottom:16.5mm;transform:scaleY(-1)')}${corner('right:16.5mm;bottom:16.5mm;transform:scale(-1,-1)')}
<div class="in"><div class="no">${no}</div>${em}<h1>수료증</h1><div class="en">CASE FILE DETECTIVE CERTIFICATE</div>
<div class="who"><b>${cls?esc(cls):'&nbsp;'}</b><span>탐정단</span></div>
<div class="txt">위 탐정단은 케이스 파일의 네 사건을 모두 해결하고<br>다섯 가지 탐정 약속을 배웠으므로<br>케이스 파일 탐정이 되었음을 알립니다.</div>
<div class="cs">${CS.map(([n,t])=>`<div><i>${ck}</i><em>${n}</em>${t}</div>`).join('')}</div>
<div class="bg">${B.map(([b,w])=>`<div><img src="art/${b}.webp" alt="">${w}</div>`).join('')}</div>
<div class="dt">${ds}</div>
<div class="sg"><div>케이스 파일 탐정 사무소 반장<small>함께한 탐정 ${H==='hero'?'홍설록':'허보라'}</small></div>${seal}</div></div>`;
 document.body.appendChild(el)}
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
 $('cls5').oninput=e=>{localStorage.setItem('casefile-class-name',e.target.value);cert5P(ds,e.target.value.trim())};cert5P(ds,cls.trim());
 $('print5').onclick=()=>{cert5P(ds,($('cls5').value||'').trim());window.print()};$('again6').onclick=reset;
 sp3('nar','케이스 파일 탐정 수료증을 받아요!');setTimeout(sfxFanfare,2700);
 if(!reduce){const bz=document.createElement('div');bz.className='burst';bz.innerHTML=Array.from({length:22},(_,k)=>`<i style="--a:${k*360/22}deg;--d:${180+(k%3)*70}px;--c:${['#D9A43A','#F1EEE6','#C8554B','#4A6FA5'][k%4]}"></i>`).join('');setTimeout(()=>$('play').appendChild(bz),2700)}}
/* 무대(#root)는 스크롤되면 안 된다: 수료증 뒤 무대가 638px 밀려 올라가는 것 막기(12-18 검수) */
(()=>{const r=$('root');if(r)r.addEventListener('scroll',()=>{if(r.scrollTop||r.scrollLeft){r.scrollTop=0;r.scrollLeft=0}})})();

/* 아이폰·아이패드(사파리)는 무거운 효과를 견디지 못해 가벼운 모드로. 주소 끝에 ?lite=1이면 어디서나 가벼운 모드 */
(()=>{const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);if(ios||/[?&]lite=1/.test(location.search))document.body.classList.add('lite5')})();
