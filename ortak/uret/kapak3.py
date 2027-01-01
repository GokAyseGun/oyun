# Henüz kodlanmamış oyunların kutu resimleri: Catan, One Z Hundred, Portale von Molthar. python3 ortak/uret/kapak3.py <catan|hundred|portale> <gabarito-900.ttf> [örnek sayısı]
import bpy,sys,math,random,os
from mathutils import Vector,noise
AD,FONT=sys.argv[1],sys.argv[2];ORN=int(sys.argv[3]) if len(sys.argv)>3 else 90;random.seed(11)
Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..',AD)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=bpy.context.collection
fnt=bpy.data.fonts.load(FONT)
def lin(h): h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255)/12.92 if int(h[i:i+2],16)/255<=.04045 else ((int(h[i:i+2],16)/255+.055)/1.055)**2.4) for i in(0,2,4))+(1,)
MT={}
def mal(h,r=.55,kaba=0,olc=6,ikinci=None,isik=0,metal=0,cam=0,coat=0):
    k=(h,r,kaba,olc,ikinci,isik,metal,cam,coat)
    if k in MT: return MT[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal;b.inputs['Transmission Weight'].default_value=cam;b.inputs['Coat Weight'].default_value=coat
    if isik: b.inputs['Emission Color'].default_value=lin(h);b.inputs['Emission Strength'].default_value=isik
    if kaba or ikinci:
        t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=olc;t.inputs['Detail'].default_value=6;tc=n.nodes.new('ShaderNodeTexCoord');n.links.new(tc.outputs['Object'],t.inputs['Vector'])
        if ikinci: x=n.nodes.new('ShaderNodeValToRGB');x.color_ramp.elements[0].position=.35;x.color_ramp.elements[1].position=.65;x.color_ramp.elements[0].color=lin(h);x.color_ramp.elements[1].color=lin(ikinci);n.links.new(t.outputs['Fac'],x.inputs['Fac']);n.links.new(x.outputs['Color'],b.inputs['Base Color'])
        if kaba: u=n.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=kaba;u.inputs['Distance'].default_value=.05;n.links.new(t.outputs['Fac'],u.inputs['Height']);n.links.new(u.outputs['Normal'],b.inputs['Normal'])
    MT[k]=m;return m
def ekle(v,f,m,yer=(0,0,0),pah=0,yum=0,don=(0,0,0)):
    d=bpy.data.meshes.new('o');d.from_pydata(v,[],f);d.update();o=bpy.data.objects.new('o',d);C.objects.link(o);o.location=yer;o.rotation_euler=don;d.materials.append(m)
    if pah: q=o.modifiers.new('b','BEVEL');q.width=pah;q.segments=3
    if yum:
        for p in d.polygons:p.use_smooth=True
    return o
def prizma(n,r,h,m,yer,pah=0,ac=0,r2=None,yum=0,don=(0,0,0)):
    r2=r if r2 is None else r2;A=[ac+i*2*math.pi/n for i in range(n)];v=[(r*math.cos(a),r*math.sin(a),0) for a in A]+[(r2*math.cos(a),r2*math.sin(a),h) for a in A];return ekle(v,[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],m,yer,pah,yum,don)
def kutu(a,b,c,m,yer,pah=.02,don=(0,0,0)): return ekle([(x*a/2,y*b/2,z*c/2) for z in(-1,1) for x,y in((-1,-1),(1,-1),(1,1),(-1,1))],[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,yer,pah,0,don)
def top(r,m,yer,ol=(1,1,1),n=24):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=n,ring_count=n//2,radius=r,location=yer);o=bpy.context.object;o.scale=ol;o.data.materials.append(m)
    for p in o.data.polygons:p.use_smooth=True
    return o
def yazi(t,b,m,yer,don=(0,0,0),kal=.004,ebe=None):
    d=bpy.data.curves.new('y','FONT');d.body=t;d.font=fnt;d.size=b;d.align_x='CENTER';d.align_y='CENTER';d.extrude=kal;o=bpy.data.objects.new('y',d);C.objects.link(o);o.location=yer;o.rotation_euler=don;d.materials.append(m)
    if ebe:o.parent=ebe
    return o
def isik(tip,yer,guc,renk='#ffffff',boy=3,hedef=(0,0,0)):
    d=bpy.data.lights.new('l',tip);d.energy=guc;d.color=lin(renk)[:3]
    if tip=='AREA':d.size=boy
    elif tip=='SUN':d.angle=.06
    else:d.shadow_soft_size=boy
    o=bpy.data.objects.new('l',d);C.objects.link(o);o.location=yer;o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler();return o
def kamera(yer,hedef,mm,rol=0,odak=None,f=4):
    d=bpy.data.cameras.new('c');d.lens=mm;o=bpy.data.objects.new('c',d);C.objects.link(o);o.location=yer;q=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y');o.rotation_euler=q.to_euler();o.rotation_euler.rotate_axis('Z',rol);S.camera=o
    if odak is not None:d.dof.use_dof=True;d.dof.focus_distance=odak;d.dof.aperture_fstop=f
def dunya(h,g):
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=w.node_tree.nodes['Background'];b.inputs[0].default_value=lin(h);b.inputs[1].default_value=g

def catan():
    R=1.0;W=math.sqrt(3);yer=lambda q,r:((q+r/2)*W,-r*1.5)
    dunya('#BFE3F2',.75);isik('SUN',(-5,3,7),4.2,'#FFE9C4')
    ekle([(-30,-30,-.25),(30,-30,-.25),(30,30,-.25),(-30,30,-.25)],[(0,1,2,3)],mal('#1F7FA8',.18,.35,2.2,'#2F9CC0'))
    KUM=mal('#E6CF9A',.8,.3,18)
    def arazi(x,y,m,f,n=34):
        # Altıgen içinde yükseklik alanı; kenarda sıfıra iner
        v=[];F=[];h=R*.9
        for i in range(n+1):
            for j in range(n*6 if i else 1):
                a=j/(n*6)*2*math.pi;k=math.cos(math.pi/6)/math.cos((a+math.pi/6)%(math.pi/3)-math.pi/6);rr=i/n*h*k;px,py=rr*math.cos(a+math.pi/2+0),rr*math.sin(a+math.pi/2);t=i/n;v.append((px,py,max(0,f(px,py,t))))
        s=n*6;idx=lambda i,j:0 if i==0 else 1+(i-1)*s+j%s
        for i in range(n):
            for j in range(s): F.append((0,idx(1,j),idx(1,j+1)) if i==0 else (idx(i,j),idx(i+1,j),idx(i+1,j+1),idx(i,j+1)))
        return ekle(v,F,m,(x,y,.1),0,1)
    kenar=lambda t:min(1,(1-t)*5)
    gz=lambda x,y,s=2.,z=0:noise.fractal(Vector((x*s,y*s,z)),1,2,5)
    def agac(x,y,s,z=.1):
        prizma(8,.035*s,.12*s,mal('#5B3A1E'),(x,y,z))
        for k in range(3):prizma(9,(.17-.04*k)*s,.2*s,mal(random.choice(['#1F6B3A','#2C7D43','#17583A']),.8,.5,14),(x,y,z+(.09+.12*k)*s),0,random.random(),.02*s,0)
    def koyun(x,y):
        a=random.random()*6.28;m=mal('#F7F2E6',.9,1,26);top(.085,m,(x,y,.24),(1.25,.95,.9)).rotation_euler[2]=a;top(.045,mal('#3A3030'),(x+.12*math.cos(a),y+.12*math.sin(a),.27))
        for s in(-1,1):
            for u in(-1,1):prizma(6,.014,.1,mal('#3A3030'),(x+.06*u*math.cos(a)-.04*s*math.sin(a),y+.06*u*math.sin(a)+.04*s*math.cos(a),.12))
    def hex_(q,r,t,sy=None):
        x,y=yer(q,r);prizma(6,R*.985,.34,KUM,(x,y,-.25),.03,math.pi/6);z=.1
        bos=lambda px,py:math.hypot(px,py)>.36 and max(abs(px*math.cos(a)+py*math.sin(a)) for a in(0,math.pi/3,2*math.pi/3))<.70
        N=[(random.uniform(-.85,.85),random.uniform(-.85,.85)) for _ in range(260)];N=[p for p in N if bos(*p)]
        if t=='orman':
            arazi(x,y,mal('#3E8A45',.9,.5,9,'#2F7439'),lambda a,b,k:.05*kenar(k)+.02*gz(a,b,4)*kenar(k));L=[]
            for p in N:
                
                if p[1]<0 and abs(p[0])<.34 and p[1]>-.62: continue
                if all(math.hypot(p[0]-o[0],p[1]-o[1])>.17 for o in L):L.append(p);agac(x+p[0],y+p[1],random.uniform(.55,.75) if p[1]<-.2 else random.uniform(.85,1.25))
        if t=='dag':
            def f(a,b,k):
                d=math.hypot(a,b);return kenar(k)*(.05+max(0,(.62 if d>.33 else .0))*max(0,.35+abs(gz(a,b,2.2,q*3+r))*1.5)*min(1,max(0,(d-.3)*6))*(1-k)**.35*(.55 if b<-.15 and abs(a)<.5 else 1))
            o=arazi(x,y,mal('#77808A',.85,.9,7,'#5A626C'),f,46);o.data.materials.append(mal('#F4F8FB',.6,.4,10))
            for p in o.data.polygons:
                if p.center[2]>.33 and p.normal[2]>.25:p.material_index=1
        if t=='tepe':
            arazi(x,y,mal('#C4603A',.9,.8,6,'#A94B2C'),lambda a,b,k:kenar(k)*(.05+.3*max(0,min(1,(math.hypot(a,b)-.3)*5))*max(0,.45+gz(a,b,1.7,q+5)*1.1)*(1-k)**.3))
            for i in range(3):
                for j in range(3-i):kutu(.17,.085,.075,mal('#B5452A',.8,.4,20),(x+.42+.0*i,y-.36+j*.1+i*.05,.2+i*.078),.008)
        if t=='tarla':
            arazi(x,y,mal('#E0AE3A',.9,.4,20,'#C9932A'),lambda a,b,k:.05*kenar(k))
            m=mal('#F0C04A',.8,.5,30,'#D99F2B')
            for i in range(-9,10):
                for j in range(-20,21):
                    px,py=i*.088+random.uniform(-.008,.008),j*.042
                    if bos(px,py):prizma(5,.02,random.uniform(.13,.2),m,(x+px,y+py,.13),0,random.random(),.03,0,(random.uniform(-.12,.12),random.uniform(-.12,.12),0))
        if t=='otlak':
            arazi(x,y,mal('#8CC63F',.9,.5,9,'#74B235'),lambda a,b,k:kenar(k)*(.06+.05*max(0,gz(a,b,1.5,q))));L=[]
            for p in N:
                if len(L)<7 and all(math.hypot(p[0]-o[0],p[1]-o[1])>.33 for o in L):L.append(p);koyun(x+p[0],y+p[1])
        if t=='col':
            arazi(x,y,mal('#E3C178',.9,.35,14,'#D6AE62'),lambda a,b,k:kenar(k)*(.07+.05*math.sin(a*9+2*gz(a,b,1.2))))
        if sy:
            prizma(48,.3,.06,mal('#F7ECD2',.5),(x,y,.2),.015);yazi(str(sy),.38,mal('#C22A1E' if sy in(6,8) else '#2A2018',.5),(x,y,.263));
    H={(0,0):('tarla',8),(1,0):('orman',5),(-1,0):('dag',6),(0,-1):('otlak',10),(1,-1):('tepe',9),(0,1):('tepe',4),(-1,1):('orman',11),(2,-1):('tarla',3),(-1,-1+2+0):None,(1,1):('otlak',2),(-2,1):('otlak',9),(0,-2):('orman',3),(1,-2):('dag',8),(2,-2):('otlak',11),(-1,-1):('tarla',5),(-2,0):('tepe',12),(-2,2):('tarla',4),(-1,2):('dag',10),(0,2):('col',None),(2,0):('dag',6)}
    for k,v in H.items():
        if v:hex_(*k,*v)
    hex_(-1,1,'orman',11)
    kose=lambda q,r,i:(yer(q,r)[0]+R*math.cos(math.pi/6+i*math.pi/3),yer(q,r)[1]+R*math.sin(math.pi/6+i*math.pi/3))
    def ev(q,r,i,h,buyuk=0):
        x,y=kose(q,r,i);m=mal(h,.35,coat=.4);a=.2;b=.26;hh=.19;c=.14;P=[(-a/2*1,0),(a/2,0),(a/2,hh),(0,hh+c),(-a/2,hh)];P=[(u*1.3,w*1.3) for u,w in P];v=[(u,-b/2,w) for u,w in P]+[(u,b/2,w) for u,w in P];ekle(v,[(0,1,2,3,4),(9,8,7,6,5)]+[(j,j+5,(j+1)%5+5,(j+1)%5) for j in range(5)],m,(x,y,.1),.012,0,(0,0,.95))
        if buyuk:kutu(.3,.34,.22,m,(x+.17,y+.2,.21),.012,(0,0,.95))
    def yol(q,r,i,h):
        a,b=kose(q,r,i),kose(q,r,(i+1)%6);kutu(.62,.11,.13,mal(h,.35,coat=.4),((a[0]+b[0])/2,(a[1]+b[1])/2,.17),.014,(0,0,math.atan2(b[1]-a[1],b[0]-a[0])))
    K,M,B='#D2281E','#1F5FC4','#F6F3EA'
    ev(0,0,5,K);yol(0,0,4,K);yol(0,0,5,K);ev(0,0,3,K,1);yol(0,0,3,K)
    ev(0,0,1,M);yol(0,0,1,M);yol(0,0,0,M);ev(1,0,5,M);yol(1,0,4,M)
    ev(-1,1,4,B);yol(-1,1,3,B);ev(-1,0,2,B);yol(-1,0,2,B)
    kamera((.35,-6.1,5.6),(.15,-.38,.1),62,.10)

def hundred():
    dunya('#FFD9C0',.5);isik('AREA',(-4,-1,6),420,'#FFF0DC',3);isik('AREA',(5,3,4),160,'#FFB38A',3)
    ekle([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],mal('#A8321F',.85,.25,60,'#972A19'))
    def kart(t,h,yer,don,b=.95,w=1.5,u=2.2,ufak=1):
        v=[];r=.16
        for cx,cy,a0 in((w/2-r,u/2-r,0),(-w/2+r,u/2-r,90),(-w/2+r,-u/2+r,180),(w/2-r,-u/2+r,270)):
            for k in range(9):a=math.radians(a0+k*11.25);v.append((cx+r*math.cos(a),cy+r*math.sin(a)))
        n=len(v);V=[(a,c,0) for a,c in v]+[(a,c,.035) for a,c in v];o=ekle(V,[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],mal('#FBF3E0',.5),yer,.006);o.rotation_euler=don
        k=.1;V=[(a*(1-2*k/w),c*(1-2*k/u),.0375) for a,c in v];q=ekle(V,[tuple(range(n))],mal(h,.55));q.parent=o
        BE=mal('#FFFFFF',.45);yazi(t,b,BE,(0,0,.04),ebe=o)
        if ufak:yazi(t,.24,BE,(-w/2+.34,u/2-.33,.04),ebe=o);yazi(t,.24,BE,(w/2-.34,-u/2+.33,.04),(0,0,math.pi),ebe=o)
        return o
    L=[('1','#1E8E7E'),('27','#2C6FB7'),('50','#6A49A8'),('83','#C43A78'),('100','#E9A51C')]
    for i,(t,h) in enumerate(L):
        a=math.radians(45-i*22.5);R=3.05;kart(t,h,(-R*math.sin(a),-2.55+R*math.cos(a),.03+i*.045),(0,0,a),{1:1.35,2:.95,3:.68}[len(t)])
    # kapalı deste
    for k in range(9):kart('',"#2A2F52",(-.02+random.uniform(-.02,.02),-1.55+random.uniform(-.02,.02),.01+k*.045),(0,0,.12+random.uniform(-.02,.02)),1,1.5,2.2,0)
    SA=mal('#E9A51C',.4,metal=.4)
    for k in range(6):
        kutu(.1,1.0-.0*k,.01,SA,(-.02,-1.55,.45),.002,(0,0,.12+k*math.pi/6))
    prizma(40,.3,.02,mal('#2A2F52',.4),(-.02,-1.55,.45));yazi('?',.48,SA,(-.02,-1.56,.475),(0,0,.12))
    kamera((.0,-3.4,10.7),(0,-.52,0),56,.0)

def portale():
    dunya('#3550A8',1.15);TAS=mal('#A9AFC6',.9,.9,5,'#7E86A4');KOY=mal('#737BA0',.9,.9,4,'#565E86')
    ekle([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],mal('#3F7A62',.95,.9,5,'#2C5C55'))
    # basamaklar ve taş kemer
    for i in range(3):kutu(4.3-.55*i,1.9-.38*i,.2,TAS if i%2 else KOY,(0,.05+.12*i,.1+.2*i),.035)
    z0=.6;r=1.28;yk=1.25
    for s in(-1,1):
        for k in range(3):kutu(.5+random.uniform(-.03,.03),.66,.4,random.choice([TAS,KOY]),(s*(r+.05),.35,z0+.21+k*.415),.05,(0,0,random.uniform(-.04,.04)))
        kutu(.66,.8,.16,TAS,(s*(r+.05),.35,z0+.08),.03)
    n=11
    for i in range(n):
        a=math.pi*(i+.5)/n;b=.52 if i==n//2 else .46;kutu(.385,.66+(.14 if i==n//2 else 0),b+(.14 if i==n//2 else 0),random.choice([TAS,KOY]),((r+.05+(.06 if i==n//2 else 0))*math.cos(a),.35,z0+yk+(r+.05+(.06 if i==n//2 else 0))*math.sin(a)),.05,(0,math.pi/2-a,0))
    RU=mal('#7DF3FF',.4,isik=5)
    for i in range(1,n-1):
        a=math.pi*(i+.5)/n;h='ᚠᚱᛟᛗᛉᛏᛒ';
        for q in range(2):kutu(.03,.02,.16,RU,((r+.05)*math.cos(a)+(.05*(q*2-1)),.015,z0+yk+(r+.05)*math.sin(a)),.004,(0,math.pi/2-a+(.5 if q else -.5)*(1 if i%2 else -1),0))
    # dönen ışık: kutupsal girdap
    v=[];F=[];m=70;s=160;rr=r-.16
    def sin_(a):
        # kemer içi sınırı: üstte yarım daire, altta düz
        x,y=math.cos(a),math.sin(a);return rr if y>=0 else min(rr/max(1e-6,abs(x)),(yk)/max(1e-6,abs(y)))
    for i in range(m+1):
        for j in range(s):a=j/s*2*math.pi;q=sin_(a)*i/m;v.append((q*math.cos(a),0,q*math.sin(a)))
    F=[(i*s+j,i*s+(j+1)%s,(i+1)*s+(j+1)%s,(i+1)*s+j) for i in range(m) for j in range(s)]
    M=bpy.data.materials.new('girdap');M.use_nodes=True;o=ekle(v,F,M,(0,.42,z0+yk));ca=o.data.color_attributes.new('c','FLOAT_COLOR','POINT')
    def kar(a,b,t):return tuple(a[i]+(b[i]-a[i])*t for i in range(4))
    c0,c1,c2,c3=lin('#FFFFFF'),lin('#6FF0FF'),lin('#6A4BFF'),lin('#2A0F7A')
    for i in range(m+1):
        for j in range(s):
            a=j/s*2*math.pi;t=i/m;w=.5+.5*math.sin(3*a+9*t**.6*1.6+1.2*noise.noise(Vector((math.cos(a)*t*3,math.sin(a)*t*3,1))));w=w**2.2;g=kar(c3,c2,min(1,1.2*(1-t)+.25));g=kar(g,c1,w*(.35+.65*(1-t*.55)));g=kar(g,c0,max(0,1-t*4.2)+.12*w**5);ca.data[i*s+j].color=g
    nt=M.node_tree;b=nt.nodes['Principled BSDF'];at=nt.nodes.new('ShaderNodeVertexColor');at.layer_name='c';nt.links.new(at.outputs['Color'],b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=1.05;b.inputs['Base Color'].default_value=(0,0,0,1)
    isik('POINT',(0,-.75,1.7),60,'#7FD8FF',.5);isik('POINT',(0,-1.0,.9),40,'#9A7BFF',.4);isik('AREA',(-5,-5,6),620,'#C4D0FF',3);isik('SUN',(4,6,7),2.2,'#9FC0FF');isik('AREA',(4,-6,3),110,'#FFC98A',2,(0,-1,.4))
    # inciler
    def inci(x,y,z,q,h):top(q,mal(h,.16,coat=1),(x,y,z),n=40)
    for x,y,q,h in[(-1.62,-1.75,.27,'#E8352E'),(-1.02,-2.15,.27,'#F3B51F'),(1.15,-2.1,.27,'#2FA85A'),(1.75,-1.7,.27,'#2C79E0'),(.62,-1.62,.22,'#F7F3EA'),(-.55,-1.5,.2,'#B04BE0')]:inci(x,y,q,q,h)
    for x,y,z,q,h in[(-.72,-.35,1.25,.1,'#F3B51F'),(.55,-.3,2.25,.085,'#E8352E'),(.8,-.5,1.35,.11,'#2FA85A'),(-.35,-.3,2.55,.07,'#2C79E0')]:top(q,mal(h,.16,coat=1,isik=.25),(x,y,z),n=32)
    # orman, kayalar, mantarlar, uçuşan ışıklar
    for x,y,b in[(-3.1,1.6,1.5),(-2.5,3.2,2.0),(-4.2,2.6,2.1),(3.0,1.7,1.45),(2.5,3.4,2.1),(4.2,2.5,2.0),(-1.0,5,2.4),(1.1,5.2,2.5),(0,6.2,2.9),(-3.3,5,2.4),(3.5,5,2.5),(-5.5,4.5,2.4),(5.6,4.4,2.4)]:
        prizma(8,.13*b,.8*b,mal('#2A2230'),(x,y,0))
        for k in range(4):prizma(11,(.72-.15*k)*b,.85*b,mal(['#2C7A70','#358A7C','#256860'][(k+int(x*3))%3],.9,.7,6),(x,y,(.45+.5*k)*b),0,random.random(),.03*b)
    for i in range(16):
        x=random.choice([-1,1])*random.uniform(2.1,3.4);y=random.uniform(-2.2,.4);q=random.uniform(.08,.26);o=top(q,KOY,(x,y,q*.4),(1.2,1,.75),12);o.rotation_euler[2]=random.random()*3
    for x,y,b in[(-2.35,-1.2,1),(-2.6,-.85,.7),(2.45,-1.05,1),(2.2,-.75,.7)]:prizma(12,.05*b,.24*b,mal('#EFE6D2'),(x,y,0));top(.16*b,mal('#FF6A4A',.4,isik=.5),(x,y,.25*b),(1,1,.62))
    for i in range(40):top(random.uniform(.012,.028),mal(random.choice(['#FFE9A0','#9DF2FF']),.5,isik=14),(random.uniform(-3,3),random.uniform(-2,2),random.uniform(.4,3.6)),n=8)
    kamera((0.35,-8.6,2.15),(0,0,1.52),50,0)

globals()[AD]()
S.render.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.resolution_x=900;S.render.resolution_y=780;S.view_settings.view_transform='Standard';S.view_settings.look='None';S.render.image_settings.file_format='PNG';S.render.filepath='/tmp/kp/'+AD+'.png';bpy.ops.render.render(write_still=True)
from PIL import Image;Image.open(S.render.filepath).convert('RGB').save(Y+('/kutu.webp' if AD=='hundred' else '/kapak.webp'),quality=86,method=6)
