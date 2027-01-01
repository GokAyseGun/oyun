# scrabble/tas.webp: dört ahşap taş yan yana (akçaağaç damarı, kenar pahı); scrabble/istaka.webp: ceviz ıstaka dokusu
import numpy as np,os
from PIL import Image,ImageFilter
Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');r=np.random.default_rng(7)
def gur(h,w,sy,sx,t=5):
    z=np.zeros((h,w))
    for k in range(t):
        a=r.normal(size=(max(2,int(h/sy*2**k))+2,max(2,int(w/sx*2**k))+2)); z+=np.asarray(Image.fromarray(a.astype(np.float32)).resize((w,h),3))/1.9**k
    return (z-z.min())/(z.max()-z.min())
def damar(h,w,koyu,acik,sik,eg=.25):
    y=np.linspace(0,1,h)[:,None]; b=gur(h,w,h*.9,w*1.2,3); d=np.sin((y*sik+b*sik*eg*2.2)*6.283)*.5+.5; ince=gur(h,w,2.2,w*.5,2); t=np.clip(.55*d**1.5+.45*ince,0,1)[...,None]; return np.array(acik)*(1-t)+np.array(koyu)*t
n=176; C=Image.new('RGB',(n*4,n))
for i in range(4):
    m=damar(n,n,(214,176,118),(244,222,176),2.2+.5*i); y,x=np.mgrid[0:n,0:n]/(n-1); k=.055; ust=np.clip((k-y)/k,0,1);alt=np.clip((y-1+k*1.5)/(k*1.5),0,1);sol=np.clip((k-x)/k,0,1);sag=np.clip((x-1+k)/k,0,1)
    m=m*(1+.22*np.maximum(ust,sol)[...,None]-.34*np.maximum(alt,sag*.8)[...,None])*(1.02-.05*y[...,None]); C.paste(Image.fromarray(np.clip(m,0,255).astype(np.uint8)),(i*n,0))
C.save(Y+'/tas.webp',quality=86,method=6)
m=damar(150,900,(74,42,20),(136,84,44),5,.35); Image.fromarray(np.clip(m,0,255).astype(np.uint8)).save(Y+'/istaka.webp',quality=80,method=6)
