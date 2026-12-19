# 교육 문구 바로잡기(12-19) 재녹음을 _vo.json에 넣는다. 대응표: production/voice/edu-wording-1219/rerecord.csv
# 새 파일(voice/<새 파일명>.mp3)이 있는 줄만 넣고, 기존 녹음 파일과 기존 키는 지우거나 덮어쓰지 않는다.
# 키: 사건01은 '문장', 사건03·04·엔딩(5)은 'N|문장'과 'N|사람:문장'. 탐정 대사는 설록=hero, 보라=hero2.
import csv,json,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
vo=json.load(open(H+'/_vo.json',encoding='utf-8'))
key=lambda t:re.sub(r'[^가-힣0-9A-Za-z!?]','',t)
rows=list(csv.DictReader(open(H+'/../production/voice/edu-wording-1219/rerecord.csv',encoding='utf-8-sig')))
miss=[];n=0
for r in rows:
    i=r['새 파일명'];k=key(r['수정 대사'])
    if not os.path.exists(f'{H}/voice/{i}.mp3'):miss.append(i);continue
    c,who,ab=re.match(r'c0(\d)_([a-z]+)\d+([ab]?)_',i).groups()
    slot='hero' if ab=='a' else 'hero2' if ab=='b' else '*'
    ks=[k] if c=='1' else [f'{c}|{k}',f'{c}|{who}:{k}']
    for kk in ks:
        vo.setdefault(kk,{})[slot]=i
        if ab: vo[kk]['nofb']=1  # 설록·보라 중 하나만 있어도 다른 탐정 목소리로 대신하지 않음
    n+=1
json.dump(vo,open(H+'/_vo.json','w',encoding='utf-8'),ensure_ascii=False)
print(len(rows),'줄 중',n,'개 연결','아직 없는 파일',miss)
