# Kutu resimleri: One Z Hundred, Portale von Molthar. python3 ortak/uret/kapak3.py <hundred|portale> <gabarito-900.ttf> [örnek sayısı]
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
