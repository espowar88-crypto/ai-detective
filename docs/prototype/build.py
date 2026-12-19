import re
P=open('game.part.html').read()
logo=open('_logo.svg').read()
logo=re.sub(r'width="\d+" height="\d+"','width="600" height="400"',logo,count=1)
t=logo
for i in ['no1','ink1','sh1']:
    t=t.replace(f'id="{i}"',f'id="t{i}"').replace(f'url(#{i})',f'url(#t{i})')
t=t.replace('id="paperUp"','id="paperUpT"')
P=P.replace('/*G1CSS*/',open('_g1css.txt').read()).replace('LOGOSVG2',logo).replace('LOGOSVG',t)
P=P.replace('/*G1JS*/',open('_g1js.txt').read()).replace('/*GAME2JS*/',open('game2.js').read()).replace('/*GAME3JS*/',open('game3.js').read()).replace('/*GAME4JS*/',open('game4.js').read()).replace('/*GAME5JS*/',open('game5.js').read()).replace('/*GAMEJS*/',open('game.js').read().replace('/*VOMAP*/{}',open('_vo.json').read()))
import os,json
P=P.replace('/*SFXLIST*/[]',json.dumps(sorted(f[:-4] for f in os.listdir('sfx') if f.endswith('.mp3')) if os.path.isdir('sfx') else []))
open('index.html','w').write(P)
print(len(P))
