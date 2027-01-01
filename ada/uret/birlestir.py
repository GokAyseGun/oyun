# resim.py çıktılarını atlaslara dizer: python3 ada/uret/birlestir.py <klasör>
import sys,os
from PIL import Image,ImageEnhance
K=sys.argv[1];Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def at(pre,L,n,w,h,ad,kal,par=1):
    O=Image.new('RGBA',(n*w,((len(L)+n-1)//n)*h),(0,0,0,0))
    for i,f in enumerate(L):
        if f is None:continue
        q=Image.open(os.path.join(K,f+'.png')).convert('RGBA').resize((w,h),Image.LANCZOS);q=ImageEnhance.Brightness(q).enhance(par);O.paste(q,(i%n*w,i//n*h))
    O.save(os.path.join(Y,ad),quality=kal,method=6,alpha_quality=90);print(ad,O.size,os.path.getsize(os.path.join(Y,ad))//1024,'KB')
at('a',[f'a{i:02d}' for i in range(14)],5,320,384,'arazi.webp',84,1.08)
at('p',[f'p{i}{j}' for i in range(6) for j in range(8)]+['p60','p61'],8,176,176,'parca.webp',86)
at('k',[f'k{i:02d}' for i in range(13)],5,200,200,'kart.webp',86,1.2)
