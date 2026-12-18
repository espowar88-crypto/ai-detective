# 반장님 말투 다시 녹음(12-18, 61개)을 _vo.json에 연결한다. 옛 문장 키는 지우고 새 문장 키를 넣는다.
import csv,json,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
vo=json.load(open(H+'/_vo.json',encoding='utf-8'))
key=lambda t:re.sub(r'[^가-힣0-9A-Za-z!?]','',t)
rows=list(csv.DictReader(open(H+'/../production/voice/chief-tone/chief-lines.tsv',encoding='utf-8'),delimiter='\t'))
ids={r['id'] for r in rows}
vo={k:v for k,v in vo.items() if not any(i in ids for i in v.values())}
miss=[]
for r in rows:
    i=r['id'];k=key(r['new']);c=i[2]
    if not os.path.exists(f'{H}/voice/{i}.mp3'):miss.append(i)
    keys=[k] if c=='1' else [f'{c}|{k}']+([f'{c}|chf:{k}'] if c in '34' else [])
    for kk in keys: vo.setdefault(kk,{})['*']=i
json.dump(vo,open(H+'/_vo.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(rows),'줄',len(vo),'키','빠진 파일',miss)
