# 사건 No.04 녹음 대응표를 _vo.json에 넣는다. 키: '3|문장', '3|사람:문장' (흉내 기계는 같은 문장을 여러 목소리로 말함)
import csv,json,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
vo=json.load(open(H+'/_vo.json',encoding='utf-8'))
vo={k:v for k,v in vo.items() if not k.startswith('4|')}
key=lambda t:re.sub(r'[^가-힣0-9A-Za-z!?]','',t)
rows=list(csv.DictReader(open(H+'/../production/voice/case04/gemini/gemini-map.csv',encoding='utf-8-sig')))
miss=[]
for r in rows:
    i=r['파일이름'];k=key(r['문장'])
    if not os.path.exists(f'{H}/voice/{i}.mp3'):miss.append(i)
    m=re.match(r'c04_([a-z]+)\d+([ab]?)$',i);who,ab=m.groups()
    slot='hero' if ab=='a' else 'hero2' if ab=='b' else '*'
    who={'mom':'mmom'}.get(who,who)
    for kk in ('4|'+k,f'4|{who}:{k}'):
        vo.setdefault(kk,{})[slot]=i
json.dump(vo,open(H+'/_vo.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(rows),'줄',len(vo),'키','빠진 파일',miss)
