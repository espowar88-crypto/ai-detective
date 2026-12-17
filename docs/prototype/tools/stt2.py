import os,subprocess,numpy as np,sys
os.environ['HF_HUB_DISABLE_XET']='1'
from faster_whisper import WhisperModel
m=WhisperModel(sys.argv[1],device='cpu',compute_type='int8')
for i in sys.argv[2:]:
    raw=subprocess.run(['ffmpeg','-v','error','-i',f'/tmp/vfix/out/{i}.mp3','-af','apad=pad_dur=0.5','-f','s16le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
    segs,_=m.transcribe(a,language='ko',beam_size=5)
    print(i,'|',''.join(s.text for s in segs).strip(),flush=True)
