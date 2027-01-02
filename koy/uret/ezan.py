# Uzaktan gelen sabah ezanı ve alttan mırıldanan dua: yapay ses heceleri uzatılıp makam ezgisine oturtulur, minare hoparlörü ve vadi yankısı eklenir. python3 koy/uret/ezan.py <çıktı klasörü>
import sys,os,subprocess;sys.path.insert(0,'/home/claude/ses')
from tts import *
import pyworld as pw
from scipy import signal as SG
from scipy.ndimage import gaussian_filter1d as gs
CK=sys.argv[1];SR=44100;t=sup();N=lambda a:220*2**(a/12) # 0 = la
# hicaz: la 0, si bemol 1.1, do diyez 3.9, re 5, mi 7, fa 8, sol 10
CUM=[('Allahu ekber.',[(.45,[0]),(2.1,[0,5,5,5,3.9,5]),(.4,[3.9]),(.4,[5]),(2.6,[5,5,3.9,1.1,3.9,1.1,0,0])]),
('Allahu ekber.',[(.45,[5]),(2.3,[5,7,7,8,7,7]),(.4,[5]),(.45,[7]),(3.,[7,7,8,7,5,3.9,5,5])]),
('Hayye alesselah.',[(.5,[5]),(.45,[7]),(1.1,[7,7,8]),(.7,[7]),(.4,[8]),(3.4,[10,10,8,7,8,7,5,3.9,5,3.9,1.1,0])]),
('La ilahe illallah.',[(.9,[3.9,5]),(.35,[5]),(1.5,[5,7,5,3.9]),(.35,[3.9]),(.45,[1.1]),(.45,[1.1]),(3.2,[3.9,1.1,3.9,1.1,0,0,0])])]
# ikinci ezan: başka ses, başka cümleler
CUM2=[('Allahu ekber.',[(.5,[0]),(2.4,[3.9,5,7,5,3.9,5]),(.4,[3.9]),(.45,[5]),(2.9,[5,3.9,1.1,3.9,1.1,0])]),
('Hayye alel felah.',[(.5,[3.9]),(.5,[5]),(.9,[5,7]),(.5,[7]),(.5,[8]),(3.6,[10,8,7,8,7,5,3.9,5,3.9,1.1])]),
('Allahu ekber.',[(.5,[5]),(2.4,[7,8,10,8,7,7]),(.4,[5]),(.45,[7]),(2.8,[7,5,3.9,5,3.9,3.9])]),
('La ilahe illallah.',[(1.,[3.9,5]),(.4,[5]),(1.6,[7,8,7,5]),(.4,[3.9]),(.45,[3.9]),(.45,[1.1]),(3.6,[3.9,5,3.9,1.1,1.1,0,0,0])])]
def cekirdek(sp,f0,n):
    """en belirgin n hece çekirdeği"""
    e=gs(np.log10(sp[:,3:160].sum(1)+1e-12),4);e=e-e.min();v=gs((f0>0).astype(float),3);q=e*v;P,o=SG.find_peaks(q,distance=12,prominence=.02)
    if len(P)<n:P,_=SG.find_peaks(q,distance=7)
    return np.sort(P[np.argsort(-q[P])[:n]]) if len(P)>=n else None
def soylet(y,H,sid=7):
    for h in(.72,.66,.78,.6,.84):
        x,_=gen(t,y,sid,h,30);x=kirp(x,SR).astype(np.float64);f,tt=pw.harvest(x,SR,f0_floor=60,f0_ceil=300);sp=pw.cheaptrick(x,f,tt,SR);ap=pw.d4c(x,f,tt,SR);K=cekirdek(sp,f,len(H))
        if K is not None:break
    FR=.005;I=[];F=[];sn=np.linspace(0,len(f)-1,len(f));son=0
    for j,(k,(d,nt)) in enumerate(zip(K,H)):
        o=(K[j-1]+k)//2 if j else 0;g=(k+K[j+1])//2 if j+1<len(K) else len(f)-1;n=int(d/FR);on=k-o;ar=max(4,int((g-k)*.9));tut=max(4,n-on-ar);w=3.2*np.sin(np.arange(tut)*.021)+2.4*np.sin(np.arange(tut)*.053+j);I+=list(np.linspace(o,k,on,endpoint=False))+list(k+w)+list(np.linspace(k,g,ar,endpoint=False));m=on+tut+ar
        u=np.linspace(0,len(nt)-1e-6,m);F+=list(np.array(nt,float)[u.astype(int)])
    I=np.clip(np.array(I),0,len(f)-1);F=gs(np.array(F),9);z=np.arange(len(F))*FR;uz=gs(np.concatenate([np.full(len(q),1.) for q in [F]]),1);F=F+.22*np.sin(2*np.pi*5.4*z)*np.clip(np.sin(z*1.1)**2+.25,0,1)+.12*gs(np.random.default_rng(3).normal(size=len(F)),12)
    a=I.astype(int);b=np.minimum(a+1,len(f)-1);w=(I-a)[:,None];SP=np.exp(np.log(sp[a]+1e-16)*(1-w)+np.log(sp[b]+1e-16)*w);AP=ap[a]*(1-w)+ap[b]*w;v=(f[a]>0);V=np.where(v,N(F),0.);FQ=np.fft.rfftfreq((SP.shape[1]-1)*2,1/SR);SP*=(1+np.clip((FQ-900)/2200,0,1)*3.2)[None,:]**2 # bağırarak okunan sesin parlak tizi
    y=pw.synthesize(V,SP.copy(order='C'),AP.copy(order='C'),SR,5.);return y/np.sqrt((y**2).mean())*.12
def ir(s,al,ust,toh):g=np.random.default_rng(toh);n=int(s*SR);k=g.normal(size=n)*np.exp(-np.arange(n)/SR*6.9/s);b,a=SG.butter(2,[al/(SR/2),ust/(SR/2)],'band');k=SG.lfilter(b,a,k);return k/np.sqrt((k**2).sum())
def bas(x,ad,hz,guc):x=x*guc/np.sqrt((x[np.abs(x)>np.abs(x).max()*.05]**2).mean());x=np.tanh(x*1.1)/1.1;sf.write('/tmp/ky/ez.wav',x*.95,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ky/ez.wav','-ac','1','-ar','32000','-b:a',hz,f'{CK}/{ad}.mp3'],check=True);print(ad,round(len(x)/SR,1),flush=True)
def ezan(CUM=CUM,sid=7,ad='ezan',ton=1.):
    # her cümle doğru okunana kadar yeniden denenir
    import difflib,re;r=asr();sd=lambda s:re.sub('[^a-z]','',s.lower().replace('ı','i').replace('â','a'));L=[]
    for y,H in CUM:
        en=(-1,None)
        for _ in range(7):
            x=soylet(y,[(a,[q+12*np.log2(ton) for q in b]) for a,b in H],sid);d=oku(r,np.concatenate([np.zeros(9000),x,np.zeros(20000)]).astype(np.float32),SR);o=difflib.SequenceMatcher(None,sd(d),sd(y)).ratio()
            if o>en[0]:en=(o,x,d)
            if o>.93:break
        print(y,en[2],round(en[0],2),flush=True);L.append(en[1])
    x=np.concatenate([np.concatenate([l,np.zeros(int(.9*SR))]) for l in L]+[np.zeros(3*SR)]);sf.write('/tmp/ky/ez-kuru.wav',x,SR)
    b,a=SG.butter(2,[420/(SR/2),3300/(SR/2)],'band');h=np.tanh(SG.lfilter(b,a,x)*2.6)*.45;y=h*.9
    for d,g,l in((.33,.26,2200),(.7,.16,1600),(1.2,.1,1200)):q=int(d*SR);bb,aa=SG.butter(1,l/(SR/2));y[q:]+=SG.lfilter(bb,aa,h)[:-q]*g
    y=y+SG.fftconvolve(h,ir(3.4,220,2400,5))[:len(y)]*.3;y[-SR*2:]*=np.linspace(1,0,SR*2);bas(y,ad,'48k',.11)
def dua():
    """üst üste mırıldanan yaşlı sesler: euzübillah ve Nas suresi"""
    M='Euzü billahi mineşşeytanirracim. Bismillahirrahmanirrahim. Kul euzü birabbinnas. Melikinnas. İlahinnas. Min şerril vesvasil hannas. Ellezi yüvesvisü fi sudurinnas. Minel cinneti vennas.'
    P=30;n=int((P+3)*SR);x=np.zeros(n+20*SR)
    for s,o,k,g in((9,0,.86,1.3),(6,1.3,.92,.34),(8,2.7,.9,.22),(5,4.4,.84,.22)):
        y=np.concatenate([np.concatenate([gen(t,c.strip()+'.',s,.95,20)[0],np.zeros(int(.35*SR))]) for c in M.split('.') if c.strip()]);sf.write('/tmp/ky/du.wav',y,SR);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ky/du.wav','-af',f'asetrate={int(SR*k)},aresample={SR},lowpass=f=2400','/tmp/ky/du2.wav'],check=True);y=sf.read('/tmp/ky/du2.wav')[0];q=int(o*SR)
        for d in range(0,3):
            a=q+d*(len(y)+int(.6*SR))
            if a<n:m=min(len(y),len(x)-a);x[a:a+m]+=y[:m]*g
    x=x[:n];x=x*.8+SG.fftconvolve(x,ir(2.8,120,1700,9))[:n]*.34;f=int(2.5*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);bas(x,'dua','48k',.11)
# Her gece derinden gelen, ne dediği seçilmeyen dualar: aynı cinsten üç ses uzatılır, ağır bir ezgiye yatırılır, üst üste ve geciktirilerek karışır
DUA={'dua-e1':([9,6,8],.80,'Euzü billahi mineşşeytanirracim. Bismillahirrahmanirrahim. Elhamdü lillahi rabbilalemin. Errahmanirrahim. Maliki yevmiddin. İyyake nabüdü ve iyyake nestain.',98),
'dua-k1':([2,4,1],.9,'Bismillahirrahmanirrahim. Kul hüvallahü ehad. Allahüssamed. Lem yelid ve lem yuled. Ve lem yekün lehu küfüven ehad. Allahümme salli ala Muhammed.',178),
'dua-e2':([6,9,7],.84,'Allahu la ilahe illa hüvel hayyül kayyum. La tehuzühu sinetün vela nevm. Lehu ma fissemavati ve ma filard. Ve hüvel aliyyül azim.',108),
'dua-k2':([4,2,0],.88,'Bismillahirrahmanirrahim. Kul euzü birabbilfelak. Min şerri ma halak. Ve min şerri gasikin iza vekab. Ve min şerrin neffasati fil ukad.',164)}
def uzat(x,kat,f00,toh):
    x=x.astype(np.float64);f,tt=pw.harvest(x,SR,f0_floor=60,f0_ceil=420);sp=pw.cheaptrick(x,f,tt,SR);ap=pw.d4c(x,f,tt,SR);n=int(len(f)*kat);I=np.linspace(0,len(f)-1.001,n);a=I.astype(int);w=(I-a)[:,None];SP=np.exp(np.log(sp[a]+1e-16)*(1-w)+np.log(sp[a+1]+1e-16)*w);AP=ap[a]*(1-w)+ap[a+1]*w;v=f[a]>0;z=np.arange(n)*.005
    g=np.random.default_rng(toh);DR=np.array([0,1.1,0,3.9,1.1,0,-2,0]);k=np.interp(z,np.arange(0,z[-1]+3,2.1),DR[g.integers(0,len(DR),len(np.arange(0,z[-1]+3,2.1)))]);F=f00*2**((gs(k,45)+.3*np.sin(2*np.pi*4.9*z)*np.clip(np.sin(z*.9),0,1)+.15*gs(g.normal(size=n),14)*3)/12);return pw.synthesize(np.where(v,F,0.),SP.copy(order='C'),AP.copy(order='C'),SR,5.)
def dualar(H=None):
    P=36;n=int((P+3)*SR)
    for ad,(SI,hz,M,f00) in DUA.items():
        if H and ad not in H:continue
        x=np.zeros(n+30*SR)
        for j,(s_,o,g,tn) in enumerate(zip(SI,(0,2.9,6.1),(1.,.62,.5),(1,1.335,.75))):
            y=np.concatenate([np.concatenate([gen(t,c.strip()+'.',s_,hz,12)[0],np.zeros(int(.25*SR),np.float32)]) for c in M.split('.') if c.strip()]);y=uzat(y,1.55,f00*tn,j+3);q=int(o*SR)
            for r_ in range(3):
                a=q+r_*(len(y)+int(1.1*SR))
                if a<n:m=min(len(y),len(x)-a);x[a:a+m]+=y[:m]*g
        x=x[:n];b,a=SG.butter(2,[90/(SR/2),1150/(SR/2)],'band');x=SG.lfilter(b,a,x);x=x*.42+SG.fftconvolve(x,ir(5.2,90,1250,11))[:n]*.9;f=int(4*SR);x[:f]*=np.linspace(0,1,f)**1.5;x[-f:]*=np.linspace(1,0,f)**1.5;bas(x,ad,'48k',.11)
if __name__=='__main__':
    H=sys.argv[2:]
    if not H or 'ezan' in H:ezan()
    if not H or 'ezan2' in H:ezan(CUM2,6,'ezan2',1.06)
    if not H or 'dua' in H:dua()
    if not H or 'dualar' in H:dualar()
