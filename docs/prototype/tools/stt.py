import os,sys,csv,json,glob
os.environ['HF_HUB_DISABLE_XET']='1'
from faster_whisper import WhisperModel
m=WhisperModel('small',device='cpu',compute_type='int8')
rows=list(csv.DictReader(open('/mnt/project-files/voice/takes/voice-takes-map.csv',encoding='utf-8-sig')))
out={}
for r in rows:
    f=f"/tmp/vz/sentences/{r['파일이름']}.mp3"
    import subprocess,numpy as np
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language='ko',beam_size=5,initial_prompt=None)
    out[r['파일이름']]=''.join(s.text for s in segs).strip()
    print(r['파일이름'],out[r['파일이름']],flush=True)
json.dump(out,open('/tmp/vk/stt.json','w'),ensure_ascii=False,indent=0)
