# Parşömen ve koyu ahşap dokuları, kenarları birleşir: python3 ada/uret/doku.py
import numpy as np,os
from PIL import Image
Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');r=np.random.default_rng(5);N=512
def gur(us,sx=1,sy=1):
    f=np.fft.fft2(r.standard_normal((N,N)));a=np.fft.fftfreq(N)[:,None]*N*sy;b=np.fft.fftfreq(N)[None]*N*sx;k=np.sqrt(a*a+b*b);k[0,0]=1;q=np.real(np.fft.ifft2(f/k**us));q-=q.mean();return q/q.std()
def yaz(ad,ren,d,kal):Image.fromarray(np.clip(np.array(ren)[None,None]*d[...,None],0,255).astype('uint8')).save(os.path.join(Y,ad),quality=kal,method=6)
yaz('parsomen.webp',(221,203,162),1+.035*gur(1.6)+.014*gur(.3)-.05*np.clip(gur(1.9)-1.1,0,2),70)
x=np.arange(N);t=x//128;L=np.zeros((N,N))
for k in range(4):L+=(t==k)[None]*(gur(1.25,1,14)*.2+gur(.5,1,18)*.09+r.normal(0,.1))
q=x%128;y=1-.7*np.exp(-np.minimum(q,128-q)**2/4.);yaz('ahsap.webp',(46,33,24),(1+L)*y[None],78)
