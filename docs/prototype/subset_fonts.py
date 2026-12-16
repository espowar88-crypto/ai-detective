"""시험판과 내용 JSON에 쓰인 글자만 남겨 학교안심 글꼴을 woff2로 자른다.
쓰기: 저장소 맨 위에서 python3 docs/prototype/subset_fonts.py  (fonttools, brotli 필요)"""
import glob, string, subprocess
files = glob.glob('docs/prototype/*.js') + glob.glob('docs/prototype/*.html') + glob.glob('docs/prototype/_*') + glob.glob('game/content/*')
text = set(string.printable.strip() + ' ·…○→×–—“”‘’「」')
for f in files:
    if f.endswith('index.html'): continue
    text |= set(open(f, encoding='utf-8').read())
text = ''.join(sorted(c for c in text if c.isprintable()))
open('/tmp/subset-chars.txt', 'w', encoding='utf-8').write(text)
for src, out in [('HakgyoansimNadeuri-B.ttf', 'nadeuri-b.woff2'), ('HakgyoansimBareondotumB.otf', 'bareundotum-b.woff2')]:
    subprocess.run(['pyftsubset', f'game/assets/fonts/src/{src}', '--text-file=/tmp/subset-chars.txt',
                    '--flavor=woff2', '--layout-features=*', f'--output-file=game/assets/fonts/{out}'], check=True)
print(len(text), 'glyphs')
