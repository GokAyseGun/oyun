# Gerçek iskelet oranlı dört ayaklılar: kurt, tilki, kara kedi, sarman, kangal. Gövdeler CC0 (Quaternius; github.com/mintdotgg/free-low-poly-models), yürüyüş ve kürk burada kurulur.
# python3 koy/uret/gecehay.py <glb klasörü> <çıktı> [örnek] [hayvan] ; koy/hayvan2.webp yazar. 8 sütun: 2 satır yürüyüş (16 kare), 1 satır yeri koklama, kurtta 1 satır uluma
import bpy,sys,os,math,numpy as np
from PIL import Image
GL,CK=sys.argv[1:3];ORN=int(sys.argv[3]) if len(sys.argv)>3 else 20;SEC=sys.argv[4] if len(sys.argv)>4 else '';os.makedirs(CK,exist_ok=True);pi=math.pi;KW,KH=160,112
ss=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b-a),0,1))
def yukle(f,sv=2):
    bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=f);o=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.vertices)>100][0];m=o.data;M=np.array(o.matrix_world);V=np.array([v.co for v in m.vertices]);V=(M[:3,:3]@V.T).T+M[:3,3];F=[list(p.vertices) for p in m.polygons]
    R=[list(s.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value)[:3] for s in m.materials];C=[R[p.material_index] for p in m.polygons];u,ix=np.unique(np.round(V,5),axis=0,return_inverse=True);ix=ix.ravel();F=[[int(ix[i]) for i in f] for f in F];ok=[i for i,f in enumerate(F) if len(set(f))==len(f)];F=[F[i] for i in ok];C=np.array([C[i] for i in ok]);V=np.stack([-u[:,1],u[:,0],u[:,2]],1);V[:,2]-=V[:,2].min();V[:,0]-=(V[:,0].max()+V[:,0].min())/2
    # köşeli gövde yumuşatılır; yüz renkleri taşınır
    d=bpy.data.meshes.new('a');d.from_pydata(V.tolist(),[],F);renk,ri=np.unique(C,axis=0,return_inverse=True)
    for i in range(len(renk)):d.materials.append(bpy.data.materials.new(str(i)))
    for p,i in zip(d.polygons,ri.ravel()):p.material_index=int(i)
    q=bpy.data.objects.new('a',d);bpy.context.scene.collection.objects.link(q);w=q.modifiers.new('s','SUBSURF');w.levels=sv;w.render_levels=sv;e=q.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();V=np.array([v.co for v in e.vertices]);F=np.array([list(p.vertices) for p in e.polygons]);FC=renk[[p.material_index for p in e.polygons]];VC=np.zeros((len(V),3));n=np.zeros(len(V));np.add.at(VC,F.ravel(),np.repeat(FC,4,0));np.add.at(n,F.ravel(),1);return V,F,VC/n[:,None]
def dis(p,a,b):
    a,b=np.array(a),np.array(b);ab=b-a;t=np.clip(((p-a)@ab)/(ab@ab),0,1);return np.hypot(*(p-a-t[:,None]*ab).T)
rot=lambda a:np.array([[math.cos(a),-math.sin(a)],[math.sin(a),math.cos(a)]])
aci=lambda v:math.atan2(v[1],v[0])
class Hay:
    def __init__(s,ad,b,sv):
        s.b=b;s.V,s.F,s.C=yukle(f'{GL}/{b["f"]}.glb',sv);V=s.V;r=b['r'];XZ=V[:,[0,2]];s.W=[]
        for L in b['L']: # bacak: [yan, kalça, diz, bilek, pati]
            y,H,K,A,P=L;D=np.stack([dis(XZ,H,K),dis(XZ,K,A),dis(XZ,A,P)],1);yn=ss(V[:,1]*y,b['o'][0],b['o'][1]);w=(1-ss(D.min(1),r*1.0,r*2.1))*yn;alt=ss(V[:,2],b['z']+r*.9,b['z']-r*.4);w=np.maximum(w*(1-ss(V[:,2],H[1]-r*.2,H[1]+r*1.6)),alt*yn*(D.min(1)<r*2.6));q=1/(D**4+(r*.25)**4);s.W.append((w,q/q.sum(1,keepdims=True)))
        t=sum(w for w,_ in s.W);s.top=np.maximum(t,1);s.bc=1-np.minimum(t,1);s.nb=ss(V[:,0],*b['boyun'])*s.bc;s.ky=ss(-V[:,0],*b['kuyruk'])*(V[:,2]>b.get('kz',0))*(1-ss(np.abs(V[:,1]),b['o'][1]*1.0,b['o'][1]*2.4)*(-V[:,0]<b['kuyruk'][1]));s.C=b['renk'](V,s.C)
        # kürk: yüzeye dağılmış ince tutamlar
        g=np.random.default_rng(4);T=np.concatenate([s.F[:,[0,1,2]],s.F[:,[0,2,3]]]);al=np.linalg.norm(np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]),axis=1);n=b['tuy'];i=g.choice(len(T),n,p=al/al.sum());u=g.random((n,2));u=np.where((u.sum(1)>1)[:,None],1-u,u);s.tt=T[i];s.tb=np.stack([1-u.sum(1),u[:,0],u[:,1]],1);s.tr=g.random(n);s.ty=g.normal(size=(n,3));p=(V[s.tt]*s.tb[...,None]).sum(1);s.tc=(s.C[s.tt]*s.tb[...,None]).sum(1)*(.62+.75*g.random(n))[:,None];s.tl=b['boy'](p)*(.6+.8*s.tr)
    def poz(s,f=None,bas=0,ulu=0,kf=0):
        """f: adım evresi 0..1 (None durur), bas: baş yere iner 0..1, ulu: baş göğe kalkar 0..1"""
        b=s.b;V=s.V;yur=f is not None;sl=(lambda k,o=0:math.sin(2*pi*(f*k+o))) if yur else (lambda k,o=0:0);br=b['bob'];dz=-br*.5+br*sl(2,.1)-bas*b['cok'];B=V.copy();eg=.014*sl(2)+bas*b['egim'];ox=(b['L'][0][1][0]+b['L'][2][1][0])/2;oz=b['L'][0][1][1];R=rot(-eg);govde=lambda q:(np.asarray(q)-[ox,oz])@R.T+[ox,oz+dz]
        g=govde(V[:,[0,2]]);B[:,0],B[:,2]=g[:,0],g[:,1];B[:,1]+=.25*br*sl(1)*np.sin((V[:,0]-ox)*2.2/max(.3,abs(V[:,0]).max()))
        # kuyruk: dibinden ucuna dalga
        k0=-b['kuyruk'][0];u=np.clip(-(V[:,0]-k0)/max(1e-6,(k0-V[:,0].min())),0,1)*s.ky;B[:,1]+=s.ky*u*b['kyl']*(math.sin(2*pi*((f if yur else kf))-1.1)) ;B[:,2]+=s.ky*u*b['kyl']*.4*sl(2,.3)+s.ky*u*ulu*b['kyl']*-.5
        O=np.zeros_like(V);t=np.zeros(len(V))
        for j,((y,H,K,A,P),(w,q)) in enumerate(zip(b['L'],s.W)):
            on=j<2;H,K,A,P=map(np.array,(H,K,A,P));S=b['adim'];bt=.63;orta=H[0]+b['ileri'][0 if on else 1];yer=min(P[1],b['yer'])
            if yur:
                e=(f+b['ev'][j])%1
                if e<bt:u=e/bt;px=orta+S*(.5-u);pz=yer;th=-.55*ss(u,.72,1)*b['topuk']+.10*(1-ss(u,0,.15))
                else:u=(e-bt)/(1-bt);v=.5-.5*math.cos(pi*u);px=orta+S*(-.5+v);pz=yer+b['kal']*math.sin(pi*u)**.8*(1.15-.3*u);th=-.55*b['topuk']*(1-ss(u,.15,.75))+(.55 if on else .15)*-math.sin(pi*min(1,u*1.15))*(1 if on else 0)+.10*ss(u,.8,1)
            else:px=orta+b['dur'][j]*S;pz=yer;th=0
            a0=A-P;rt=b['ayak'][0 if on else 1]-aci(a0) # dinlenmede bileğin duruşu
            Ra=rot(rt+th);P2=np.array([px,pz]);A2=P2+Ra@a0;H2=govde(H);l1,l2=np.hypot(*(K-H)),np.hypot(*(A-K));d=A2-H2;D=np.hypot(*d);m=(l1+l2)*.992
            if D>m:A2=H2+d/D*m;P2=A2-Ra@a0;d=A2-H2;D=m
            D=max(D,abs(l1-l2)*1.05);c=np.clip((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1);yon=1 if (not on) else -1;K2=H2+rot(aci(d)+yon*math.acos(c))@np.array([l1,0]);X=V[:,[0,2]];R1=rot(aci(K2-H2)-aci(K-H));R2=rot(aci(A2-K2)-aci(A-K));G=q[:,0:1]*((X-H)@R1.T+H2)+q[:,1:2]*((X-K)@R2.T+K2)+q[:,2:3]*((X-A)@Ra.T+A2);O[:,0]+=w*G[:,0];O[:,2]+=w*G[:,1];O[:,1]+=w*B[:,1];t+=w
        T=s.top;B=B*(1-np.minimum(t/T,1))[:,None]+O/T[:,None]
        # boyun ve baş: iki boğumlu
        N=govde(b['N']);N2=govde(b['N2']);a1=-bas*b['in1']+ulu*b['ul1']+.03*sl(2,.25);a2=-bas*b['in2']+ulu*b['ul2']-.03*sl(2,.25);w1=s.nb;w2=ss(V[:,0],*b['kafa'])*s.bc
        def don(Q,N,a,w):
            th=a*w;x,z=Q[:,0]-N[0],Q[:,2]-N[1];Q=Q.copy();Q[:,0]=N[0]+x*np.cos(th)-z*np.sin(th);Q[:,2]=N[1]+x*np.sin(th)+z*np.cos(th);return Q
        n2=don(np.array([[N2[0],0,N2[1]]]),N,a1,np.array([1.]))[0];B=don(B,N,a1,w1);return don(B,(n2[0],n2[2]),a2,w2)
def lin(h):h=h.lstrip('#');return np.array([((int(h[i:i+2],16)/255+.055)/1.055)**2.4 for i in(0,2,4)])
def gur(V,o,t=3):
    """düşük frekanslı leke"""
    g=np.random.default_rng(t);return sum(np.sin(V@(g.normal(size=3)*o)+g.random()*6) for _ in range(6))/3.5
kar=lambda a,b,w:a*(1-w)[:,None]+b*w[:,None]
def r_kurt(V,C):
    l=C.mean(1);k=ss(V[:,2],.5,.78);c=kar(np.tile(lin('#8C867C'),(len(V),1)),np.tile(lin('#3E3B39'),(len(V),1)),np.clip(k+.25*gur(V,7),0,1));c=kar(c,np.tile(lin('#B3AA9B'),(len(V),1)),(1-ss(V[:,2],.47,.6))*.7*(V[:,2]>.3));c=kar(c,np.tile(lin('#5C564E'),(len(V),1)),(1-ss(V[:,2],.1,.42))*.6);c=kar(c,np.tile(lin('#1D1A19'),(len(V),1)),ss(-V[:,0],.72,.9)*.8);ys=(l>.3)*ss(V[:,0],.55,.7);return np.where((l<.035)[:,None]&(V[:,0]>.6)[:,None],lin('#0C0A0A'),kar(c,np.tile(lin('#C4BBAA'),(len(V),1)),ys*.75))
def r_tilki(V,C):
    l=C.mean(1);ko=C[:,0]>C[:,2]*2.2;c=np.where(ko[:,None],np.tile(lin('#A9501F'),(len(V),1)),np.where((l>.12)[:,None],lin('#DCD2C2'),lin('#1C1412')));c=c*(1+.22*gur(V,8))[:,None];return kar(c,np.tile(lin('#6E3214'),(len(V),1)),ss(V[:,2],.68,.82)*.4*ko)
def r_kara(V,C):
    c=np.tile(lin('#141318'),(len(V),1))*(1+.35*gur(V,30))[:,None];return c
def r_sarman(V,C):
    s=np.sin(V[:,0]*150+4*gur(V,26,5)+V[:,2]*20);c=kar(np.tile(lin('#C27A34'),(len(V),1)),np.tile(lin('#7C4216'),(len(V),1)),ss(s,.15,.75)*ss(V[:,2],.03,.12)*.85);return kar(c,np.tile(lin('#E3CDAE'),(len(V),1)),np.maximum((1-ss(V[:,2],.012,.03)),(1-ss(V[:,2],.095,.125))*(V[:,2]>.085)*(1-ss(np.abs(V[:,1]),.008,.02)))*.7)
def r_kangal(V,C):
    c=np.tile(lin('#C2A374'),(len(V),1))*(1+.16*gur(V,11))[:,None];c=kar(c,np.tile(lin('#DDCBA8'),(len(V),1)),(1-ss(V[:,2],.05,.3))*.5);m=np.maximum(ss(V[:,0],.37,.42),ss(V[:,0],.29,.33)*ss(np.abs(V[:,1]),.055,.075)*ss(V[:,2],.5,.53));return kar(c,np.tile(lin('#1B1512'),(len(V),1)),m*.95)
# L: önde sol, önde sağ, arkada sol, arkada sağ. ev: yanal sıralı dört vuruşlu yürüyüş
EV=(.25,.75,0,.5)
B={'kurt':dict(goz=(.80,.06,.80,.017,'#FFC65A'),f='low-poly-gray-wolf',olc=1,ol=2.12,renk=r_kurt,r=.075,o=(.012,.05),z=.44,yer=0,L=[(y,(.42,.60),(.31,.42),(.385,.10),(.47,0)) for y in(1,-1)]+[(y,(-.25,.60),(-.13,.42),(-.42,.30),(-.30,0)) for y in(1,-1)],boyun=(.38,.72),kafa=(.62,.76),N=(.42,.62),N2=(.66,.74),kuyruk=(.36,.5),kz=.3,kyl=.09,bob=.022,adim=.62,ileri=(.02,-.05),kal=.10,topuk=1,ayak=(2.05,1.98),dur=(.1,-.12,-.08,.12),ev=EV,in1=1.12,in2=-.1,ul1=.62,ul2=.55,cok=.03,egim=.06,tuy=42000,boy=lambda p:.030+.030*ss(p[:,0],.3,.5)*(1-ss(p[:,0],.68,.78))+.035*ss(-p[:,0],.4,.55)-.018*(1-ss(p[:,2],.25,.5))*(p[:,0]>-.45)-.016*ss(p[:,0],.72,.8)),
'tilki':dict(goz=(.79,.06,.72,.015,'#FFD77A'),f='low-poly-red-fox',olc=.56,ol=2.12,renk=r_tilki,r=.07,o=(.012,.045),z=.43,yer=0,L=[(y,(.40,.60),(.30,.42),(.40,.09),(.45,0)) for y in(1,-1)]+[(y,(-.22,.58),(-.12,.41),(-.40,.27),(-.27,0)) for y in(1,-1)],boyun=(.36,.70),kafa=(.62,.75),N=(.40,.62),N2=(.65,.70),kuyruk=(.33,.46),kz=.28,kyl=.10,bob=.02,adim=.66,ileri=(.02,-.04),kal=.13,topuk=1,ayak=(2.05,2.0),dur=(.1,-.12,-.08,.12),ev=EV,in1=1.15,in2=-.15,ul1=0,ul2=0,cok=.04,egim=.07,tuy=42000,boy=lambda p:.024+.055*ss(-p[:,0],.42,.6)+.02*ss(p[:,0],.35,.5)*(1-ss(p[:,0],.66,.74))-.014*(1-ss(p[:,2],.25,.48))*(p[:,0]>-.45)-.012*ss(p[:,0],.72,.8))}
KD=dict(f='cat',olc=1.12,ol=.60,r=.0185,o=(.003,.012),z=.1,yer=0,L=[(1,(.082,.165),(.066,.112),(.106,.03),(.125,.003)),(-1,(.082,.165),(.054,.108),(.006,.028),(.012,.002)),(1,(-.14,.165),(-.100,.108),(-.148,.045),(-.14,.006)),(-1,(-.14,.165),(-.102,.112),(-.158,.048),(-.152,.010))],boyun=(.09,.15),kafa=(.135,.165),N=(.10,.175),N2=(.145,.20),kuyruk=(.168,.185),kz=.19,kyl=.03,bob=.006,adim=.155,ileri=(.005,-.004),kal=.03,topuk=.8,ayak=(1.95,1.85),dur=(.12,-.1,-.1,.1),ev=EV,in1=1.05,in2=-.1,ul1=0,ul2=0,cok=.012,egim=.05,tuy=30000,boy=lambda p:.0072+.004*ss(p[:,2],.2,.3)*(p[:,0]<-.15)-.003*ss(p[:,0],.15,.2))
B['karakedi']={**KD,'renk':r_kara,'goz':(.188,.028,.212,.0068,'#C6F05A')};B['sarman']={**KD,'renk':r_sarman}
B['kangal']=dict(f='dog',olc=1.72,ol=1.32,renk=r_kangal,r=.05,o=(.008,.03),z=.2,yer=.005,L=[(1,(.20,.33),(.19,.20),(.315,.055),(.36,.012)),(-1,(.20,.33),(.165,.20),(.085,.055),(.115,.012)),(1,(-.27,.33),(-.145,.20),(-.20,.095),(-.155,.01)),(-1,(-.27,.33),(-.15,.20),(-.215,.095),(-.185,.01))],boyun=(.16,.32),kafa=(.25,.34),N=(.20,.36),N2=(.28,.50),kuyruk=(.335,.38),kz=.3,kyl=.05,bob=.012,adim=.33,ileri=(.02,-.02),kal=.06,topuk=.9,ayak=(2.0,1.95),dur=(.12,-.1,-.1,.1),ev=EV,in1=1.15,in2=.1,ul1=0,ul2=0,cok=.02,egim=.05,tuy=34000,boy=lambda p:.015+.008*ss(p[:,0],.1,.25)*(1-ss(p[:,0],.3,.36))-.006*ss(p[:,0],.34,.4))
SIRA=['kurt','tilki','karakedi','sarman','kangal'];GUN={'sarman','kangal'}
def ciz(h,V,ad,f):
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=S.collection;F=h.F;n=len(V);A=V[F[:,2]]-V[F[:,0]];Bv=V[F[:,3]]-V[F[:,1]];fn=np.cross(A,Bv);N=np.zeros_like(V);np.add.at(N,F.ravel(),np.repeat(fn,4,0));N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-12
    p=(V[h.tt]*h.tb[...,None]).sum(1);q=(N[h.tt]*h.tb[...,None]).sum(1);q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9;geri=np.array([-1.,0,-.28]);geri=geri-q*(q@geri)[:,None];yn=q*.55+geri*.95+h.ty*.16;yn/=np.linalg.norm(yn,axis=1,keepdims=True);yt=np.cross(yn,q);yt/=np.linalg.norm(yt,axis=1,keepdims=True)+1e-9;k=h.tl[:,None];g=k*.085+h.b['ol']*.0006;T=np.stack([p-yt*g,p+yt*g,p+yn*k],1).reshape(-1,3);VV=np.concatenate([V,T]);FF=F.tolist()+(np.arange(len(T)).reshape(-1,3)+n).tolist();R=np.concatenate([h.C*.8,np.repeat(h.tc,3,0)])
    d=bpy.data.meshes.new('h');d.from_pydata(VV.tolist(),[],FF);d.polygons.foreach_set('use_smooth',[1]*len(FF));a=d.color_attributes.new('r','FLOAT_COLOR','POINT');a.data.foreach_set('color',np.concatenate([np.clip(R,0,1),np.ones((len(R),1))],1).ravel());m=bpy.data.materials.new('m');m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.78;c=nt.nodes.new('ShaderNodeVertexColor');c.layer_name='r';nt.links.new(c.outputs['Color'],b.inputs['Base Color']);d.materials.append(m);o=bpy.data.objects.new('h',d);C.objects.link(o)
    gc=ad not in GUN;ol=h.b['ol']
    if 'goz' in h.b: # karanlıkta ışığı geri veren gözler
        x,y,z,r,rk=h.b['goz']
        for sy in(-1,1):
            i=int(np.argmin(((h.V-[x,sy*y,z])**2).sum(1)));bpy.ops.mesh.primitive_uv_sphere_add(segments=10,ring_count=8,radius=r,location=(V[i]+N[i]*(h.b['boy'](h.V[i:i+1])[0]*.35)).tolist());m2=bpy.data.materials.new('g');m2.use_nodes=True;b2=m2.node_tree.nodes['Principled BSDF'];b2.inputs['Base Color'].default_value=(*lin(rk),1);b2.inputs['Emission Color'].default_value=(*lin(rk),1);b2.inputs['Emission Strength'].default_value=3.2;bpy.context.object.data.materials.append(m2)
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;z=w.node_tree.nodes['Background'];z.inputs[0].default_value=(*lin('#3E5578' if gc else '#A9AEB4'),1);z.inputs[1].default_value=.95 if gc else .8
    for e,r,rk in(((3.4,(.5,-.6,.2),'#B4CAF2'),(2.2,(-.95,.5,.3),'#9DB8EA')) if gc else ((2.4,(.55,-.55,.2),'#F2E2C8'),)):l=bpy.data.lights.new('l','SUN');l.energy=e;l.color=lin(rk);l.angle=.15;q=bpy.data.objects.new('l',l);C.objects.link(q);q.rotation_euler=r
    c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=ol;c.clip_start=.001;q=bpy.data.objects.new('c',c);C.objects.link(q);e=.36;yk=ol*KH/KW*.5-ol*.035;q.location=(0,-10*math.cos(e),10*math.sin(e)+yk/math.cos(e));q.rotation_euler=(pi/2-e,0,0);S.camera=q
    S.render.engine='CYCLES';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=KW*2;S.render.resolution_y=KH*2;S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA';S.render.filepath=f;bpy.ops.render.render(write_still=True)
if __name__=='__main__':
    AT=[]
    for ad in SIRA:
        if SEC and ad not in SEC.split(','):continue
        h=Hay(ad,B[ad],2 if len(SIRA) else 1);KR=[('y%02d'%i,dict(f=i/16)) for i in range(16)]+[('k%02d'%i,dict(bas=float(ss(i/7,0,1)),kf=i/16)) for i in range(8)]+([('u%02d'%i,dict(ulu=float(ss(i/7,0,1)))) for i in range(8)] if ad=='kurt' else [])
        if os.environ.get('AZ'):KR=[KR[i] for i in(0,4,8,12,23)+((31,) if ad=='kurt' else ())]
        for k,a in KR:ciz(h,h.poz(**a),ad,f'{CK}/{ad}-{k}.png');AT.append(f'{CK}/{ad}-{k}.png')
        print('HAYVAN',ad,len(h.V),flush=True)
    if not os.environ.get('AZ') and not SEC:
        at=Image.new('RGBA',(KW*8,KH*(len(AT)//8)))
        for i,f in enumerate(AT):at.paste(Image.open(f).resize((KW,KH),Image.LANCZOS),(i%8*KW,i//8*KH))
        at.save(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','hayvan2.webp'),quality=88,method=6);print(at.size)
