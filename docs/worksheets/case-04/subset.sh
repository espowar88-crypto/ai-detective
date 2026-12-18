# 학습지에 쓰인 글자만 남겨 글꼴을 자른다(OFL). 사용: bash subset.sh /tmp/gf  (원본 TTF: github.com/google/fonts ofl/)
set -e;S=${1:-/tmp/gf};cd "$(dirname "$0")"
python3 -c "import string,re;t=open('index.html',encoding='utf-8').read();open('/tmp/ws4chars.txt','w').write(''.join(sorted(set(t)|set(string.printable.strip()+' ·…○→×–—“”‘’'))))"
for x in "blackhansans/BlackHanSans-Regular.ttf black-han-sans" "anton/Anton-Regular.ttf anton" "notosanskr/NotoSansKR[wght].ttf noto-sans-kr" "nanumpenscript/NanumPenScript-Regular.ttf cf-pen";do set -- $x;pyftsubset "$S/$1" --text-file=/tmp/ws4chars.txt --flavor=woff2 --layout-features='*' --output-file=fonts/$2.woff2;done
python3 -c "
from fontTools.ttLib import TTFont
t=TTFont('fonts/cf-pen.woff2')
for r in t['name'].names:
  if r.nameID in (1,3,4,6,16): r.string='CFPen' if r.nameID==6 else 'CF Pen'
t.save('fonts/cf-pen.woff2')"
echo ok
