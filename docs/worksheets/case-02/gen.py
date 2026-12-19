# 케이스 파일 사건 No.02 학습지 생성기 → index.html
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
    return (f'<div class="page" data-lv="{lv}" style="--lv:{col}"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.02</span><span class="tt">공짜 날개의 비밀</span></div>'
            f'<div class="lvb">{badge}</div></header><div class="goal" style="font-size:{gfs}px">{img("magnifier",34)}<span>{goal}</span><span class="nm">탐정 이름<i></i></span><span class="pg">{pn}{"/"+str(total) if total else ""}</span></div>'
            f'<main>{body}</main>{chk}{ft}</div>')

def cutpage(lv, title, cards, cw=170, ch=200, fs=24):
    cells = ''.join(f'<div class="cut" style="width:{cw}px;height:{ch}px">{img(c[0], ch-70)}<b style="font-size:{fs}px">{c[1]}</b></div>' for c in cards)
    return page(lv, '붙임 카드', '', f'{title} 점선을 따라 오려요. 문제에 맞는 곳에 붙여요.', f'<div class="cutgrid">{cells}</div><p class="cutnote">{ic("cut",26)} 맞는 칸이나 맞는 그림 위에 붙여요. 오리기가 어려우면 선생님이 미리 오려 주거나, 카드를 손으로 가리켜도 돼요.</p>')

AAC = '<div class="aacrow"><b>말로 하기 어려우면 손으로 가리켜요</b>' + ''.join(f'<span>{img(n,54)}<i>{t}</i></span>' for n, t in [('aac_yes', '네'), ('aac_no', '아니에요'), ('aac_again', '다시'), ('aac_help', '도와주세요')]) + '</div>'


# ───────── 사건 No.02 전용 그림 조각 ─────────
def snow(w=300, sign=True, ring=False):
    h = round(w * .75); fs = max(11, round(w * .033))
    sg = f'<div class="sign2" style="font-size:{fs}px">○○아파트<br>101동</div>' if sign else ''
    rg = '<span class="sgcue"></span>' if ring else ''
    return f'<div class="snow2" style="width:{w}px;height:{h}px">{img("photo_snowman", h)}{sg}{rg}</div>'

def prof(w=300, name=True, intro=True, cue=False):
    c = ' cue' if cue else ''
    it = '안녕! 김다온이야.<br>○○초 3반이야.' if intro else '안녕! 같이 놀자.'
    return (f'<div class="prof2" style="width:{w}px"><div class="pt">○○월드 · 내 프로필</div><div class="pb"><div class="pf{c}">{img("photo_profile", 120)}{"<b>김다온</b>" if name else ""}</div>'
            f'<div class="pi"><div class="pn">{"김다온" if name else "다온"} <small>Lv.12</small></div><div class="pv">{img("ic2_dragon",26)}좋아하는 것: 용</div><div class="pin{c}">{it}</div></div></div></div>')

def post(w=280, cue=False):
    c = ' cue' if cue else ''
    return (f'<div class="post2" style="width:{w}px"><div class="pt">○○월드 게시판</div><b>친구 구해요!</b><p class="{c.strip()}">제 번호 010-0000-0000<br>문자 주세요</p><small>글쓴이: 다온</small></div>')

OP = '운영자'
def dm(lines, w=300, fs=19, cue=()):
    return phone((OP, lines), w=w, fs=fs, cue=cue).replace('<b></b>' + OP, img('op_laptop', 26) + OP)

def box(title, icon, w=300, h=150, ghost=None):
    g = f'<img src="art/{ghost}.webp" class="ghost">' if ghost else ''
    return f'<div class="sbox" style="width:{w}px;height:{h}px"><div class="sbt">{img(icon,40)}{title}</div>{g}</div>'

INFO = [('ic2_name', '이름'), ('ic2_school', '학교'), ('ic2_home', '사는 곳'), ('ic2_face', '얼굴 사진'), ('ic2_phone', '전화번호'), ('ic2_key', '비밀번호')]
OKS = [('ic2_color', '좋아하는 색'), ('ic2_dragon', '좋아하는 캐릭터')]
THREAT = ['다온이 얼굴 사진 갖고 있어요.', '이름도 학교도 알아요.', '상품권 번호 안 보내면 이 사진, 반 친구들한테 다 퍼뜨릴 거예요.']

P = []
# ───────── 특수 다 ─────────
P.append(page('sp-da', 1, 2, '내 정보는 비밀 상자에 넣고, 모르는 사람에게 주지 않아요.',
  q(1, '비밀 상자에 넣을 것은 무엇일까요?',
    f'<div class="row c g24">{opt("ic2_home","사는 곳",120,190)}{opt("ic2_color","좋아하는 색",120,190)}{box("비밀 상자","symbol_secret_box",230,196,"ic2_home")}</div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(2, '모르는 사람이 쪽지로 물어요. 어떻게 답해요?',
    f'<div class="row">{dm(["날개를 보내려면", "전화번호가 필요해요."], w=284, fs=21)}<div class="col"><div class="row g24">{opt("symbol_secret_box","비밀이에요",112,180)}{opt("ic2_phone","번호 보내기",112,180)}</div>{paste("답을 붙여요", 384, 84, "symbol_secret_box")}</div></div>',
    methods('circle', 'cut', 'point', 'say')) + AAC, sp=True, gfs=24))
P.append(page('sp-da', 2, 2, '내 얼굴 대신 캐릭터를 쓰고, 무서운 쪽지는 어른에게 보여 줘요.',
  q(3, '게임 프로필에 무엇을 올려요?',
    f'<div class="row c g24">{opt("photo_profile","내 얼굴 사진",130,210)}{opt("avatar_dragon","캐릭터",130,210)}{paste("답을 붙여요", 200, 196, "avatar_dragon")}</div>',
    methods('circle', 'cut', 'point', 'say')) +
  q(4, '무서운 쪽지가 왔어요. 어떻게 해요?',
    f'<div class="row">{dm(["상품권 번호 보내 주세요."], w=260, fs=21)}<div class="row g24">{opt("symbol_show_adult","어른에게 보여 줘요",120,190,22)}{opt("ic2_giftcard","몰래 보내요",120,190,22)}</div></div>',
    methods('circle', 'cut', 'point', 'aac')) +
  q(5, '약속을 따라 해요', '<div class="row c habit">' + ''.join(f'<div class="hz">{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('symbol_secret_box', '비밀'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'point', 'say')), sp=True, gfs=22))
P.append(cutpage('sp-da', '특수 다 붙임 카드.', [('ic2_home', '사는 곳'), ('symbol_secret_box', '비밀이에요'), ('avatar_dragon', '캐릭터'), ('symbol_show_adult', '어른에게')], 200, 240, 26))

# ───────── 특수 나 ─────────
P.append(page('sp-na', 1, 2, '내 정보와 말하고 싶을 때만 말하는 것을 나누고, 사진 속 정보를 가려요.',
  q(1, '카드를 알맞은 상자에 붙여요.',
    '<div class="row c g8 wrap">' + ''.join(f'<div class="mini">{img(i,58)}<b>{t}</b></div>' for i, t in [INFO[0], OKS[0], INFO[2], INFO[4], OKS[1]]) + '</div>'
    f'<div class="row c g24">{box("비밀 상자 (내 정보)","symbol_secret_box",330,140)}{box("말하고 싶을 때만 말해요","stamp_green",330,140)}</div>',
    methods('cut', 'circle', 'point', 'say')) +
  q(2, '사진에서 사는 곳을 알 수 있는 곳에 ○하고, 스티커로 가려요.',
    f'<div class="row c g24">{snow(330)}<div class="col c">{img("sticker_star",80)}<b class="lbl">스티커를 붙여요</b>{paste("스티커",150,120,"sticker_star")}</div></div>',
    methods('circle', 'cut', 'point', 'say')), sp=True))
P.append(page('sp-na', 2, 2, '쪽지에 답하지 않고, 무서운 쪽지는 순서대로 해요.',
  q(3, '"전화번호가 필요해요." 쪽지에 어떻게 답해요?',
    f'<div class="row c g24">{opt("symbol_secret_box","비밀이에요",130,190,23)}{opt("ic2_phone","번호 보내기",130,190,23)}{opt("friend_show","엄마 번호 알려 줄게요",130,190,20)}</div>',
    methods('circle', 'cut', 'point', 'aac')) +
  q(4, '무서운 쪽지가 오면? 순서대로 번호를 써요.',
    dm(THREAT[2:], w=600, fs=20) +
    '<div class="row c g24">' + ''.join(f'<div class="seq"><span class="sn"></span>{img(i,100)}<b>{t}</b></div>' for i, t in [('symbol_show_adult', '어른에게'), ('ic2_giftcard', '보내지 않아요'), ('ic2_chat_lock', '지우지 않아요')]) + '</div>',
    methods('number', 'cut', 'point', 'say')), sp=True))
P.append(cutpage('sp-na', '특수 나 붙임 카드.', [('ic2_name', '이름'), ('ic2_color', '좋아하는 색'), ('ic2_home', '사는 곳'), ('ic2_phone', '전화번호'), ('ic2_dragon', '좋아하는 캐릭터'), ('sticker_star', '별 스티커'), ('symbol_secret_box', '비밀이에요'), ('symbol_show_adult', '어른에게')], 170, 200, 22))

# ───────── 특수 가 ─────────
P.append(page('sp-ga', 1, 2, '프로필에서 새는 정보를 찾고, 알맞은 도구로 막아요.',
  q(1, '다온이 프로필에서 정보가 보이는 곳 3군데에 ○하고, 이름과 이어요.',
    f'<div class="row">{prof(360)}<div class="col dots">' + ''.join(f'<span><i class="dot"></i>{img(im,48)}{t}</span>' for im, t in [('ic2_face', '얼굴'), ('ic2_dragon', '좋아하는 것'), ('ic2_name', '이름'), ('ic2_school', '학교')]) + '</div></div>',
    methods('circle', 'line', 'say')) +
  q(2, '어떤 도구로 막을까요? 선으로 이어요.',
    '<div class="row g24"><div class="col g8 lines">' + ''.join(f'<span>{img(i,40)}{t}<i class="dot"></i></span>' for i, t in [('photo_profile', '프로필 얼굴 사진'), ('photo_snowman', '사진 속 아파트 표지판'), ('ic2_phone', '게시판에 올린 전화번호')]) +
    '</div><div class="col g8 lines r">' + ''.join(f'<span><i class="dot"></i>{img(i,40)}{t}</span>' for i, t in [('tool_sticker', '가려요'), ('tool_eraser', '지워요'), ('tool_brush', '바꿔요')]) + '</div></div>',
    methods('line', 'say', 'point')), sp=True))
P.append(page('sp-ga', 2, 2, '협박 쪽지의 이상한 말을 찾고, 어른에게 말해요.',
  q(3, '이상한 말 3개에 ○해요.',
    dm(['게임 비밀번호도 알려 주세요.', '지금 안 하면 날개가 사라져요!', '아무한테도 말하지 마세요.', '안녕하세요.'], w=520, fs=19) +
    '<div class="row c g24 sig">' + ''.join(f'<span>{img(i,44)}{t}</span>' for i, t in [('ic2_key', '비밀번호 달래요'), ('ic_clock', '빨리 하래요'), ('ic_secret', '말하지 말래요')]) + '</div>',
    methods('circle', 'line', 'say')) +
  q(4, '협박 쪽지가 오면 해야 할 것 2개를 골라요.',
    f'<div class="row c g24">{opt("ic2_giftcard","몰래 보내요",90,160,21)}{opt("ic2_chat_lock","지우지 않아요",90,160,21)}{opt("symbol_show_adult","어른에게",90,160,21)}{opt("tool_eraser","대화 지워요",90,160,21)}</div>',
    methods('circle', 'cut', 'point', 'aac')) +
  q(5, '어른에게 이렇게 말해요. 맞는 말에 ○해요.',
    '<p class="frame">"모르는 사람이 <span class="pick">게임</span> <span class="pick">학교</span>에서 쪽지를 보냈어요.<br><span class="pick">사진</span> <span class="pick">상품권</span>을 달래요."</p>',
    methods('circle', 'say', 'write', 'aac')), sp=True))
P.append(cutpage('sp-ga', '특수 가 붙임 카드.', [('ic2_key', '비밀번호 달래요'), ('ic_clock', '빨리 하래요'), ('ic_secret', '말하지 말래요'), ('tool_sticker', '가려요'), ('tool_brush', '바꿔요'), ('tool_eraser', '지워요'), ('ic2_chat_lock', '지우지 않아요'), ('symbol_show_adult', '어른에게')], 170, 200, 22))

# ───────── 1~2학년군 ─────────
P.append(page('g12', 1, 2, '내 정보가 무엇인지 알고, 올리기 전에 살펴요.',
  q(1, '내 정보에는 ○, 말하고 싶을 때만 말하는 것에는 △ 해요.',
    '<div class="row c g12 wrap">' + ''.join(f'<div class="mini lg"><span class="ring2"></span>{img(i,64)}<b>{t}</b></div>' for i, t in [INFO[0], OKS[0], INFO[2], INFO[4], OKS[1], INFO[1]]) + '</div>',
    methods('circle', 'say'), fs=24) +
  q(2, '다온이 프로필을 고쳐요. 바꿀 것에 ○해요.',
    f'<div class="row">{prof(330, intro=False)}<div class="col g12"><div class="row g12">{opt("photo_profile","내 얼굴",70,120,18)}{opt("avatar_cat","고양이",70,120,18)}</div><div class="row g12"><span class="sb">김다온123</span><span class="sb">용사다온</span></div></div></div>',
    methods('circle', 'say'), fs=24), gfs=21))
P.append(page('g12', 2, 2, '모르는 사람에게 내 정보를 주지 않고, 무서우면 어른에게 말해요.',
  q(3, '다온이가 할 말을 골라 ○해요.',
    f'<div class="row">{dm(["게임 비밀번호도 알려 주세요.", "확인만 할게요."], w=270, fs=19)}<div class="col g12 says">' + ''.join(f'<span class="sb">{t}</span>' for t in ['"힌트만 줄게요."', '"비밀번호는 아무에게도 안 알려 줘요."', '"알았어요, 보낼게요."']) + '</div></div>',
    methods('circle', 'say'), fs=24) +
  q(4, '약속을 따라 써요.',
    '<div class="row c g24 habit sm">' + ''.join(f'<div>{img(i,76)}<b class="trace">{t}</b></div>' for i, t in [('symbol_secret_box', '비밀 지켜요'), ('ic2_giftcard', '안 보내요'), ('symbol_show_adult', '어른에게')]) + '</div>',
    methods('write', 'say'), fs=24) +
  q(5, '무서운 쪽지를 받으면 누구에게 말할까요? 얼굴을 그리거나 이름을 써요.',
    '<div class="row c g24">' + ''.join('<div class="drawbox"><span>' + t + '</span></div>' for t in ['집에서', '학교에서']) + '</div>',
    methods('draw', 'write', 'say'), fs=24), gfs=19))

# ───────── 3~4학년군 ─────────
P.append(page('g34', 1, 2, '앱 속에서 새는 내 정보를 찾고, 막는 방법을 써요.',
  q(1, '탐정 수첩: 정보가 보이는 곳에 ○하고, 막는 방법을 써요.',
    f'<div class="row g12 c">{prof(250)}{snow(190)}{post(215)}</div>'
    '<table class="tbl"><tr><th>어디</th><th>보이는 정보</th><th>막는 방법 (가려요·바꿔요·지워요)</th></tr>'
    '<tr><td>프로필</td><td><span class="ex">얼굴, 이름, 학교</span></td><td></td></tr><tr><td>사진</td><td></td><td></td></tr><tr><td>게시판</td><td></td><td></td></tr></table>',
    methods('circle', 'write', 'say'), fs=22) +
  q(2, '사진을 올리기 전에 살펴볼 것에 모두 ✓해요.',
    '<div class="col g8 chk">' + ''.join(f'<span><i></i>{t}</span>' for t in ['집이나 아파트 이름이 보이나요?', '학교 이름표나 교복이 보이나요?', '사진이 예쁘게 나왔나요?', '얼굴을 올려도 되는지 어른에게 물었나요?']) + '</div>',
    methods('check', 'say'), fs=22), gfs=19))
P.append(page('g34', 2, 2, '쪽지 속 수법을 알아보고, 지운 정보도 남는다는 것을 알아요.',
  q(3, '쪽지 속 말과 수법을 선으로 이어요.',
    '<div class="row g24"><div class="col g8 lines">' + ''.join(f'<span>{t}<i class="dot"></i></span>' for t in ['"오늘만! 공짜 황금 날개를 드려요."', '"지금 안 하면 날개가 사라져요!"', '"아무한테도 말하지 마세요."', '"안 보내면 사진을 퍼뜨릴 거예요."']) +
    '</div><div class="col g8 lines r">' + ''.join(f'<span><i class="dot"></i>{img(i,40)}{t}</span>' for i, t in [('ic_secret', '비밀로 하래요'), ('ic2_gift', '공짜로 꾀어요'), ('scam_officer', '겁줘요'), ('ic_clock', '서두르래요')]) + '</div></div>',
    methods('line', 'say'), fs=22) +
  q(4, '빈칸을 채워요.',
    '<p class="fill">다온이는 전화번호 글을 지웠어요. 그런데 범인은 벌써 <span class="blank" style="width:110px"></span>해 두었어요.<br>한 번 올린 정보는 지워도 <span class="blank" style="width:90px"></span>. 그래서 <span class="blank" style="width:90px"></span>에게 말해요.</p>',
    methods('write', 'say'), fs=22) +
  q(5, '협박 쪽지를 받으면? 순서대로 번호를 써요.',
    '<div class="row c g24">' + ''.join(f'<div class="seq sm hz"><span class="sn"></span>{img(i,50)}<b>{t}</b></div>' for i, t in [('symbol_show_adult', '어른에게 보여 줘요'), ('ic2_chat_lock', '지우지 않아요'), ('ic2_giftcard', '보내지 않아요')]) + '</div>',
    methods('number', 'say'), fs=22), gfs=19))

# ───────── 5~6학년군 ─────────
P.append(page('g56', 1, 2, '흩어진 정보 조각이 모이면 무엇이 되는지 분석하고, 내 디지털 발자국을 점검해요.',
  q(1, '정보 조각 판: 범인이 모은 조각을 보고, 알아낼 수 있는 것을 써요.',
    '<div class="row c g12">' + ''.join(f'<div class="mini piece">{img(i,52)}<b>{t}</b><small>{s}</small></div>' for i, t, s in [('ic2_name', '이름', '음성 채팅'), ('ic2_school', '학교', '음성 채팅'), ('ic2_face', '얼굴', '쪽지로 보낸 사진'), ('ic2_home', '사는 곳', '눈사람 사진'), ('ic2_phone', '전화번호', '게시판 글')]) + '</div>'
    '<p class="fill">조각을 합치면 범인은 다온이가 <span class="blank" style="width:300px"></span> 알 수 있어요.</p>',
    methods('write', 'say'), fs=21) +
  q(2, '맞으면 ○, 틀리면 × 해요.',
    '<ol class="ox">' + ''.join(f'<li><span>{t}</span><i></i></li>' for t in ['내가 올린 글을 지우면 다른 사람에게서도 완전히 사라진다.', '사진 속 표지판, 이름표, 교복도 내 정보가 될 수 있다.', '협박 쪽지는 무서우니까 바로 지우고 잊는 것이 좋다.', '돈이나 상품권을 보내면 협박이 멈춘다.', '협박을 당한 것은 내 잘못이 아니다.']) + '</ol>',
    methods('circle', 'say'), fs=21) +
  q(3, '나의 디지털 발자국 점검: 내가 쓰는 앱에 해당하는 것에 ✓해요.',
    '<table class="tbl tr"><tr><th>점검할 것</th><th>예</th><th>아니요</th></tr>' + ''.join(f'<tr><td class="l">{t}</td><td></td><td></td></tr>' for t in ['프로필에 진짜 이름이나 얼굴 사진이 있다', '학교·반·사는 곳을 쓴 글이나 사진이 있다', '모르는 사람과 음성 채팅이나 쪽지를 한다']) + '</table>',
    methods('check', 'say'), fs=21), gfs=17))
P.append(page('g56', 2, 2, '반장 탐정이 되어 친구를 돕고, 나의 정보 지킴 약속을 세워요.',
  q(4, '다온이가 "사실은… 이름이랑 학교를 말했어요."라고 털어놓았어요. 반장 탐정이 되어 해 줄 말을 써요.',
    f'<div class="row g24">{img("chief_explain",190)}<div class="col g12 bubble"><p>다온아, <span class="blank" style="width:300px"></span></p><p>이제는 <span class="blank" style="width:300px"></span></p></div></div>',
    methods('write', 'draw', 'say'), fs=20) +
  q(5, '나의 정보 지킴 약속',
    '<table class="tbl plan"><tr><th>올리기 전에</th><td>나는 <span class="ex">사진에 사는 곳이 보이는지 살피고,</span></td></tr><tr><th>누가 물으면</th><td>나는 </td></tr><tr><th>무서운 쪽지가 오면</th><td>나는 </td></tr><tr><th>벌써 알려 줬다면</th><td>나는 </td></tr></table>'
    '<p class="fill sm">가족과 함께 읽고 서명해요. &nbsp; 나 <span class="blank" style="width:120px"></span> &nbsp; 가족 <span class="blank" style="width:120px"></span></p>',
    methods('write', 'say'), fs=21), gfs=18))

# ───────── 선생님용 ─────────
ANS = [
 ('특수 다', '1 사는 곳 · 2 비밀이에요 · 3 캐릭터 · 4 어른에게 보여 줘요 · 5 따라 쓰기/말하기. 붙이는 칸에 정답 그림이 흐리게 보여요(오류 없는 학습).'),
 ('특수 나', '1 비밀 상자: 이름·사는 곳·전화번호 / 말하고 싶을 때만 말해요: 좋아하는 색·좋아하는 캐릭터 · 2 아파트 표지판에 ○, 스티커로 가리기 · 3 비밀이에요 · 4 보내지 않아요 → 지우지 않아요 → 어른에게라서, 왼쪽 카드부터 3·1·2.'),
 ('특수 가', '1 얼굴·이름(이름표와 이름)·학교(소개 글)에 ○, 좋아하는 것(용)은 괜찮아요 · 2 얼굴=바꿔요, 표지판=가려요, 전화번호 글=지워요 · 3 비밀번호·빨리·말하지 말래요(안녕하세요는 이상하지 않아요) · 4 지우지 않아요, 어른에게 · 5 게임, 상품권.'),
 ('1~2학년군', '1 ○ 이름·사는 곳·전화번호·학교, △ 좋아하는 색·좋아하는 캐릭터 · 2 내 얼굴 대신 고양이, 김다온123 대신 용사다온 · 3 "비밀번호는 아무에게도 안 알려 줘요." · 4 따라 쓰기 · 5 믿을 수 있는 어른이면 모두 정답.'),
 ('3~4학년군', '1 프로필=얼굴·이름·학교/바꿔요, 사진=아파트 표지판/가려요, 게시판=전화번호/지워요(+어른에게 말하기) · 2 첫째·둘째·넷째 (예쁘게 나왔는지는 정보와 상관없음) · 3 공짜→공짜로 꾀어요, 사라져요→서두르래요, 말하지 마세요→비밀로 하래요, 퍼뜨릴 거예요→겁줘요 · 4 저장, 남아요, 어른 · 5 왼쪽 카드부터 3·2·1(보내지 않아요 → 지우지 않아요 → 어른에게).'),
 ('5~6학년군', '1 예: 누구인지, 어느 학교 몇 반인지, 어디 사는지, 연락처까지 → 찾아오거나 협박할 수 있음 · 2 × ○ × × ○ · 3 정답 없음, 예가 있으면 어른과 함께 고치기 · 4·5 자유롭게 쓰기. "네 잘못이 아니야", "어른과 함께 지키자"가 들어가면 좋아요.'),
]
TP = ('<div class="page teacher" data-lv="t" style="--lv:#2B3A55"><header><div class="brand"><span class="cf">CASE FILE</span><span class="no">사건 No.02</span><span class="tt">선생님용 안내와 정답</span></div><div class="lvb">선생님</div></header><main class="tmain">'
  '<h4>쓰는 법</h4><ul><li>사건 No.02 게임(한 차시)을 마친 뒤 10~15분 정도 풀어요. 학생 수준에 맞는 단계를 2쪽씩 인쇄해요. 특수 단계는 붙임 카드 1쪽이 더 있어요.</li>'
  '<li><b>여러 방식으로 풀어요.</b> 문제 아래 "이렇게 풀어요"에 있는 방식이면 모두 정답으로 인정해요.</li>'
  '<li>5~6학년군 3번 "디지털 발자국 점검"은 학생 자신의 이야기라 발표시키지 않아요. "예"가 많아도 꾸짖지 않고, 어른과 함께 고치면 된다고 말해 주세요.</li>'
  '<li>협박 장면을 다루므로, 비슷한 일을 겪은 학생이 있을 수 있어요. "협박을 당한 것은 네 잘못이 아니다", "지금이라도 말하면 어른이 함께 지킨다"를 꼭 함께 말해 주세요.</li>'
  '<li>앱·게임 이름, 아파트 이름, 전화번호는 모두 지어낸 것이에요.</li></ul>'
  '<h4>단계 고르기</h4><table class="tbl"><tr><th>단계</th><th>누구에게</th><th>다른 점</th></tr>'
  '<tr><td>특수 다</td><td>그림으로 고르기가 편한 학생</td><td>보기 2개, 흐린 정답 그림, 비밀 상자·어른에게 두 습관</td></tr>'
  '<tr><td>특수 나</td><td>그림과 짧은 낱말을 읽는 학생</td><td>상자 나누기, 사진 속 정보 가리기, 협박 쪽지 순서</td></tr>'
  '<tr><td>특수 가</td><td>짧은 문장을 읽는 학생</td><td>프로필 속 정보 찾기, 도구 고르기, 협박 쪽지의 이상한 말</td></tr>'
  '<tr><td>1~2학년군</td><td>일반 저학년</td><td>○△ 나누기, 프로필 고치기, 답장 고르기, 따라 쓰기, 그리기</td></tr>'
  '<tr><td>3~4학년군</td><td>일반 중학년</td><td>앱별 새는 정보 표, 올리기 전 점검, 수법 잇기, 지워도 남아요</td></tr>'
  '<tr><td>5~6학년군</td><td>일반 고학년</td><td>정보 조각 분석, ○×, 디지털 발자국 점검, 정보 지킴 약속</td></tr></table>'
  '<h4>정답</h4><dl>' + ''.join(f'<dt>{a}</dt><dd>{b}</dd>' for a, b in ANS) + '</dl>'
  '<p class="small">성취기준 연결은 No.02 기획안 「학습 목표」를 따라요. 공통 교육과정 1~4학년군 성취기준 번호는 아직 확인하지 못했어요.</p>'
  '</main></div>')

CSS = open('ws.css').read()
TABS = [('all', '전체'), ('sp-da', '특수 다'), ('sp-na', '특수 나'), ('sp-ga', '특수 가'), ('g12', '1~2학년군'), ('g34', '3~4학년군'), ('g56', '5~6학년군'), ('t', '선생님용')]
nav = '<nav id="nav"><b>케이스 파일 사건 No.02 학습지</b><div>' + ''.join(f'<button data-k="{k}"{" class=on" if k=="all" else ""}>{t}</button>' for k, t in TABS) + '</div><a id="dl" href="pdf/casefile02-worksheet-all.pdf" download>PDF 내려받기</a><button id="pr">인쇄하기</button></nav>'

JS = """const B=document.body;document.querySelectorAll('#nav [data-k]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#nav [data-k]').forEach(x=>x.classList.toggle('on',x===b));B.dataset.show=b.dataset.k;document.getElementById('dl').href='pdf/casefile02-worksheet-'+b.dataset.k+'.pdf';scrollTo(0,0)});
const q=new URLSearchParams(location.search).get('lv');if(q){const b=document.querySelector(`#nav [data-k="${q}"]`);b&&b.click()}
document.getElementById('pr').onclick=()=>print();

const NM={all:'전체','sp-da':'특수다','sp-na':'특수나','sp-ga':'특수가',g12:'1-2학년군',g34:'3-4학년군',g56:'5-6학년군',t:'선생님용'};
const dl=document.getElementById('dl');
if(window.claude&&window.claude.use){window.claude.use('downloads').then(d=>{if(!d)return;dl.onclick=async e=>{e.preventDefault();const k=B.dataset.show;dl.textContent='준비 중…';try{const r=await fetch(dl.getAttribute('href'));const bl=await r.blob();await d.save({filename:'케이스파일_사건02_학습지_'+NM[k]+'.pdf',data:bl});dl.textContent='PDF 내려받기'}catch(err){dl.textContent=(err&&err.code==='declined')?'PDF 내려받기':'내려받기 실패, 인쇄하기를 써요';setTimeout(()=>dl.textContent='PDF 내려받기',4000)}}})}
function fit(){const w=Math.min(1,(innerWidth-16)/794);document.documentElement.style.setProperty('--z',w)}addEventListener('resize',fit);fit();"""
doc = f'<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>케이스 파일 사건 No.02 학습지</title><style>{CSS}</style></head><body data-show="all">{nav}<div id="pages">{"".join(P)}{TP}</div><script>{JS}</script></body></html>'
open('index.html', 'w').write(doc)
print(len(P) + 1, 'pages')
