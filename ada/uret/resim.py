# Uzak Ada resimleri, karanlık orta çağ havası: python3 ada/uret/resim.py <arazi|parca|kart|kutu> <yazı.ttf> <çıktı klasörü> [örnek] [yalnız şunlar: 0,3,5]. Sonra birlestir.py atlasları kurar.
# Bakış 38 derece eğik ve paralel: ekranda yatay = x, dikey = y*cos(38). motor.js içindeki K ile aynı olmalı.
import sys,os,math,random
IS,FONT,CK=sys.argv[1],sys.argv[2],sys.argv[3];ORN=int(sys.argv[4]) if len(sys.argv)>4 else 48;YAL=[int(x) for x in sys.argv[5].split(',')] if len(sys.argv)>5 else None;os.makedirs(CK,exist_ok=True)
kp=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','ortak','uret','kapak3.py'),encoding='utf8').read();sys.argv=['x','ada',FONT]
exec(kp[:kp.index('def hundred():')].replace("os.path.abspath(__file__)","'/tmp/x'"))
pi=math.pi;W=math.sqrt(3);EG=math.radians(38);U=random.uniform
gz=lambda x,y,s=2.,z=0:noise.fractal(Vector((x*s,y*s,z)),1,2,5)
# --- malzemeler
TAS=lambda:mal(random.choice(['#6E675C','#7B7365','#5F5A52']),.95,.7,16);TASK=mal('#4B4740',.95,.8,12,'#3A3733');AHS=mal('#4A3220',.9,.7,16,'#35230F');AHA=mal('#7A5A38',.9,.5,18,'#62452A');SIV=mal('#C2AC82',.95,.4,14,'#A48D66');DEM=mal('#3A3D42',.45,.3,14,metal=.7);PIR=mal('#B8863A',.35,.3,20,metal=.85);KEM=mal('#D9C9A3',.8,.3,18,'#B7A47B');BOR=mal('#7A2226',.7,.3,16);KOR=mal('#FF9A3C',.6,isik=5);SAM=mal('#A8843F',.95,.6,24,'#876629')
def sahne(en,boy,px,py,kay=0,eg=EG,gun=3.7,ort=.8):
    dunya('#8FA0B8',ort);l=isik('SUN',(-4.5,2.2,5),gun,'#FFD3A0');l.data.angle=.1;isik('SUN',(4,-3,5),.55,'#8FA8D8')
    d=bpy.data.cameras.new('c');d.type='ORTHO';d.ortho_scale=max(en,boy);d.shift_y=kay/max(en,boy);o=bpy.data.objects.new('c',d);C.objects.link(o);o.location=(0,-10*math.sin(eg),10*math.cos(eg));o.rotation_euler=(eg,0,0);S.camera=o;cikti(px,py)
def cikti(px,py,say=1):
    S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.film_transparent=bool(say);S.render.resolution_x=px;S.render.resolution_y=py;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGBA' if say else 'RGB'
def temizle():
    for o in list(bpy.data.objects):
        if o.type in('MESH','FONT','CURVE') or o.name.startswith('kor'):bpy.data.objects.remove(o,do_unlink=True)
def ciz(ad):S.render.filepath=os.path.join(CK,ad+'.png');bpy.ops.render.render(write_still=True);temizle()
def kor(x,y,z,g=2.,h='#FF8A30'):
    d=bpy.data.lights.new('l','POINT');d.energy=g;d.color=lin(h)[:3];d.shadow_soft_size=.05;o=bpy.data.objects.new('kor',d);C.objects.link(o);o.location=(x,y,z)
# --- arazi
def zemin(ox,oy,m,f,n=34):
    v=[];F=[];h=.9;s=n*6
    for i in range(n+1):
        for j in range(s if i else 1):
            a=j/s*2*pi;k=math.cos(pi/6)/math.cos(a%(pi/3)-pi/6);rr=i/n*h*k;px,py=rr*math.cos(a+pi/2),rr*math.sin(a+pi/2);v.append((px,py,max(0,f(px,py,i/n))))
    idx=lambda i,j:0 if i==0 else 1+(i-1)*s+j%s
    for i in range(n):
        for j in range(s):F.append((0,idx(1,j),idx(1,j+1)) if i==0 else (idx(i,j),idx(i+1,j),idx(i+1,j+1),idx(i,j+1)))
    return ekle(v,F,m,(ox,oy,.1),0,1)
kenar=lambda t:min(1,(1-t)*5)
ic=lambda x,y,u=.7:max(abs(x*math.cos(a)+y*math.sin(a)) for a in(0,pi/3,2*pi/3))<u
def yerler(n,ara,dis=.38,u=.7):
    L=[]
    for _ in range(n):
        p=(U(-.85,.85),U(-.85,.85))
        if math.hypot(*p)>dis and ic(*p,u) and all(math.hypot(p[0]-o[0],p[1]-o[1])>ara for o in L):L.append(p)
    return L
def cam(x,y,s,z=.1):
    prizma(7,.03*s,.14*s,AHS,(x,y,z))
    for k in range(4):prizma(8,(.165-.035*k)*s,.17*s,mal(random.choice(['#24402C','#2E4B31','#1C3528','#34502F']),.95,.7,16),(x+U(-.008,.008),y,z+(.09+.1*k)*s),0,random.random(),.03*s*(3-k)/3)
def kuru(x,y,s,z=.1,a=None):
    a=random.random()*6 if a is None else a;prizma(7,.035*s,.34*s,AHS,(x,y,z),0,0,.018*s,0,(.08,0,0))
    for k in range(6):
        b=a+k*1.9;u=.5+.35*(k%2);prizma(5,.013*s,.2*s*(1-.08*k),AHS,(x,y,z+(.15+.035*k)*s),0,0,.004*s,0,(u*math.sin(b),u*math.cos(b),0))
def tas(x,y,q,z=.12,m=None):
    o=top(q,m or TAS(),(x,y,z),(1.2,1,.75),8);o.rotation_euler=(random.random()*3,random.random()*3,random.random()*3)
    for v in o.data.vertices:v.co*=U(.84,1.12)
    for p in o.data.polygons:p.use_smooth=False
def koyun(x,y,s=1):
    a=random.random()*6.28;m=mal('#CDBF9F',.95,1,26,'#AD9E7C');k=mal('#2A2220',.9);c,q=math.cos(a),math.sin(a);top(.088*s,m,(x,y,.24),(1.3,.95,.9),14).rotation_euler[2]=a;top(.044*s,k,(x+.125*s*c,y+.125*s*q,.265),n=10)
    for i in(-1,1):
        for u in(-1,1):prizma(6,.014,.1,k,(x+.06*u*c-.04*i*q,y+.06*u*q+.04*i*c,.12))
def cerceve(s):
    prizma(6,.985,.3,mal('#3E2E20',.9,.8,14,'#2C2016'),(0,0,-.23),.03,pi/6)
    for i in range(6):
        a=i*pi/3+pi/6;b=a+pi/3;x0,y0,x1,y1=.94*math.cos(a),.94*math.sin(a),.94*math.cos(b),.94*math.sin(b)
        for j in range(9):
            t=(j+.5)/9;kutu(.098,.075,.06,TAS(),(x0+(x1-x0)*t,y0+(y1-y0)*t,.085),.014,(U(-.05,.05),U(-.05,.05),math.atan2(y1-y0,x1-x0)+U(-.06,.06)))
def duvar(x,y,a,n,h=2,m=None):
    for j in range(h):
        for i in range(n-j*0):
            if j and random.random()<.25:continue
            t=(i-(n-1)/2)*.1+(j%2)*.05;kutu(.095,.07,.055,m or TAS(),(x+t*math.cos(a),y+t*math.sin(a),.155+j*.055),.012,(0,0,a+U(-.08,.08)))
def kulube(x,y,d,s=1,cati=None):
    P=[(-.1,0),(.1,0),(.1,.12),(0,.25),(-.1,.12)];v=[(u*s,-.12*s,w*s) for u,w in P]+[(u*s,.12*s,w*s) for u,w in P];ekle(v,[(0,1,2,3,4),(9,8,7,6,5)]+[(j,j+5,(j+1)%5+5,(j+1)%5) for j in range(5)],SIV,(x,y,.13),0,0,(0,0,d))
    for i in(-1,1):
        e=math.atan2(.13,.1);ekle([(0,-.15*s,0),(i*.155*s,-.15*s,-.2*s),(i*.155*s,.15*s,-.2*s),(0,.15*s,0),(0,-.15*s,.03*s),(i*.17*s,-.15*s,-.19*s),(i*.17*s,.15*s,-.19*s),(0,.15*s,.03*s)],[(0,1,2,3),(4,5,6,7),(0,1,5,4),(3,2,6,7),(1,2,6,5)],cati or SAM,(x,y,.13+.27*s),0,0,(0,0,d))
def orman(s):
    zemin(0,0,mal('#3B4128',.95,.8,9,'#272E1E'),lambda a,b,k:.05*kenar(k)+.02*gz(a,b,4)*kenar(k));L=yerler(520,.165)
    for i,(x,y) in enumerate(L):
        if y<0 and abs(x)<.36 and y>-.6:continue
        if i%9==4:kuru(x,y,U(.8,1.1))
        else:cam(x,y,U(.55,.75) if y<-.2 else U(.85,1.3))
    kulube(.02,-.58,.5,.62);kor(.0,-.72,.2,.5)
def dag(s):
    def f(a,b,k):
        d=math.hypot(a,b);return kenar(k)*(.05+(.68 if d>.33 else 0)*max(0,.33+abs(gz(a,b,2.3,s))*1.6)*min(1,max(0,(d-.3)*6))*(1-k)**.35*(.4 if b<-.1 and abs(a)<.55 else 1))
    o=zemin(0,0,mal('#5C5D61',.9,1,8,'#3D3F45'),f,46);o.data.materials.append(mal('#A9B0B8',.7,.5,10))
    for p in o.data.polygons:
        p.use_smooth=False
        if p.center[2]>.42 and p.normal[2]>.35:p.material_index=1
    # Maden ağzı
    prizma(12,.12,.1,mal('#0E0B09',1),(.0,-.5,.16),0,0,None,0,(pi/2,0,0));top(.18,TASK,(0,-.47,.14),(1.25,.8,1.1),9)
    prizma(16,.11,.06,mal('#0B0807',1),(0,-.62,.24),0,0,None,0,(pi/2,0,0))
    for x in(-.12,.12):kutu(.04,.045,.24,AHA,(x,-.68,.24),.006)
    kutu(.34,.05,.045,AHA,(0,-.685,.37),.006);top(.022,KOR,(.18,-.72,.3),n=8);kor(.14,-.78,.3,.9)
    for x,y in yerler(60,.2,.45,.72):
        if y<-.3:tas(x,y,U(.03,.06),.15)
def tepe(s):
    zemin(0,0,mal('#7A4630',.95,1,6,'#53301F'),lambda a,b,k:kenar(k)*(.05+.34*max(0,min(1,(math.hypot(a,b)-.3)*5))*max(0,.42+gz(a,b,1.8,s)*1.15)*(1-k)**.3*(.3 if b<-.1 and abs(a-.3)<.45 else 1)))
    # Tuğla ocağı
    x,y=.43,-.4;T=mal('#6B3222',.95,.8,20,'#8A4630');prizma(16,.17,.16,T,(x,y,.12),.01);top(.17,T,(x,y,.28),(1,1,.75),16);prizma(10,.05,.16,T,(x,y+.02,.36),.005);prizma(12,.07,.03,mal('#FF7A22',.7,isik=7),(x-.04,y-.158,.2),0,0,None,0,(pi/2,0,-.25));kor(x-.07,y-.28,.2,1.1)
    for i in range(4):
        for j in range(4-i):kutu(.11,.07,.055,mal(random.choice(['#8C4630','#77361F','#9A5238']),.9,.4,20),(-.5+j*.115+i*.057,-.34-.0*i,.17+i*.057),.006,(0,0,U(-.04,.04)))
def tarla(s):
    zemin(0,0,mal('#7C6030',.95,.7,16,'#5D4522'),lambda a,b,k:.05*kenar(k));m=[mal('#B08B3C',.9,.5,30,'#8E6C2B'),mal('#9C7831',.9,.5,30)]
    dy=(.5,.28) if s%2 else (-.5,.3)
    for i in range(-10,11):
        for j in range(-20,21):
            x,y=i*.078+U(-.01,.01),j*.042+U(-.01,.01)
            if math.hypot(x,y)>.37 and ic(x,y) and math.hypot(x-dy[0],y-dy[1])>.17 and not(y<-.36 and abs(x+.1)<.12):prizma(5,.019,U(.12,.2),random.choice(m),(x,y,.13),0,random.random(),.027,0,(U(-.2,.2),U(-.2,.2),0))
    x,y=dy # Yel değirmeni
    prizma(12,.13,.42,mal('#8A8172',.95,1,14,'#6A6256'),(x,y,.13),.008,0,.09);prizma(12,.115,.14,AHS,(x,y,.55),0,0,.01);kutu(.05,.02,.09,AHS,(x,y-.125,.2),0)
    for k in range(4):
        a=.45+k*pi/2;kutu(.03,.012,.33,AHA,(x+.16*math.sin(a),y-.14,.54+.16*math.cos(a)),0,(0,a,0));kutu(.085,.008,.22,KEM,(x+.2*math.sin(a)+.03*math.cos(a),y-.135,.54+.2*math.cos(a)-.03*math.sin(a)),0,(0,a,0))
    for x,y in((-.13,-.5),(-.02,-.58)):prizma(8,.055,.13,SAM,(x,y,.13),0,0,.03);prizma(8,.03,.06,SAM,(x,y,.26),0,0,.05)
def otlak(s):
    zemin(0,0,mal('#5E6B38',.95,.8,9,'#414D2A'),lambda a,b,k:kenar(k)*(.06+.07*max(0,gz(a,b,1.5,s))))
    duvar(-.3,.56,.3,6);duvar(.5,.33,-1.05,4)
    for x,h in((-.62,.28),(-.5,.36)) if s%2 else ((.53,.3),(.62,.22)):kutu(.085,.06,h,TASK,(x,.1+(h-.3),.12+h/2),.015,(U(-.1,.1),U(-.12,.12),.3))
    for x,y in yerler(300,.3,.42,.66)[:7]:
        if y<.35:koyun(x,y)
def corak(s):
    zemin(0,0,mal('#7D6F55',.95,1,7,'#574B39'),lambda a,b,k:kenar(k)*(.06+.07*max(0,gz(a,b,2.4,s))))
    # Yıkık kemer
    for i in(-1,1):
        for j in range(5 if i<0 else 4):kutu(.12,.11,.085,TAS(),(.16*i-.02,.52,.16+j*.083),.014,(0,0,U(-.1,.1)))
    for k in range(4):a=pi-.3-k*.42;kutu(.09,.1,.09,TAS(),(-.02+.18*math.cos(a),.52,.53+.16*math.sin(a)),.014,(0,pi/2-a,0))
    kuru(-.55,.05,1.5,.12,1.);kuru(.5,-.35,1.1,.12,3.)
    top(.055,KEM,(-.28,-.52,.17),(1,1.1,.95),14)
    for x in(-.02,.02):top(.014,mal('#15100C'),(-.28+x,-.572,.17),n=8)
    for a in(.4,1.5):prizma(6,.012,.17,KEM,(-.2,-.6+.05*a,.14),0,0,None,0,(pi/2,0,a))
    for x,y in yerler(80,.16,.42):
        if random.random()<.5:tas(x,y,U(.025,.06),.15)
def altin(s):
    zemin(0,0,mal('#3C3530',.95,1,7,'#26211E'),lambda a,b,k:kenar(k)*(.06+.22*min(1,max(0,(math.hypot(a,b)-.34)*6))*max(0,.3+gz(a,b,2.,s))*(1-k)**.3))
    A=mal('#E0A63A',.28,metal=.9)
    for x,y in yerler(1500,.06,.4,.68):
        if random.random()<.7:o=prizma(10,U(.03,.045),.014,A,(x,y,.2+U(0,.06)),.003);o.rotation_euler=(U(-.7,.7),U(-.7,.7),0)
    kutu(.24,.16,.12,AHS,(.02,-.55,.2),.01);prizma(14,.08,.24,AHS,(-.1,-.53,.27),.006,0,None,1,(0,pi/2,0))
    for x in(-.06,.1):kutu(.025,.175,.14,PIR,(x,-.55,.2),.004)
    for x,y,h in((-.45,-.3,'#8A2330'),(.5,-.2,'#2F5D74'),(.3,.55,'#5B7A3A'),(-.5,.3,'#7A3E78')):o=top(.06,mal(h,.15,coat=1),(x,y,.27),(1,1,1.1),6);[setattr(p,'use_smooth',False) for p in o.data.polygons]
    kor(0,-.3,.8,3,'#FFC060')
def sis(s):
    m=mal('#59616B',1,.6,4,'#474E58');m2=mal('#6B737C',1,.5,5)
    for x,y in yerler(900,.11,0,.74):top(U(.12,.2),random.choice([m,m2]),(x,y,.06+random.random()*.08),(1.3,1,.55),12)
def deniz(s):
    o=ekle([(.995*math.cos(pi/6+i*pi/3),.995*math.sin(pi/6+i*pi/3),-.2) for i in range(6)],[tuple(range(6))],mal('#15404A',.35,.8,3.2,'#1F5560'));random.seed(4)
    for _ in range(7):
        x,y=U(-.5,.5),U(-.55,.55)
        for k in range(5):t=(k-2)*.05;kutu(.055,.012,.004,mal('#4F8288',.8),(x+t,y-.9*t*t*8,-.195),0,(0,0,-t*12))
# --- oyuncu taşları
RK=['#8C3B40','#4A6686','#CDBF9B','#B88544','#6E7F48','#7F6087']
RO=[mal(h,.75,.5,22) for h in RK]
def catili(m,x,y,z,a,b,h,c,d,bina=SIV,kir=1):
    # Ahşap karkaslı ev: gövde, direkler, oyuncu renginde çatı
    P=[(-a/2,0),(a/2,0),(a/2,h),(0,h+c),(-a/2,h)];v=[(u,-b/2,w) for u,w in P]+[(u,b/2,w) for u,w in P];ekle(v,[(0,1,2,3,4),(9,8,7,6,5)]+[(j,j+5,(j+1)%5+5,(j+1)%5) for j in range(5)],bina,(x,y,z),0,0,(0,0,d));cs,sn=math.cos(d),math.sin(d);T=lambda u,w:(x+u*cs-w*sn,y+u*sn+w*cs)
    if kir:
        for u,w in((-a/2,-b/2),(a/2,-b/2),(a/2,b/2),(0,-b/2)):kutu(.03,.03,h+(c*.9 if u==0 else 0),AHS,(*T(u,w),z+(h+(c*.9 if u==0 else 0))/2),0,(0,0,d))
        for w in(0,1):kutu(a if not w else .02,.02 if not w else b,.028,AHS,(*(T(0,-b/2) if not w else T(a/2,0)),z+h),0,(0,0,d))
        kutu(.055,.02,.07,KOR,(*T(-a/4,-b/2-.002),z+h*.55),0,(0,0,d))
    ta=.06;e=c/(a/2)
    for i in(-1,1):
        X=i*(a/2+ta);Z=h+c-(a/2+ta)*e;ekle([(0,-b/2-.05,h+c),(X,-b/2-.05,Z),(X,b/2+.05,Z),(0,b/2+.05,h+c),(0,-b/2-.05,h+c+.05),(X,-b/2-.05,Z+.045),(X,b/2+.05,Z+.045),(0,b/2+.05,h+c+.05)],[(0,1,2,3),(4,5,6,7),(0,1,5,4),(3,2,6,7),(1,2,6,5)],m,(x,y,z),0,0,(0,0,d))
def kule(m,x,y,q,h,s=.24):
    prizma(14,q,h,mal('#8A8172',.95,1,14,'#6A6256'),(x,y,0),0,0,q*.94);prizma(14,q*1.16,.05,TASK,(x,y,h-.02),.005)
    for k in range(7):a=k/7*2*pi;kutu(.045,.05,.05,TASK,(x+q*1.06*math.cos(a),y+q*1.06*math.sin(a),h+.05),.004,(0,0,a))
    prizma(14,q*1.1,s,m,(x,y,h+.03),0,0,.008);kutu(.035,.02,.08,mal('#FFB050',.6,isik=3),(x-q*.25,y-q*.95,h*.62),0,(0,0,-.25))
def yelkenli(m,yon,g=None,yel=None):
    g=g or AHS;n=9;v=[];F=[];L=.37
    for i in range(n):
        t=i/(n-1)*2-1;w=.115*(1-abs(t)**2.6)+.004;h=.14+.09*t*t;v+=[(t*L,-w,h),(t*L*.82,-w*.5,0),(t*L*.82,w*.5,0),(t*L,w,h)]
    for i in range(n-1):a=i*4;b=a+4;F+=[(a,b,b+1,a+1),(a+1,b+1,b+2,a+2),(a+2,b+2,b+3,a+3),(a+3,b+3,b,a)]
    ekle(v,F,g,(0,0,.01),0,0,(0,0,yon));c,s=math.cos(yon),math.sin(yon);kutu(.12,.16,.1,g,(-.29*c,-.29*s,.24),.008,(0,0,yon));prizma(8,.018,.62,AHS,(.02*c,.02*s,.08))
    k=9;v=[];F=[];don=yon+(.75 if abs(yon)<1 else .0)*(-1 if yon>0 else 1)+(0 if abs(yon)<1 else pi/2-.0)
    don=0 if abs(yon)>1 else(yon+pi/2+(.95 if yon<0 else -.95)*-1)
    a0=don
    for i in range(k):
        for j in range(k):u=i/(k-1)-.5;q=j/(k-1);b=.09*math.cos(u*3)*math.sin(q*3.1);X,Y=u*.44*(1-.12*q),-b;v.append((.02*c+X*math.cos(a0)-Y*math.sin(a0),.02*s+X*math.sin(a0)+Y*math.cos(a0),.25+q*.36))
    for i in range(k-1):
        for j in range(k-1):F.append((i*k+j,(i+1)*k+j,(i+1)*k+j+1,i*k+j+1))
    o=ekle(v,F,yel or m,(0,0,0),0,1);kutu(.46,.025,.025,AHS,(.02*c,.02*s,.62),0,(0,0,a0))
    if not yel:
        o.data.materials.append(KEM)
        for q in o.data.polygons:
            if q.index//(k-1) in(3,4):q.material_index=1
def parca(i):
    yon=[pi/2,pi/6,-pi/6]
    if i<6:
        m=RO[i]
        for j in range(8):
            random.seed(j+3)
            if j==0:prizma(4,.2,.05,TASK,(0,0,0),.01,pi/4+.35);catili(m,0,0,.04,.26,.3,.17,.2,.35)
            elif j==1:
                kule(m,-.17,.06,.125,.42,.27);kutu(.34,.2,.2,mal('#7B7365',.95,1,14,'#5F5A52'),(.1,.05,.1),.008,(0,0,.1))
                for k in range(5):kutu(.045,.05,.05,TASK,(-.03+k*.072,-.045+k*.007,.22),.004)
                kule(m,.27,-.02,.088,.24,.2);catili(m,.05,.1,.16,.2,.22,.1,.14,.3,SIV,0);kutu(.075,.02,.11,AHS,(.07,-.058,.06),0,(0,0,.1));prizma(5,.008,.18,AHS,(-.17,.06,.7));kutu(.1,.008,.06,m,(-.115,.06,.845))
            elif j<5:
                a=yon[j-2];c,s=math.cos(a),math.sin(a);kutu(.78,.2,.05,mal('#2A211A',.95,.6,18),(0,0,.025),.02,(0,0,a))
                for p in range(7):
                    for r in(-1,1):
                        u=(p-3)*.107+(.02 if r>0 else -.02);w=r*.043;h=RK[i];kutu(.098,.08,.07,m,(u*c-w*s,u*s+w*c,.065+U(0,.012)),.018,(0,0,a+U(-.07,.07)))
            else:yelkenli(m,yon[j-5])
            ciz(f'p{i}{j}')
    else:
        # Haydut: kukuletalı gölge, köz gözler, hançer
        prizma(28,.19,.045,mal('#B59A62',.6,.4,18,metal=.5),(0,0,0),.012);K=mal('#2B2426',.95,.6,12,'#1C1719');prizma(18,.165,.36,K,(0,0,.04),0,0,.085,1);top(.1,K,(0,.01,.4),(1,1,.75),18);top(.1,K,(0,.01,.48),(1,1.05,1.15),18);prizma(10,.05,.1,K,(0,.06,.55),0,0,.004,0,(-.7,0,0));top(.072,mal('#050404',1),(0,-.045,.475),(1,.85,1.1),14)
        for x in(-.028,.028):top(.0145,mal('#FF7A2A',.5,isik=14),(x,-.105,.485),n=8)
        kutu(.2,.16,.035,BOR,(0,0,.37),.012);prizma(4,.02,.2,mal('#C7CDD4',.3,metal=.8),(.17,-.1,.2),0,0,.002,0,(.5,.35,0));kutu(.08,.02,.02,PIR,(.17,-.1,.2),0,(.5,.35,0));kutu(.05,.03,.2,K,(.11,-.05,.25),.01,(.3,-.5,0));ciz('p60')
        yelkenli(None,-pi/6,mal('#1E1A19',.9,.5,14),mal('#3A1B1D',.95,.6,14,'#241112'));ciz('p61')
# --- kaynak, kart ve ödül simgeleri
def kart(i):
    random.seed(i+5);KB=mal('#5E4229',.95,1,14,'#3E2A18');AH=mal('#C29C63',.85,.5,20,'#9C7743')
    if i==0:
        for x,z in((-.2,.1),(.02,.1),(.24,.1),(-.09,.29),(.13,.29),(.02,.48)):prizma(14,.105,1.0,KB,(x,-.45,z+.005),.01,0,None,1,(-pi/2,0,0));prizma(14,.083,.02,AH,(x,-.455,z+.005),0,0,None,0,(-pi/2,0,0));prizma(14,.04,.024,AHA,(x,-.456,z+.005),0,0,None,0,(-pi/2,0,0))
        kutu(.05,.05,.7,AHA,(.42,-.35,.35),.01,(0,-.35,0));kutu(.2,.045,.13,DEM,(.36,-.36,.66),.01,(0,-.35,0))
    if i==1:
        for z,n,o in((0,3,0),(1,2,.16),(2,1,.32)):
            for k in range(n):kutu(.31,.6,.17,mal(random.choice(['#8F4A32','#7D3A26','#9B5840']),.95,.9,14,'#6B3020'),(-.33+o+k*.325,0,.09+z*.178),.025,(0,0,U(-.05,.05)))
    if i==2:
        m=mal('#D6C9A8',.98,1,22,'#B3A480');top(.33,m,(0,0,.42),(1.3,.95,.9))
        for _ in range(60):a=random.random()*6.28;b=U(-.5,1.4);top(.1,m,(.42*math.cos(a)*math.cos(b),.3*math.sin(a)*math.cos(b),.42+.29*math.sin(b)),n=10)
        k=mal('#2C2422',.9);top(.14,k,(.44,-.1,.53),(1.15,.85,.95))
        for u in(-1,1):
            for q in range(18):a=q*.3;top(.05-.0021*q,KEM,(.38+.092*math.cos(a+1.3),-.1+u*(.13+.004*q),.57+.092*math.sin(a+1.3)),n=10)
        for x in(-.25,.25):
            for y in(-.13,.13):prizma(10,.04,.25,k,(x,y,0))
    if i==3:
        m=mal('#B98F3D',.9,.5,20,'#946D2A')
        for _ in range(110):
            a=random.random()*6.28;q=random.random()**.5;x,y=.13*q*math.cos(a),.13*q*math.sin(a);prizma(5,.011,.55,SAM,(x,y,.02),0,0,.009,0,(-y*2.2,x*2.2,0));o=top(.034,m,(x+x*1.21,y+y*1.21,.63),(1,1,2.9),8);o.rotation_euler=(-y*2.2,x*2.2,0)
        prizma(24,.155,.07,mal('#5B3A22',.95,1,30),(0,0,.24),.02,0,None,1)
    if i==4:
        m=mal('#4C5058',.55,1,6,'#33363D',metal=.25)
        for x,y,z,q in((-.24,.05,.2,.27),(.2,.05,.2,.25),(0,.12,.45,.24)):
            o=top(q,m,(x,y,z),(1.1,1,.9),9);o.rotation_euler=(random.random()*3,random.random()*3,random.random()*3)
            for v in o.data.vertices:v.co*=U(.82,1.14)
            for p in o.data.polygons:p.use_smooth=False
        for x,y,z,d in((-.16,-.3,.06,.2),(.17,-.3,.06,-.15),(.0,-.28,.17,.05)):ekle([(-.15,-.06,0),(.15,-.06,0),(.15,.06,0),(-.15,.06,0),(-.12,-.035,.1),(.12,-.035,.1),(.12,.035,.1),(-.12,.035,.1)],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],mal('#9AA3AE',.3,.3,18,metal=.8),(x,y,z-.06),.01,0,(0,0,d))
    CE=mal('#AEB4BC',.3,.3,16,metal=.85)
    if i==5:
        E=(math.radians(62),0,0);prizma(32,.36,.07,DEM,(0,0,.5),.02,0,None,0,E);prizma(32,.325,.08,BOR,(0,0,.5),.01,0,None,0,E)
        for k in(-1,0,1):kutu(.012,.56 if not k else .5,.004,mal('#3A1012'),(k*.13,-.075,.5),0,E)
        top(.1,PIR,(0,-.08,.54),(1,1,1),20);kutu(.6,.03,.06,DEM,(0,-.066,.535),.004,E)
        for k in range(10):a=k/10*2*pi;top(.018,PIR,(.342*math.cos(a),-.075+.342*math.sin(a)*.47,.535+.342*math.sin(a)*.88),n=8)
        for s in(-1,1):kutu(.07,.03,1.2,CE,(s*.02,.16,.5),.01,(0,s*.72,0));kutu(.28,.05,.06,PIR,(-s*.28,.16,.24),.015,(0,s*.72,0))
    if i==6:
        for p in range(8):
            for r in range(3):x=-.46+p*.13;kutu(.12,.12,.08,TAS(),(x,-.2+r*.125+.1*math.sin(p*.7),.04+U(0,.015)),.025,(0,0,U(-.15,.15)))
        kutu(.07,.07,.85,AHS,(.1,.22,.42),.012);kutu(.44,.05,.15,AHA,(.24,.19,.72),.012,(0,-.06,0));kutu(.36,.05,.13,AHA,(-.06,.19,.53),.012,(0,.08,0))
        kutu(.045,.045,.62,AHA,(-.36,-.05,.36),.008,(0,.3,0));kutu(.17,.03,.2,DEM,(-.46,-.06,.1),.02,(0,.3,0))
    if i==7:
        m=mal('#6E4E2C',.95,1,18,'#4B3219');prizma(20,.3,.28,m,(0,0,0),.02,0,.38);prizma(20,.385,.04,m,(0,0,.25),.01)
        for x,y,z,q,h in((-.17,-.05,.35,.12,'#8A2E2A'),(.15,-.13,.35,.12,'#8C6A2A'),(-.03,-.19,.35,.11,'#66702F'),(.2,.08,.36,.12,'#8A2E2A')):top(q,mal(h,.75,.3,12),(x,y,z))
        o=top(.19,mal('#9A6A34',.9,.6,10,'#754A20'),(-.02,.06,.46),(1.5,.8,.75));o.rotation_euler[2]=.4
        prizma(12,.07,.2,mal('#2F3B2A',.3,coat=.6),(.05,.16,.5),0,0,.05,1);prizma(12,.025,.14,mal('#2F3B2A',.3,coat=.6),(.05,.16,.68),0,0,None,1)
    if i==8:
        kutu(.66,.42,.28,KB,(0,0,.15),.02);prizma(20,.21,.66,KB,(-.33,0,.29),.01,0,None,1,(0,pi/2,0))
        for x in(-.27,0,.27):kutu(.06,.44,.3,DEM,(x,0,.15),.01);prizma(20,.218,.06,DEM,(x-.03,0,.29),.004,0,None,1,(0,pi/2,0))
        kutu(.13,.05,.15,PIR,(0,-.22,.28),.02);kutu(.03,.06,.05,mal('#120C08'),(0,-.225,.28),0)
        for x,y in((-.42,-.3),(.38,-.32),(.1,-.38),(-.12,-.42),(.28,-.42),(-.3,-.4)):prizma(18,.07,.025,PIR,(x,y,.01),.006)
    if i==9:
        G=mal('#8D8576',.95,.9,12,'#6C6558');catili(mal('#3B3A42',.8,.6,20),.12,.02,0,.38,.5,.3,.24,.3,G,0)
        for x in(-.24,):
            kutu(.23,.23,.72,G,(x,-.1,.36),.01,(0,0,.3));prizma(4,.19,.42,mal('#3B3A42',.8,.6,20),(x,-.1,.72),0,pi/4+.3,.004);top(.022,PIR,(x,-.1,1.15),n=10)
            kutu(.07,.02,.17,KOR,(x+.035,-.222,.5),.0,(0,0,.3))
        prizma(16,.07,.02,KOR,(.22,-.215,.34),0,0,None,0,(pi/2,0,.3));kutu(.11,.02,.16,AHS,(.21,-.225,.09),0,(0,0,.3))
    if i==10:
        for p in range(22):
            t=p/21;x=-.48+t*.95;y=-.32+t*.66+.2*math.sin(t*6.6)
            for r in(-1,0,1):kutu(.1,.1,.07,TAS(),(x+r*.035,y+r*-.095,.04+U(0,.015)),.022,(0,0,U(-.3,.3)))
        kutu(.055,.055,.7,AHS,(.02,.3,.35),.01);kutu(.38,.045,.13,AHA,(.1,.27,.62),.012,(0,-.08,0));kutu(.3,.045,.11,AHA,(-.06,.27,.46),.012,(0,.1,0))
    if i==11:
        for j,x in enumerate((-.3,.3,0)):
            q=1 if j==2 else .84;y=-.14 if j==2 else .12;M=BOR if j==2 else mal('#2F2A2C',.9);prizma(16,.2*q,.36*q,M,(x,y,0),.015,0,.13*q,1);prizma(16,.115*q,.2*q,CE,(x,y,.42*q),.02,0,.125*q,1);kutu(.16*q,.03,.022,mal('#0C0A0A'),(x,y-.115*q,.55*q),0);kutu(.02,.03,.16*q,PIR,(x,y-.122*q,.51*q),0);kutu(.1*q,.02,.1*q,PIR,(x,y-.187*q,.2*q),.006,(-.2,pi/4,0))
            kutu(.022,.022,1.0*q,AHA,(x+.23*q,y-.05,.5*q),.004);prizma(4,.045,.16,CE,(x+.23*q,y-.05,1.0*q),0,0,.002);kutu(.13*q,.01,.1*q,BOR,(x+.3*q,y-.05,.88*q))
    if i==12:
        m=mal('#4B4A4C',.6,.8,14,'#6B4630',metal=.45);kutu(.08,.08,.62,m,(0,0,.4),.02);kutu(.36,.07,.07,AHA,(0,0,.62),.02)
        for k in range(13):a=pi*1.08+k/12*pi*.84;kutu(.1,.08,.08,m,(.3*math.cos(a),0,.34+.27*math.sin(a)),.015,(0,-a-pi/2,0))
        for s in(-1,1):prizma(3,.09,.05,m,(s*.3,.02,.3),.005,pi/2,None,0,(pi/2,0,0))
        for k in range(14):a=k/14*6.28;kutu(.055,.05,.04,m,(.09*math.cos(a),0,.79+.09*math.sin(a)),.01,(0,-a-pi/2,0))
        for k in range(30):t=k/29;top(.026,SAM,(.02+.17*math.sin(t*9),-.07,.75-.62*t),n=8)
AR=[('orman',1),('orman',9),('tepe',2),('tepe',7),('otlak',3),('otlak',8),('tarla',4),('tarla',5),('dag',0),('dag',6),('corak',3),('altin',4),('sis',5),('deniz',6)]
def altigen(t,s):
    random.seed(s*7+1)
    if t!='deniz':cerceve(s)
    globals()[t](s)
if IS=='arazi':
    sahne(2.0,2.4,400,480,.2)
    for n,(t,s) in enumerate(AR):
        if YAL and n not in YAL:continue
        altigen(t,s);ciz(f'a{n:02d}')
if IS=='parca':
    sahne(1.0,1.0,224,224,.18,gun=3.3,ort=.75)
    for i in range(7):
        if not YAL or i in YAL:parca(i)
if IS=='kart':
    sahne(1.3,1.3,256,256,.34,math.radians(62),3.0,.8)
    for i in range(13):
        if not YAL or i in YAL:kart(i);ciz(f'k{i:02d}')
if IS=='kutu':
    # Kutu resmi: mum ışığında ada
    def tasi(f,x,y,z=0,o=1,d=0):
        e=set(bpy.data.objects);f()
        for q in set(bpy.data.objects)-e:
            q.location=(x+o*(q.location.x*math.cos(d)-q.location.y*math.sin(d)),y+o*(q.location.x*math.sin(d)+q.location.y*math.cos(d)),z+o*q.location.z);q.scale*=o
            if d:q.rotation_mode='XYZ';q.matrix_world=mathutils.Matrix.Translation(q.location)@mathutils.Matrix.Rotation(d,4,'Z')@q.rotation_euler.to_matrix().to_4x4()@mathutils.Matrix.Diagonal((*q.scale,1))
    import mathutils
    HX=lambda q,r:((q+r/2)*W,-r*1.5);KS=lambda q,r,i:(HX(q,r)[0]+math.cos(pi/6+i*pi/3),HX(q,r)[1]+math.sin(pi/6+i*pi/3))
    dunya('#5A6C88',.34);l=isik('SUN',(-5,3,4.2),3.,'#FFC890');l.data.angle=.08;isik('AREA',(3.5,-4.5,3.2),150,'#FF9A48',1.2,(0,0,0))
    ekle([(-30,-30,-.2),(30,-30,-.2),(30,30,-.2),(-30,30,-.2)],[(0,1,2,3)],mal('#0F3038',.25,.6,2.2,'#1B4A53'))
    H={(0,0):('tarla',5,8),(1,0):('orman',1,5),(-1,0):('dag',0,6),(0,-1):('otlak',8,10),(1,-1):('tepe',2,9),(0,1):('tepe',7,4),(-1,1):('orman',9,11),(2,-1):('tarla',4,3),(1,1):('otlak',3,2),(-2,1):('otlak',8,9),(0,-2):('orman',1,3),(1,-2):('dag',6,8),(2,-2):('otlak',3,11),(-1,-1):('tarla',5,5),(-2,0):('tepe',2,12),(-1,2):('dag',0,10),(0,2):('corak',3,0),(2,0):('dag',6,6)}
    for (q,r),(t,sd,n) in H.items():
        x,y=HX(q,r);tasi(lambda:altigen(t,sd),x,y)
        if n:
            kz=n in(6,8);prizma(40,.3,.06,BOR if kz else KEM,(x,y,.2),.02);yazi(str(n),.42,mal('#F0DDB0' if kz else '#1E1610',.6),(x,y,.266))
    YN=[2*pi/3,pi,-2*pi/3,-pi/3,0,pi/3]
    def yol(q,r,i,c):
        a,b=KS(q,r,i),KS(q,r,(i+1)%6);d=math.atan2(b[1]-a[1],b[0]-a[0])
        def f():
            kutu(.78,.2,.05,mal('#2A211A',.95,.6,18),(0,0,.025),.02)
            for p in range(7):
                for w in(-1,1):kutu(.098,.08,.07,RO[c],((p-3)*.107+.02*w,w*.043,.07),.018)
        tasi(f,(a[0]+b[0])/2,(a[1]+b[1])/2,.1,1,d)
    def ev(q,r,i,c,kale=0):
        x,y=KS(q,r,i)
        def f():
            m=RO[c]
            if kale:
                kule(m,-.17,.06,.125,.42,.27);kutu(.34,.2,.2,mal('#7B7365',.95,1,14,'#5F5A52'),(.1,.05,.1),.008);kule(m,.27,-.02,.088,.24,.2);catili(m,.05,.1,.16,.2,.22,.1,.14,.3,SIV,0);prizma(5,.008,.18,AHS,(-.17,.06,.7));kutu(.1,.008,.06,m,(-.115,.06,.845))
            else:prizma(4,.2,.05,TASK,(0,0,0),.01,pi/4+.35);catili(m,0,0,.04,.26,.3,.17,.2,.35)
        tasi(f,x,y,.1,1.35);kor(x-.1,y-.5,.4,.9)
    ev(0,0,1,1);yol(0,0,0,1);yol(0,0,1,1);ev(0,0,3,0,1);yol(0,0,2,0);yol(0,0,3,0);ev(0,0,5,0);yol(0,0,5,0);yol(0,0,4,0);ev(-1,1,4,3);yol(-1,1,3,3);yol(1,0,4,1)
    x,y=KS(1,-1,5);tasi(lambda:None,x,y)
    kamera((-1.3,-6.6,7.6),(0,-.15,0),62,-.14);cikti(900,780,0);S.render.filepath=os.path.join(CK,'kutu.png');bpy.ops.render.render(write_still=True)
    from PIL import Image;Image.open(S.render.filepath).convert('RGB').save(os.path.join(os.path.dirname(os.path.abspath(__file__)) if os.path.exists(os.path.abspath(__file__)) else '.','..','kutu.webp'),quality=86,method=6)
