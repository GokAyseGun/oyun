# Karanlık Köy rol resimleri: her rol masaya konmuş bir eşya. python3 koy/uret/rol.py <çıktı klasörü> [örnek] [boy] [rol sıraları]
import sys,os,math,random
CK=sys.argv[1];ORN=int(sys.argv[2]) if len(sys.argv)>2 else 40;BOY=int(sys.argv[3]) if len(sys.argv)>3 else 360;SEC=[int(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else range(16);os.makedirs(CK,exist_ok=True)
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
def r8(): # kan dolu kadeh
    G=mal('#8F8A82',.22,.2,16,'#4B4742',metal=1);torna([(0,0),(.42,0),(.43,.04),(.2,.1),(.07,.2),(.06,.45),(.11,.5),(.06,.55),(.08,.66),(.32,.85),(.42,1.15),(.4,1.42),(.37,1.42),(.38,1.15),(.28,.9),(0,.78)],G);torna([(0,1.24),(.385,1.24)],KAN)
    for i in range(6):a=i*pi/3;top(.055,KAN,(.415*math.cos(a),.415*math.sin(a),1.13),n=12)
    halka(.41,.018,PIR,(0,0,1.3));boru([(.3,-.27,1.42),(.34,-.3,1.3),(.32,-.28,1.1),(.3,-.26,.95)],.022,KAN);ekle([(.5+r*math.cos(a)*1.3,-.5+r*math.sin(a)*.8,.008) for a,r in((i*2*pi/26,U(.24,.3)) for i in range(26))],[tuple(range(26))],KAN);top(.06,KAN,(.95,-.3,.01),(1,1,.15));top(.04,KAN,(.15,-.85,.01),(1,1,.15))
def r9(): # dişler
    DT=mal('#4A1A1C',.35,.5,9,'#2B0B0D',coat=.5)
    boru([(-.85,.35,.62),(-.7,-.15,.66),(-.35,-.5,.68),(0,-.6,.69),(.35,-.5,.68),(.7,-.15,.66),(.85,.35,.62)],.19,DT)
    for i,x in enumerate((-.72,-.56,-.38,-.13,.13,.38,.56,.72)):
        y=-.62+.95*abs(x)**2.1;uz=i in(2,5)
        if uz:boru([(x,y,.62),(x*1.0,y-.06,.4),(x*.97,y-.03,.16),(x*.9,y+.06,-.02)],.105,KMK,uc=lambda t:max(.04,1-t**1.6));boru([(x*.95,y-.1,.22),(x*.92,y-.03,.08),(x*.9,y+.05,0)],.045,KAN)
        else:top(.11,KMK,(x,y,.5),(.95,.7,1.35),16)
    ekle([(r*math.cos(a)*1.5-.28,-.45+r*math.sin(a)*.7,.008) for a,r in((i*2*pi/26,U(.18,.25)) for i in range(26))],[tuple(range(26))],KAN);top(.05,KAN,(.35,-.42,.01),(1.3,1,.15))
def r10(): # kazan
    D=mal('#1E1D1F',.5,.5,10,'#35302C',metal=.8);torna([(0,.18),(.35,.2),(.62,.42),(.66,.7),(.52,.95),(.5,1.0),(.6,1.04),(.56,1.06),(.44,1.0),(.56,.7),(0,.5)],D);torna([(0,.9),(.49,.9)],mal('#3E8A3A',.15,isik=1.6));isik('POINT',(0,0,1.15),10,'#7BE06A',.2)
    for i in range(3):a=i*2.1+.5;boru([(.4*math.cos(a),.4*math.sin(a),.35),(.56*math.cos(a),.56*math.sin(a),0)],.05,D)
    for s in(-1,1):halka(.13,.03,D,(s*.64,0,.86),(pi/2,0,0))
    for i in range(9):a=U(0,6);r=U(0,.38);top(U(.03,.08),mal('#8FE07A',.1,isik=1.2),(r*math.cos(a),r*math.sin(a),.91),(1,1,.7),12)
    for i in range(8):boru([(U(-.9,.9),-.9+U(-.1,.2),.05),(U(-.9,.9),-.7,.07)],.05,AHS)
def r11(): # iple bağlanmış kilit
    kutu(.95,.34,.8,PIR,(0,0,.42),.09);boru([(-.3,0,.78),(-.32,0,1.25),(0,0,1.5),(.32,0,1.25),(.3,0,.78)],.075,DEM);torna([(0,0),(.1,0),(.1,.03),(0,.03)],mal('#120D08',1),(0,-.165,.47),don=(pi/2,0,0));kutu(.07,.03,.2,mal('#120D08',1),(0,-.18,.36),0);IP=mal('#8C1A18',.9,.9,40)
    for i,z in enumerate((.22,.3,.6,.68)):P=[(.53*c,.24*s,z+.05*math.sin(a*2+i)) for a in(j*2*pi/16 for j in range(16)) for c,s in((max(-1,min(1,1.35*math.cos(a))),max(-1,min(1,1.35*math.sin(a)))),)];boru(P,.026,IP,1)
    for d in(.5,-.5):boru([(-.45*(1 if d>0 else -1),-.25,.1),(0,-.25,.45),(.45*(1 if d>0 else -1),-.25,.85)],.026,IP)
    for i in range(3):halka(.07,.028,IP,(.02+.03*i,-.27,.45+.03*i),(1.2,.6*i,.4));
    boru([(.05,-.28,.42),(.25,-.5,.1),(.7,-.75,.03),(1.1,-.6,.03)],.024,IP);boru([(0,-.28,.42),(-.2,-.5,.08),(-.6,-.85,.03),(-1,-.8,.03)],.024,IP)
def r12(): # huni
    torna([(.72,0),(.75,.02),(.73,.06),(.16,.85),(.13,.9),(.09,1.4),(.07,1.4),(.1,.88),(.7,.03)],mal('#9A9C9E',.3,.25,12,'#6B6660',metal=1));halka(.73,.03,DEM,(0,0,.03));halka(.14,.02,DEM,(0,0,.9));halka(.1,.018,DEM,(.5,-.5,.35),(.9,0,.8))
    for x,y in((-.75,-.6),(.95,-.35)):top(.15,PIR,(x,y,.16),n=24);halka(.05,.014,PIR,(x,y,.33),(pi/2,0,.5));kutu(.2,.03,.03,mal('#120D08',1),(x,y-.14,.12),0)
    boru([(-.75,-.6,.36),(-.5,-.75,.1),(-.1,-.9,.03),(.4,-.85,.03)],.025,BEZ)
def r13(): # masaya saplanmış kama
    a=.3;v=[(-.13,0,0),(0,-.03,0),(.13,0,0),(0,.03,0),(-.13,0,.8),(0,-.035,.8),(.13,0,.8),(0,.035,.8)];v=[(x,y,z) for x,y,z in v];ekle([(0,0,-.3)]+v[4:]+[(-.11,0,.1),(0,-.03,.1),(.11,0,.1),(0,.03,.1)],[(0,6,5),(0,7,6),(0,8,7),(0,5,8),(5,6,2,1),(6,7,3,2),(7,8,4,3),(8,5,1,4)],mal('#9DA3A8',.16,.1,10,metal=1),(0,0,0),0,0,(0,a,0));R=mathutils.Euler((0,a,0)).to_matrix();p=lambda z:tuple(R@Vector((0,0,z)))
    o=kutu(.5,.12,.08,PIR,p(.84),.02,(0,a,0));torna([(0,0),(.085,0),(.07,.2),(.085,.42),(.15,.5),(.14,.56),(0,.58)],AHS,p(.88),don=(0,a,0));
    for z in(.95,1.28):halka(.08,.014,PIR,p(z),(0,a,0))
    n=34;g=[(x/n*2.3-1.25,y/n*1.3-.95,.03+.09*abs(noise.noise(Vector((x*.16,y*.2,3))))+.05*noise.noise(Vector((x*.4,y*.35,1)))) for y in range(n+1) for x in range(n+1)];ekle(g,[(y*(n+1)+x,y*(n+1)+x+1,(y+1)*(n+1)+x+1,(y+1)*(n+1)+x) for y in range(n) for x in range(n)],BEZ,(0,0,0),0,1);ekle([(r*math.cos(t)-.02,r*math.sin(t)*.7,.125) for t,r in((i*2*pi/26,U(.16,.26)) for i in range(26))],[tuple(range(26))],KAN)
def r14(): # pençe
    K=[mal(h,.9) for h in('#2A2320','#3A312B','#1C1715')];random.seed(4);TP=[((0,.35,.42),(.72,.95,.42)),((-.5,-.35,.26),(.24,.34,.24)),((-.18,-.52,.28),(.25,.36,.26)),((.18,-.52,.28),(.25,.36,.26)),((.5,-.35,.26),(.24,.34,.24))]
    for c,o in TP:
        top(1,K[2],c,o)
        for i in range(520 if o[0]>.5 else 240):
            u=Vector((random.gauss(0,1),random.gauss(0,1),random.gauss(0,1))).normalized()
            if u.z<-.25:continue
            p=Vector((c[0]+u.x*o[0],c[1]+u.y*o[1],c[2]+u.z*o[2]));d=(u+Vector((0,.55,.1))+Vector((U(-.3,.3),U(-.3,.3),U(-.2,.2)))).normalized();q=prizma(3,.014,U(.13,.24),random.choice(K),tuple(p),0,0,.001);q.rotation_mode='QUATERNION';q.rotation_quaternion=d.to_track_quat('Z','Y')
    TR=mal('#D8CBB0',.3,.2,12,'#6A5A45',coat=.4)
    for x,y in((-.56,-.68),(-.2,-.88),(.2,-.88),(.56,-.68)):boru([(x,y+.05,.3),(x*1.04,y-.18,.3),(x*1.06,y-.34,.16),(x*1.06,y-.38,0)],.062,TR,uc=lambda t:max(.03,1-t**1.5))
    for x in(-.6,-.2,.2,.6):boru([(x,-1.25,.0),(x*1.05,-1.6,.0),(x*1.1,-1.95,.0)],.03,mal('#0E0805',1),uc=lambda t:math.sin(pi*min(1,t+.1))+.05)
def r15(): # muska ve nazar boncuğu
    D=mal('#4B2A16',.6,.5,14,'#2F190C');h=.11;A=[(-.62,-.42),(.62,-.42),(0,.55)];o=ekle([(x,y,0) for x,y in A]+[(x*.96,y*.96,h*2) for x,y in A],[(2,1,0),(3,4,5),(0,1,4,3),(1,2,5,4),(2,0,3,5)],D,(-.15,0,.0),.06,0,(0,0,.18));IP=mal('#B98A3E',.7)
    R=mathutils.Euler((0,0,.18)).to_matrix()
    for i in range(3):
        a,b=Vector((*A[i],0))*.8,Vector((*A[(i+1)%3],0))*.8
        for j in range(11):
            p=R@(a+(b-a)*(j+.5)/11);kutu(.055,.014,.014,IP,(p.x-.15,p.y,h*2+.004),0,(0,0,math.atan2(*(R@(b-a)).yx)))
    boru([(-.25,.6,.1),(-.55,1.0,.03),(-1.3,.9,.03),(-1.5,.1,.03),(-1.1,-.7,.03)],.022,AHS);boru([(-.25,.6,.1),(.1,1.1,.03),(.9,1.0,.03),(1.35,.4,.03),(.95,-.1,.05)],.022,AHS)
    x,y=.82,-.42;torna([(0,0),(.3,.0),(.34,.05),(.3,.1),(0,.12)],mal('#123E9C',.06,coat=1),(x,y,0));torna([(0,0),(.19,0),(.0,.012)],mal('#EDEFF2',.1,coat=1),(x,y,.118));torna([(0,0),(.125,0),(0,.012)],mal('#4BA3D6',.1,coat=1),(x,y,.13));torna([(0,0),(.06,0),(0,.01)],mal('#07080B',.1,coat=1),(x,y,.142));halka(.05,.014,PIR,(x+.05,y+.37,.05))
KAM={2:(2.35,.85),8:(1.95,.72),11:(2.0,.68),12:(2.0,.58),13:(2.0,.62),14:(2.5,.2),9:(2.1,.38),10:(2.1,.5),5:(2.2,.25),0:(2.1,.42),1:(2.15,.5),15:(2.35,.05),4:(2.35,0),3:(2.25,0),7:(2.45,.05),6:(1.95,.2)}
for i in SEC:
    exec(KAY);import mathutils;random.seed(100+i);sahne();globals()['r%d'%i]();w,z=KAM[i];u=w*1.75;duz=i in(0,3,4,7,15,14);kamera((.35*u,-u*(.8 if duz else 1.0),z+u*(.95 if duz else .5)),(0,-.1 if duz else 0,z),60);S.render.engine='CYCLES';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.resolution_x=S.render.resolution_y=BOY;S.view_settings.view_transform='AgX';S.view_settings.exposure=.85;S.render.filepath=os.path.join(CK,'r%02d.png'%i);bpy.ops.render.render(write_still=True);print('ROL',i,flush=True)
