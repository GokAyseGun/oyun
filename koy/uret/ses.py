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
KS={'e1':(7,.95,.93),'e2':(8,.95,.97),'k1':(1,.95,.94),'k2':(2,.95,.96)} # konuşmacı, hız, perde
def koylu_isle(x,k,c,hz='40k'):ff(np.concatenate([x,P(.12*SR)]),f'asetrate={int(SR*k)},aresample={SR},atempo={1/k:.4f},highpass=f=80,equalizer=f=180:t=q:w=1:g=2,aecho=0.9:0.4:38|61:0.14|0.09,acompressor=threshold=0.15:ratio=2.5:makeup=1.6,alimiter=limit=0.85',c,hz,24000)
def koylu(H=None):
    for v,(s,h,k) in KS.items():
        if H and v not in H:continue
        os.makedirs(f'{CK}/{v}',exist_ok=True)
        for i,y in J['B'].items():
            c=f'{CK}/{v}/{i}.mp3'
            if os.path.exists(c):continue
            x,q,d=cumle(y,s,h,18);koylu_isle(x,k,c)
            if q<.9:print('  ?',v,i,y,'|',d,round(q,2),flush=True)
        print(v,'bitti',flush=True)
def adlar(H=None):
    for v,(s,h,k) in {**KS,'a':(int(os.environ.get('SID','9')),.88,0)}.items():
        if H and v not in H:continue
        os.makedirs(f'{CK}/{v}/ad',exist_ok=True)
        for g,a in J['AD']:
            c=f'{CK}/{v}/ad/{g}.mp3'
            if os.path.exists(c):continue
            x,_,_=cumle(a+'.',s,h,16,0)
            if x is None:print('  yok',v,a,flush=True);continue
            anlat_isle(x,c) if v=='a' else koylu_isle(x,k,c,'32k')
        print(v,'adlar bitti',flush=True)
if __name__=='__main__':{'anlatici':anlatici,'koylu':koylu,'ad':adlar}[sys.argv[1]](sys.argv[2:] or None)
