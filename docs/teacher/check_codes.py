"""교사용 자료(docs/teacher/*.md)에 옮긴 성취기준 문장이 교육과정 원문과 같은지 한 글자씩 맞춰 본다.
사용: python3 docs/teacher/check_codes.py <원문 텍스트 폴더>
원문 폴더에는 원문 PDF를 `pdftotext -layout`으로 바꾼 .txt 파일들을 둔다(출처는 curriculum-map.md 머리말).
문장 안의 띄어쓰기·줄바꿈은 무시하고 비교한다."""
import glob, re, sys
src = sys.argv[1] if len(sys.argv) > 1 else '/tmp/cur'
raw = ''.join(open(f, encoding='utf-8').read() for f in glob.glob(f'{src}/*.txt'))
norm = re.sub(r'\s+', '', raw).replace('⋅', '·').replace('ㆍ', '·').replace('∙', '·')
bad = n = 0
seen = set()
import os
for md in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '*.md'))):
    for code, text in re.findall(r'\[(\d[가-힣]+\d\d-\d\d)\] ([^|\n]+?\.)(?=\s*\|)', open(md, encoding='utf-8').read()):
        key = (code, text)
        if key in seen: continue
        seen.add(key); n += 1
        t = re.sub(r'\s+', '', text).replace('⋅', '·')
        if f'[{code}]{t}' not in norm:
            bad += 1; print('다름:', md, code, text)
print(f'성취기준 {n}개 확인, 원문과 다른 것 {bad}개')
sys.exit(1 if bad else 0)
