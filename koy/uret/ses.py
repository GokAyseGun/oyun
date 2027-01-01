# Karanlık Köy anlatıcısı: kalın ses, hafif yankı. Her cümle dinlenip yazıya çevrilir, en doğru okunan seçilir
import sys,os,re,subprocess,difflib;sys.path.insert(0,'/home/claude/ses')
from tts import *
D={'giris':'Karanlık köye hoş geldiniz. Telefonunuza bakın, kim olduğunuzu öğrenin.',
'gece1':'Gece çöktü. Kapılarınızı kilitleyin.','gece2':'Ay bulutların ardına saklandı. Köy uykuya daldı.','gece3':'Köpekler sustu. Bir şey yaklaşıyor.','gece4':'Ocaklar söndü. Kimse dışarı çıkmasın.','dolunay':'Bu gece dolunay var. Ulumaları duyuyor musunuz?',
'sabah0':'Sabah oldu. Bu gece kimse ölmedi.','sabah1':'Sabah oldu. Köyde bir ölü var.','sabah2':'Sabah oldu. Bu gece köyden birden fazla can gitti.',
'konus':'Köy, çınarın altında toplandı. Konuşun.','oyla':'Oylama başladı. Köyden kim gidecek?','savun':'Köy seni suçluyor. Kendini savun.','karar':'Karar sizin. Suçlu mu, suçsuz mu?',
'surgun':'Karar verildi. Orman onu bekliyor.','beraat':'Köy onu bağışladı. Şimdilik.','muhur':'Muhtar, mührünü gösterdi.','kimse':'Bugün kimse sürülmedi.',
'koy':'Şafak söktü. Köy kurtuldu.','vampir':'Son ışık da söndü. Köy artık vampirlerin.','kurt':'Uluması dağları sardı. Kurt adam kazandı.','yok':'Köyde kimse kalmadı.','deli':'Köyün delisi güle güle gitti. İstediği de buydu.'}
sade=lambda s:re.sub(r'[^a-zçğıöşü ]','',s.replace('İ','i').replace('I','ı').lower()).strip()
r=asr();out='/home/claude/oyun/koy/ses';os.makedirs(out,exist_ok=True);P=lambda n:np.zeros(int(n),np.float32)
def f0(x,sr):
    F=[];n=int(.04*sr)
    for i in range(0,len(x)-n,n):
        w=x[i:i+n]
        if np.sqrt((w**2).mean())<.03:continue
        a=np.correlate(w-w.mean(),w-w.mean(),'full')[n-1:];lo,hi=int(sr/300),int(sr/60);k=lo+np.argmax(a[lo:hi])
        if a[k]>.5*a[0]:F.append(sr/k)
    return round(float(np.median(F))) if F else 0
t=sup()
if len(sys.argv)>1:
    for s in range(t.num_speakers):x,sr=gen(t,D['gece1'],s,.9);print(s,f0(x,sr),oku(r,np.concatenate([P(.3*sr),x,P(.5*sr)]),sr),flush=True)
    sys.exit()
SID=int(os.environ.get('SID','0'));PR=float(os.environ.get('PR','.9'))
for k,y in D.items():
    en=(-1,None,'',0)
    for sp in (.86,.92,.8,.98):
        for st in (20,30):
            x,sr=gen(t,y,SID,sp,st)
            if not len(x) or np.abs(x).max()<.05:continue
            x=kirp(x,sr);s=oku(r,np.concatenate([P(.3*sr),x,P(.6*sr)]),sr);o=difflib.SequenceMatcher(None,sade(s),sade(y)).ratio()
            if o>en[0]+.005:en=(o,x,s,sr)
            if o>.985:break
        if en[0]>.985:break
    o,x,s,sr=en;f=np.abs(x)>.02;x=np.tanh(x*(.17/np.sqrt((x[f]**2).mean())))*.9;sf.write('/tmp/ts_k.wav',np.concatenate([P(.05*sr),x,P(.9*sr)]),sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/ts_k.wav','-af',f'asetrate={int(sr*PR)},aresample=32000,atempo={1/PR*.96:.3f},bass=g=4:f=120,aecho=0.85:0.5:70|130|230:0.28|0.2|0.13,alimiter=limit=0.9','-ac','1','-b:a','64k',f'{out}/{k}.mp3'],check=True);print(k,round(o,3),s,round(len(x)/sr,1),flush=True)
