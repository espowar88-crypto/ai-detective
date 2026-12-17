import csv,json,re,shutil,subprocess,os
P='/home/user/work/proto'
vo=json.load(open(P+'/_vo.json'))
key=lambda t:re.sub(r'[^가-힣0-9A-Za-z!?]','',t)
rows=list(csv.DictReader(open('/mnt/project-files/voice/takes/voice-takes-map.csv',encoding='utf-8-sig')))
SKIP={'c02_dao008','c02_dao009'}  # 다온 답장: 낱말 카드와 글이 같아 id로 직접 재생
for r in rows:
    i=r['파일이름'];t=r['문장']
    if i in SKIP: continue
    k=key(t)
    if i.startswith('c02_'): k='2|'+k
    m=re.match(r'(c0\d_det\d+)([ab])$',i)
    e=vo.setdefault(k,{})
    if m: e['hero' if m.group(2)=='a' else 'hero2']=i
    else: e['*']=i
# 2~4장 + 앱 이름 이어 붙이기
apps={'c02_nar023':'프로필','c02_nar024':'사진첩','c02_nar025':'게시판'}
os.makedirs('/tmp/vk/out',exist_ok=True)
subprocess.run(['ffmpeg','-v','error','-y','-f','lavfi','-i','anullsrc=r=44100:cl=mono','-t','0.22','-b:a','64k','/tmp/vk/sil.mp3'])
for n,ch in zip(('c02_nar027','c02_nar028','c02_nar029'),(2,3,4)):
    for a,w in apps.items():
        out=f'c02_ch{ch}_{a[-3:]}'
        subprocess.run(['ffmpeg','-v','error','-y','-i',f'/tmp/vk/out/{n}.mp3','-i','/tmp/vk/sil.mp3','-i',f'/tmp/vk/out/{a}.mp3','-filter_complex','[0][1][2]concat=n=3:v=0:a=1','-ar','44100','-ac','1','-b:a','64k',f'/tmp/vk/out/{out}.mp3'],check=True)
        vo['2|'+key(f'{ch}장, {w}')]={'*':out}
json.dump(vo,open(P+'/_vo.json','w'),ensure_ascii=False)
print(len(vo))
