"""교사용 수업지도안: *.md → 인쇄용 HTML(index.html, 문서별 탭) + 글꼴 자르기.
사용: python3 gen.py [NotoSansKR 원본 TTF]  (원본: github.com/google/fonts ofl/notosanskr, SIL OFL)
PDF: node topdf.js  → pdf/*.pdf (A4 가로)"""
import glob, html, re, subprocess, sys, os
import markdown
os.chdir(os.path.dirname(os.path.abspath(__file__)))
DOCS = [('00-overview', '단원 개요·공통 운영'), ('curriculum-map', '교육과정 연계표'), ('case-01', '1차시 수상한 택배 문자'),
        ('case-02', '2차시 공짜 날개의 비밀'), ('case-03', '3차시 수상한 엄마의 전화'), ('case-04', '4차시 수상한 친구의 부탁 + 수료식')]
secs, text = [], set()
for k, t in DOCS:
    md = open(f'{k}.md', encoding='utf-8').read()
    md = re.sub(r'\]\(([\w-]+)\.md(#[^)]*)?\)', lambda m: f'](#{m.group(1)})', md)  # 문서 사이 링크 → 탭
    body = markdown.markdown(md, extensions=['tables'])
    secs.append(f'<section class="doc" id="{k}">{body}</section>'); text |= set(md)
CSS = open('teacher.css', encoding='utf-8').read()
nav = '<nav id="nav"><b>케이스 파일 교사용 수업지도안</b><div>' + ''.join(
    f'<button data-k="{k}">{html.escape(t)}</button>' for k, t in DOCS) + '<button data-k="all" class="on">전체</button></div><a id="dl" href="pdf/케이스파일_교사용지도안_전체.pdf" download>PDF 받기</a><button id="pr">인쇄하기</button></nav>'
JS = """const PDF={'00-overview':'00_단원개요','curriculum-map':'01_교육과정연계표','case-01':'1차시_수상한택배문자','case-02':'2차시_공짜날개의비밀','case-03':'3차시_수상한엄마의전화','case-04':'4차시_수상한친구의부탁_수료식',all:'전체'};const B=document.body;B.dataset.show='all';document.querySelectorAll('#nav [data-k]').forEach(b=>b.onclick=()=>{document.querySelectorAll('#nav [data-k]').forEach(x=>x.classList.toggle('on',x===b));B.dataset.show=b.dataset.k;document.getElementById('dl').href='pdf/케이스파일_교사용지도안_'+PDF[b.dataset.k]+'.pdf';scrollTo(0,0)});
document.querySelectorAll('a[href^="#"]').forEach(a=>a.onclick=e=>{const k=a.getAttribute('href').slice(1);const b=document.querySelector('#nav [data-k="'+k+'"]');if(b){e.preventDefault();b.click()}});
document.getElementById('pr').onclick=()=>print();
const q=new URLSearchParams(location.search).get('doc');if(q){const b=document.querySelector('#nav [data-k="'+q+'"]');b&&b.click()}"""
out = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>케이스 파일 교사용 수업지도안</title><style>{CSS}</style></head><body>{nav}<main>{''.join(secs)}</main><script>{JS}</script></body></html>'''
open('index.html', 'w', encoding='utf-8').write(out)
if len(sys.argv) > 1:
    text |= set(''.join(t for _, t in DOCS) + '케이스파일교사용수업지도안전체인쇄하기 0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ[](){}.,:;!?~-–—·…“”‘’「」%/#*+=<>|\'"')
    open('/tmp/teacher-chars.txt', 'w', encoding='utf-8').write(''.join(sorted(c for c in text if c.isprintable())))
    from fontTools.ttLib import TTFont
    from fontTools.varLib import instancer
    from fontTools import subset
    for w, name in ((400, 'r'), (700, 'b')):
        f = instancer.instantiateVariableFont(TTFont(sys.argv[1]), {'wght': w})
        opt = subset.Options(); opt.flavor = 'woff2'; opt.layout_features = ['*']
        sub = subset.Subsetter(opt); sub.populate(text=open('/tmp/teacher-chars.txt', encoding='utf-8').read()); sub.subset(f)
        f.flavor = 'woff2'; f.save(f'fonts/noto-sans-kr-{name}.woff2')
print('ok', len(out))
