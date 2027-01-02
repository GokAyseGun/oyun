# İzbe Köy rol resimleri: her rol masaya konmuş bir eşya. python3 koy/uret/rol.py <çıktı klasörü> [örnek] [boy] [rol sıraları]
import sys,os,math,random
CK=sys.argv[1];ORN=int(sys.argv[2]) if len(sys.argv)>2 else 40;BOY=int(sys.argv[3]) if len(sys.argv)>3 else 360;SEC=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else range(17);os.makedirs(CK,exist_ok=True)
KAY=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','ortak','uret','kapak3.py'),encoding='utf8').read();KAY=KAY[:KAY.index('def hundred():')].replace("os.path.abspath(__file__)","'/tmp/x'");sys.argv=['x','koy','/tmp/kp/gg.ttf']
def torna(prof,m,yer=(0,0,0),n=48,don=(0,0,0),yum=1):
    v=[];F=[];k=len(prof)
    for i in range(n):
        a=i*2*math.pi/n
        for r,z in prof:v.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(n):
        for j in range(k-1):a,b=i*k+j,((i+1)%n)*k+j;F.append((a,b,b+1,a+1))
    return ekle(v,F,m,yer,0,yum,don)
def boru(P,r,m,kapali=0,yer=(0,0,0),uc=None):
    d=bpy.data.curves.new('c','CURVE');d.dimensions='3D';d.bevel_depth=r;d.bevel_resolution=5;d.use_fill_caps=True;s=d.splines.new('NURBS');s.points.add(len(P)-1);s.use_endpoint_u=not kapali;s.use_cyclic_u=bool(kapali);s.order_u=4
    for i,(p,q) in enumerate(zip(s.points,P)):p.co=(*q,1);p.radius=uc(i/(len(P)-1)) if uc else 1
    o=bpy.data.objects.new('c',d);C.objects.link(o);o.location=yer;d.materials.append(m);return o
def halka(R,r,m,yer,don=(0,0,0),ol=(1,1,1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R,minor_radius=r,location=yer,rotation=don,major_segments=48,minor_segments=14);o=bpy.context.object;o.scale=ol;o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def sahne():
    global PIR,DEM,AHS,KAN,KMK,BEZ
    PIR=mal('#B98A3E',.28,.15,18,'#7C5622',metal=1);DEM=mal('#54565A',.38,.35,14,'#33302E',metal=1);AHS=mal('#4A2F1C',.7,.5,8,'#2C1B10');KAN=mal('#6E0B0B',.12,coat=.6);KMK=mal('#DCCFAE',.45,.25,9,'#B39F78');BEZ=mal('#5A1517',.95,.9,30,'#3C0D10')
    for i in range(14):kutu(1.0,26,.14,mal(random.choice(['#3A2617','#342214','#40291A']),.75,.7,5,'#22150C'),(-6.8+i*1.03,6,-.07),.02)
    dunya('#16202E',.45);isik('AREA',(-2.6,-2.2,3.4),260,'#FFB56B',1.3,(0,0,.4));isik('AREA',(3,2.6,2.6),190,'#86A9E6',1.6,(0,0,.4));isik('POINT',(1.6,-2.4,1.1),9,'#FF8A3C',.2)
pi=math.pi;U=random.uniform
def r0(): # mühür ve kâğıt
    K=mal('#CDB98C',.9,.3,6,'#A8905F');ekle([(-1,-.75,.01),(.95,-.85,.03),(1.05,.7,.02),(-.85,.8,.06),(.1,0,.03)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4)],K,(0,.05,0),0,1);torna([(0,0),(.27,0),(.25,.02),(0,.02)],KAN,(-.42,-.25,.035));halka(.19,.014,mal('#8E1714',.5),(-.42,-.25,.056))
    for i in range(4):kutu(.9-.12*i,.03,.004,mal('#3A2A18',.9),(.2,.48-.14*i,.045),0)
    torna([(0,0),(.3,0),(.31,.05),(.27,.12),(.14,.18),(.1,.3),(.13,.42),(.1,.52),(.17,.66),(.23,.8),(.2,.95),(.1,1.04),(0,1.06)],PIR,(.35,-.1,.05),don=(0,.0,0))
def r1(): # havan ve otlar
    torna([(0,0),(.42,0),(.4,.08),(.22,.15),(.25,.25),(.48,.5),(.56,.95),(.6,.98),(.54,.98),(.44,.55),(0,.4)],PIR,(0,.1,0));o=torna([(0,0),(.11,.02),(.12,.12),(.055,.25),(.05,1.05),(.09,1.1),(.07,1.2),(0,1.22)],PIR,(-.06,.1,.5),don=(.25,.42,0));Y=[mal(h,.8,.4,12) for h in('#4B6B35','#5E7B3D','#34502B')]
    for i in range(26):
        a=U(0,6.3);r=U(.1,.42);kutu(.16,.07,.01,random.choice(Y),(r*math.cos(a),.1+r*math.sin(a),.86+U(0,.1)),0,(U(-.5,.5),U(-.5,.5),a))
    for j in range(3):
        x=.5+.1*j;boru([(x-1.3,-.95-.05*j,.05),(x-.6,-.85-.07*j,.08),(x+.25,-.7-.1*j,.05)],.014,Y[2])
        for i in range(16):t=i/16;kutu(.15,.055,.01,random.choice(Y),(x-1.3+1.5*t,-.95-.05*j+.2*t+U(-.06,.06),.09),0,(U(-.3,.3),U(-.3,.3),U(.3,1)*(1 if i%2 else -1)))
def r2(): # gece bekçisinin feneri
    torna([(0,0),(.42,0),(.44,.08),(.36,.16),(0,.16)],DEM);torna([(.3,.16),(.37,.4),(.33,.85),(.24,1.0)],mal('#FFE2B0',.05,cam=1));torna([(0,1.0),(.3,1.0),(.32,1.06),(.18,1.16),(.16,1.3),(.24,1.34),(.1,1.46),(0,1.47)],DEM)
    for a in range(4):b=a*pi/2+.5;prizma(6,.022,.9,DEM,(.39*math.cos(b),.39*math.sin(b),.14))
    for z in(.42,.78):halka(.4,.018,DEM,(0,0,z))
    boru([(-.38,0,1.02),(-.5,0,1.5),(0,0,1.95),(.5,0,1.5),(.38,0,1.02)],.02,DEM);top(.1,mal('#FFB04A',1,isik=40),(0,0,.5),(.7,.7,1.9));isik('POINT',(0,0,.55),45,'#FF9A3A',.1)
def r3(): # kelepçe
    for x,d in((-.5,.3),(.52,-.5)):halka(.42,.06,DEM,(x,0,.07),(0,0,d));kutu(.3,.2,.16,DEM,(x+(.42 if x<0 else -.42)*.95,-.05,.08),.03,(0,0,d))
    for i in range(4):halka(.07,.02,DEM,(-.13+.09*i,.02,.08),(pi/2*(i%2),.3,0),(1.3,1,1))
    torna([(0,0),(.16,.0),(.16,.24),(0,.24)],PIR,(.1,-.85,.17),don=(pi/2,0,.5));kutu(.34,.13,.12,PIR,(.36,-.84,.2),.02,(0,0,-.35));boru([(-.02,-.78,.1),(-.5,-.7,.03),(-1,-1.0,.03),(-1.3,-.6,.03)],.018,BEZ)
def r4(): # anahtar ve kehribar tespih
    boru([(-.75,.45,.09),(.7,-.3,.09)],.06,DEM);halka(.25,.055,DEM,(-.95,.56,.09));kutu(.1,.34,.1,DEM,(.5,-.38,.09),.01,(0,0,-.48));kutu(.1,.26,.1,DEM,(.68,-.44,.09),.01,(0,0,-.48))
    for z in(.0,.14):halka(.085,.03,DEM,(-.62+z*1.0,.385-z*.52,.09),(pi/2,0,1.08))
    T_=mal('#B5590E',.12,.05,8,'#E08A1E',coat=1);P=[]
    for i in range(33):a=i/33*2*pi;P.append((.12+.72*math.cos(a)*(1+.16*math.sin(3*a)),.02+.52*math.sin(a)*(1+.2*math.cos(2*a))-.25,.065))
    for p in P:top(.062,T_,p,n=14)
    torna([(0,0),(.045,.03),(.03,.3),(0,.32)],T_,(.9,-.28,.05),don=(pi/2,0,2.0))
    for i in range(9):boru([(1.15,-.4,.05),(1.3+U(-.02,.06),-.5+U(-.05,.05),.03),(1.45+U(0,.1),-.55+U(-.12,.12),.02)],.008,BEZ)
def r5(): # fişekler ve çifte namlu
    KR=mal('#7E1C14',.5,.2,20)
    for x,y,d,yt in((-.35,-.35,0,0),(.05,-.5,0,0),(.5,-.3,0,1)):
        D=(pi/2,0,.9) if yt else (0,0,0);z=.14 if yt else 0;torna([(0,0),(.16,0),(.16,.03),(.135,.05),(.135,.26),(0,.26)],PIR,(x,y,z),don=D);o=torna([(0,.26),(.13,.26),(.13,.78),(.1,.8),(0,.78)],KR,(x,y,z),don=D)
    for dx in(-.085,.085):torna([(.05,0),(.075,0),(.085,2.9),(.05,2.9)],DEM,(-1.5,.35+dx,.2),don=(0,pi/2,.06),n=24)
    kutu(1.0,.3,.2,AHS,(1.55,.5,.12),.06,(0,0,.06))
def r6(): # kapatılmış kahve fincanı
    P=mal('#E9E2D2',.12,coat=1);L=mal('#1F4E79',.2,coat=1);torna([(0,.05),(.42,.05),(.72,.16),(.74,.18),(.7,.17),(.4,.09),(0,.09)],P,(0,0,0));halka(.66,.012,L,(0,0,.155));halka(.5,.008,PIR,(0,0,.115));torna([(.4,.0),(.41,.02),(.36,.3),(.24,.52),(.2,.55),(.2,.6),(.17,.6),(.17,.56),(0,.56)],P,(0,0,.1));halka(.385,.012,L,(0,0,.22));halka(.3,.01,L,(0,0,.52));halka(.14,.03,P,(.42,0,.36),(pi/2,0,0),(1,1,1.1))
    for i in range(10):a=i*.63;top(.05,L,(.39*math.cos(a),.39*math.sin(a),.32),(.35,.35,1),10)
    KH=mal('#1A0D07',.25);ekle([(r*math.cos(a)*1.0+.42*math.cos(2.5+.1),r*math.sin(a)-.35,.125) for a,r in((i*2*pi/20,U(.08,.17)) for i in range(20))],[tuple(range(20))],KH)
    for i in range(7):boru([(.1+.02*i,-1.2+.1*i,.03),(.6+.05*i,-.9+.02*i,.05),(1.3,-1.0+.08*i,.03)],.006,BEZ)
def r7(): # orak, ekmek, başak
    v=[];F=[];n=40
    for i in range(n+1):t=i/n;a=-.5+t*4.0;R=.85;w=.2*math.sin(pi*min(1,t*1.0+.04))*(1-t*.55)+.01;v+=[(R*math.cos(a),R*math.sin(a),.09),((R-w)*math.cos(a),(R-w)*math.sin(a),.075),(R*math.cos(a),R*math.sin(a),.06)]
    for i in range(n):a=i*3;F+=[(a,a+3,a+4,a+1),(a+1,a+4,a+5,a+2),(a,a+2,a+5,a+3)]
    ekle(v,F,DEM,(-.3,.25,0),0,1);torna([(0,0),(.07,.01),(.09,.3),(.07,.6),(.085,.72),(0,.74)],AHS,(.46,-.14,.1),don=(pi/2,0,.45))
    E=mal('#9A5F2A',.85,.8,7,'#5F3414');top(.42,E,(-.3,.1,.2),(1.25,.95,.55));BS=mal('#B08A3C',.8,.3,20)
    for j in range(5):
        x,y=-1.25+.1*j,-1.0+.07*j;boru([(x,y,.03),(x+.7,y+.1+.03*j,.06),(x+1.3,y+.06*j,.05)],.01,BS)
        for i in range(12):top(.045,BS,(x+1.15+.05*i,y+.06*j+(.03 if i%2 else -.03),.06),(1.6,.7,.7),8)
def kil(c,o,n,K,boy=(.13,.24),yon=(0,.2,-.5)): # tüy öbeği
    for i in range(n):
        u=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized()
        p=Vector((c[0]+u.x*o[0],c[1]+u.y*o[1],c[2]+u.z*o[2]))
        if p.z<.01:continue
        d=(u+Vector(yon)+Vector((U(-.3,.3),U(-.3,.3),U(-.2,.2)))).normalized();q=prizma(3,.013,U(*boy),random.choice(K),tuple(p),0,0,.001);q.rotation_mode='QUATERNION';q.rotation_quaternion=d.to_track_quat('Z','Y')
def r8(): # Karakoncolos: boynuzlu kafatası, kara post, çan
    K=[mal(h,.9) for h in('#17120F','#241C17','#0D0A09')];top(1,K[2],(0,.55,.3),(1.15,.7,.34));kil((0,.55,.3),(1.15,.7,.34),620,K,(.2,.38),(0,-.2,-.2));S_=mal('#C9B995',.6,.5,10,'#7E6A48')
    top(.36,S_,(0,.12,.74),(1.05,1.0,.92));boru([(0,-.08,.72),(0,-.42,.55),(0,-.78,.36),(0,-.98,.24)],.27,S_,uc=lambda t:1-t*.52);top(.19,S_,(-.27,-.1,.62),(1,1,.8));top(.19,S_,(.27,-.1,.62),(1,1,.8));KR_=mal('#0A0705',1)
    for q in(-1,1):top(.125,KR_,(q*.245,-.22,.74),(.9,.75,.95));top(.045,KR_,(q*.06,-1.05,.27),(.8,.8,1.2));
    BY=mal('#3B2C20',.5,.9,16,'#17100B')
    for q in(-1,1):
        P=[(q*.2,.2,1.0),(q*.45,.3,1.38),(q*.9,.3,1.5),(q*1.28,.1,1.25),(q*1.3,-.2,.9),(q*1.08,-.38,.82)];boru(P,.135,BY,uc=lambda t:max(.06,1-t**1.3))
        for i in range(9):
            t=(i+.5)/11*5;a=int(t);f=t-a;p=[P[a][k]+(P[a+1][k]-P[a][k])*f for k in range(3)];d=Vector(P[a+1])-Vector(P[a]);o=halka(.13*(1-(t/5)**1.3)+.012,.016,BY,tuple(p));o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y')
    for x in range(5):
        for q in(-1,1):kutu(.055,.05,.09,KMK,(q*(.1+.015*x),-.62-.07*x+.25,.33-.02*x),.01)
    torna([(.2,0),(.24,.02),(.2,.22),(.13,.36),(0,.38)],PIR,(-.95,-.85,.05),don=(.5,1.1,.2));halka(.07,.02,PIR,(-.58,-.9,.3),(pi/2,0,.5))
def iz_(x,y,a,o,m,z,ters=1): # çıplak ayak izi
    c,s=math.cos(a),math.sin(a);T=lambda u,v:(x+(u*c-v*s)*o,y+(u*s+v*c)*o)
    P=[];n=44
    for i in range(n):
        t=i/n*2*pi;v=.5*math.sin(t);w=.17+.05*v*2+.055*math.exp(-((v-.28)/.16)**2)-.05*math.exp(-((v+.05)/.14)**2);P.append((w*math.cos(t)+(.03 if math.cos(t)>0 else -.0)*(v>0),v))
    ekle([(*T(u,v),z) for u,v in P],[tuple(range(n))],m)
    for i,(u,v,r) in enumerate(((-.15,.62,.075),(-.02,.68,.055),(.085,.66,.05),(.17,.61,.045),(.235,.53,.04))):ekle([(*T(u+r*math.cos(k*.5236)*.85,v+r*math.sin(k*.5236)*1.15),z) for k in range(12)],[tuple(range(12))],m)
def r9(): # Cin: kül üstünde topuğu önde giden ayak izleri, sönmüş kandil
    KL=mal('#A39C90',1,1.4,60,'#7D766B');n=60;g=[]
    for i in range(n):
        for j in range(n):x,y=(i/(n-1)-.5)*3.1,(j/(n-1)-.5)*3.0;e=1-max(abs(x)/1.45,abs(y)/1.4)**3+.35*noise.noise(Vector((x*2.1,y*2.1,4)));g.append((x,y,.004+.028*max(-.3,min(1,e*2))+.006*noise.noise(Vector((x*9,y*9,1)))))
    ekle(g,[(i*n+j,(i+1)*n+j,(i+1)*n+j+1,i*n+j+1) for i in range(n-1) for j in range(n-1)],KL,(0,0,0),0,1);KR_=mal('#1A120D',1,.6,20)
    for x,y,a,o in((-.42,-.78,pi+.14,.62),(.34,-.2,pi-.1,.62),(-.36,.52,pi+.1,.6)):iz_(x,y,a,o,KR_,.052)
    torna([(0,0),(.2,0),(.24,.05),(.13,.12),(.3,.24),(.33,.36),(.2,.46),(.07,.48),(0,.48)],PIR,(1.0,-.72,.03));boru([(1.25,-.78,.32),(1.5,-.84,.42)],.06,PIR);boru([(.72,-.68,.3),(.52,-.64,.42),(.66,-.66,.55),(.82,-.7,.46)],.028,PIR);top(.03,mal('#FF7A2A',1,isik=18),(1.53,-.85,.46));isik('POINT',(1.5,-1.0,.6),5,'#FF7A3A',.05)
def r10(): # Karakorşak: kapı tokmağı, tırnak izleri
    KP=[mal(h,.8,.9,5,'#1F140C') for h in('#3E2A1A','#4A3321','#35240F')]
    for i in range(5):kutu(.56,.16,3.2,KP[i%3],(-1.16+i*.58,.25,1.35),.025)
    for z in(.35,2.35):
        kutu(3.0,.06,.2,DEM,(0,.14,z),.02)
        for i in range(7):top(.055,DEM,(-1.25+i*.42,.1,z),(1,.7,1),14)
    torna([(0,0),(.36,0),(.37,.03),(.3,.07),(.12,.1),(0,.1)],DEM,(0,.17,1.72),don=(pi/2,0,0));top(.13,DEM,(0,.02,1.72),(1,1,1));halka(.36,.055,DEM,(0,-.06,1.38),(pi/2-.12,0,0));top(.1,DEM,(0,-.09,1.03),(1.2,1,1));top(.09,DEM,(0,.1,1.0),(1.2,.6,1.2))
    IZ=mal('#0A0604',1)
    for i in range(4):boru([(.62+i*.15,.155,1.95-.05*i),(.68+i*.15,.145,1.5-.03*i),(.62+i*.155,.15,1.05+.05*i)],.03,IZ,uc=lambda t:math.sin(pi*min(1,t*.96+.03))**.6)
    KU=mal('#8F887C',1,1.,40)
    for i in range(30):top(U(.01,.035),KU,(U(-1,1),U(-.6,-.05),.01),(1,1,.5),8)
def r11(): # Karabasan: yastığın ortasına çökmüş kara taş
    Y=mal('#CFC3A6',.95,.6,30,'#A89A78');n=54;v=[];F=[]
    for yz in(1,-1):
        for i in range(n):
            for j in range(n):
                x,y=(i/(n-1)-.5)*2,(j/(n-1)-.5)*2;k=max(0,(1-x**4)*(1-y**4))**.42;cu=.62*math.exp(-((x*1.15)**2+((y-.02)*.9)**2)/.10);z=.5*k-(cu*.62 if yz>0 else 0)+.02*noise.noise(Vector((x*5,y*5,2)))*k+.035*math.sin(math.atan2(y,x)*11)*k*math.exp(-((math.hypot(x,y)-.55)/.2)**2);v.append((x*1.45,y*.98,.42+max(z,-.2) if yz>0 else .42-.38*k))
    for s_ in(0,1):
        for i in range(n-1):
            for j in range(n-1):a=s_*n*n+i*n+j;F.append((a,a+n,a+n+1,a+1) if not s_ else (a,a+1,a+n+1,a+n))
    ekle(v,F,Y,(0,.05,0),0,1);NK=mal('#7A2C22',.9);NZ=mal('#3F5263',.9)
    for q in(-1,1):
        for i in range(9):
            y=-.72+i*.19;top(.035,NK if i%2 else NZ,(q*1.12,y+.05,.80-.04*abs(i-4)*.5),(1,1,.35),8);top(.02,NZ if i%2 else NK,(q*1.02,y+.14,.82-.04*abs(i-4)*.5),(1,1,.35),8)
    T_=mal('#141316',.55,1.6,5,'#2A282B');bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=.5,location=(0,.05,.78));o=bpy.context.object;o.scale=(1.1,.95,.86);o.data.materials.append(T_)
    for w in o.data.vertices:w.co*=1+.16*noise.noise(w.co*3.1)+.05*noise.noise(w.co*9)
    for i in range(16):top(U(.03,.06),mal('#D8D0BC',1),(U(-1.6,1.6),U(-1.35,-.95),.02),(1.9,.5,.2),8)
def r12(): # huni
    torna([(.72,0),(.75,.02),(.73,.06),(.16,.85),(.13,.9),(.09,1.4),(.07,1.4),(.1,.88),(.7,.03)],mal('#9A9C9E',.3,.25,12,'#6B6660',metal=1));halka(.73,.03,DEM,(0,0,.03));halka(.14,.02,DEM,(0,0,.9));halka(.1,.018,DEM,(.5,-.5,.35),(.9,0,.8))
    for x,y in((-.75,-.6),(.95,-.35)):top(.15,PIR,(x,y,.16),n=24);halka(.05,.014,PIR,(x,y,.33),(pi/2,0,.5));kutu(.2,.03,.03,mal('#120D08',1),(x,y-.14,.12),0)
    boru([(-.75,-.6,.36),(-.5,-.75,.1),(-.1,-.9,.03),(.4,-.85,.03)],.025,BEZ)
def r13(): # masaya saplanmış kama
    a=.3;v=[(-.13,0,0),(0,-.03,0),(.13,0,0),(0,.03,0),(-.13,0,.8),(0,-.035,.8),(.13,0,.8),(0,.035,.8)];v=[(x,y,z) for x,y,z in v];ekle([(0,0,-.3)]+v[4:]+[(-.11,0,.1),(0,-.03,.1),(.11,0,.1),(0,.03,.1)],[(0,6,5),(0,7,6),(0,8,7),(0,5,8),(5,6,2,1),(6,7,3,2),(7,8,4,3),(8,5,1,4)],mal('#9DA3A8',.16,.1,10,metal=1),(0,0,0),0,0,(0,a,0));R=mathutils.Euler((0,a,0)).to_matrix();p=lambda z:tuple(R@Vector((0,0,z)))
    o=kutu(.5,.12,.08,PIR,p(.84),.02,(0,a,0));torna([(0,0),(.085,0),(.07,.2),(.085,.42),(.15,.5),(.14,.56),(0,.58)],AHS,p(.88),don=(0,a,0));
    for z in(.95,1.28):halka(.08,.014,PIR,p(z),(0,a,0))
    n=34;g=[(x/n*2.3-1.25,y/n*1.3-.95,.03+.09*abs(noise.noise(Vector((x*.16,y*.2,3))))+.05*noise.noise(Vector((x*.4,y*.35,1)))) for y in range(n+1) for x in range(n+1)];ekle(g,[(y*(n+1)+x,y*(n+1)+x+1,(y+1)*(n+1)+x+1,(y+1)*(n+1)+x) for y in range(n) for x in range(n)],BEZ,(0,0,0),0,1);ekle([(r*math.cos(t)-.02,r*math.sin(t)*.7,.125) for t,r in((i*2*pi/26,U(.16,.26)) for i in range(26))],[tuple(range(26))],KAN)
def r14(): # Büyücü: kara mumlar, kırk düğümlü ip, iğneli bez bebek
    M=mal('#16130F',.35,.4,12,coat=.4);AL=mal('#FFB45A',1,isik=42)
    for x,y,h in((-.85,.35,1.25),(-.45,.62,.85),(-1.12,.0,.6)):
        torna([(0,0),(.15,0),(.14,.04),(.135,h-.05),(.11,h),(.05,h-.03),(0,h-.03)],M,(x,y,0))
        for i in range(6):a=U(0,6.3);boru([(x+.14*math.cos(a),y+.14*math.sin(a),h-.03),(x+.15*math.cos(a),y+.15*math.sin(a),h-U(.15,.4))],.024,M);top(.05,M,(x+.18*math.cos(a),y+.18*math.sin(a),.012),(1.3,1.3,.4),10)
        boru([(x,y,h-.03),(x+.01,y,h+.06)],.01,M);top(.045,AL,(x+.01,y,h+.15),(.75,.75,2.3),12);isik('POINT',(x,y-.05,h+.24),16,'#FF9A3A',.05)
    B=mal('#A08A62',1,.8,45,'#6E5B3C');I_=mal('#7B1E17',.9,.6,40)
    top(.25,B,(.62,.1,.3),(1,.9,1));top(.3,B,(.62,-.38,.26),(.92,1.25,.8));
    for q in(-1,1):boru([(.62+q*.2,-.2,.3),(.62+q*.48,-.3,.16),(.62+q*.66,-.42,.1)],.095,B);boru([(.62+q*.13,-.62,.22),(.62+q*.24,-.95,.13),(.62+q*.26,-1.15,.1)],.105,B)
    halka(.16,.03,I_,(.62,-.1,.3),(pi/2-.1,0,0));halka(.3,.022,I_,(.62,-.42,.27),(pi/2,0,.12),(.95,1,.82))
    for q in(-1,1):
        for d in(.7,-.7):kutu(.1,.018,.018,mal('#120C08',1),(.62+q*.09,-.06,.47),0,(0,0,d))
    for dx,dy,e in((0,-.3,.1),(.12,-.45,-.35),(-.14,-.5,.4)):boru([(.62+dx,dy,.42),(.62+dx+e*.9,dy-.06,.92)],.011,DEM);top(.035,I_,(.62+dx+e*.9,dy-.06,.94),n=12)
    P=[(-1.5,-.5,.04),(-1.0,-.85,.04),(-.45,-.62,.04),(-.1,-.95,.04),(-.55,-1.25,.04),(-1.15,-1.2,.04)];boru(P,.03,I_)
    for i in range(1,26):
        t=i/26*5;a=int(t);f=t-a;p=[P[a][k]+(P[min(5,a+1)][k]-P[a][k])*f for k in range(3)];top(.052,I_,(p[0]*.985,p[1]*.985,.05),n=10)
def r15(): # muska ve nazar boncuğu
    D=mal('#4B2A16',.6,.5,14,'#2F190C');h=.11;A=[(-.62,-.42),(.62,-.42),(0,.55)];o=ekle([(x,y,0) for x,y in A]+[(x*.96,y*.96,h*2) for x,y in A],[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],D,(-.15,0,.0),.06,0,(0,0,.18));IP=mal('#B98A3E',.7)
    R=mathutils.Euler((0,0,.18)).to_matrix()
    for i in range(3):
        a,b=Vector((*A[i],0))*.8,Vector((*A[(i+1)%3],0))*.8
        for j in range(11):
            p=R@(a+(b-a)*(j+.5)/11);kutu(.055,.014,.014,IP,(p.x-.15,p.y,h*2+.004),0,(0,0,math.atan2(*(R@(b-a)).yx)))
    boru([(-.25,.6,.1),(-.55,1.0,.03),(-1.3,.9,.03),(-1.5,.1,.03),(-1.1,-.7,.03)],.022,AHS);boru([(-.25,.6,.1),(.1,1.1,.03),(.9,1.0,.03),(1.35,.4,.03),(.95,-.1,.05)],.022,AHS)
    x,y=.82,-.42;torna([(0,0),(.3,.0),(.34,.05),(.3,.1),(0,.12)],mal('#123E9C',.06,coat=1),(x,y,0));torna([(0,0),(.19,0),(.0,.012)],mal('#EDEFF2',.1,coat=1),(x,y,.118));torna([(0,0),(.125,0),(0,.012)],mal('#4BA3D6',.1,coat=1),(x,y,.13));torna([(0,0),(.06,0),(0,.01)],mal('#07080B',.1,coat=1),(x,y,.142));halka(.05,.014,PIR,(x+.05,y+.37,.05))
def r16(): # Kahveci: bakır cezve, köpüklü fincan, tepsi
    BK=mal('#A65A30',.3,.5,14,'#5F2E18',metal=1);P=mal('#E4DAC4',.15,coat=1);L=mal('#7B2F22',.2,coat=1);torna([(0,0),(1.28,0),(1.34,.04),(1.4,.14),(1.37,.15),(1.3,.07),(0,.04)],PIR,(0,0,0),n=72)
    for R_ in(.5,.85,1.1):halka(R_,.012,PIR,(0,0,.045))
    torna([(0,.0),(.34,0),(.37,.03),(.36,.25),(.24,.52),(.23,.6),(.3,.72),(.28,.72),(.21,.6),(.22,.5),(0,.45)],BK,(-.38,.25,.05));torna([(0,.56),(.215,.56)],mal('#3A1F10',.5),(-.38,.25,.05));boru([(-.66,.32,.68),(-1.1,.5,.86),(-1.55,.68,.98)],.04,AHS);boru([(-.56,.3,.66),(-.75,.36,.72)],.05,BK)
    for i in range(16):a=i*2*pi/16;top(.02,BK,(-.38+.365*math.cos(a),.25+.365*math.sin(a),.2),n=8)
    x,y=.5,-.35;torna([(0,0),(.3,0),(.52,.07),(.53,.09),(.28,.04),(0,.04)],P,(x,y,.05));torna([(0,.0),(.17,0),(.19,.04),(.27,.2),(.3,.42),(.28,.42),(.25,.2),(0,.1)],P,(x,y,.1));torna([(0,.36),(.285,.36)],mal('#4A2A16',.4,.6,20,'#8A5E38'),(x,y,.1));halka(.285,.012,L,(x,y,.44));halka(.47,.01,L,(x,y,.115));halka(.11,.025,P,(x+.33,y,.33),(pi/2,0,0));KP=mal('#9C7248',.6)
    for i in range(18):a=U(0,6.3);r=U(0,.24);top(U(.015,.035),KP,(x+r*math.cos(a),y+r*math.sin(a),.462),(1,1,.35),8)
    for i in range(3):kutu(.17,.17,.13,mal('#EFE6D2',.7),(.55+.2*i*(i<2),.5+.12*(i%2),.13+.12*(i>1)),.02,(0,0,U(0,1.2)))
KAM={2:(2.35,.85),8:(2.5,.55),11:(2.55,.3),12:(2.0,.58),13:(2.0,.62),14:(2.5,.28),9:(2.5,0),10:(2.5,1.25),16:(2.4,.2),5:(2.2,.25),0:(2.1,.42),1:(2.15,.5),15:(2.35,.05),4:(2.35,0),3:(2.25,0),7:(2.45,.05),6:(1.95,.2)}
for i in SEC:
    exec(KAY);import mathutils;random.seed(100+i);sahne();globals()['r%d'%i]();w,z=KAM[i];u=w*1.75;duz=i in(0,3,4,7,15,9);kamera((.35*u,-u*(.8 if duz else 1.0),z+u*(.95 if duz else .5)),(0,-.1 if duz else 0,z),60);S.render.engine='CYCLES';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=BOY;S.view_settings.view_transform='AgX';S.view_settings.exposure=.85;S.render.filepath=os.path.join(CK,'r%02d.png'%i);bpy.ops.render.render(write_still=True);print('ROL',i,flush=True)
