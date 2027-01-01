# Köyde dolaşan hayvanlar: yandan yürüyüş kareleri (Blender). python3 koy/uret/hayvan.py <çıktı> [örnek] ; birlestir.py atlası kurar. Hepsi sağa bakar
import bpy,sys,math,random,os
from mathutils import Vector
CK=sys.argv[1];ORN=int(sys.argv[2]) if len(sys.argv)>2 else 16;SEC=sys.argv[3].split(',') if len(sys.argv)>3 else None;os.makedirs(CK,exist_ok=True);pi=math.pi;KN=8
def lin(h): h=h.lstrip('#');return tuple(((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4))+(1,)
def sifir():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    global S,C,MT;S=bpy.context.scene;C=bpy.context.collection;MT={}
def mal(h,h2=None,ol=9,r=.9,isik=0):
    k=(h,h2,isik)
    if k in MT:return MT[k]
    m=bpy.data.materials.new('m');m.use_nodes=True;n=m.node_tree;b=n.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(h);b.inputs['Roughness'].default_value=r
    if isik:b.inputs['Emission Color'].default_value=lin(h);b.inputs['Emission Strength'].default_value=isik
    t=n.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=ol;t.inputs['Detail'].default_value=8;tc=n.nodes.new('ShaderNodeTexCoord');n.links.new(tc.outputs['Object'],t.inputs['Vector'])
    if h2:x=n.nodes.new('ShaderNodeValToRGB');x.color_ramp.elements[0].position=.42;x.color_ramp.elements[1].position=.58;x.color_ramp.elements[0].color=lin(h);x.color_ramp.elements[1].color=lin(h2);n.links.new(t.outputs['Fac'],x.inputs['Fac']);n.links.new(x.outputs['Color'],b.inputs['Base Color'])
    u=n.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.6;u.inputs['Distance'].default_value=.03;t2=n.nodes.new('ShaderNodeTexNoise');t2.inputs['Scale'].default_value=60;n.links.new(tc.outputs['Object'],t2.inputs['Vector']);n.links.new(t2.outputs['Fac'],u.inputs['Height']);n.links.new(u.outputs['Normal'],b.inputs['Normal']);MT[k]=m;return m
def et(P,m,vox=.018,yum=6):
    """P: zincirler [[(x,y,z,r),...],...]; küreler dizilip tek gövdeye kaynar"""
    V=[];F=[]
    for z in P:
        for a,b in zip(z,z[1:]) if len(z)>1 else [(z[0],z[0])]:
            d=math.dist(a[:3],b[:3]);n=max(1,int(d/(min(a[3],b[3])*.35)))
            for i in range(n+1):
                t=i/n;c=[a[j]+(b[j]-a[j])*t for j in range(4)];k=len(V);SN,RN=10,6
                V.append((c[0],c[1],c[2]+c[3]))
                for u in range(1,RN):
                    for v in range(SN):A=pi*u/RN;B=2*pi*v/SN;V.append((c[0]+c[3]*math.sin(A)*math.cos(B),c[1]+c[3]*math.sin(A)*math.sin(B),c[2]+c[3]*math.cos(A)))
                V.append((c[0],c[1],c[2]-c[3]));e=len(V)-1
                for v in range(SN):F.append((k,k+1+v,k+1+(v+1)%SN));F.append((e,e-SN+(v+1)%SN,e-SN+v))
                for u in range(RN-2):
                    for v in range(SN):q=k+1+u*SN;F.append((q+v,q+SN+v,q+SN+(v+1)%SN,q+(v+1)%SN))
    d=bpy.data.meshes.new('e');d.from_pydata(V,[],F);d.update();o=bpy.data.objects.new('e',d);C.objects.link(o);d.materials.append(m);q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=vox;q.use_smooth_shade=True;q=o.modifiers.new('s','SMOOTH');q.factor=.6;q.iterations=yum;return o
def bacak(x,y,z,boy,r,f,g=.5,m=1,diz=.1):
    """kalçadan yere iki boğumlu bacak; f: adım evresi 0..1"""
    a=math.sin(2*pi*f)*g;kal=max(0,math.cos(2*pi*f))*.22*boy;L=boy/2;dx=math.sin(a)*boy*.95;az=.0+kal;kx=x+dx*.45+diz*boy*m*(1 if kal else .5);return [(x,y,z,r*1.5),(kx,y,z-L*1.0+kal*.5,r),(x+dx,y,az+r*.8,r*.8),(x+dx+r*1.3,y,az+r*.6,r*.75)]
def dort(f,x1,x2,z,r,en,g=.45):
    return [bacak(x1,en,z,z,r,f,g,1,.05),bacak(x1,-en,z,z,r,f+.5,g,1,.05),bacak(x2,en,z,z,r,f+.5,g,-1,.12),bacak(x2,-en,z,z,r,f,g,-1,.12)]
def goz(x,y,z,r,h,isik=0):
    for s in(-1,1):bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=8,radius=r,location=(x,s*y,z));bpy.context.object.data.materials.append(mal(h,r=.1,isik=isik))
sl=lambda f,g:math.sin(2*pi*f)*g
def kopek(f,h='#B99A6B',h2='#A3845A',kara='#2A211B',s=1,kuy=1,isik=0,kur=0):
    z=.62*s;b=sl(2*f,.012);B=[(-.42*s,0,z+b,.175*s),(-.1*s,0,z+.01+b,.175*s),(.28*s,0,z+.03+b,.215*s)];K=[(.34*s,0,z+.1+b,.15*s),(.55*s,0,z+(.1 if kur else .28)+b,.12*s),(.6*s,0,z+(.1 if kur else .31)+b,.13*s)]
    ky=[(-.5*s,0,z+.05,.05*s),(-.72*s,0,z-.1,.055*s),(-.86*s,0,z-.24,.05*s)] if kur else [(-.5*s,0,z+.08,.045*s),(-.68*s,0,z+.22,.05*s),(-.66*s,0,z+.38,.05*s),(-.52*s,0,z+.4,.04*s)]
    et([B,K,ky]+dort(f,.26*s,-.42*s,z-.05,.058*s,.11*s),mal(h,h2));bz=z+(.1 if kur else .31)+b;et([[(.66*s,0,bz-.02,.085*s),(.84*s,0,bz-.05,.05*s)]],mal(kara if not kur else h,None if not kur else h2),.014,4);et([[(.9*s,0,bz-.035,.028*s)]],mal('#0D0B0A'),.01,2)
    for q in(-1,1):et([[(.55*s,q*.09*s,bz+.1,.04*s),(.52*s,q*.1*s,bz+(.24 if kur else .05),.018*s if kur else .04*s)]],mal(kara if not kur else h),.012,3)
    goz(.71*s,.065*s,bz+.045,.02*s,'#FFC23C' if isik else '#0A0806',isik)
def kedi(f,h,h2,isik=0):
    z=.27;b=sl(2*f,.006);et([[(-.24,0,z+b,.085),(.0,0,z+.0+b,.08),(.2,0,z+.01+b,.085)],[(.22,0,z+.04+b,.06),(.33,0,z+.11+b,.05)],[(.36,0,z+.13+b,.078)],[(-.3,0,z+.03,.028),(-.44,0,z+.1,.026),(-.5,0,z+.26,.026),(-.42,0,z+.36+sl(f,.02),.022)]]+dort(f,.18,-.24,z-.02,.027,.05,.5),mal(h,h2,14),.012,4);et([[(.43,0,z+.11+b,.032)]],mal(h,h2,14),.01,2)
    for q in(-1,1):et([[(.35,q*.045,z+.19+b,.026),(.35,q*.055,z+.25+b,.006)]],mal(h),.008,1)
    goz(.425,.034,z+.15+b,.016,'#C8F04A' if isik else '#3C5A1E',isik)
def tilki(f):
    z=.33;b=sl(2*f,.008);T=mal('#B4531C','#9C4215',12);et([[(-.3,0,z+b,.09),(0,0,z+.01+b,.088),(.24,0,z+.02+b,.1)],[(.26,0,z+.07+b,.075),(.4,0,z+.15+b,.07)],[(-.36,0,z+.02,.04),(-.58,0,z-.04,.085),(-.78,0,z-.1,.07)]],T,.014,5);et(dort(f,.22,-.3,z-.03,.027,.055,.5),mal('#2A1510'),.012,3);et([[(-.8,0,z-.105,.06),(-.9,0,z-.12,.03)],[(.5,0,z+.1+b,.035)]],mal('#E6DCCB'),.012,3);et([[(.42,0,z+.16+b,.078),(.52,0,z+.13+b,.045),(.62,0,z+.115+b,.022)]],T,.01,3)
    for q in(-1,1):et([[(.4,q*.05,z+.23+b,.032),(.39,q*.06,z+.33+b,.008)]],mal('#2A1510'),.009,1)
    goz(.5,.045,z+.17+b,.014,'#FFD24A',4)
def koyun(f):
    random.seed(3);z=.5;b=sl(2*f,.008);Y=[[(-.34,0,z+b,.24),(0,0,z+.02+b,.26),(.28,0,z+.02+b,.24)]]
    for i in range(70):a=random.uniform(0,2*pi);x=random.uniform(-.5,.45);r=.25*math.sqrt(max(.1,1-(x/.62)**2));Y.append([(x,r*math.cos(a),z+.02+b+r*math.sin(a),.05)])
    et(Y,mal('#CFC6B2','#B8AD95',16),.02,2);K=mal('#2B2420');et([[(.42,0,z+.18+b,.09),(.56,0,z+.24+b,.085),(.7,0,z+.14+b,.06)]]+[[(.52,q*.07,z+.29+b,.03),(.48,q*.18,z+.24+b,.025)] for q in(-1,1)]+dort(f,.26,-.32,z-.1,.032,.1,.38),K,.014,4)
def esek(f):
    z=.82;b=sl(2*f,.012);T=mal('#6E6358','#5C5249',8);et([[(-.5,0,z+b,.2),(0,0,z-.02+b,.215),(.4,0,z+.02+b,.2)],[(.45,0,z+.1+b,.15),(.72,0,z+.42+b,.1),(.76,0,z+.5+b,.1),(.98,0,z+.3+b,.07)],[(-.66,0,z+.05,.03),(-.74,0,z-.25,.022),(-.74,0,z-.42,.045)]]+dort(f,.4,-.5,z-.08,.05,.12,.36)+[[(.72,q*.05,z+.58+b,.035),(.66,q*.1,z+.74+b,.045),(.62,q*.13,z+.9+b,.018)] for q in(-1,1)],T,.022,5);et([[(1.0,0,z+.275+b,.066)]],mal('#D5CABA'),.014,3);et([[(.5,0,z+.3+b,.035),(.68,0,z+.56+b,.035)],[(-.4,0,z+.2+b,.02),(.45,0,z+.23+b,.02)]],mal('#2A231E'),.014,2);goz(.84,.085,z+.47+b,.02,'#0A0806')
    et([[(-.12,0,z+.16+b,.12),(.14,0,z+.17+b,.12)],[(-.12,.17,z+.03+b,.07),(.14,.17,z+.03+b,.07)],[(-.12,-.17,z+.03+b,.07),(.14,-.17,z+.03+b,.07)]],mal('#7E1F1B','#C98A2E',22),.018,3)
def inek(f):
    z=.95;b=sl(2*f,.01);T=mal('#E4DACB','#3A2419',2.3);et([[(-.66,0,z+b,.28),(0,0,z-.04+b,.31),(.55,0,z+b,.28)],[(.62,0,z+.1+b,.19),(.92,0,z+.24+b,.14),(.98,0,z+.27+b,.14),(1.2,0,z+.07+b,.085)],[(-.92,0,z+.12,.03),(-1.0,0,z-.3,.022),(-1.0,0,z-.46,.05)]]+dort(f,.5,-.66,z-.14,.065,.17,.32)+[[(.93,q*.13,z+.34+b,.035),(.9,q*.28,z+.32+b,.05)] for q in(-1,1)],T,.028,5);et([[(1.22,0,z+.05+b,.08)],[(-.35,0,z-.34,.12)]],mal('#C59A8B'),.02,3);goz(1.07,.12,z+.27+b,.025,'#0A0806')
    for q in(-1,1):et([[(.96,q*.1,z+.42+b,.03),(1.0,q*.2,z+.5+b,.024),(1.04,q*.19,z+.62+b,.008)]],mal('#D8CDB4'),.012,1)
def kus2(x,y,z,f,g,h,r=.014):
    a=math.sin(2*pi*f)*g;k=max(0,math.cos(2*pi*f))*.05;return [(x,y,z,r*1.6),(x+a*.3-.02,y,z*.5+k,r),(x+a,y,k+.01,r),(x+a+.05,y,k+.008,r*.8)]
def tavuk(f,horoz=0,h='#8A4A22',h2='#5E2E16'):
    z=.19 if not horoz else .24;b=sl(2*f,.008);yu=sl(2*f,.025);s=1.2 if horoz else 1;G=mal(h,h2,26);et([[(-.13*s,0,z+.1+b,.07*s),(0,0,z+.07+b,.1*s),(.1*s,0,z+.11+b,.085*s)],[(.12*s,0,z+.15+b,.06*s),(.17*s+yu,0,z+.27*s+b,.042*s),(.18*s+yu,0,z+.31*s+b,.042*s)]],G,.01,4)
    if horoz:
        for i in range(7):t=i/6;et([[(-.16,0,z+.14+b,.035),(-.3-.06*t,(t-.5)*.06,z+.36-.1*t,.03),(-.42-.02*t,(t-.5)*.08,z+.28-.24*t,.012)]],mal('#14302A' if i%2 else '#0E1418'),.01,2)
    else:et([[(-.15,0,z+.14+b,.05),(-.26,0,z+.24+b,.03)]],mal(h2),.01,2)
    et([[(.17*s+yu+.02*i,0,z+.37*s+b-.006*i*i,.016*s)] for i in range(-1,3)]+[[(.215*s+yu,0,z+.26*s+b,.016*s)]],mal('#B01A16'),.007,1);et([[(.22*s+yu,0,z+.305*s+b,.014),(.26*s+yu,0,z+.295*s+b,.004)]],mal('#D8A33A'),.005,1);et([kus2(.0,.04,z,f,.09,0),kus2(.0,-.04,z,f+.5,.09,0)],mal('#C98F35'),.008,1);goz(.195*s+yu,.036*s,z+.315*s+b,.008,'#0A0806')
def kaz(f):
    z=.22;b=sl(2*f,.01);yu=sl(2*f,.02);G=mal('#DAD6CC','#C2BDB1',14);et([[(-.26,0,z+.16+b,.06),(-.1,0,z+.1+b,.13),(.1,0,z+.11+b,.14),(.2,0,z+.16+b,.1)],[(.22,0,z+.2+b,.07),(.28+yu,0,z+.4+b,.04),(.3+yu,0,z+.52+b,.04),(.33+yu,0,z+.56+b,.055)],[(-.3,0,z+.2+b,.04),(-.38,0,z+.24+b,.02)]],G,.012,4);et([[(.38+yu,0,z+.55+b,.03),(.47+yu,0,z+.535+b,.016)],kus2(.02,.06,z,f,.1,0,.02),kus2(.02,-.06,z,f+.5,.1,0,.02)],mal('#D0722A'),.01,2);goz(.35+yu,.045,z+.58+b,.01,'#0A0806')
def kirpi(f):
    random.seed(2);z=.1;et([[(-.08,0,z,.085),(.06,0,z,.085)]],mal('#3A2A1E'),.01,2);et([[(.13,0,z-.01,.05),(.22,0,z-.035,.02)]]+[kus2(x,y,.05,f+e,.04,0,.012) for x,y,e in((.08,.05,0),(.08,-.05,.5),(-.09,.05,.5),(-.09,-.05,0))],mal('#8A6B4C'),.007,2);et([[(.235,0,z-.03,.012)]],mal('#0A0806'),.005,1);goz(.17,.035,z+.01,.008,'#0A0806')
    for i in range(420):
        u=Vector((random.gauss(0,1),random.gauss(0,1),abs(random.gauss(0,1)))).normalized()
        if u.x>.72:continue
        p=Vector((-.01+u.x*.14,u.y*.088,z+u.z*.088));d=(u+Vector((-.5,0,.2))).normalized();bpy.ops.mesh.primitive_cone_add(vertices=3,radius1=.006,depth=.055,location=p+d*.022);o=bpy.context.object;o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y');o.data.materials.append(mal('#B8A184' if i%2 else '#4A3A2C'))
def kanat(f,ac,R,m,en,z=0,uc=0):
    """çırpan kanat: f evre; gövdeden iki boğum"""
    a=math.sin(2*pi*f)*ac;b=math.sin(2*pi*f-.9)*ac*.9
    for q in(-1,1):
        L=R*.45;p1=(0,q*L*math.cos(a),z+L*math.sin(a));p2=(-.1*R,p1[1]+q*R*.6*math.cos(a+b*.5),p1[2]+R*.6*math.sin(a+b*.5));V=[(en*.6,q*.02,z),(-en*.6,q*.02,z),(en*.7+p1[0],p1[1],p1[2]),(-en*.65,p1[1],p1[2]),p2,(-en*.75-.1*R,(p1[1]+p2[1])/2,(p1[2]+p2[2])/2-.01)];d=bpy.data.meshes.new('k');d.from_pydata(V,[],[(0,2,3,1),(2,4,5,3)]);d.update();o=bpy.data.objects.new('k',d);C.objects.link(o);d.materials.append(m);w=o.modifiers.new('s','SOLIDIFY');w.thickness=.012
def baykus(f):
    T=mal('#8C7656','#57462F',18);et([[(-.16,0,0,.05),(0,0,.0,.1),(.12,0,.03,.085)],[(.17,0,.06,.085)],[(-.2,0,-.01,.04),(-.3,0,-.02,.03)]],T,.011,4);kanat(f,.75,.62,T,.17,.03);et([[(.235,0,.05,.05)]],mal('#D9C7A2'),.01,3);goz(.265,.035,.075,.017,'#FFB52E',5);et([[(.285,0,.04,.01),(.3,0,.02,.005)]],mal('#1A130C'),.005,1)
def yarasa(f):
    T=mal('#15100F');et([[(-.05,0,0,.03),(.04,0,.01,.036)],[(.08,0,.03,.03)],[(.075,.018,.055,.01),(.07,.025,.085,.004)],[(.075,-.018,.055,.01),(.07,-.025,.085,.004)]],T,.006,2);kanat(f,.95,.3,T,.1,.01)
def karga(f):
    T=mal('#0D0E12');et([[(-.14,0,0,.035),(0,0,0,.06),(.1,0,.02,.05)],[(.15,0,.04,.042)],[(.19,0,.035,.018),(.25,0,.025,.006)],[(-.18,0,0,.035),(-.28,0,-.01,.04)]],T,.009,3);kanat(f,.8,.48,T,.13,.02)
def leylek(f):
    T=mal('#E2DDD0');et([[(-.12,0,0,.05),(0,0,0,.08),(.12,0,.02,.06)],[(.15,0,.03,.03),(.38,0,.06,.025)],[(.4,0,.06,.035)]],T,.01,3);et([[(.44,0,.055,.014),(.6,0,.03,.006)],[(-.16,0,-.02,.012),(-.5,0,-.04,.01)]],mal('#B83A1E'),.007,1);kanat(f*.5,.35,.85,T,.17,.03);et([[(-.2,0,0,.03)]],mal('#14110F'),.01,1)
# ad: [çizim, genişlik(m), yükseklik(m), zemin]
H={'kangal':(kopek,2.1,1.35,1),'tavuk':(tavuk,.72,.66,1),'horoz':(lambda f:tavuk(f,1,'#7A2A12','#B8641E'),1.0,.86,1),'sarman':(lambda f:kedi(f,'#B8702C','#8F4F1A'),1.15,.8,1),'koyun':(koyun,1.5,1.05,1),'esek':(esek,2.2,1.9,1),'inek':(inek,2.6,1.75,1),'kaz':(kaz,1.05,1.0,1),
'kurt':(lambda f:kopek(f,'#5C5A58','#3E3C3B','#2A2827',1.05,1,6,1),2.1,1.2,1),'tilki':(tilki,1.75,.78,1),'karakedi':(lambda f:kedi(f,'#16141A','#1E1B22',6),1.15,.8,1),'kirpi':(kirpi,.56,.34,1),'baykus':(baykus,1.5,1.2,0),'yarasa':(yarasa,.75,.62,0),'karga':(karga,1.15,.95,0),'leylek':(leylek,2.0,1.3,0)}
GC={'kurt','tilki','karakedi','kirpi','baykus','yarasa'}
for ad,(ciz,w,h,ye) in H.items():
    if SEC and ad not in SEC:continue
    for k in range(KN):
        sifir();ciz(k/KN);d=bpy.data.worlds.new('w');S.world=d;d.use_nodes=True;b=d.node_tree.nodes['Background'];gc=ad in GC;b.inputs[0].default_value=lin('#33486E' if gc else '#A9AEB4');b.inputs[1].default_value=.75 if gc else .75
        l=bpy.data.lights.new('l','SUN');l.energy=2.6 if gc else 2.2;l.color=lin('#A8C2F2' if gc else '#F2E2C8')[:3];l.angle=.2;o=bpy.data.objects.new('l',l);C.objects.link(o);o.rotation_euler=(.55,-.55,.2)
        c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=max(w,h);o=bpy.data.objects.new('c',c);C.objects.link(o);e=.42;hz=h*.42 if ye else 0;o.location=(0,-10*math.cos(e),10*math.sin(e)+hz);o.rotation_euler=(pi/2-e,0,0);S.camera=o
        B=176;S.render.engine='CYCLES';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=round(B*w/max(w,h));S.render.resolution_y=round(B*h/max(w,h));S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA';S.render.filepath=os.path.join(CK,f'{ad}-{k}.png');bpy.ops.render.render(write_still=True)
    print('HAYVAN',ad,flush=True)
