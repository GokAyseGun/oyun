# Rol, hayvan ve kutu resimlerini küçültüp birleştirir. python3 koy/uret/birlestir.py <rol klasörü> <hayvan klasörü>
import sys,os,json
import numpy as np
from PIL import Image,ImageFilter,ImageEnhance
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');B=300
# roller.js sırası -> rol.py'deki resim numarası
SIRA=[0,1,2,3,4,5,6,16,7,8,9,10,11,12,13,14,15];at=Image.new('RGB',(B*4,B*5))
for i,n in enumerate(SIRA):at.paste(Image.open(f'{sys.argv[1]}/r{n:02d}.png').convert('RGB').resize((B,B),Image.LANCZOS),(i%4*B,i//4*B))
at.save(K+'/rol.webp',quality=82,method=6)
if len(sys.argv)<3:sys.exit()
AD=['kangal','tavuk','horoz','sarman','koyun','esek','inek','kaz','kurt','tilki','karakedi','kirpi','baykus','karga','leylek'];H=112;D={}
at=Image.new('RGBA',(H*8,H*len(AD)))
for i,a in enumerate(AD):
    for k in range(8):m=Image.open(f'{sys.argv[2]}/{a}-{k}.png');o=H/176;m=m.resize((round(m.width*o),round(m.height*o)),Image.LANCZOS);at.paste(m,(k*H+(H-m.width)//2,i*H+H-m.height));D[a]=[i,m.width,m.height]
at.save(K+'/hayvan.webp',quality=86,method=6)
# kutu: dolunayda köy, yolda fenerli kara gölge, oyma çerçeve ve dantel. Üçüncü değer insan.py'nin büyük karesi (BUYUK=1)
G=Image.open(K+'/gece.webp').convert('RGB');S=json.loads(open(K+'/yer.js',encoding='utf8').read().split('g.KOY_YER = ')[1].split('; })')[0]);L=Image.open(K+'/isik.webp').convert('RGB');g=np.asarray(G).astype(np.float32);l=np.asarray(L).astype(np.float32)
for i in(0,2,6,1,4,12,10,13):e=S['ev'][i];x,y,w,h=e['y'];a,b=e['k'];g[y:y+h,x:x+w]+=l[b:b+h,a:a+w]
g=g*.8+np.array([5,7,11]);x0,y0,w=470,20,1010;c=Image.fromarray(np.clip(g,0,255).astype(np.uint8)).crop((x0,y0,x0+w,y0+round(w*780/900))).resize((900,780),Image.LANCZOS);ay=Image.open(K+'/ay.webp').resize((470,470),Image.LANCZOS);c.paste(ay,(470,-150),ay);c=np.clip(np.asarray(c).astype(np.float32)*1.12,0,255)
Y,X=np.mgrid[0:780,0:900].astype(np.float32);c*=np.clip(1.18-(((X-450)/560)**2+((Y-390)/520)**2)*.95,.12,1)[...,None];f=Image.open(sys.argv[3]).convert('RGBA');bb=f.getbbox();f=f.crop(bb);h=128;f=f.resize((round(f.width*h/f.height),h),Image.LANCZOS);F=np.asarray(f).astype(np.float32);px,py=418,560
fx,fy=px+f.width*.9,py+h*.47;r=np.hypot(X-fx,(Y-fy)*1.12);c+=np.exp(-r/46)[...,None]*np.array([255,150,62])*.85+np.exp(-r/150)[...,None]*np.array([220,110,38])*.34 # fenerin ışığı
gl=Image.new('L',(900,780));from PIL import ImageDraw
d=ImageDraw.Draw(gl);d.polygon([(px+8,py+h-4),(px+38,py+h-4),(px-96,py+h+62),(px-190,py+h+44)],fill=210);gl=np.asarray(gl.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)/255;c*=(1-gl*.72)[...,None] # uzayan gölgesi
al=F[...,3:]/255;ren=F[...,:3]*np.where(F[...,:3].max(2,keepdims=True)>150,1,.42);c[py:py+h,px:px+f.width]=c[py:py+h,px:px+f.width]*(1-al)+ren*al;rr=np.exp(-r/7)[...,None];c=c*(1-rr)+np.array([255,232,178])*rr;c=Image.fromarray(np.clip(c,0,255).astype(np.uint8))
dn=Image.open(K+'/doku/dantel.webp').convert('RGBA').resize((214,62),Image.LANCZOS);ce=Image.open(K+'/doku/cerceve.webp').convert('RGB');q=46;t=72
for x in range(0,900,214):c.paste(dn,(x,q-4),dn)
def dil(k,en,boy):return k.resize((en,boy),Image.LANCZOS)
n=round((900-2*q)/(192*q/t));m=round((780-2*q)/(192*q/t));ust=ce.crop((t,0,t+192,t));alt=ce.crop((t,336-t,t+192,336));sol=ce.crop((0,t,t,t+192));sag=ce.crop((336-t,t,336,t+192))
for i in range(n):a,b=q+round(i*(900-2*q)/n),q+round((i+1)*(900-2*q)/n);c.paste(dil(ust,b-a,q),(a,0));c.paste(dil(alt,b-a,q),(a,780-q))
for i in range(m):a,b=q+round(i*(780-2*q)/m),q+round((i+1)*(780-2*q)/m);c.paste(dil(sol,q,b-a),(0,a));c.paste(dil(sag,q,b-a),(900-q,a))
for (sx,sy),(dx,dy) in(((0,0),(0,0)),((336-t,0),(900-q,0)),((0,336-t),(0,780-q)),((336-t,336-t),(900-q,780-q))):c.paste(dil(ce.crop((sx,sy,sx+t,sy+t)),q,q),(dx,dy))
c.save(K+'/kapak.webp',quality=84,method=6);c.save('/tmp/ky/kapak.png');print(json.dumps(D))
