import sys,warnings,json,random,os;warnings.filterwarnings('ignore')
for f in('yuz','sac','ek'): exec(open(f'/home/claude/insan/is/{f}.py').read())
L=json.load(open('/home/claude/insan/is/kisiler.json')); U='expression/units/caucasian/'; MU=U+'mouth-'
SR=dict(siyah='#0D0A09',kahve='#4A2815',sari='#CE8440',kizil='#96350F',beyaz='#C6C2BC'); KR=dict(siyah='#120D0A',kahve='#3A2012',sari='#8E5A2A',kizil='#6E2A10',beyaz='#A49D95')
GR_=dict(kirmizi='#A81E22',mavi='#1F55A8',yesil='#1E7A42',sari='#E0A91C',beyaz='#E8E5DE',siyah='#17181B'); GZ=dict(kahve='#5E3110',mavi='#3F6FA0',yesil='#3F6B42'); GZ2=dict(kahve='#8A4E14',mavi='#7D93A0',yesil='#8C7A2C')
TEN=['#E6BFA4','#DDB095','#D9A888','#CF9C7A','#C48F6C','#B98866','#AE7C58','#E0B59B']
def yap(i):
    p=L[i]; r=random.Random(700+i*13); c=p['c']; u=r.uniform; k=dict(cins=c,tohum=100+i,ten=r.choice(TEN[:6] if p['r'] in('sari','kizil') else TEN[1:]),goz=GZ[p['goz']],goz2=GZ2[p['goz']],aci=r.choice([-1,1])*u(3,10),allik=u(.8,1.3))
    k['yas']=dict(genc=u(.46,.52),orta=u(.66,.73),yasli=u(.95,1.))[p['yas']]; k['kilo']=max(-.45,min(.75,r.gauss(.1,.3))); k['cizgi']=(-.10 if not c else 0)+(.07 if c and p['yas']=='orta' else .15 if c and p['yas']=='yasli' else 0)
    h={U+'eye-left-opened-up':.3,U+'eye-right-opened-up':.3,'eyes/*-eye-scale-incr':u(.1,.45),'forehead/forehead-scale-vert-decr':u(.45,.9)}
    if p['yas']=='yasli': h.update({U+'eye-left-opened-up':.6,U+'eye-right-opened-up':.6,'head/head-age-incr':.55})
    if p['yas']=='genc': h['head/head-age-decr']=.3
    if p['yas']=='orta': h['head/head-age-incr']=.25
    def R_(a,b): h[a]=b
    R_('head/head-'+r.choice(['rectangular','round','square','diamond','oval','invertedtriangular','triangular']),u(.3,.75) if c else u(.25,.55))
    for a,b,q in(('nose/nose-scale-vert-incr','nose/nose-scale-vert-decr',.5),('nose/nose-scale-horiz-incr','nose/nose-scale-horiz-decr',.55),('nose/nose-hump-incr','nose/nose-curve-concave',.5),('nose/nose-point-down','nose/nose-point-up',.45),('nose/nose-volume-incr','nose/nose-volume-decr',.45),('chin/chin-width-incr','chin/chin-width-decr',.5),('chin/chin-height-incr','chin/chin-height-decr',.45),('chin/chin-prominent-incr','chin/chin-prominent-decr',.35),('mouth/mouth-scale-horiz-incr','mouth/mouth-scale-horiz-decr',.3),('mouth/mouth-upperlip-volume-incr','mouth/mouth-upperlip-volume-decr',.4),('mouth/mouth-lowerlip-volume-incr','mouth/mouth-lowerlip-volume-decr',.35),('cheek/*-cheek-bones-incr','cheek/*-cheek-bones-decr',.5),('cheek/*-cheek-volume-incr','cheek/*-cheek-volume-decr',.45),('eyes/*-eye-corner2-up','eyes/*-eye-corner2-down',.45),('eyes/*-eye-trans-out','eyes/*-eye-trans-in',.3),('ears/*-ear-scale-incr','ears/*-ear-scale-decr',.5)):
        w=max(-1,min(1,r.gauss(0,.6)))*q; R_(a if w>0 else b,abs(w)*(1 if c else .75))
    if c: R_('nose/nose-scale-vert-incr',u(0,.45)); h.pop('nose/nose-scale-vert-decr',0)
    if p['ag']=='ciddi': h[MU+'corner-puller']=-.02; h['mouth/mouth-angles-down']=u(.12,.3)
    elif p['ag']=='gulen': h[MU+'corner-puller']=u(.72,.9); h[MU+'retraction']=.15; h['mouth/mouth-laugh-lines-in']=.3
    else: h.update({MU+'corner-puller':u(.9,1.),MU+'part-later':u(.55,.65),MU+'upward-retraction':u(.24,.3),MU+'retraction':.1}); k['dis']=1
    k['kirisik']=dict(genc=0,orta=.45,yasli=1.)[p['yas']]; k['hedef']=h; rj=p['rj']; k['dudak']='#B3121E' if rj else r.choice(['#B4645A','#A85A50','#BA7064']) if not c else '#A8685C'; k['ruj']=rj
    sr=SR[p['r']]; t=p['sac']; sp=p['sp']; S=dict(tip=t,renk=sr,degis=.13 if p['r']=='beyaz' else .24)
    if p['r']=='siyah': S['parlak']=.36
    if t=='yan': S.update(boy=u(.45,.6) if c else .62,yanboy=u(.10,.15) if c else .26,ayrik=r.choice([-1,1])*.34,hacim=.13 if c else .17)
    if t=='kisa': S.update(boy=u(.22,.36),yanboy=.07,hacim=.11)
    if t=='geri': S.update(boy=u(.42,.55),yanboy=.12,hacim=.11)
    if t=='kivkisa': S.update(boy=.42 if c else .62,yanboy=.16 if c else .42,hacim=.20 if c else .34,kiv=.045 if c else .05,sar=3.5 if c else 4.5,tutam=34,tguc=.8)
    if t=='sifir': S.update(boy=.035)
    if t=='uzun': S.update(ayrik=r.choice([-.16,0,.14]),uc=u(-1.95,-1.6) if not c else -1.35,hacim=.30,enaz=.13,kabar=.16)
    if t=='dalga': S.update(ayrik=r.choice([-.16,0,.14]),uc=u(-1.85,-1.5),hacim=.32,enaz=.12,kabar=.14,tutam=110,tguc=.65)
    if t=='kivuzun': S.update(ayrik=r.choice([-.1,.06]),uc=u(-1.4,-1.15),hacim=.42,kiv=.055,sar=6,tutam=46,tguc=.8,adet=36000)
    if p['kk']: S['kakul']=1
    if sp: S['hacim']=.16 if t in('uzun','dalga') else .07 if t in('yan','kisa','sifir') else .24; S['enaz']=.05
    k['sac']=S; k['sacgolge']=.35 if p['r'] in('beyaz','sari') or t=='sifir' else .7
    kr=KR[p['r']]; k['kas']=dict(renk=kr,kalin=u(.95,1.2) if c else u(.6,.8),adet=460 if c else 340,tel=1,kemer=0 if c else u(0,.025)); k['golge']=0
    if p['sk']=='biyik': k['sakal']=dict(tip='biyik',renk=sr,boy=.08,adet=3600,biyikboy=.085,kiv=.003); k['golge']=.12
    elif p['sk']=='sakal': k['sakal']=dict(tip='tam',renk=sr,boy=u(.08,.16),adet=19000,biyikboy=.085,kiv=.008); k['golge']=.35 if p['r']!='beyaz' else .1
    elif c and p['r'] in('siyah','kahve'): k['golge']=.10
    if p['gz']: k['gozluk']=dict(renk=r.choice(['#17130F','#2A1A10','#15233F','#15130F']),en=u(.222,.238),boy=u(.165,.18),us=r.choice([2.2,2.6,3.4]),kalin=.021)
    if sp: k['sapka']=dict(tip='bere' if sp=='bere' else 'fotr',renk=r.choice(['#7A1E2C','#1E3E66','#3C4A33','#4A3A2C']) if sp=='bere' else r.choice(['#4A3628','#2A2C31','#6B5A44']))
    if p['ku']: k['kupe']=dict(tip='halka',r=.16) if (not c and r.random()<.6) else dict(tip='inci',renk='#EFE9DD') if not c else dict(tip='top',renk='#D9A441')
    k['giysi']=dict(tip=r.choice(['gomlek','vyaka','bogazli','tisort'] if c else ['kazak','vyaka','tisort','kazak']),renk=GR_[p['gy']]); k['kad']=.10 if sp=='fotr' else .06 if t=='topuz' or sp else -.06; k['mercek']=112 if sp=='fotr' else 118 if t=='topuz' or sp else 124
    # Tek tek düzeltmeler: küçük boyda da net seçilsin
    if p['ad']=='Neşe': k['ten']=TEN[1]; k['kirisik']=1.15
    if p['ad'] in('Serkan','Doğan'): k['kupe']=dict(tip='halka',r=.13)
    if p['ad']=='Volkan': k['cizgi']=.04; S.update(tip='yan',boy=.55,yanboy=.15,ayrik=-.34,hacim=.13); k['sacgolge']=.8
    if p['ad']=='Levent': k['cizgi']=0; S.update(boy=.5,yanboy=.12,hacim=.14,adet=42000); k['sacgolge']=.7
    if p['ad']=='Osman': k['cizgi']=0; S.update(adet=42000); k['sacgolge']=.7
    return k
if __name__=='__main__':
    a,w,o,dz=sys.argv[1:5]; w,o=int(w),int(o); os.makedirs(dz,exist_ok=True); I=range(60) if a=='hepsi' else [int(x) for x in a.split(',')]
    for i in I:
        d=f'{dz}/{i:02d}.png'
        if a=='hepsi' and os.path.exists(d): continue
        try: ciz2(yap(i),d,w,w,o)
        except Exception as e: import traceback; print('HATA',i,L[i]['ad']); traceback.print_exc()
