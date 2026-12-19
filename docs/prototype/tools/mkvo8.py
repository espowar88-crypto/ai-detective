# 최종 엔딩(수료식) 녹음 대응표를 _vo.json에 넣는다. 키: '5|문장', '5|사람:문장'. 사건 04 결과 안내(c05_nar005)는 '4|nar:문장'에도 넣는다.
import csv,json,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
vo=json.load(open(H+'/_vo.json',encoding='utf-8'))
key=lambda t:re.sub(r'[^가-힣0-9A-Za-z!?]','',t)
rows=list(csv.DictReader(open(H+'/../production/voice/ending/ending-map.csv',encoding='utf-8-sig')))
miss=[]
for r in rows:
    i=r['파일이름'];k=key(r['문장'])
    if not os.path.exists(f'{H}/voice/{i}.mp3'):miss.append(i);continue
    who,ab=re.match(r'c05_([a-z]+)\d+([ab]?)$',i).groups()
    slot='hero' if ab=='a' else 'hero2' if ab=='b' else '*'
    ks=['5|'+k,f'5|{who}:{k}']+([f'4|{who}:{k}','4|'+k] if i=='c05_nar005' else [])+([f'{c}|{k}' for c in '01234']+[k] if i=='c05_nar004' else [])
    for kk in ks: vo.setdefault(kk,{})[slot]=i
    if ab:
        for kk in ks: vo[kk]['nofb']=1
json.dump(vo,open(H+'/_vo.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(rows),'줄',len(vo),'키','빠진 파일',miss)
