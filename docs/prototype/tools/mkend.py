# 최종 엔딩 그림 정리(12-19): 선생님이 만든 PNG 폴더 → game/assets/art/*.webp
#  - 기본·표정 그림은 그대로 webp
#  - 눈 감은 그림은 '눈 조각'(나머지는 투명)으로: <이름>_blink.webp
#  - 말하는 입: 기본 그림에 웃는 그림의 입을 붙인 조각 <기본>_talk.webp, 웃는 그림에 기본 그림의 입을 붙인 조각 <웃음>_shut.webp
#  사용: python3 tools/mkend.py <PNG 폴더>
import sys,os,numpy as np
from PIL import Image,ImageFilter
SRC=sys.argv[1];OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','art')
PAIRS=[('end_chief_read','end_chief_read_smile'),('end_chief_stand','end_chief_stand_proud'),('end_hero_side','end_hero_side_smile'),('end_hero_front','end_hero_front_cheer'),
 ('end_hero2_side','end_hero2_side_smile'),('end_hero2_front','end_hero2_front_cheer'),('end_sky','end_sky_smile'),('end_dao','end_dao_smile'),('end_jun','end_jun_smile'),('end_min','end_min_smile')]
L=lambda n:np.array(Image.open(os.path.join(SRC,n+'.png')).convert('RGBA'))
def save(a,n,q=88):Image.fromarray(a.astype(np.uint8),'RGBA').save(os.path.join(OUT,n+'.webp'),quality=q,method=6)
def soft(mask,grow=7,feather=3):
    m=Image.fromarray((mask*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(grow*2+1)).filter(ImageFilter.GaussianBlur(feather))
    return np.array(m).astype(float)/255
def patch(src,mask):o=src.copy().astype(float);o[...,3]=o[...,3]*mask;return o
diff=lambda a,b:(np.abs(a.astype(int)-b.astype(int))[...,:3].sum(2)>48)
for b,s in PAIRS:
    A,S=L(b),L(s)
    for n,X in ((b,A),(s,S)):
        save(X,n)
        Bk=L(n+'_blink');d=diff(X,Bk);ys=np.where(d.any(1))[0]
        save(patch(Bk,soft(d)),n+'_blink')
    # 눈 아래(깜빡임이 바뀐 줄 아래 10px부터)만 입으로 본다
    eyeb=np.where(diff(A,L(b+'_blink')).any(1))[0].max()+10
    m=diff(A,S);m[:eyeb]=False
    if m.sum()<50:print('입 차이 없음',b);continue
    mk=soft(m,grow=9,feather=4)
    save(patch(S,mk),b+'_talk');save(patch(A,mk),s+'_shut')
    print(b,'입 영역',np.where(m.any(1))[0].min(),np.where(m.any(1))[0].max(),'눈 아래',eyeb)
for n in ['end_letter']+[f'bg_end_{k}_{l}' for k in ('sky','dao','jun','min') for l in ('far','near')]:
    im=Image.open(os.path.join(SRC,n+'.png'));im.save(os.path.join(OUT,n+'.webp'),quality=86,method=6)
print('끝')
