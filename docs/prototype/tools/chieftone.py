# 반장님 말투 바꾸기(12-18 선생님): chief-tone/chief-lines.tsv의 새 문장으로 코드 속 옛 문장을 바꾼다.
import json,re,csv,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
vo=json.load(open(H+'/_vo.json',encoding='utf-8'))
old={}
for k,v in vo.items():
    for s,i in v.items():
        if '_chf' in i: old.setdefault(i,re.sub(r'^[a-z]+:','',k.split('|')[-1]))
rows=list(csv.DictReader(open(H+'/../production/voice/chief-tone/chief-lines.tsv',encoding='utf-8'),delimiter='\t'))
FILES=['_g1js.txt','game.js','game2.js','game3.js','game4.js']
src={f:open(f'{H}/{f}',encoding='utf-8').read() for f in FILES}
GAP=r"[\s,.!?~…]*"
rep=[]
rows.sort(key=lambda r:-len(old[r['id']]))
for r in rows:
    o=old[r['id']];new=r['new']
    pat=GAP.join(re.escape(c) for c in o)+r"[.!?]*"
    n=0
    for f in FILES:
        s,c=re.subn(r"(?<=['`\"\[ ,>:])"+pat+r"(?=['`\"<\]])|(?<=['`\"])"+pat,new,src[f])
        if c:src[f]=s;n+=c
    rep.append((r['id'],n,o,new))
for f in FILES:open(f'{H}/{f}','w',encoding='utf-8').write(src[f])
for x in rep:print(*x[:2],x[3]) if x[1]!=1 else None
print('바꾼 문장',sum(1 for x in rep if x[1]),'/',len(rep))
