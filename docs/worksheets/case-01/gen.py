# 케이스 파일 사건 No.01 학습지 생성기 → index.html
import html as H

INK = '#2B3A55'
ICON = {
 'circle': '<ellipse cx="16" cy="16" rx="12" ry="9" fill="none" stroke="#C8554B" stroke-width="3"/><path d="M24 9l5-5" stroke="#2B3A55" stroke-width="3" stroke-linecap="round"/>',
 'cut': '<circle cx="8" cy="24" r="4.5" fill="none" stroke="#2B3A55" stroke-width="2.6"/><circle cx="20" cy="26" r="4.5" fill="none" stroke="#2B3A55" stroke-width="2.6"/><path d="M11 20L26 4M17 22L8 4" stroke="#2B3A55" stroke-width="2.6" stroke-linecap="round"/>',
 'point': '<path d="M12 29v-8l-4-5c-1-2 1-4 3-2l3 3V5c0-3 4-3 4 0v9l7 1c2 0 3 2 3 4l-1 6c0 2-2 4-4 4z" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4" stroke-linejoin="round"/>',
 'say': '<path d="M5 6h22c1 0 2 1 2 2v12c0 1-1 2-2 2H14l-6 6v-6H5c-1 0-2-1-2-2V8c0-1 1-2 2-2z" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4" stroke-linejoin="round"/><path d="M9 12h14M9 16h9" stroke="#2B3A55" stroke-width="2.2" stroke-linecap="round"/>',
 'write': '<path d="M6 26l2-7L22 5l5 5-14 14z" fill="#D9A43A" stroke="#2B3A55" stroke-width="2.4" stroke-linejoin="round"/><path d="M6 26l7-2" stroke="#2B3A55" stroke-width="2.4"/>',
 'line': '<circle cx="6" cy="8" r="4" fill="#2B3A55"/><circle cx="26" cy="24" r="4" fill="#2B3A55"/><path d="M6 8C16 8 16 24 26 24" fill="none" stroke="#C8554B" stroke-width="3" stroke-linecap="round"/>',
 'stamp': '<path d="M12 4h8v10h-8z" fill="#5E8C61" stroke="#2B3A55" stroke-width="2.2"/><path d="M5 16h22v6H5z" fill="#5E8C61" stroke="#2B3A55" stroke-width="2.2"/><path d="M4 27h24" stroke="#C8554B" stroke-width="3" stroke-linecap="round"/>',
 'draw': '<path d="M4 24c4-8 8 4 12-4s8 2 12-6" fill="none" stroke="#4A6FA5" stroke-width="3" stroke-linecap="round"/><path d="M20 4l6 6-3 3-6-6z" fill="#C8554B" stroke="#2B3A55" stroke-width="2"/>',
 'aac': '<rect x="3" y="5" width="12" height="10" rx="2" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.2"/><rect x="17" y="5" width="12" height="10" rx="2" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.2"/><rect x="3" y="18" width="12" height="10" rx="2" fill="#D9A43A" stroke="#2B3A55" stroke-width="2.2"/><rect x="17" y="18" width="12" height="10" rx="2" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.2"/>',
 'number': '<circle cx="16" cy="16" r="12" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4"/><path d="M14 11l3-2v14" fill="none" stroke="#2B3A55" stroke-width="2.6" stroke-linecap="round"/>',
 'check': '<rect x="4" y="4" width="24" height="24" rx="4" fill="#F6F3EC" stroke="#2B3A55" stroke-width="2.4"/><path d="M9 16l5 5 9-10" fill="none" stroke="#5E8C61" stroke-width="3.4" stroke-linecap="round"/>',
}
MNAME = {'circle': '동그라미', 'cut': '오려 붙이기', 'point': '손으로 가리키기', 'say': '말하기', 'write': '쓰기',
         'line': '선 잇기', 'stamp': '도장 찍기', 'draw': '그리기', 'aac': 'AAC 카드', 'number': '번호 쓰기', 'check': '표시하기'}

def ic(k, s=26): return f'<svg viewBox="0 0 32 32" width="{s}" height="{s}">{ICON[k]}</svg>'
def methods(*ks): return '<div class="mth"><span class="mt">이렇게 풀어요</span>' + ''.join(f'<span class="mc">{ic(k,22)}{MNAME[k]}</span>' for k in ks) + '</div>'
def img(n, h, cls=''): return f'<img class="{cls}" src="art/{n}.webp" style="height:{h}px" alt="">'

BAD = ('010-0000-0000', ['[○○택배] 안녕하세요.', '주소가 틀렸어요.', '<b>지금 바로</b> 누르세요!', '<u>http://example.com</u>'])
OK = ('아빠', ['비가 온대.', '우산 챙겨 가.'])

def phone(msg, w=300, fs=22, cue=(), num=True, tag=''):
    who, lines = msg
    whocls = 'who cue' if 'num' in cue else 'who'
    b = ''.join(f'<p class="{"cue" if i in cue else ""}">{l}</p>' for i, l in enumerate(lines))
    return (f'<div class="ph" style="width:{w}px;font-size:{fs}px">{tag}<div class="st"><span>9:41</span><i></i></div>'
            f'<div class="{whocls}"><b></b>{who}</div><div class="ms">{b}</div></div>')

def call(name, num, lines, fs=19, marks=False, w=None):
    st = f'style="width:{w}px"' if w else ''
    rows = ''.join(f'<li>{"<span class=box></span>" if marks else ""}<span class="tx">{l}</span></li>' for l in lines)
    return (f'<div class="call" {st}><div class="ch"><svg viewBox="0 0 64 64" width="34" height="34"><circle cx="32" cy="32" r="28" fill="#5E8C61"/><path d="M22 18c-3 0-5 3-4 6 3 10 10 18 22 22 3 1 6-1 6-4v-5l-8-3-3 4c-5-2-9-6-11-11l4-3-3-8z" fill="#fff"/></svg>'
            f'<div><b>{name}</b><small>{num}</small></div></div><ul style="font-size:{fs}px">{rows}</ul></div>')

def opt(im, word, h=150, w=200, fs=26, hint=False):
    return (f'<div class="op" style="width:{w}px"><span class="ring"></span>{img(im,h)}<div class="ow" style="font-size:{fs}px">{word}</div></div>')

def paste(label='여기에 붙여요', w=200, h=200, ghost=None):
    g = f'<img src="art/{ghost}.webp" class="ghost">' if ghost else ''
    return f'<div class="paste" style="width:{w}px;height:{h}px">{g}<span>{ic("cut",22)} {label}</span></div>'

def q(n, title, body, m, fs=26):
    return f'<section class="q"><div class="qh"><span class="qn">{n}</span><h3 style="font-size:{fs}px">{title}</h3></div>{body}{m}</section>'

LV = {
 'sp-da': ('특수 다', '기초', '#3F6B43'), 'sp-na': ('특수 나', '중간', '#4A6FA5'), 'sp-ga': ('특수 가', '도전', '#8A6216'),
 'g12': ('1~2학년군', '', '#7A5C9E'), 'g34': ('3~4학년군', '', '#3F7F86'), 'g56': ('5~6학년군', '', '#9A4F43'),
}

def page(lv, pn, total, goal, body, foot=True, sp=False, gfs=22):
    name, sub, col = LV[lv]
    badge = f'{name}<small>{sub}</small>' if sub else name
    chk = ('<div class="tchk"><b>선생님 확인</b>' + ''.join(f'<span><i></i>{t}</span>' for t in ['혼자 했어요', '말로 도움', '몸짓 도움', '함께 했어요']) + '</div>') if sp else ''
    ft = ('<footer><span>' + img('symbol_stop', 34) + '이상하면 멈춰요</span><span>' + img('symbol_secret_box', 34) + '내 정보는 비밀</span><span>' + img('symbol_show_adult', 34) + '어른에게 말해요</span></footer>') if foot else ''
    return (f'<div class="page" data-lv="{lv}" style="--lv:{col}"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.01</span><span class="tt">수상한 택배 문자</span></div>'
            f'<div class="lvb">{badge}</div></header><div class="goal" style="font-size:{gfs}px">{img("magnifier",34)}<span>{goal}</span><span class="nm">탐정 이름<i></i></span><span class="pg">{pn}{"/"+str(total) if total else ""}</span></div>'
            f'<main>{body}</main>{chk}{ft}</div>')

def cutpage(lv, title, cards, cw=170, ch=200, fs=24):
    cells = ''.join(f'<div class="cut" style="width:{cw}px;height:{ch}px">{img(c[0], ch-70)}<b style="font-size:{fs}px">{c[1]}</b></div>' for c in cards)
    return page(lv, '붙임 카드', '', f'{title} 점선을 따라 오려요. 문제에 맞는 곳에 붙여요.', f'<div class="cutgrid">{cells}</div><p class="cutnote">{ic("cut",26)} 맞는 칸이나 맞는 그림 위에 붙여요. 오리기가 어려우면 선생님이 미리 오려 주거나, 카드를 손으로 가리켜도 돼요.</p>')

AAC = '<div class="aacrow"><b>말로 하기 어려우면 손으로 가리켜요</b>' + ''.join(f'<span>{img(n,54)}<i>{t}</i></span>' for n, t in [('aac_yes', '네'), ('aac_no', '아니에요'), ('aac_again', '다시'), ('aac_help', '도와주세요')]) + '</div>'

P = []
# ───────── 특수 다 ─────────
P.append(page('sp-da', 1, 2, '이상한 문자를 보면 멈추고, 어른에게 보여 줘요.',
  q(1, '이 문자, 이상해요?',
    f'<div class="row">{phone(BAD, w=284, fs=21, cue=(2,3))}<div class="col"><div class="row g24">{opt("symbol_unusual","이상해요",112,180)}{opt("stamp_green","괜찮아요",112,180)}</div>{paste("답을 붙여요", 384, 84, "symbol_unusual")}</div></div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(2, '아빠가 보낸 문자는 어때요?',
    f'<div class="row">{phone(OK, w=284, fs=23)}<div class="col"><div class="row g24">{opt("stamp_green","괜찮아요",112,180)}{opt("symbol_unusual","이상해요",112,180)}</div>{paste("답을 붙여요", 384, 84, "stamp_green")}</div></div>',
    methods('circle', 'cut', 'point', 'say')) + AAC, sp=True, gfs=24))
P.append(page('sp-da', 2, 2, '전화로 번호를 달라고 하면 끊고, 어른에게 말해요.',
  q(3, '전화가 왔어요. 어떻게 해요?',
    f'<div class="row">{call("모르는 번호","010-0000-0000",["문자로 보낸 번호","여섯 자리를 불러 주세요."],fs=24,w=284)}<div class="row g24">{opt("friend_hangup","전화를 끊어요",130,180,24)}{opt("friend_listen","번호를 말해요",130,180,24)}</div></div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(4, '이상한 문자는 누구에게 보여 줘요?',
    f'<div class="row c">{opt("shadow_call","모르는 사람",130,210)}{opt("symbol_show_adult","어른에게",130,210)}{paste("답을 붙여요", 200, 196, "symbol_show_adult")}</div>',
    methods('circle', 'cut', 'point', 'aac')) +
  q(5, '약속을 따라 해요', '<div class="row c habit">' + ''.join(f'<div class="hz">{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('symbol_stop', '멈춰요'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'point', 'say')), sp=True, gfs=24))
P.append(cutpage('sp-da', '특수 다 붙임 카드.', [('symbol_unusual', '이상해요'), ('stamp_green', '괜찮아요'), ('friend_hangup', '전화를 끊어요'), ('symbol_show_adult', '어른에게')], 200, 240, 26))

# ───────── 특수 나 ─────────
P.append(page('sp-na', 1, 2, '문자에서 이상한 곳을 찾고, 괜찮은 문자와 나눠요.',
  q(1, '이상한 곳 3군데를 찾아요.',
    f'<div class="row">{phone(BAD, w=360, fs=22)}<div class="col find"><b>찾을 것</b>' + ''.join(f'<span>{img(i,64)}{t}</span>' for i, t in [('ic_question', '모르는 번호'), ('ic_clock', '빨리 하래요'), ('ic_tap_link', '모르는 링크')]) + '</div></div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(2, '도장을 찍어요. 이상해요? 괜찮아요?',
    '<div class="row c g24">' + ''.join(f'<div class="col c">{phone(m, w=280, fs=21)}<div class="stampbox"><span>{img("symbol_unusual",46)}이상해요</span><span>{img("stamp_green",46)}괜찮아요</span></div></div>' for m in [OK, BAD]) + '</div>',
    methods('stamp', 'circle', 'cut', 'say')), sp=True))
P.append(page('sp-na', 2, 2, '번호를 달라는 전화는 끊고, 순서대로 해요.',
  q(3, '하늘이에게 전화가 왔어요. 어떻게 해요?',
    f'{call("모르는 번호","010-0000-0000",["○○택배입니다. 주소가 틀려서요.","문자로 보낸 번호 여섯 자리를 불러 주세요."],fs=22)}<div class="row c g24">{opt("friend_listen","번호를 말해요",150,200,23)}{opt("friend_hangup","전화를 끊어요",150,200,23)}{opt("parcel","이름·주소<br>말해요",150,200,23)}</div>',
    methods('circle', 'cut', 'point', 'aac')) +
  q(4, '순서대로 번호를 써요.',
    '<div class="row c g24">' + ''.join(f'<div class="seq"><span class="sn"></span>{img(i,120)}<b>{t}</b></div>' for i, t in [('symbol_show_adult', '어른에게 말해요'), ('symbol_stop', '멈춰요'), ('friend_hangup', '전화를 끊어요')]) + '</div>'
    '<div class="row c g12 seqline"><span>①</span><span class="sbx"></span><span>→ ②</span><span class="sbx"></span><span>→ ③</span><span class="sbx"></span></div>',
    methods('number', 'cut', 'point', 'say')), sp=True))
P.append(cutpage('sp-na', '특수 나 붙임 카드.', [('ic_question', '모르는 번호'), ('ic_clock', '빨리 하래요'), ('ic_tap_link', '모르는 링크'), ('symbol_unusual', '이상해요'), ('stamp_green', '괜찮아요'), ('friend_hangup', '전화를 끊어요'), ('symbol_stop', '멈춰요'), ('symbol_show_adult', '어른에게 말해요')], 170, 200, 22))

# ───────── 특수 가 ─────────
P.append(page('sp-ga', 1, 2, '문자에서 이상한 곳을 찾아 이름을 말하고, 같은 번호를 찾아요.',
  q(1, '이상한 곳과 이름을 선으로 이어요.',
    f'<div class="row">{phone(BAD, w=360, fs=23)}<div class="col dots">' + ''.join(f'<span><i class="dot"></i>{img(im,52)}{t}</span>' for im, t in [('ic_tap_link', '모르는 링크'), ('friend_happy', '인사해요'), ('ic_question', '모르는 번호'), ('ic_clock', '빨리 하래요')]) + '</div></div>',
    methods('line', 'circle', 'cut', 'say')) +
  q(2, '전화가 왔어요. 문자를 보낸 번호와 같은 번호에 ○해요.',
    '<div class="row c g24 nums"><div class="src"><small>문자를 보낸 번호</small><b>010-0000-0000</b></div><div class="col g12">' + ''.join(f'<span class="nb">{n}</span>' for n in ['02-000-0000', '010-0000-0000', '010-0000-1111']) + '</div></div>'
    '<p class="fill">문자를 보낸 사람이 <span class="blank" style="width:110px"></span>도 했어요. <small>(전화 / 숙제)</small></p>',
    methods('circle', 'write', 'point', 'say')), sp=True))
P.append(page('sp-ga', 2, 2, '무서운 전화의 이상한 말을 찾고, 어른에게 말하는 방법을 골라요.',
  q(3, '수사팀이라는 전화예요. 이상한 말 3개에 ○해요.',
    call('○○수사팀', '02-000-0000', ['여기는 ○○수사팀입니다.', '범죄에 쓰였어요. 체포될 수 있어요!', '휴대폰에 앱을 까세요.', '부모님께도 비밀로 하세요.'], fs=21, marks=True) +
    '<div class="row c g24 sig">' + ''.join(f'<span>{img(i,48)}{t}</span>' for i, t in [('ic_secret', '비밀로 하래요'), ('scam_officer', '겁줘요'), ('ic_install_app', '앱 깔래요')]) + '</div>',
    methods('circle', 'line', 'cut', 'say')) +
  q(4, '하늘이는 어떻게 해야 해요?',
    f'<div class="row c g24">{opt("ic_install_app","앱을 깔아요",100,190,23)}{opt("symbol_show_adult","끊고 어른에게",100,190,23)}{opt("ic_secret","비밀로 해요",100,190,23)}</div>',
    methods('circle', 'cut', 'point', 'aac')) +
  q(5, '어른에게 이렇게 말해요. 맞는 말에 ○해요.',
    '<p class="frame">"이상한 <span class="pick">문자</span> <span class="pick">전화</span>가 왔어요.<br>번호를 <span class="pick">달래요</span> <span class="pick">안 물어요</span>."</p>',
    methods('circle', 'say', 'write', 'aac')), sp=True))
P.append(cutpage('sp-ga', '특수 가 붙임 카드.', [('ic_tap_link', '모르는 링크'), ('ic_question', '모르는 번호'), ('ic_clock', '빨리 하래요'), ('ic_secret', '비밀로 하래요'), ('scam_officer', '겁줘요'), ('ic_install_app', '앱 깔래요'), ('symbol_show_adult', '끊고 어른에게')], 170, 200, 22))

# ───────── 1~2학년군 ─────────
P.append(page('g12', 1, 2, '수상한 문자를 알아보고, 이상한 곳을 찾아요.',
  q(1, '두 문자를 보고 알맞은 칸에 ○해요.',
    '<div class="row c g24">' + ''.join(f'<div class="col c">{phone(m, w=290, fs=20)}<div class="stampbox sm"><span>{img("stamp_green",44)}괜찮아요</span><span>{img("symbol_unusual",44)}이상해요</span></div></div>' for m in [BAD, OK]) + '</div>',
    methods('circle', 'stamp', 'say'), fs=24) +
  q(2, '이상한 곳 3군데에 ○하고, 같은 그림과 선으로 이어요.',
    f'<div class="row">{phone(BAD, w=330, fs=21)}<div class="col dots">' + ''.join(f'<span><i class="dot"></i>{img(im,52)}{t}</span>' for im, t in [('ic_clock', '빨리 하래요'), ('ic_question', '모르는 번호'), ('ic_tap_link', '모르는 링크')]) + '</div></div>',
    methods('circle', 'line', 'say'), fs=24), gfs=20))
P.append(page('g12', 2, 2, '전화로 번호를 달라고 하면 끊고, 어른에게 말해요.',
  q(3, '하늘이가 할 말을 골라 ○해요.',
    f'<div class="row">{call("모르는 번호","010-0000-0000",["문자로 보낸 번호","여섯 자리를 불러 주세요."],fs=20,w=260)}<div class="col g12 says">' + ''.join(f'<span class="sb">{t}</span>' for t in ['"네, 불러 줄게요."', '"말하지 않을래요. 끊을게요."', '"우리 집 주소는요…"']) + '</div></div>',
    methods('circle', 'say'), fs=24) +
  q(4, '약속을 따라 써요.',
    '<div class="row c g24 habit sm">' + ''.join(f'<div>{img(i,80)}<b class="trace">{t}</b></div>' for i, t in [('symbol_stop', '멈춰요'), ('symbol_secret_box', '비밀 지켜요'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'say'), fs=24) +
  q(5, '이상한 전화가 오면 누구에게 말할까요? 얼굴을 그리거나 이름을 써요.',
    '<div class="row c g24">' + ''.join('<div class="drawbox"><span>' + t + '</span></div>' for t in ['집에서', '학교에서']) + '</div>',
    methods('draw', 'write', 'say'), fs=24), gfs=20))

# ───────── 3~4학년군 ─────────
P.append(page('g34', 1, 2, '사기 문자의 단서를 찾고, 왜 이상한지 까닭을 써요.',
  q(1, '탐정 수첩: 단서 3개에 ○하고, 왜 이상한지 써요.',
    f'<div class="row">{phone(BAD, w=300, fs=19)}<table class="tbl"><tr><th>단서</th><th>왜 이상할까요?</th></tr>'
    '<tr><td>모르는 번호</td><td><span class="ex">누가 보냈는지 몰라요.</span></td></tr><tr><td>지금 바로</td><td></td></tr><tr><td>모르는 링크</td><td></td></tr></table></div>',
    methods('circle', 'write', 'say'), fs=22) +
  q(2, '아빠 문자가 괜찮은 까닭을 모두 골라 ✓해요.',
    f'<div class="row">{phone(OK, w=260, fs=20)}<div class="col g12 chk">' + ''.join(f'<span><i></i>{t}</span>' for t in ['아빠 번호로 왔어요.', '누르라는 링크가 없어요.', '글씨가 예뻐요.', '내 정보를 묻지 않아요.']) + '<p class="fill sm">헷갈리면 <span class="blank" style="width:90px"></span>에게 전화해 봐요.</p></div></div>',
    methods('check', 'write', 'say'), fs=22), gfs=19))
P.append(page('g34', 2, 2, '전화 속 사기 신호를 찾고, 단서를 이어 사건을 정리해요.',
  q(3, '전화 속 말과 사기 신호를 선으로 이어요.',
    '<div class="row g24"><div class="col g8 lines">' + ''.join(f'<span>{t}<i class="dot"></i></span>' for t in ['"문자로 보낸 번호를 불러 주세요."', '"체포될 수 있어요!"', '"휴대폰에 앱을 까세요."', '"부모님께도 비밀로 하세요."']) + '</div><div class="col g8 lines r">' + ''.join(f'<span><i class="dot"></i>{img(i,44)}{t}</span>' for i, t in [('ic_secret', '비밀로 하래요'), ('symbol_secret_box', '정보 달래요'), ('ic_install_app', '앱 깔래요'), ('scam_officer', '겁줘요')]) + '</div></div>',
    methods('line', 'say'), fs=22) +
  q(4, '붉은 실 정리판: 단서와 범인을 실로 잇고 빈칸을 채워요.',
    '<div class="board">' + ''.join(f'<div class="bc" style="left:{x}px;top:{y}px">{img("pin_red",26,"pin")}{img(i,64)}<b>{t}</b></div>' for x, y, i, t in [(10, 10, 'ic_tap_link', '모르는 링크'), (10, 140, 'ic_clock', '빨리 하래요'), (470, 10, 'ic_question', '같은 번호'), (470, 140, 'scam_officer', '수사관인 척')]) +
    f'<div class="bc mid" style="left:250px;top:60px">{img("pin_red",26,"pin")}{img("scam_two_roles",90)}<b>누가 했을까?</b></div></div>'
    '<p class="fill">문자도 전화도 내 <span class="blank" style="width:120px"></span>를 노려요. 그래서 <span class="blank" style="width:150px"></span>에게 알려요.</p>',
    methods('line', 'write', 'say'), fs=22) +
  q(5, '이상한 전화를 받으면? 순서대로 번호를 써요.',
    '<div class="row c g24">' + ''.join(f'<div class="seq sm hz"><span class="sn"></span>{img(i,50)}<b>{t}</b></div>' for i, t in [('symbol_show_adult', '어른에게 말해요'), ('symbol_stop', '멈춰요'), ('friend_hangup', '전화를 끊어요')]) + '</div>',
    methods('number', 'say'), fs=22), gfs=19))

# ───────── 5~6학년군 ─────────
TR = ['서둘러요', '겁줘요', '정보를 달래요', '비밀로 하래요', '링크·앱']
P.append(page('g56', 1, 2, '사기 문자와 전화에 쓰인 수법을 분석하고, 증거로 둘이 어떻게 이어지는지 밝혀요.',
  q(1, '사건 기록: 장면마다 쓰인 수법에 ✓해요.',
    '<table class="tbl tr"><tr><th>장면</th>' + ''.join(f'<th>{t}</th>' for t in TR) + '</tr>' +
    ''.join(f'<tr><td class="l">{s}</td>' + '<td></td>' * len(TR) + '</tr>' for s in ['① 택배 문자<br><small>"지금 바로 누르세요! http://example.com"</small>', '② 택배 전화<br><small>"문자로 보낸 번호 여섯 자리를 불러 주세요."</small>', '③ 수사팀 전화<br><small>"체포될 수 있어요. 앱을 깔고, 부모님께도 비밀로 하세요."</small>']) + '</table>',
    methods('check', 'say'), fs=21) +
  q(2, '증거 비교: 두 번호를 보고 알 수 있는 것을 써요.',
    '<div class="row c g24 nums"><div class="src"><small>① 문자를 보낸 번호</small><b>010-0000-0000</b></div><div class="src"><small>② 전화한 번호</small><b>010-0000-0000</b></div></div>'
    '<div class="lines3"><i></i><i></i></div>',
    methods('write', 'say'), fs=21) +
  q(3, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['진짜 경찰은 전화로 앱을 깔라고 한다.', '택배 회사는 문자로 받은 인증번호를 전화로 물어본다.', '"부모님께 비밀로 하라"는 말은 사기 신호다.', '걱정되면 어른과 함께 112에 전화해 물어본다.', '문자 속 링크를 눌러 주소를 고치면 안전하다.']) + '</ol>',
    methods('circle', 'say'), fs=21), gfs=18))
P.append(page('g56', 2, 2, '반장 탐정이 되어 친구를 돕고, 우리 집 약속을 세워요.',
  q(4, '반장 탐정이 되어 하늘이에게 해 줄 말을 써요. 말풍선이나 만화로 해도 돼요.',
    f'<div class="row g24">{img("chief_explain",200)}<div class="col g12 bubble"><p>하늘아, <span class="blank" style="width:300px"></span></p><p>그럴 때는 <span class="blank" style="width:280px"></span></p></div></div>'
    '<div class="row g12 comic"><div></div><div></div><div></div></div>',
    methods('write', 'draw', 'say'), fs=21) +
  q(5, '우리 집 약속 세우기: 모르는 번호로 이상한 연락이 오면?',
    '<table class="tbl plan"><tr><th>1. 멈춰요</th><td>나는 <span class="ex">링크를 누르지 않고,</span></td></tr><tr><th>2. 지켜요</th><td>나는 </td></tr><tr><th>3. 알려요</th><td>나는 </td></tr></table>'
    '<p class="fill sm">가족과 함께 읽고 서명해요. &nbsp; 나 <span class="blank" style="width:120px"></span> &nbsp; 가족 <span class="blank" style="width:120px"></span></p>',
    methods('write', 'say'), fs=21), gfs=18))

# ───────── 선생님용 ─────────
ANS = [
 ('특수 다', '1 이상해요 · 2 괜찮아요 · 3 전화를 끊어요 · 4 어른에게 · 5 따라 쓰기/말하기. 처음 두 문제는 이상한 곳에 노란 단서가 있고, 붙이는 칸에 정답 그림이 흐리게 보여요(오류 없는 학습).'),
 ('특수 나', '1 모르는 번호, 지금 바로, 링크 · 2 아빠 문자=괜찮아요, 택배 문자=이상해요 · 3 전화를 끊어요 · 4 멈춰요 → 전화를 끊어요 → 어른에게 말해요 순서라서, 왼쪽 카드부터 3·1·2를 써요.'),
 ('특수 가', '1 링크·번호·빨리를 이어요(인사해요는 이상하지 않아요) · 2 010-0000-0000, 빈칸은 전화 · 3 체포/앱/비밀 세 줄 · 4 끊고 어른에게 · 5 문자 또는 전화 둘 다 정답, 달래요.'),
 ('1~2학년군', '1 택배 문자=이상해요, 아빠=괜찮아요 · 2 번호·지금 바로·링크 · 3 "말하지 않을래요. 끊을게요." · 4 따라 쓰기 · 5 믿을 수 있는 어른이면 모두 정답.'),
 ('3~4학년군', '1 예: 지금 바로=서두르게 해요, 링크=누르면 정보가 새요 · 2 아빠 번호, 링크 없음, 정보 안 물음(글씨는 까닭 아님), 빈칸=아빠 · 3 번호→정보 달래요, 체포→겁줘요, 앱→앱 깔래요, 비밀→비밀로 하래요 · 4 정보, 어른 · 5 왼쪽 카드부터 3·1·2(멈춰요 → 끊어요 → 어른에게).'),
 ('5~6학년군', '1 ① 서둘러요·링크 ② 정보를 달래요 ③ 겁줘요·비밀로 하래요·링크/앱 (②에 서둘러요를 더해도 인정) · 2 같은 번호 → 문자와 전화가 이어져 있어요, 둘 다 내 정보를 노려요(번호만으로 같은 사람이라고 단정하지 않아요) · 3 × × ○ ○ × · 4·5 자유롭게 쓰기, 세 가지 습관이 들어가면 정답.'),
]
TP = ('<div class="page teacher" data-lv="t" style="--lv:#2B3A55"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.01</span><span class="tt">선생님용 안내와 정답</span></div><div class="lvb">선생님</div></header><main class="tmain">'
  '<h4>쓰는 법</h4><ul><li>본편 게임(한 차시)을 마친 뒤 10~15분 정도 풀어요. 학생 수준에 맞는 단계를 2쪽씩 인쇄해요. 특수 단계는 붙임 카드 1쪽이 더 있어요.</li>'
  '<li><b>여러 방식으로 풀어요.</b> 문제 아래 "이렇게 풀어요"에 있는 방식이면 모두 정답으로 인정해요. 쓰기 대신 동그라미, 붙이기, 손으로 가리키기, 말하기, AAC 카드로 답해도 돼요.</li>'
  '<li>특수 단계 아래 "선생님 확인"에 도움 정도를 표시하면 다음 차시 단서를 줄일 때 참고할 수 있어요.</li>'
  '<li>문자·전화번호·기관 이름은 모두 지어낸 것이에요. 112만 실제 번호예요.</li></ul>'
  '<h4>단계 고르기</h4><table class="tbl"><tr><th>단계</th><th>누구에게</th><th>다른 점</th></tr>'
  '<tr><td>특수 다</td><td>그림으로 고르기가 편한 학생</td><td>보기 2개, 단서와 흐린 정답 그림이 처음부터 보여요</td></tr>'
  '<tr><td>특수 나</td><td>그림과 짧은 낱말을 읽는 학생</td><td>보기 3개, 찾을 것 목록을 힌트로 줘요</td></tr>'
  '<tr><td>특수 가</td><td>짧은 문장을 읽는 학생</td><td>헷갈리는 보기, 같은 번호 찾기, 말할 문장 만들기</td></tr>'
  '<tr><td>1~2학년군</td><td>일반 저학년</td><td>고르기·선 잇기·따라 쓰기·그리기</td></tr>'
  '<tr><td>3~4학년군</td><td>일반 중학년</td><td>까닭 쓰기, 사기 신호 잇기, 붉은 실 정리판</td></tr>'
  '<tr><td>5~6학년군</td><td>일반 고학년</td><td>수법 분석표, 증거 비교, ○×, 우리 집 약속</td></tr></table>'
  '<h4>정답</h4><dl>' + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in ANS) + '</dl>'
  '<p class="small">성취기준은 기획안 「학습 목표와 성취기준」을 따라요. 기본 교육과정 [2바생01-04]·[6국어01-04], 공통 교육과정 [6실04-03]과 이어져요. 1~4학년군 공통 교육과정 성취기준은 아직 확인하지 못했어요.</p>'
  '</main></div>')

CSS = open('ws.css').read()
TABS = [('all', '전체'), ('sp-da', '특수 다'), ('sp-na', '특수 나'), ('sp-ga', '특수 가'), ('g12', '1~2학년군'), ('g34', '3~4학년군'), ('g56', '5~6학년군'), ('t', '선생님용')]
nav = '<nav id="nav"><b>케이스 파일 사건 No.01 학습지</b><div>' + ''.join(f'<button data-k="{k}"{" class=on" if k=="all" else ""}>{t}</button>' for k, t in TABS) + '</div><a id="dl" href="pdf/casefile01-worksheet-all.pdf" download>PDF 내려받기</a><button id="pr">인쇄하기</button></nav>'
JS = """const B=document.body;document.querySelectorAll('#nav [data-k]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#nav [data-k]').forEach(x=>x.classList.toggle('on',x===b));B.dataset.show=b.dataset.k;document.getElementById('dl').href='pdf/casefile01-worksheet-'+b.dataset.k+'.pdf';scrollTo(0,0)});
const q=new URLSearchParams(location.search).get('lv');if(q){const b=document.querySelector(`#nav [data-k="${q}"]`);b&&b.click()}
document.getElementById('pr').onclick=()=>print();

const NM={all:'전체','sp-da':'특수다','sp-na':'특수나','sp-ga':'특수가',g12:'1-2학년군',g34:'3-4학년군',g56:'5-6학년군',t:'선생님용'};
const dl=document.getElementById('dl');
if(window.claude&&window.claude.use){window.claude.use('downloads').then(d=>{if(!d)return;dl.onclick=async e=>{e.preventDefault();const k=B.dataset.show;dl.textContent='준비 중…';try{const r=await fetch(dl.getAttribute('href'));const bl=await r.blob();await d.save({filename:'케이스파일_사건01_학습지_'+NM[k]+'.pdf',data:bl});dl.textContent='PDF 내려받기'}catch(err){dl.textContent=(err&&err.code==='declined')?'PDF 내려받기':'내려받기 실패, 인쇄하기를 써요';setTimeout(()=>dl.textContent='PDF 내려받기',4000)}}})}
function fit(){const w=Math.min(1,(innerWidth-16)/794);document.documentElement.style.setProperty('--z',w)}addEventListener('resize',fit);fit();"""
doc = f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>케이스 파일 사건 No.01 학습지</title><style>{CSS}</style></head><body data-show="all">{nav}<div id="pages">{"".join(P)}{TP}</div><script>{JS}</script></body></html>'
open('index.html', 'w').write(doc)
print(len(P) + 1, 'pages')
