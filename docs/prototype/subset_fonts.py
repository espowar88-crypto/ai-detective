"""시험판과 내용 JSON에 쓰인 글자만 남겨 글꼴을 woff2로 자른다(모두 SIL OFL 1.1).
원본 TTF는 https://github.com/google/fonts 의 ofl/ 폴더에서 받는다. 사용: python3 docs/prototype/subset_fonts.py <원본 폴더>
나눔 글꼴 두 개는 '예약 글꼴 이름(Nanum…)'이 있어 자른 판의 이름을 CF Pen / CF Type으로 바꾼다(OFL 조건)."""
import glob, string, subprocess, sys
from fontTools.ttLib import TTFont
SRC = sys.argv[1] if len(sys.argv) > 1 else '/tmp/gf'
files = [f for f in glob.glob('docs/prototype/*') if not f.endswith(('index.html', '.py'))] + glob.glob('game/content/*')
text = set(string.printable.strip() + ' ·…○→×–—“”‘’「」')
for f in files:
    try: text |= set(open(f, encoding='utf-8').read())
    except (IsADirectoryError, UnicodeDecodeError): pass
open('/tmp/subset-chars.txt', 'w', encoding='utf-8').write(''.join(sorted(c for c in text if c.isprintable())))
FONTS = [('blackhansans/BlackHanSans-Regular.ttf', 'black-han-sans.woff2', None),
         ('dohyeon/DoHyeon-Regular.ttf', 'do-hyeon.woff2', None),
         ('anton/Anton-Regular.ttf', 'anton.woff2', None),
         ('notosanskr/NotoSansKR[wght].ttf', 'noto-sans-kr.woff2', None),
         ('nanumpenscript/NanumPenScript-Regular.ttf', 'cf-pen.woff2', 'CF Pen'),
         ('nanumgothiccoding/NanumGothicCoding-Bold.ttf', 'cf-type.woff2', 'CF Type')]
for src, out, rename in FONTS:
    o = f'game/assets/fonts/{out}'
    subprocess.run(['pyftsubset', f'{SRC}/{src}', '--text-file=/tmp/subset-chars.txt', '--flavor=woff2',
                    '--layout-features=*', f'--output-file={o}'], check=True)
    if rename:
        t = TTFont(o)
        for r in t['name'].names:
            if r.nameID in (1, 3, 4, 6, 16):
                r.string = rename.replace(' ', '') if r.nameID == 6 else rename
        t.save(o)
print('ok')
