# GG Oyun, kişi portreleri. Geometri: MakeHuman baş kalıbı ve değişim hedefleri (CC0). Ten, göz, saç, sakal, kıyafet ve ışık burada üretilir.
import bpy, numpy as np, gzip, math, os, sys, json
from scipy.spatial import cKDTree
VERI='/home/claude/insan/depo/mpfb2/src/mpfb/data/'
def oku_obj():
    V=[];T=[];G={};g=''
    for l in open(VERI+'3dobjs/base.obj'):
        if l[:2]=='v ':V.append([float(x) for x in l.split()[1:4]])
        elif l[:3]=='vt ':T.append([float(x) for x in l.split()[1:3]])
        elif l[:2]=='g ':g=l.split()[1]
        elif l[:2]=='f ':G.setdefault(g,[]).append([tuple(int(y)-1 for y in x.split('/')[:2]) for x in l.split()[1:]])
    return np.array(V),np.array(T),G
V0,UV0,GR=oku_obj(); _H={}
def hedef(ad):
    if ad not in _H:
        d=np.zeros_like(V0)
        for l in gzip.open(VERI+'targets/'+ad+'.target.gz','rt'):
            p=l.split()
            if len(p)==4 and p[0][0]!='#': d[int(p[0])]+=[float(p[1]),float(p[2]),float(p[3])]
        _H[ad]=d
    return _H[ad]
idx=lambda g:np.unique([c[0] for f in GR[g] for c in f])
def bicim(k):
    """k: cins (0 kadın, 1 erkek), yas 0..1 (0.5 genç, 1 yaşlı), kilo, kas -1..1, asya, hedef{ad:ağırlık}"""
    V=V0.copy(); y=k.get('yas',.5); A=[('young',2-2*y),('old',2*y-1)] if y>=.5 else [('child',(.5-y)/.3125),('young',(y-.1875)/.3125)]
    c=k['cins']; C=[('male',c),('female',1-c)]; a=k.get('asya',0); af=k.get('afrika',0); R=[('caucasian',1-a-af),('asian',a),('african',af)]
    kl=k.get('kilo',0); ks=k.get('kaslar',0); K=[('averageweight',1-abs(kl)),('maxweight',max(kl,0)),('minweight',max(-kl,0))]; M=[('averagemuscle',1-abs(ks)),('maxmuscle',max(ks,0)),('minmuscle',max(-ks,0))]
    for an,aw in A:
        for cn,cw in C:
            for rn,rw in R:
                w=aw*cw*rw
                if w>1e-4: V+=w*hedef(f'macrodetails/{rn}-{cn}-{an}')
            for kn,kw in K:
                for mn,mw in M:
                    w=aw*cw*kw*mw
                    if w>1e-4: V+=w*hedef(f'macrodetails/universal-{cn}-{an}-{mn}-{kn}')
    for ad,w in k.get('hedef',{}).items():
        for s in (['l','r'] if '*' in ad else ['']):
            n=ad.replace('*',s) 
            if w: V+=w*hedef(n)
    return V
B=lambda P:np.stack([P[...,0],-P[...,2],P[...,1]],-1)   # MakeHuman -> Blender: yüz -Y'ye bakar

def dugum(mat,tip,**k):
    n=mat.node_tree.nodes.new(tip)
    for a,v in k.items():
        if a.startswith('i_'):
            a=a[2:].replace('_',' ')
            n.inputs[int(a) if a.isdigit() else a].default_value=v
        else: setattr(n,a,v)
    return n
def malzeme(ad):
    m=bpy.data.materials.new(ad); m.use_nodes=True; m.node_tree.nodes.clear(); o=dugum(m,'ShaderNodeOutputMaterial'); return m,o,m.node_tree.links.new
def yeni_ag(ad,P,F,uv=None,duz=False):
    me=bpy.data.meshes.new(ad); me.from_pydata(P.tolist(),[],[list(map(int,f)) for f in F]); 
    if uv is not None:
        u=me.uv_layers.new(name='UV'); u.data.foreach_set('uv',np.asarray(uv,np.float32).ravel())
    if not duz: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    me.update(); o=bpy.data.objects.new(ad,me); bpy.context.scene.collection.objects.link(o); return o
def ozellik(me,ad,d,tip='FLOAT'):
    a=me.attributes.new(ad,tip,'POINT'); a.data.foreach_set('value' if tip=='FLOAT' else 'color',np.asarray(d,np.float32).ravel())
def renk(h,a=1):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]; return tuple((x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c)+(a,)
gs=lambda P,m,s:np.exp(-(((P-np.asarray(m))/np.asarray(s))**2).sum(-1)/2)

class Yuz:
    def __init__(s,k):
        s.k=k; s.rng=np.random.default_rng(k.get('tohum',1)); V=bicim(k); s.V=V; s.P=B(V)
        b=idx('body'); s.gz={t:(lambda q:((q.min(0)+q.max(0))/2,(q[:,0].max()-q[:,0].min())/2))(s.P[idx(f'helper-{t}-eye')]) for t in 'lr'}
        m=s.P[idx('joint-mouth')].mean(0); q=s.P[b]; bur=q[(abs(q[:,0])<.06)&(q[:,2]>m[2]-.05)&(q[:,2]<s.gz['l'][0][2])]; s.burun=bur[bur[:,1].argmin()]
        d=s.P[idx('helper-upper-teeth')]; s.agiz=np.array([0,0,(d[:,2].min()+s.P[idx('helper-lower-teeth')][:,2].max())/2]); on=q[(abs(q[:,0])<.05)&(abs(q[:,2]-s.agiz[2])<.08)]; s.agiz[1]=on[:,1].min()
        cn=q[(abs(q[:,0])<.05)&(q[:,2]<s.agiz[2]-.15)&(q[:,2]>s.agiz[2]-.7)&(q[:,1]<s.agiz[1]+.45)]; s.cene=cn[cn[:,2].argmin()]; s.tepe=q[q[:,2].argmax()]
        hd=q[q[:,2]>s.agiz[2]+.1]; s.genis=hd[:,0].max(); s.arka=hd[:,1].max(); s.merkez=np.array([0,(s.burun[1]+s.arka)/2+.12,s.gz['l'][0][2]+.15]); s.b=b
    # ---- baş ----
    def bas(s):
        k=s.k; F=GR['body']; alt=s.cene[2]-2.3; kul=[f for f in F if min(s.P[c[0]][2] for c in f)>alt and max(abs(s.P[c[0]][0]) for c in f)<2.6]; es={}; 
        for f in kul:
            for c in f: es.setdefault(c[0],len(es))
        s.es=es; ix=np.array(list(es)); P=s.P[ix]; o=yeni_ag('bas',P,[[es[c[0]] for c in f] for f in kul],[UV0[c[1]] for f in kul for c in f]); s.basN=o; me=o.data; s.BP=P
        gz,ag,br,cn=s.gz,s.agiz,s.burun,s.cene; x=np.abs(P[:,0]); Q=np.stack([x,P[:,1],P[:,2]],-1); g=gz['l'][0]
        kiz=.55*gs(Q,[g[0]+.16,br[1]+.38,(g[2]+ag[2])/2-.02],[.2,.3,.17])+.6*gs(Q,[0,br[1]+.02,br[2]],[.13,.16,.13])+.25*gs(Q,[0,cn[1],cn[2]+.16],[.2,.25,.13])+.8*gs(Q,[s.genis,s.merkez[1],g[2]-.1],[.12,.35,.4])
        ozellik(me,'kizil',kiz); gzk=gs(Q,[g[0],g[1]-g[1]*0-.15,g[2]-.14],[.2,.2,.055])*.9+gs(Q,[g[0]-.13,br[1]+.4,g[2]+.02],[.06,.2,.07])*.6+.5*gs(Q,[g[0],g[1]-.13,g[2]+.1],[.2,.2,.05]); gzd=np.linalg.norm(Q-g,axis=1)/gz['l'][1]; kn=np.clip((1.34-gzd)/.18,0,1); ozellik(me,'goz',gzk); ozellik(me,'kenar',kn)
        ozellik(me,'sakalg',s.sakal_maske(P)); ozellik(me,'alin',np.clip(gs(Q,[0,br[1]+.35,g[2]+.55],[.42,.5,.2]),0,1)); ozellik(me,'kaz',gs(Q,[g[0]+.27,g[1]+.02,g[2]-.01],[.08,.2,.1])); sc=s.sac_maske(P); ozellik(me,'sacdip',sc)
        mo=o.modifiers.new('s','SUBSURF'); mo.levels=mo.render_levels=2; o.data.materials.append(s.ten()); return o
    def sakal_maske(s,P):
        x=np.abs(P[:,0]); ag,cn,br,g=s.agiz,s.cene,s.burun,s.gz['l'][0]; yan=s.genis*.93; u=np.clip(x/yan,0,1)
        ust=ag[2]-.13+.62*np.clip((u-.38)/.62,0,1)**1.3; bas=np.clip((ust-P[:,2])/.09+.5,0,1); altz=cn[2]-.02+.25*u**2; alt=np.clip((P[:,2]-altz)/.12+.9,0,1); onl=np.clip((s.merkez[1]-.03-P[:,1])/.12,0,1); ce=bas*alt*onl
        bi=np.clip((ag[2]+.222-.11*(x/.33)**2-P[:,2])/.05,0,1)*np.clip((P[:,2]-ag[2]-.055+.05*(x/.33)**2)/.03,0,1)*np.clip((.35-x)/.09,0,1)*(P[:,1]<ag[1]+.3); kop=np.clip((.37-x)/.05,0,1)*np.clip((x-.25)/.05,0,1)*np.clip((ag[2]+.12-P[:,2])/.06,0,1)*(P[:,2]>ag[2]-.4)
        dud=1-np.clip(1.6*gs(np.stack([x,P[:,2]],-1),[0,ag[2]-.005],[.19,.062]),0,1); return np.clip(np.maximum(np.maximum(ce,bi),kop*.9)*dud,0,1)
    def sac_sinir(s,P):
        """Saç çizgisinin üstünde kalan uzaklık (artı: saçlı deri)"""
        g=s.gz['l'][0]; M=s.merkez; d=P-M; az=np.arctan2(np.abs(d[:,0]),-d[:,1]); cz=s.k.get('cizgi',0); aci=np.degrees(az)
        z=np.interp(aci,[0,18,32,46,60,72,82,92,104,118,140,180],[.78+cz,.77+cz,.77+cz*1.5,.62+cz*1.2,.42+cz*.5,.20,-.02,.10,.12,-.18,-.42,-.50]); return P[:,2]-(g[2]+z)
    def sac_maske(s,P): return np.clip(s.sac_sinir(P)/.09+.3,0,1)*(1 if s.k.get('sac',{}).get('tip')!='kel' else 0)*np.clip((s.agiz[2]+3-P[:,2]),0,1)
    def ten(s):
        k=s.k; m,o,bag=malzeme('ten'); N=lambda t,**a:dugum(m,t,**a); at=lambda a:N('ShaderNodeAttribute',attribute_name=a).outputs['Fac']; kar=lambda f,a,b,t='MIX':(lambda n:(bag(f,n.inputs[0]) if not isinstance(f,(int,float)) else setattr(n.inputs[0],'default_value',f),bag(a,n.inputs[6]) if not isinstance(a,tuple) else setattr(n.inputs[6],'default_value',a),bag(b,n.inputs[7]) if not isinstance(b,tuple) else setattr(n.inputs[7],'default_value',b),n.outputs[2])[3])(N('ShaderNodeMix',data_type='RGBA',blend_type=t)); mat=lambda op,a,b=0.,c=None:(lambda n:([bag(v,n.inputs[i]) if not isinstance(v,(int,float)) else setattr(n.inputs[i],'default_value',v) for i,v in enumerate([a,b]+([c] if c is not None else []))],n.outputs[0])[1])(N('ShaderNodeMath',operation=op))
        T=renk(k.get('ten','#D9A585')); yas=max(0,(k.get('yas',.5)-.5)*2); uv=N('ShaderNodeUVMap',uv_map='UV').outputs[0]; kon=N('ShaderNodeTexCoord').outputs['Object']
        img=lambda a:(lambda n:(setattr(n,'image',bpy.data.images.load(VERI+'textures/'+a,check_existing=True)),setattr(n.image.colorspace_settings,'name','Non-Color'),bag(uv,n.inputs[0]),n.outputs[0])[3])(N('ShaderNodeTexImage'))
        gur=lambda ol,de=6,pu=.6:(lambda n:(bag(kon,n.inputs['Vector']),n.outputs[0])[1])(N('ShaderNodeTexNoise',i_Scale=ol,i_Detail=de,i_Roughness=pu))
        kz=(T[0]*.93,T[1]*.55,T[2]*.50,1); r=kar(mat('MULTIPLY',at('kizil'),.62*k.get('allik',1)),T,kz)
        n1=gur(3.2); r=kar(mat('MULTIPLY',mat('SUBTRACT',n1,.35),.35),r,(T[0]*.78,T[1]*.6,T[2]*.52,1)); n2=gur(42,3); r=kar(mat('MULTIPLY',mat('GREATER_THAN',n2,.68-.05*yas),.16+.3*yas+k.get('cil',0)),r,(T[0]*.52,T[1]*.33,T[2]*.24,1))
        n3=gur(14,4); r=kar(mat('MULTIPLY',mat('SUBTRACT',n3,.45),.45),r,(T[0]*1.02,T[1]*.72,T[2]*.66,1)); r=kar(mat('MULTIPLY',at('goz'),.34+.25*yas),r,(T[0]*.55,T[1]*.33,T[2]*.34,1))
        r=kar(mat('MULTIPLY',at('kenar'),.72),r,(T[0]*.50,T[1]*.27,T[2]*.25,1)); du=renk(k.get('dudak','#B4645A')); lp=img('mpfb_lips.jpg'); r=kar(mat('MULTIPLY',lp,.78),r,du)
        sr=renk(k.get('sac',{}).get('renk','#2A1B12')); r=kar(mat('MULTIPLY',at('sakalg'),k.get('golge',0)),r,(T[0]*.36+sr[0]*.2,T[1]*.38+sr[1]*.2,T[2]*.47+sr[2]*.2,1)); r=kar(mat('MULTIPLY',at('sacdip'),k.get('sacgolge',.75)),r,(sr[0]*.8+T[0]*.12,sr[1]*.8+T[1]*.1,sr[2]*.8+T[2]*.1,1))
        p=N('ShaderNodeBsdfPrincipled'); bag(r,p.inputs['Base Color']); p.inputs['Subsurface Weight'].default_value=.38; p.inputs['Subsurface Radius'].default_value=(1,.38,.2); p.inputs['Subsurface Scale'].default_value=.045; p.inputs['IOR'].default_value=1.42
        ro=mat('ADD',mat('MULTIPLY',n3,.16),.40+.05*yas); ro=mat('SUBTRACT',ro,mat('MULTIPLY',lp,.16)); bag(ro,p.inputs['Roughness']); p.inputs['Coat Weight'].default_value=.07; p.inputs['Coat Roughness'].default_value=.28
        vo=N('ShaderNodeTexVoronoi',i_Scale=46); bag(kon,vo.inputs['Vector']); gz=mat('MULTIPLY',mat('SUBTRACT',1,mat('MINIMUM',mat('MULTIPLY',vo.outputs[0],2.2),1)),-.5); h=mat('ADD',gz,mat('MULTIPLY',gur(90,3),.6)); h=mat('ADD',h,mat('MULTIPLY',n3,.9+1.2*yas))
        # alın çizgileri ve göz kenarı kırışıkları
        ay=N('ShaderNodeSeparateXYZ'); bag(kon,ay.inputs[0]); bk=mat('MULTIPLY',mat('SUBTRACT',gur(1.9,2),.5),1.5); dal=mat('SINE',mat('MULTIPLY',mat('ADD',ay.outputs[2],mat('MULTIPLY',bk,.16)),66)); ci=mat('POWER',mat('MAXIMUM',dal,0),3.); h=mat('SUBTRACT',h,mat('MULTIPLY',mat('MULTIPLY',ci,at('alin')),7.5*k.get('kirisik',yas**1.5)+.05))
        dk=mat('SINE',mat('MULTIPLY',mat('ADD',ay.outputs[2],mat('MULTIPLY',bk,.1)),95)); h=mat('SUBTRACT',h,mat('MULTIPLY',mat('MULTIPLY',mat('POWER',mat('MAXIMUM',dk,0),2.),at('kaz')),6.5*k.get('kirisik',yas**1.4)+.05))
        dd=N('ShaderNodeTexWave',wave_type='BANDS',bands_direction='X',i_Scale=17,i_Distortion=2.5,i_Detail=2); bag(kon,dd.inputs['Vector']); h=mat('SUBTRACT',h,mat('MULTIPLY',mat('MULTIPLY',dd.outputs[1],lp),.9))
        bu=N('ShaderNodeBump',i_Strength=.55,i_Distance=.007); bag(h,bu.inputs['Height']); bag(bu.outputs[0],p.inputs['Normal']); bag(p.outputs[0],o.inputs[0]); return m
    # ---- göz ----
    def gozler(s):
        R=renk(s.k.get('goz','#5B3A1E')); rng=s.rng; 
        for t in 'lr':
            c,r=s.gz[t]; r*=.985; n,mm=150,256; ac=np.concatenate([np.linspace(0,34,90),np.linspace(35,110,n-90)]); az=np.linspace(0,2*np.pi,mm,endpoint=False); A,Z=np.meshgrid(np.radians(ac),az,indexing='ij'); ya=.0 if 'bak' not in s.k else s.k['bak']
            ir=np.radians(28.5); rr=np.where(A<ir,np.cos(ir)/np.cos(A)*(1-.02*np.cos(A/ir*np.pi/2)),1.); D=np.stack([np.sin(A)*np.cos(Z),-np.cos(A),np.sin(A)*np.sin(Z)],-1); ic=.045*(1 if t=='r' else -1); ca,sa=np.cos(ic+ya),np.sin(ic+ya); D=np.stack([D[...,0]*ca-D[...,1]*sa,D[...,0]*sa+D[...,1]*ca,D[...,2]],-1); P=(c+np.array([0,0,0]))+D*(r*rr)[...,None]
            u=np.clip(A/ir,0,1); f=np.zeros(mm); 
            for h in range(9,64): f+=rng.normal()*np.cos(h*az+rng.uniform(0,7))/h**.35
            f/=abs(f).max(); f2=np.roll(f,13); ton=.75+.55*f[None,:]*np.sin(np.pi*np.clip((u-.3)/.7,0,1))+.25*f2[None,:]*u; ton*=np.interp(u,[0,.36,.42,.6,.85,1],[1,1,1.35,1.15,.8,.28]); C=np.array(R[:3])*np.clip(ton,.1,2.4)[...,None]*1.25; ha=np.interp(u,[.36,.46,.6],[1,.55,0])[...,None]*.55; C=C*(1-ha)+np.array(renk(s.k.get('goz2','#8A4E14'))[:3])*ha; pb=.37; C=np.where((u<pb)[...,None],np.array([.002,.002,.002]),C); ge=np.clip((u-pb)/.03,0,1)[...,None]; C=C*ge+.002*(1-ge)
            ak=np.array([.72,.69,.66]); dm=np.zeros((n,mm)); 
            for _ in range(26): a0=rng.uniform(0,2*np.pi); w=rng.uniform(.01,.03); dm+=np.exp(-((((Z-a0-.25*np.sin(A*9+a0))+np.pi)%(2*np.pi)-np.pi)/w)**2)*np.clip((A-np.radians(38))/.9,0,1)
            S=ak*(1-np.clip(dm,0,1)[...,None]*np.array([.12,.55,.55])); S=S*(1-np.clip((A-np.radians(40))/1.1,0,1)[...,None]*np.array([.08,.3,.34])); lm=np.clip((A-ir)/np.radians(3.2)+.5,0,1)[...,None]; C=C*(1-lm)+S*lm
            fa=[[i*mm+j,i*mm+(j+1)%mm,(i+1)*mm+(j+1)%mm,(i+1)*mm+j] for i in range(n-1) for j in range(mm)]; o=yeni_ag('goz'+t,P.reshape(-1,3),fa); ozellik(o.data,'r',np.concatenate([C.reshape(-1,3),np.ones((n*mm,1))],1),'FLOAT_COLOR'); m,ou,bag=malzeme('goz'); a=dugum(m,'ShaderNodeAttribute',attribute_name='r'); p=dugum(m,'ShaderNodeBsdfPrincipled',i_Roughness=.35); p.inputs['Subsurface Weight'].default_value=.12; p.inputs['Subsurface Scale'].default_value=.02; bag(a.outputs['Color'],p.inputs['Base Color']); bag(p.outputs[0],ou.inputs[0]); o.data.materials.append(m)
            # kornea: kırılmasız parlak tabaka
            ac2=np.radians(np.linspace(0,112,70)); A2,Z2=np.meshgrid(ac2,az[::4],indexing='ij'); rk=r*(1.006+.085*np.clip(np.cos(np.clip(A2/np.radians(33),0,1)*np.pi/2),0,1)**1.2); D=np.stack([np.sin(A2)*np.cos(Z2),-np.cos(A2),np.sin(A2)*np.sin(Z2)],-1); D=np.stack([D[...,0]*ca-D[...,1]*sa,D[...,0]*sa+D[...,1]*ca,D[...,2]],-1); q=64; k2=yeni_ag('kor'+t,(c+D*rk[...,None]).reshape(-1,3),[[i*q+j,i*q+(j+1)%q,(i+1)*q+(j+1)%q,(i+1)*q+j] for i in range(69) for j in range(q)]); m,ou,bag=malzeme('kornea'); tr=dugum(m,'ShaderNodeBsdfTransparent'); gl=dugum(m,'ShaderNodeBsdfGlossy',i_Roughness=.03); fr=dugum(m,'ShaderNodeFresnel',i_IOR=1.26); mx=dugum(m,'ShaderNodeMixShader'); bag(fr.outputs[0],mx.inputs[0]); bag(tr.outputs[0],mx.inputs[1]); bag(gl.outputs[0],mx.inputs[2]); bag(mx.outputs[0],ou.inputs[0]); k2.data.materials.append(m); k2.visible_shadow=False
    # ---- kıl ----
    def kil(s,ad,N,kal,mat):
        """N: (adet, nokta, 3); kal: kök kalınlığı"""
        n,m=N.shape[:2]; h=bpy.data.hair_curves.new(ad); h.add_curves([m]*n); h.points.foreach_set('position',N.astype(np.float32).ravel()); u=np.linspace(0,1,m); kl=np.broadcast_to(np.asarray(kal,np.float32).reshape(-1,1),(n,1))*np.interp(u,[0,.15,.75,1],[.8,1,.9,.25])[None]; a=h.attributes.get('radius') or h.attributes.new('radius','FLOAT','POINT'); a.data.foreach_set('value',kl.astype(np.float32).ravel()); o=bpy.data.objects.new(ad,h); bpy.context.scene.collection.objects.link(o); h.materials.append(mat); return o
    def kil_mal(s,c,ad='kil',pu=.28,var=.25):
        m,o,bag=malzeme(ad); p=dugum(m,'ShaderNodeBsdfHairPrincipled',parametrization='COLOR'); inf=dugum(m,'ShaderNodeHairInfo'); mx=dugum(m,'ShaderNodeMix',data_type='RGBA'); c=renk(c) if isinstance(c,str) else c; mx.inputs[6].default_value=tuple(x*(1-var) for x in c[:3])+(1,); mx.inputs[7].default_value=tuple(min(1,x*(1+var)+.004) for x in c[:3])+(1,); bag(inf.outputs['Random'],mx.inputs[0]); bag(mx.outputs[2],p.inputs['Color']); p.inputs['Roughness'].default_value=pu; p.inputs['Radial Roughness'].default_value=.4; bag(p.outputs[0],o.inputs[0]); return m

def sahne(w,h,orn,zemin):
    sc=bpy.context.scene; sc.render.engine='CYCLES'; c=sc.cycles; c.samples=orn; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.max_bounces=8; c.transparent_max_bounces=12; c.caustics_reflective=c.caustics_refractive=False; sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.resolution_percentage=100; sc.render.threads_mode='AUTO'; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'; sc.view_settings.exposure=.15
    wd=bpy.data.worlds.new('d'); sc.world=wd; wd.use_nodes=True; bg=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground'); bg.inputs[0].default_value=(.55,.6,.68,1); bg.inputs[1].default_value=.28
def isik(ad,yer,hedef,boy,guc,r=(1,1,1)):
    l=bpy.data.lights.new(ad,'AREA'); l.shape='RECTANGLE'; l.size,l.size_y=boy; l.energy=guc; l.color=r; o=bpy.data.objects.new(ad,l); bpy.context.scene.collection.objects.link(o); yon(o,yer,hedef); return o
def yon(o,yer,hedef):
    from mathutils import Vector
    o.location=yer; o.rotation_euler=(Vector(hedef)-Vector(yer)).to_track_quat('-Z','Y').to_euler()
