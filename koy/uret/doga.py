# İzbe Köy'ün doğa sesleri: serbest lisanslı gerçek kayıtlar (ESC-50, sounds-for-focus) kırpılır, açık hava yankısı eklenir. Eşek, kaz, tilki bu kayıtlardan dönüştürülür, leylek ve derin uğultu hesapla kurulur.
# python3 koy/uret/doga.py <esc-50 klasörü> <sounds-for-focus/audio klasörü> ; koy/ses/d/*.mp3 ve koy/ses/KAYNAK.md yazar
import sys,os,re,subprocess,numpy as np,soundfile as sf
from scipy import signal as SG
E5,SF=sys.argv[1:3];SR=32000;K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','ses');CK=K+'/d';os.makedirs(CK,exist_ok=True);rng=np.random.default_rng(4);KAY=[]
def oku(f,af=None):
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f]+(['-af',af] if af else [])+['-ar',str(SR),'-ac','1','/tmp/ky/d.wav'],check=True);return sf.read('/tmp/ky/d.wav')[0]
LS={}
for l in open(E5+'/LICENSE',errors='ignore'):
    m=re.match(r'- \[(.+?)\.ogg\]: (.*)',l.strip())
    if m:LS[m.group(1)]=m.group(2)
def esc(k,af=None):
    f=[x for x in os.listdir(E5+'/audio') if x.startswith(k+'-')][0];s=LS[k];assert '[CC0]' in s or '[CC-BY]' in s,s
    if s not in KAY:KAY.append(s)
    return oku(E5+'/audio/'+f,af)
def foc(k,a,b):
    KAY.append(f'sounds-for-focus 0.1.0, {k}.mp3 (npm, MIT)') if f'sounds-for-focus 0.1.0, {k}.mp3 (npm, MIT)' not in KAY else 0;return oku(f'{SF}/{k}.mp3')[int(a*SR):int(b*SR)]
def kirp(x,e=.03,on=.02,son=.18):
    i=np.where(np.abs(x)>np.abs(x).max()*e)[0];return x[max(0,i[0]-int(on*SR)):i[-1]+int(son*SR)]
def ir(sure,tohum=1,al=180,ust=3600):
    g=np.random.default_rng(tohum);n=int(sure*SR);k=g.normal(size=n)*np.exp(-np.arange(n)/SR*6.9/sure);b,a=SG.butter(2,[al/(SR/2),ust/(SR/2)],'band');k=SG.lfilter(b,a,k);return k/np.sqrt((k**2).sum())
VADI=ir(1.9);UZAK=ir(3.6,2,150,2400)
def yaz(ad,x,hz='48k',guc=.16,yan=.28,IR=VADI,uc=1,kuy=.9,pes=45):
    x=np.asarray(x,float);f=int(.008*SR)
    if uc:x[:f]*=np.linspace(0,1,f);x[-f*6:]*=np.linspace(1,0,f*6)
    if yan:x=np.concatenate([x,np.zeros(int(kuy*SR))]);x=x+SG.fftconvolve(x,IR)[:len(x)]*yan;x[-int(.3*SR):]*=np.linspace(1,0,int(.3*SR))
    b,a=SG.butter(2,pes/(SR/2),'high');x=SG.lfilter(b,a,x);e=np.abs(x);r=np.sqrt((x[e>e.max()*.08]**2).mean());x=x*guc/r;x=np.tanh(x*1.15)/1.15;sf.write('/tmp/ky/d2.wav',x*.95,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ky/d2.wav','-ac','1','-b:a',hz,f'{CK}/{ad}.mp3'],check=True);print(ad,round(len(x)/SR,1),flush=True)
def dongu(x,P,g=3.):
    """P saniyelik kusursuz döngü: son g saniye başa karışır. Dosyada P+1 sn vardır, oynatıcı .5 ile P+.5 arasını döndürür"""
    n,m=int(P*SR),int(g*SR);y=x[:n].copy();t=np.linspace(0,np.pi/2,m);y[:m]=x[:m]*np.sin(t)+x[n:n+m]*np.cos(t);return np.concatenate([y,y[:SR]])
H=lambda n:np.zeros(int(n*SR))
def hepsi():
    for i,k in enumerate(('2-118964-A','3-157695-A','4-191687-A')):yaz(f'kopek{i+1}',kirp(esc(k,'asetrate=44100*.88,aresample=32000')))
    yaz('kopek4',kirp(esc('2-114280-A','asetrate=44100*.84,aresample=32000')),yan=.5,guc=.1)
    for i,k in enumerate(('3-154957-A','4-164064-C','3-116135-A')):yaz(f'horoz{i+1}',kirp(esc(k)),yan=.4)
    for i,k in enumerate(('2-120586-A','3-164216-B','4-253649-A')):yaz(f'tavuk{i+1}',kirp(esc(k)),guc=.1,yan=.15)
    for i,k in enumerate(('2-119161-A','2-119161-C','5-198891-A')):yaz(f'koyun{i+1}',kirp(esc(k)))
    for i,k in enumerate(('1-69422-A','5-194899-C')):yaz(f'inek{i+1}',kirp(esc(k)),yan=.4)
    for i,k in enumerate(('4-120160-A','5-214759-B','5-172639-A')):yaz(f'kedi{i+1}',kirp(esc(k)),guc=.11)
    for i,k in enumerate(('1-96950-A','1-75162-A','4-188287-A')):yaz(f'karga{i+1}',kirp(esc(k)),yan=.3)
    # tilki: boğuk, ince ve kesik; kaz: karganın pes ve burundan hâli; eşek: ineğin nefes alıp verir gibi iki perdesi
    yaz('tilki1',np.concatenate([kirp(esc('1-97392-A','asetrate=44100*1.62,aresample=32000')),H(.5),kirp(esc('2-118072-A','asetrate=44100*1.7,aresample=32000'))]),guc=.1,yan=.5)
    c=kirp(esc('1-96950-A','asetrate=44100*.72,aresample=32000,equalizer=f=900:t=q:w=1:g=8'));yaz('kaz1',c[:int(1.7*SR)],guc=.11);c=kirp(esc('4-188287-A','asetrate=44100*.7,aresample=32000,equalizer=f=800:t=q:w=1:g=8'));yaz('kaz2',c[:int(1.6*SR)],guc=.11)
    i_=kirp(esc('1-69422-A','asetrate=44100*3.1,aresample=32000,highpass=f=500'));a_=kirp(esc('1-69422-A','asetrate=44100*1.75,aresample=32000'));Z=[];t=0
    for j in range(5):
        n1,n2=int((.34-.02*j)*SR),int((.42-.02*j)*SR);o=int(.12*SR)+j*900;p=i_[o:o+n1]*np.hanning(n1)**.5*.55;q=a_[o:o+n2]*np.hanning(n2)**.4;kb=1+.5*np.sign(np.sin(2*np.pi*31*np.arange(n2)/SR))*.5;Z+=[p,H(.03),np.tanh(q*kb*5)*.3,H(.05)]
    yaz('esek1',np.concatenate(Z),yan=.45,guc=.13)
    # leylek: gaga takırtısı
    n=int(1.9*SR);x=np.zeros(n);t=.02;h=7.
    while t<1.75:
        k=int(.012*SR);b,a=SG.butter(2,[1100/(SR/2),3800/(SR/2)],'band');c=SG.lfilter(b,a,rng.normal(size=k)*np.exp(-np.arange(k)/SR*420));x[int(t*SR):int(t*SR)+k]+=c*(.5+.5*rng.random())*min(1,(1.85-t)*2);h=min(19,h*1.07);t+=1/h
    yaz('leylek1',x,guc=.1,yan=.35)
    for i,(a,b) in enumerate(((0,4.2),(4.4,8.6),(8.4,12.9))):yaz(f'baykus{i+1}',foc('animals/owl',a,b),yan=.35,guc=.12)
    w=foc('animals/wolf',0,55);n=int(.25*SR);e=np.array([np.sqrt((w[i:i+n]**2).mean()) for i in range(0,len(w)-n,n)]);P=np.argsort([-e[i:i+24].mean() for i in range(0,len(e)-26)]);S=[]
    for p in P:
        if all(abs(p-q)>28 for q in S):S.append(p)
        if len(S)==3:break
    for i,p in enumerate(S):
        x=w[p*n:p*n+int(6.3*SR)].copy();f=int(.5*SR);x[:f]*=np.linspace(0,1,f);x[-f*2:]*=np.linspace(1,0,f*2);yaz(f'kurt{i+1}',x,yan=.3,guc=.13)
    # eşya ve insan izi
    yaz('tokmak',kirp(esc('3-144510-A','asetrate=44100*.8,aresample=32000')),yan=.5,guc=.17);yaz('gicir1',kirp(esc('1-51805-D','asetrate=44100*.85,aresample=32000')),yan=.4,guc=.1);yaz('gicir2',kirp(esc('3-101381-A','asetrate=44100*.8,aresample=32000')),yan=.4,guc=.12)
    yaz('adim',foc('nature/walk-on-gravel',4,11),yan=.35,guc=.1,kuy=.6);yaz('ates',dongu(foc('nature/campfire',5,30),20),yan=0,uc=0,guc=.08)
    yatak()
def yatak():
    """gece ve gündüz yatağı: rüzgâr ve dere kısık, uzaktan duyulur"""
    P=44;v=foc('places/night-village',20,70);r=foc('nature/howling-wind',3,52);r=np.concatenate([r,r])[:len(v)];d=foc('nature/river',5,56)[:len(v)];nz=lambda a:a/np.sqrt((a**2).mean());m=min(len(v),len(r),len(d));yaz('gece',dongu(nz(v[:m])*.8+nz(r[:m])*.2+nz(d[:m])*.03,P),'56k',.055,0,uc=0)
    v=foc('nature/wind-in-trees',5,56);k=foc('nature/wind',5,56);m=min(len(v),len(k),len(d));yaz('gunduz',dongu(nz(v[:m])*.5+nz(k[:m])*.16+nz(d[:m])*.05,P),'56k',.034,0,uc=0)
def derin():
    """çınarın altındaki uğultu: dört çok pes ve uzun ses, arada uzaktan tek kaval nefesi. Telefonda da duyulsun diye her sesin üst doğuşkanları vardır"""
    P=64;n=int((P+4)*SR);t=np.arange(n)/SR;x=np.zeros(n);OL=[(0,36.71,15),(13,55.0,16),(27,43.65,17),(42,32.7,18),(57,36.71,11)]
    for b,f,s in OL:
        for z in (b,b-P,b+P):
            u=(t-z)/s;g=np.where((u>0)&(u<1),np.sin(np.pi*np.clip(u,0,1))**1.6,0)
            for h,a in((1,1),(2,.62),(3,.40),(4,.2),(5,.13),(6,.07)):x+=g*a*np.sin(2*np.pi*f*h*(1+.0007*h)*t+.35*np.sin(2*np.pi*.11*t*h+h)+h)*(1+.25*np.sin(2*np.pi*(.19+.03*h)*t))
    b_,a_=SG.butter(2,[60/(SR/2),240/(SR/2)],'band');x+=SG.lfilter(b_,a_,rng.normal(size=n))*.55*(1+.6*np.sin(2*np.pi*t/16))
    y=np.zeros(n)
    for b,f,s in((20,220.,7.5),(49,196.,8.5)): # kaval: nefesli tek ses, sonu düşer
        i=np.arange(int(b*SR),int((b+s)*SR));u=(i-i[0])/len(i);e=np.sin(np.pi*u)**1.2;pr=f*(1-.06*np.clip(u-.72,0,1)/.28)*(1+.006*np.sin(2*np.pi*4.6*t[i])*np.clip(u*2,0,1));fz=2*np.pi*np.cumsum(pr)/SR;ns=rng.normal(size=len(i));bb,ba=SG.butter(2,[f*.9/(SR/2),f*3.2/(SR/2)],'band');y[i]+=e*(np.sin(fz)*.5+np.sin(2*fz)*.2+np.sin(3*fz)*.08+SG.lfilter(bb,ba,ns)*.55)
    y=SG.fftconvolve(y,UZAK)[:n]*.9;x=np.tanh(x*.55)*1.1+y*.34;yaz('derin',dongu(x,P,3),'64k',.15,0,uc=0,pes=28)
def kaynak():open(K+'/KAYNAK.md','w').write('# Ses kaynakları\n\nHayvan, kapı ve rüzgâr kayıtları aşağıdaki serbest lisanslı kayıtlardan kırpıldı, bir kısmının perdesi değiştirildi ve yankı eklendi. Konuşmalar yapay sestir (Supertonic 3).\n\n'+'\n'.join('- '+re.sub(r'\\x[0-9a-f]{2}','',k) for k in KAY)+'\n\nESC-50: K. J. Piczak, https://github.com/karolpiczak/ESC-50\n')
if __name__=='__main__':
    hepsi() if len(sys.argv)<4 else yatak();derin() if len(sys.argv)<4 else 0;kaynak() if len(sys.argv)<4 else 0
