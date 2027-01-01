# 60 kişinin özellikleri. Tohum sabit: aynı kişiler her seferinde aynı çıkar.
import random,json,itertools,sys
KAD='Elif Zeynep Nermin Aylin Selin Derya Sevgi Emine Fatma Hatice Gül Melek Nazlı Pınar Seda Tuğba Yasemin Leyla Meral Nurten Filiz Gizem Ebru Burcu Ceren Defne Hülya İpek Sibel Neşe'.split()
ERK='Kemal Hasan Murat Ahmet Mehmet Ali Mustafa Osman Yusuf İsmail Orhan Cem Can Burak Serkan Tolga Volkan Selim Tarık Ufuk Rıza Nuri Levent Kadir Hakan Ferit Engin Doğan Cevat Bülent'.split()
def dag(R,d,n):
    L=[a for a,c in d for _ in range(c)]; assert len(L)==n,(len(L),n); R.shuffle(L); return L
def uret(R):
    P=[]
    for c,AD in ((0,KAD),(1,ERK)):
        n=30; yas=dag(R,[('genc',12),('orta',10),('yasli',8)],n); ag=dag(R,[('ciddi',10),('gulen',10),('disli',10)],n)
        sac=dag(R,[('uzun',6),('dalga',6),('kivuzun',6),('topuz',6),('yan',3),('kivkisa',3)] if c==0 else [('yan',6),('kisa',5),('geri',4),('sifir',4),('kivkisa',4),('kel',5),('uzun',2)],n)
        goz=dag(R,[('kahve',14),('mavi',8),('yesil',8)],n); gy=dag(R,[(x,5) for x in ('kirmizi','mavi','yesil','sari','beyaz','siyah')],n)
        gz=dag(R,[(1,10),(0,20)],n); sp=dag(R,[('bere',3),('fotr',3),('',24)],n); ku=dag(R,[(1,13),(0,17)] if c==0 else [(1,2),(0,28)],n); sk=dag(R,[('sakal',10),('biyik',8),('',12)] if c else [('',30)],n); rj=dag(R,[(1,11),(0,19)] if c==0 else [(0,30)],n); kk=dag(R,[(1,9),(0,21)] if c==0 else [(0,30)],n)
        rk=dag(R,[('siyah',7),('kahve',7),('sari',6),('kizil',4),('beyaz',6)],n)
        for i in range(n): P.append(dict(ad=AD[i],c=c,yas=yas[i],ag=ag[i],sac=sac[i],r=rk[i],goz=goz[i],gy=gy[i],gz=gz[i],sp=sp[i],ku=ku[i],sk=sk[i],rj=rj[i],kk=kk[i]))
    return P
SORU={'yas':None,'ag':None,'r':None,'goz':None,'gy':None,'gz':None,'sp':None,'ku':None,'sk':None,'rj':None,'kk':None}
def tipi(p): return 'kel' if p['sac']=='kel' else 'topuz' if p['sac']=='topuz' else 'uzun' if p['sac'] in('uzun','dalga','kivuzun') else 'kisa'
def ceza(P):
    z=0
    for p in P:
        if p['r']=='beyaz' and p['yas']!='yasli': z+=5
        if p['yas']=='yasli' and p['r'] in('siyah','kizil'): z+=2
        if p['yas']=='yasli' and p['r']!='beyaz' and p['sac']!='kel': z+=1
        if p['sp'] and p['sac'] in('kel','topuz','kivkisa','geri'): z+=6
        if p['sp'] and p['kk']: z+=4
        if p['kk'] and p['sac'] not in('uzun','dalga'): z+=5
        if p['yas']=='yasli' and p['sac'] in('uzun','kivuzun'): z+=1
        if p['ku'] and p['sac'] in('uzun','dalga','kivuzun'): z+=3    # küpe saçın altında kalmasın
        if p['c'] and p['sac']=='uzun' and p['yas']=='yasli': z+=3
        if p['yas']=='genc' and p['sac']=='kel': z+=2
        if p['rj'] and p['yas']=='yasli': z+=.3
    k=[(p['yas'],p['ag'],p['r'] if p['sac']!='kel' else 'yok',p['goz'],p['gy'],p['gz'],p['sp'],p['ku'],p['sk'],tipi(p),p['rj'],p['kk'],'kiv' in p['sac'],p['c']) for p in P]
    for a,b in itertools.combinations(k,2):
        d=sum(x!=y for x,y in zip(a,b))
        if d<4: z+=(4-d)*.8
    return z
def sec():
    R=random.Random(20270101); P=uret(R); z=ceza(P); A=['yas','ag','sac','r','goz','gy','gz','sp','ku','sk','rj','kk']
    for t in range(14000):
        a=R.choice(A); c=R.randrange(2); i,j=R.sample(range(30),2); i+=30*c; j+=30*c; P[i][a],P[j][a]=P[j][a],P[i][a]; y=ceza(P)
        if y<=z or R.random()<2.718**((z-y)/max(.02,1.5*(1-t/9000))): z=y
        else: P[i][a],P[j][a]=P[j][a],P[i][a]
    return P,z
if __name__=='__main__':
    P,z=sec(); json.dump(P,open('/home/claude/insan/is/kisiler.json','w'),ensure_ascii=False,indent=0); print(z)
    for p in P: print(p['ad'],p['yas'],p['ag'],p['sac'],p['r'],p['goz'],p['gy'],*(a for a in('gz','sp','ku','sk','rj','kk') if p[a] and a not in('sp','sk')),p['sp'],p['sk'])
