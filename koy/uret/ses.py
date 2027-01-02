# İzbe Köy'ün sesleri. Anlatıcı gür, yaşlı ve kalın; köylüler dört ayrı ses. Metinler koy/soz.js'ten gelir, cümleler dinlenip yazıya çevrilerek denetlenir.
# node ile soz.json çıkarılır, sonra: python3 koy/uret/ses.py anlatici|koylu|ad [hangi]
import sys,os,re,json,subprocess,difflib,zlib;sys.path.insert(0,'/home/claude/ses')
from tts import *
from scipy import signal as SG
J=json.load(open('/tmp/ky/soz.json'));CK=os.environ.get('CK','/home/claude/oyun/koy/ses');T='/tmp/ky/w%d.wav'%os.getpid()
sade=lambda s:re.sub(r'[^a-zçğıöşü]','',s.replace('İ','i').replace('I','ı').lower().replace('â','a').replace('î','i').replace('û','u'))
P=lambda n:np.zeros(int(n),np.float32);SR=44100;t=sup();r=None
def dinle(x):
    global r
    if r is None:r=asr()
    return oku(r,np.concatenate([P(.3*SR),x,P(.6*SR)]),SR)
def cumle(y,sid,hiz,adim=24,denet=1):
    """en doğru okunan deneme"""
    en=(-1,None,'')
    for h in (hiz,hiz*1.05,hiz*.95,hiz*1.1,hiz*.9):
        x,_=gen(t,y,sid,h,adim)
        if not len(x) or np.abs(x).max()<.05:continue
        x=kirp(x,SR);f=np.abs(x)>.02;x=x*(.16/np.sqrt((x[f]**2).mean()))
        if not denet:
            if len(x)/SR<.28 or len(x)/SR>3.2:continue
            return x,1,''
        s=dinle(x);o=difflib.SequenceMatcher(None,sade(s),sade(y)).ratio()
        if o>en[0]+.004:en=(o,x,s)
        if o>.97:break
    return en[1],en[0],en[2]
def ff(x,af,cik=None,hz='48k',sr=32000):
    sf.write(T,x,SR)
    if cik:subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T,'-af',af,'-ar',str(sr),'-ac','1','-b:a',hz,cik],check=True);return
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',T,'-af',af,'-ar',str(SR),'-ac','1',T+'.o.wav'],check=True);return sf.read(T+'.o.wav',dtype='float32')[0]
def yanki(sure=2.1,tohum=3):
    g=np.random.default_rng(tohum);n=int(sure*SR);k=g.normal(size=n)*np.exp(-np.arange(n)/SR*6.9/sure);b,a=SG.butter(2,[140/(SR/2),2600/(SR/2)],'band');k=SG.lfilter(b,a,k);k[:int(.018*SR)]=0
    for d,v in((.023,.9),(.041,.7),(.067,.55),(.098,.4)):k[int(d*SR)]+=v*np.abs(k).max()*3
    return (k/np.sqrt((k**2).sum())).astype(np.float32)
IR=yanki()
def anlat_isle(x,cik):
    """kalınlaştırma: perde ve gövde birlikte iner, altına bir sekizli pes eş katman, doygunluk, taş oda yankısı"""
    k=float(os.environ.get('KAL','.87'));n=len(x);tt=np.arange(n)/SR;x=x*(1+.05*np.sin(2*np.pi*5.1*tt+np.sin(tt*1.7))) # yaşlı sesin hafif titremesi
    a=ff(x,f'asetrate={int(SR*k)},aresample={SR},atempo={1/k*0.97:.4f}');p=ff(a,'rubberband=pitch=0.5:formant=preserved,lowpass=f=420');m=min(len(a),len(p));y=a[:m]+p[:m]*.34
    y=np.tanh(y*2.3)/1.6;y=np.concatenate([y,P(1.3*SR)]);w=SG.fftconvolve(y,IR)[:len(y)].astype(np.float32);y=y+w*.2
    ff(y,'highpass=f=45,equalizer=f=105:t=q:w=1:g=4.5,equalizer=f=240:t=q:w=1.1:g=1.5,equalizer=f=2700:t=q:w=1.2:g=3,acompressor=threshold=0.12:ratio=3:attack=8:release=160:makeup=2,loudnorm=I=-14:TP=-1.2:LRA=7,afade=t=out:st=%.2f:d=0.5'%(len(y)/SR-.55),cik,'56k')
def anlatici(H=None):
    SID=int(os.environ.get('SID','9'));L={f'h{i+1}':y for i,y in enumerate(J['H'])};L.update(J['A']);os.makedirs(CK+'/a',exist_ok=True)
    for k,y in L.items():
        c=f'{CK}/a/{k}.mp3'
        if H and k not in H or not H and os.path.exists(c):continue
        S=re.findall(r'[^.!?]+[.!?]+',y);Z=[];o=1
        for i,s in enumerate(S):
            x,q,d=cumle(s.strip().replace('’',"'"),SID,float(os.environ.get('HIZ','.9')));o=min(o,q);Z+=[x,P((.62 if i<len(S)-1 else .02)*SR)]
            if q<.93:print('  ?',s,'|',d,round(q,2),flush=True)
        x=np.concatenate(Z);anlat_isle(x,c);print(k,round(o,2),round(len(x)/SR,1),flush=True)
# Köylüler: konuşmacı, hız, perde. Her söz dört kez okutulur, vurgusu en canlı olan ve doğru anlaşılan seçilir
KS={'e1':(7,1.02,1),'e2':(8,.98,.98),'e3':(5,1.02,1),'k1':(1,1.04,1),'k2':(2,1,.98)}
ETK={'cv_sak':'<sigh>','ol_k1_1':'','ol_k2_1':'','ol_21':'<sigh>','dn_k3':'<sigh>','cv_oy':'<sigh>','cv_bas':'<sigh>','v_y':'<breath>','v_ka':'<sigh>','bos1':'<sigh>','bos2':'<breath>','sif_1':'<breath>','gs_kap':'<breath>','sde1':'<laugh>','cde1':'<laugh>','del1':'<laugh>','v_de':'<laugh>'}
import parselmouth as pm
from parselmouth.praat import call
def canli(x):
    """vurgu: perdenin yarım ses cinsinden oynaklığı"""
    p=pm.Sound(x.astype(np.float64),SR).to_pitch(.005,60,420).selected_array['frequency'];p=p[p>0]
    if len(p)<12:return 0
    s=12*np.log2(p/np.median(p));s=s[np.abs(s)<10];return float(np.std(s))
def egim(x):
    p=pm.Sound(x.astype(np.float64),SR).to_pitch(.005,60,420).selected_array['frequency'];p=p[p>0]
    return 12*np.log2(np.median(p[-8:])/np.median(p)) if len(p)>20 else 0
def genislet(x,k):
    """perde iniş çıkışını büyütür, ortası yerinde kalır"""
    s=pm.Sound(x.astype(np.float64),SR);m=call(s,'To Manipulation',.01,60,420);t=call(m,'Extract pitch tier')
    if call(t,'Get number of points')<5:return x
    o=call(s.to_pitch(.01,60,420),'Get quantile',0,0,.5,'Hertz');call(t,'Formula',f'{o}*((self/{o})^{k})');call([m,t],'Replace pitch tier');y=call(m,'Get resynthesis (overlap-add)').values[0].astype(np.float32);return y
def boslukta_kes(x,bas,son,yon):
    """addan sonraki virgül duraklamasını bulur. yon -1: öncesi (ad), 1: sonrası (söz)"""
    w=int(.01*SR);e=np.sqrt(np.convolve(x**2,np.ones(w)/w,'same'))[::w];e=e/np.percentile(e,95);a=int(bas*SR/w);b=min(len(e)-4,int(son*SR/w));en=(0,0,0);i=a
    while i<b:
        if e[i]<.06:
            k=i
            while k<len(e) and e[k]<.06:k+=1
            if k-i>en[0]:en=(k-i,i,k)
            i=k
        else:i+=1
    if en[0]<4:return None
    return x[:int((en[1]+2)*w)] if yon<0 else x[max(0,int((en[2]-3)*w)):]
def duz(x):
    x=kirp(x,SR);f=np.abs(x)>.02;return x*(.16/np.sqrt((x[f]**2).mean()))
def koylu_isle(x,k,c,hz='48k'):
    n=int(.22*SR);g=np.random.default_rng(5);ir=g.normal(size=n)*np.exp(-np.arange(n)/SR*30);b,a=SG.butter(2,[250/(SR/2),4200/(SR/2)],'band');ir=SG.lfilter(b,a,ir);ir[:int(.006*SR)]=0;ir/=np.sqrt((ir**2).sum());y=np.concatenate([x,P(.16*SR)]);y=y+SG.fftconvolve(y,ir)[:len(y)].astype(np.float32)*.13
    pr='' if k==1 else f'asetrate={int(SR*k)},aresample={SR},atempo={1/k:.4f},'
    ff(y,pr+'highpass=f=75,equalizer=f=170:t=q:w=1:g=1.5,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=0.14:ratio=2.2:attack=6:release=120:makeup=1.7,alimiter=limit=0.88,afade=t=out:st=%.3f:d=0.05'%(len(y)/SR/k*k-.05),c,hz,32000)
TA={} # taşıyıcı adın o sesteki süresi
def soyle(y,s,h,son=0,etk=''):
    """son: addan sonra gelen söz; taşıyıcı cümlede okutulup addan sonrası alınır ki tonlama sürsün"""
    C=[]
    for i in range(3):
        hz=h*(1,1.05,.96,1.1)[i]
        if son and s not in TA:TA[s]=float(np.median([len(kirp(gen(t,'Selma Hala,',s,1,10)[0],SR))/SR for _ in range(3)]))
        x,_=gen(t,(f'{etk} ' if etk else '')+(f'Selma Hala, {y}' if son else y),s,hz,8)
        if not len(x) or np.abs(x).max()<.05:continue
        x=kirp(x,SR)
        if son:
            x=boslukta_kes(x,TA[s]/hz-.24,TA[s]/hz+.26,1)
            if x is None or len(x)<.35*SR or np.abs(x).max()<.05:continue
        x=duz(x);C.append((min(canli(x),4.6),x))
    en=(-1,None,'')
    for v,x in sorted(C,key=lambda q:-q[0])[:3]:
        if not son and len(y)>30 and 8<len(y)/(len(x)/SR)<21:en=(1,x,y,v);break # uzun sözler sağlam okunuyor, kısa ve şüpheliler dinlenir
        d=dinle(x);o=max(difflib.SequenceMatcher(None,q_,sade(y)).ratio() for q_ in(sade(d),sade(d)[:len(sade(y))+1])) # dinleyici kısa sözü bazen iki kez yazar
        if o>en[0]+.03:en=(o,x,d,v)
        if o>.93:break
    if en[1] is None:
        x,o,d=cumle(y,s,h,16);return x,o,d,canli(x)
    x=en[1];v=en[3]
    if en[0]<.9: # yanlış yerden kesilmiş olabilir: tek başına okut
        z,o,q=cumle(y,s,h,12)
        if z is not None and o>en[0]:x=duz(z);en=(o,x,q);v=canli(x)
    if v<2.7:x=genislet(x,min(1.35,2.9/max(v,1.6)))
    return x,en[0],en[2],v
def koylu(H=None):
    for v,(s,h,k) in KS.items():
        if H and v not in H:continue
        os.makedirs(f'{CK}/{v}',exist_ok=True);T_=[]
        for i,y in J['B'].items():
            c=f'{CK}/{v}/{i}.mp3'
            if os.path.exists(c):continue
            x,q,d,u=soyle(y,s,h,i.endswith('_1'),ETK.get(i,''));koylu_isle(x,k,c);T_.append(u)
            if q<.88:print('  ?',v,i,y,'|',d,round(q,2),flush=True)
        print(v,'bitti, oynaklık',round(float(np.mean(T_ or [0])),2),flush=True)
def adlar(H=None):
    """adlar virgülle biten tonda: söz arkadan gelir"""
    for v,(s,h,k) in {**KS,'a':(int(os.environ.get('SID','9')),.88,0)}.items():
        if H and v not in H:continue
        os.makedirs(f'{CK}/{v}/ad',exist_ok=True)
        for g,a in J['AD']:
            c=f'{CK}/{v}/ad/{g}.mp3'
            if os.path.exists(c):continue
            if v=='a':
                x,_,_=cumle(a+'.',s,h,16,0);anlat_isle(x,c);continue
            C=[]
            for y,m in((a+',',1),(a+'...',1.06),(a+',',.94),(a+'...',1)):
                x,_=gen(t,y,s,h*m,8)
                if not len(x) or np.abs(x).max()<.05:continue
                x=duz(x)
                if not .25<len(x)/SR<1.5:continue
                e=egim(x);C.append((abs(e-1.8)+max(0,1.3-canli(x)),x)) # sonu hafif yükselen: cümle sürecek
                if C[-1][0]<1.6:break
            if C:x=min(C,key=lambda q:q[0])[1]
            else:x,_,_=cumle(a+',',s,h,16,0)
            koylu_isle(x,k,c,'40k')
        print(v,'adlar bitti',flush=True)
if __name__=='__main__':{'anlatici':anlatici,'koylu':koylu,'ad':adlar}[sys.argv[1]](sys.argv[2:] or None)
