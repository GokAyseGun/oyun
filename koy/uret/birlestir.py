# Rol, hayvan ve kutu resimlerini küçültüp birleştirir. python3 koy/uret/birlestir.py <rol klasörü> <hayvan klasörü>
import sys,os,json
import numpy as np
from PIL import Image,ImageFilter,ImageEnhance
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');B=300
at=Image.new('RGB',(B*4,B*4))
for i in range(16):at.paste(Image.open(f'{sys.argv[1]}/r{i:02d}.png').convert('RGB').resize((B,B),Image.LANCZOS),(i%4*B,i//4*B))
at.save(K+'/rol.webp',quality=82,method=6)
AD=['kangal','tavuk','horoz','sarman','koyun','esek','inek','kaz','kurt','tilki','karakedi','kirpi','baykus','karga','leylek'];H=112;D={}
at=Image.new('RGBA',(H*8,H*len(AD)))
for i,a in enumerate(AD):
    for k in range(8):m=Image.open(f'{sys.argv[2]}/{a}-{k}.png');o=H/176;m=m.resize((round(m.width*o),round(m.height*o)),Image.LANCZOS);at.paste(m,(k*H+(H-m.width)//2,i*H+H-m.height));D[a]=[i,m.width,m.height]
at.save(K+'/hayvan.webp',quality=86,method=6)
# kutu: geceden bir kesit, dolunay ve yarasalar
G=Image.open(K+'/gece.webp').convert('RGB');S=json.loads(open(K+'/yer.js',encoding='utf8').read().split('g.KOY_YER = ')[1].split('; })')[0]);L=Image.open(K+'/isik.webp').convert('RGB');g=np.asarray(G).astype(np.float32);l=np.asarray(L).astype(np.float32)
for e in S['ev']:x,y,w,h=e['y'];a,b=e['k'];g[y:y+h,x:x+w]+=l[b:b+h,a:a+w]
g=Image.fromarray(np.clip(g,0,255).astype(np.uint8));x0,y0,w=742,0,880;c=g.crop((x0,y0,x0+w,y0+round(w*780/900))).resize((900,780),Image.LANCZOS);c=Image.fromarray(np.clip(np.asarray(c).astype(np.float32)*1.35+4,0,255).astype(np.uint8));ay=Image.open(K+'/ay.webp').resize((300,300),Image.LANCZOS);c.paste(ay,(590,-100),ay)
from PIL import ImageDraw
def yarasa(x,y,b,a): # kanatları açık yarasa karaltısı
    q=Image.new('L',(b*4,b*4));d=ImageDraw.Draw(q);o=b*4/200;P=[(0,-4),(8,-14),(12,-3),(30,-22),(62,-30),(92,-8),(74,-6),(66,8),(50,0),(36,14),(24,4),(8,20),(0,26)];P=P+[(-u,v) for u,v in P[::-1]];d.polygon([(100*o+u*o,100*o+v*o) for u,v in P],fill=255);q=q.rotate(a).resize((b,b),Image.LANCZOS);c.paste(Image.new('RGB',(b,b),(5,6,10)),(x,y),q)
for t in((440,30,150,12),(600,170,90,-14),(330,110,70,20),(760,210,60,-8),(250,40,48,10)):yarasa(*t)
c.save(K+'/kapak.webp',quality=84,method=6);c.save('/tmp/ky/kapak.png');print(json.dumps(D))
