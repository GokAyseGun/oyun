# Saç, kaş, kirpik, sakal, kıyafet, gözlük, şapka, küpe
from mathutils.bvhtree import BVHTree
from mathutils import Vector
birim=lambda v:v/np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-9)
def _hazir(s):
    dg=bpy.context.evaluated_depsgraph_get(); dg.update(); e=s.basN.evaluated_get(dg); me=e.to_mesh(); n=len(me.vertices); P=np.zeros(n*3,np.float32); me.vertices.foreach_get('co',P); s.EP=P.reshape(-1,3).astype(float); N=np.zeros(n*3,np.float32); me.vertex_normals.foreach_get('vector',N); s.EN=N.reshape(-1,3).astype(float); me.calc_loop_triangles(); T=np.zeros(len(me.loop_triangles)*3,np.int32); me.loop_triangles.foreach_get('vertices',T); s.ET=T.reshape(-1,3); e.to_mesh_clear()
    s.KD=cKDTree(s.EP); s.BV=BVHTree.FromPolygons(s.EP.tolist(),s.ET.tolist()); a,b,c=(s.EP[s.ET[:,i]] for i in range(3)); s.EA=np.linalg.norm(np.cross(b-a,c-a),axis=1)/2
def _serp(s,n,mask):
    """maske ağırlığıyla yüzeye nokta serper"""
    w=mask(s.EP)[s.ET].mean(1)*s.EA; w=w/w.sum(); r=s.rng; t=r.choice(len(w),n,p=w); u=r.random((n,2)); f=u.sum(1)>1; u[f]=1-u[f]; a,b,c=(s.ET[t,i] for i in range(3)); k=np.stack([1-u.sum(1),u[:,0],u[:,1]],1); P=sum(k[:,[i]]*s.EP[x] for i,x in enumerate((a,b,c))); N=birim(sum(k[:,[i]]*s.EN[x] for i,x in enumerate((a,b,c)))); return P,N
def _dis(s,p,h,uz=None):
    """yüzeyin içine gireni h kadar dışarı iter; uz'dan fazla açılanı baş hizasında geri çeker"""
    d,i=s.KD.query(p,workers=-1); n=s.EN[i]; u=((p-s.EP[i])*n).sum(-1); x=np.maximum(h-u,0)
    if uz is not None: z=np.clip((p[:,2]-(s.agiz[2]-.1))/.3,0,1); uz=uz*np.interp(p[:,2]-s.gz['l'][0][2],[.1,.55,.85],[1,.55,.42]) if uz is not None else uz; x=x-np.maximum(u-uz,0)*.55*z
    return p+n*x[:,None]
def _yur(s,P,N,yon,boy,m=14,kalk=.5,yer=.0,tut=.35,puru=.1,ust=.02,kabar=0.,uz=None):
    """yon(p,u): tarama yönü. boy: tel uzunluğu. kalk: kökte dikleşme, yer: yerçekimi, kabar: yüzeyden yükseklik"""
    n=len(P); r=s.rng; d=birim(N*kalk+yon(P,0)*(1-kalk*.5)+r.normal(0,puru,(n,3))); Y=[P]; p=P.copy(); ds=(boy/(m-1))[:,None]
    for j in range(1,m):
        u=j/(m-1); g=yon(p,u)+np.array([0,0,-1.])*yer*u; d=birim(d*(1-tut)+birim(g)*tut+r.normal(0,puru*.35,(n,3))); p=p+d*ds; h=ust+kabar*np.sin(np.pi*min(1,u*1.1)*.5)*np.minimum(1,boy/.5); q=_dis(s,p,h,uz); d=birim(d*.5+birim(q-Y[-1])*.5); p=q; Y.append(p)
    return np.stack(Y,1)
def _tutam(s,S,n,guc=.6,us=1.3,kiv=0.,sar=3.,faz=True):
    """telleri tutamlara toplar; kiv: kıvırcık yarıçapı"""
    m=S.shape[1]; r=s.rng; c=r.choice(len(S),max(2,len(S)//n),replace=False); _,i=cKDTree(S[c,0]).query(S[:,0]); u=np.linspace(0,1,m)[None,:,None]; M=S[c][i]; O=S+(M-S)*guc*u**us
    if kiv:
        f0=r.uniform(0,6.28,len(c))[i][:,None]; yn=np.where(r.random(len(c))<.5,1,-1)[i][:,None]; T=birim(np.gradient(M,axis=1)); a=birim(np.cross(T,np.array([.31,.2,.93]))); b=np.cross(T,a); uu=np.linspace(0,1,m)[None]; ph=f0+yn*uu*6.283*sar*r.uniform(.85,1.15,len(c))[i][:,None]; am=kiv*np.minimum(1,uu*4)*r.uniform(.7,1.2,len(c))[i][:,None]; O=O+a*(np.cos(ph)*am)[...,None]+b*(np.sin(ph)*am)[...,None]
    return O
def sac(s):
    k=s.k.get('sac',{}); t=k.get('tip','kel'); 
    if t=='kel': return
    r=s.rng; M=s.merkez; g=s.gz['l'][0]; ren=k.get('renk','#2A1B12'); sin=s.sac_sinir; S=[]; kal=k.get('kalin',.0021); tepeZ=s.tepe[2]
    gi=lambda P,a=.10:np.clip(sin(P)/a,0,1)**.8*(1-.93*_kulak(s,P))
    if t in('kisa','yan','geri','amerikan','kivkisa'):
        n=k.get('adet',34000); P,N=_serp(s,n,gi); z=(P[:,2]-g[2]); ust=np.clip((z-.42)/.35,0,1); yanb=k.get('yanboy',.10); ub=k.get('boy',.5); b=(yanb+(ub-yanb)*ust**1.1)*r.uniform(.72,1.1,n); b*=np.clip(sin(P)/.25,.35,1) if t!='yan' else np.clip(sin(P)/.16,.55,1); xp=k.get('ayrik',-.32)
        def yon(p,u):
            x=p[:,0]; z=p[:,2]-g[2]; w=np.clip((z-.45)/.35,0,1)[:,None]; yn=np.stack([-np.sign(x)*.15,np.where(p[:,1]>M[1],.25,.35),np.full(len(p),-1.)],1)
            if t=='yan': us=np.stack([np.where(x>xp,1.,-1.),np.full(len(p),.42),np.full(len(p),.05)],1)
            elif t=='geri': us=np.stack([x*.15,np.full(len(p),1.),np.full(len(p),.15)],1)
            elif t=='amerikan': us=np.stack([x*.3,np.full(len(p),-.5),np.full(len(p),.6)],1)
            else: us=np.stack([x*.2+.25,np.full(len(p),-.75),np.full(len(p),-.05)],1)
            return birim(us)*w+birim(yn)*(1-w)
        Sx=_yur(s,P,N,yon,b,13,kalk=k.get('kalk',.62),yer=.25,tut=.3,puru=.13,ust=.012,kabar=k.get('kabar',.10),uz=.05+ust*k.get('hacim',.17)); S.append(_tutam(s,Sx,k.get('tutam',55),k.get('tguc',.5),1.2,k.get('kiv',0),k.get('sar',2.5)))
    elif t in('uzun','kut','dalga','kivuzun'):
        n=k.get('adet',42000); P,N=_serp(s,n,lambda P:gi(P,.07)); xp=k.get('ayrik',0.); boy=k.get('boy',2.2); x=P[:,0]-xp; uzu=k.get('uc',-1.)  # uç yüksekliği (göze göre)
        b=np.clip(P[:,2]-(g[2]+uzu)+.35*np.clip((P[:,2]-g[2]-.3),0,1),.35,9)*r.uniform(.9,1.04,n); ya=np.where(P[:,0]>xp,1.,-1.); ya=np.where((P[:,1]>M[1]+.25),np.sign(P[:,0]+r.normal(0,.05,n)),ya); dis=s.genis
        def yon(p,u):
            z=p[:,2]-g[2]; tp=np.clip((z-.42)/.42,0,1)[:,None]; on=np.clip((M[1]-.25-p[:,1])/.5,0,1)[:,None]; a=np.stack([ya*1.,.20+.25*on[:,0],np.full(len(p),-.18)],1); d=np.stack([ya*(.10 if z.mean()>-.4 else -.04),np.where(np.abs(p[:,0])<dis*1.02,.16*on[:,0],0),np.full(len(p),-1.)],1); return birim(a)*tp+birim(d)*(1-tp)
        Sx=_yur(s,P,N,yon,b,30,kalk=.45,yer=.35,tut=.34,puru=.07,ust=.02,kabar=k.get('kabar',.10),uz=r.uniform(k.get('enaz',.05),k.get('hacim',.24),n))
        # uçlar hizalanır, yüzün önüne düşen teller kenara itilir
        yz=(np.abs(Sx[...,0])<s.genis*.80)&(Sx[...,1]<M[1]-.28)&(Sx[...,2]<g[2]+.45); it=np.where(yz,(s.genis*.80-np.abs(Sx[...,0])),0); it=np.maximum.accumulate(it,1); Sx[...,0]+=np.sign(ya)[:,None]*it*.95
        u=np.linspace(0,1,30)[None]
        if t=='dalga':
            c=r.uniform(0,.9,len(Sx))*.35; Sx[...,0]+=(.055*np.sin(u*15+c[:,None]+ya[:,None])*np.clip(u*2.2-.35,0,1)); Sx[...,1]+=.05*np.cos(u*13+c[:,None])*np.clip(u*2.2-.35,0,1)
        fx=Sx.reshape(-1,3); yzd=((np.abs(Sx[...,0])<s.genis*.74)&(((Sx[...,1]<M[1]-.05)&(sin(fx).reshape(Sx.shape[:2])<-.05))|((Sx[...,2]<s.cene[2]+.1)&(Sx[...,1]<s.P[idx('joint-neck')].mean(0)[1]+.02)&(np.abs(Sx[...,0])<s.genis*.66)))).any(1); iyi=~yzd; Sx=Sx[iyi]; ya=ya[iyi]; n=len(Sx)
        if t=='kut': e=np.clip((u-.72)/.28,0,1)**1.6; Sx[...,0]-=np.sign(ya)[:,None]*e*.13
        Sx=_tutam(s,Sx,k.get('tutam',90),k.get('tguc',.55),1.1,k.get('kiv',0),k.get('sar',7)); bo=s.P[idx('joint-neck')].mean(0); kt=((Sx[...,2]<s.cene[2]+.15)&(Sx[...,1]<bo[1]+.10)&(np.abs(Sx[...,0])<s.genis*.68)).any(1); S.append(Sx[~kt])
    elif t=='topuz':
        n=k.get('adet',36000); P,N=_serp(s,n,lambda P:gi(P,.06)); C=np.array([0,s.arka*.72+M[1]*.05,tepeZ+.02])+np.array(k.get('yer',(0,0,.0))); R=k.get('yari',.36); L=np.linalg.norm(P-C,axis=1); b=L*1.13
        def yon(p,u): v=C-p; return birim(v+np.array([0,0,.12]))
        Sx=_yur(s,P,N,yon,b,16,kalk=.25,yer=0,tut=.5,puru=.03,ust=.02,kabar=.05); S.append(_tutam(s,Sx,70,.35,1.)); q=9000; a=r.uniform(0,6.28,q); v=np.arccos(r.uniform(-.93,.93,q)); m=18; uu=np.linspace(0,1,m)[None]; A=a[:,None]+uu*2.6; V=np.clip(v[:,None]+.4*np.sin(uu*3+a[:,None]*2),.2,2.95); rr=R*(1+r.normal(0,.03,q))[:,None]*(1+.07*np.sin(5*A+4*V)); S2=C+np.array([0,.04,R*.45])+np.stack([rr*np.sin(V)*np.cos(A),rr*np.sin(V)*np.sin(A),rr*.86*np.cos(V)],-1); S.append(_tutam(s,S2,90,.35,.3))
        # ense ve şakakta kaçan ince teller
        q=260; P,N=_serp(s,q,lambda P:np.clip(1-np.abs(sin(P)-.03)/.05,0,1)*(1-_kulak(s,P))); S.append(_yur(s,P,N,lambda p,u:birim(np.stack([np.sign(p[:,0])*.4,np.full(len(p),.2),np.full(len(p),-.6)],1)),r.uniform(.12,.4,q),18,kalk=.3,yer=.5,tut=.2,puru=.16)[:, :m] if False else _yur(s,P,N,lambda p,u:birim(np.stack([np.sign(p[:,0])*.4,np.full(len(p),.2),np.full(len(p),-.6)],1)),r.uniform(.12,.4,q),16,kalk=.3,yer=.5,tut=.2,puru=.16))
    elif t=='sifir':
        n=52000; P,N=_serp(s,n,lambda P:gi(P,.12)); S.append(_yur(s,P,N,lambda p,u:birim(np.stack([p[:,0]*.2,np.full(len(p),-.5),np.full(len(p),-.3)],1)),np.full(n,k.get('boy',.045))*r.uniform(.6,1.2,n),4,kalk=.8,ust=.002,puru=.2)); kal=.0016
    if k.get('kakul'):
        n=11000; P,N=_serp(s,n,lambda P:np.clip(sin(P)/.05,0,1)*np.clip((.30-sin(P))/.06,0,1)*np.clip((.50-np.abs(P[:,0]))/.10,0,1)*(P[:,1]<M[1]-.1)); bz=g[2]+.235+r.normal(0,.018,n)+.05*(np.abs(P[:,0])/.45)**2; L=np.clip((P[:,2]-bz)*1.16,.12,2)
        S3=_yur(s,P,N,lambda p,u:birim(np.stack([p[:,0]*.22,np.full(len(p),-.55+.45*u),np.full(len(p),-.25-.9*u)],1)),L,14,kalk=.55,yer=.35,tut=.34,puru=.05,ust=.035,kabar=.10); S.append(_tutam(s,S3,70,.45,1.1))
    mt=s.kil_mal(ren,'sac',k.get('parlak',.27),k.get('degis',.28)); ak=k.get('ak',0)
    for i,X in enumerate(S):
        if ak:
            f=r.random(len(X))<ak*np.clip(1.5-np.clip((X[:,0,2]-g[2])/1.1,0,1)*k.get('akust',.6),0,1.3); 
            if f.any(): s.kil(f'ak{i}',X[f],kal,s.kil_mal('#C9C6C0','ak',.3,.15))
            X=X[~f]
        s.kil(f'sac{i}',X,kal*s.rng.uniform(.8,1.25,len(X)),mt)
def _kulak(s,P):
    """kulak kepçesinde kıl çıkmaz"""
    x=np.abs(P[:,0]); return np.clip((x-s.genis*.90)/(s.genis*.05),0,1)*(np.abs(P[:,1]-s.merkez[1]-.02)<.32)*(P[:,2]<s.gz['l'][0][2]+.30)
def _on(s,x,z):
    h=s.BV.ray_cast(Vector((float(x),-6.,float(z))),Vector((0,1,0))); return (np.array(h[0]),np.array(h[1])) if h[0] else (None,None)
def kas(s):
    k=s.k.get('kas',{}); r=s.rng; n=int(k.get('adet',520)*1.5); kl=k.get('kalin',1.); K=[]
    for t,y in(('l',1),('r',-1)):
        g=s.gz[t][0]; R=s.gz[t][1]
        for _ in range(n):
            u=r.random()**.9; v=r.normal(0,.42); x=g[0]+y*(-.205+.435*u); ze=np.interp(u,[0,.3,.65,1],[.158,.192,.212,.150])+k.get('yuk',0)+k.get('kemer',0)*np.sin(u*2.6); w=np.interp(u,[0,.08,.3,.65,1],[.022,.038,.036,.024,.008])*kl; z=g[2]+ze+v*w; p,nn=_on(s,x,z)
            if p is None: continue
            a=np.interp(u,[0,.15,.5,1],[1.25,.75,.25,-.35])-v*.35+r.normal(0,.12); d=np.array([y*math.cos(a),-.05,math.sin(a)]); L=np.interp(u,[0,.3,1],[.085,.115,.075])*r.uniform(.7,1.15); q=np.linspace(0,1,6)[:,None]; c=p+nn*.004+d*L*q+nn*(.018*np.sin(q*np.pi)); c[:,2]-=.02*q[:,0]**2; c=_dis(s,c,.005); K.append(c)
    s.kil('kas',np.array(K),.0017*k.get('tel',1),s.kil_mal(k.get('renk',s.k.get('sac',{}).get('renk','#2A1B12')),'kas',.4,.2))
def kirpik(s):
    r=s.rng; L=[]; kd=s.k['cins']<.5
    for t,y in(('l',1),('r',-1)):
        c=s.gz[t][0]
        for alt,g in((0,f'helper-{t}-eyelashes-2'),(1,f'helper-{t}-eyelashes-1')):
            Q=s.P[idx(g)]; d=np.linalg.norm(Q-c,axis=1); x=(Q[:,0]-c[0])*y; b=np.linspace(x.min(),x.max(),9); o=(b[1:]+b[:-1])/2; ic=[];di=[];xo=[]
            for i in range(8):
                f=(x>=b[i]-1e-6)&(x<=b[i+1]+1e-6)
                if f.sum()>1: j=np.where(f)[0]; ic.append(Q[j[d[j].argmin()]]); di.append(Q[j[d[j].argmax()]]); xo.append(o[i])
            ic,di,xo=np.array(ic),np.array(di),np.array(xo); pi=[np.polyfit(xo,ic[:,j],3) for j in range(3)]; pd=[np.polyfit(xo,di[:,j],2) for j in range(3)]; n=(150 if kd else 100) if not alt else 60
            for _ in range(n):
                q=r.uniform(xo[0]*1.02,xo[-1]*1.02); a=np.array([np.polyval(pi[j],q) for j in range(3)]); e=np.array([np.polyval(pd[j],q*1.08) for j in range(3)]); v=e-a; v=v*(.86 if not alt else .42)*(1.05 if kd else .68)*r.uniform(.7,1.1)+r.normal(0,.006,3); u=np.linspace(0,1,7)[:,None]; z=np.array([0,0,1 if not alt else -1]); L.append(a+v*u+z*(.035 if not alt else .006)*(1.2 if kd else .7)*u**2.2)
    s.kil('kirpik',np.array(L),.0016 if kd else .0012,s.kil_mal('#0B0706','kirpik',.35,.1))
def sakal(s):
    k=s.k.get('sakal'); 
    if not k: return
    r=s.rng; t=k['tip']; ag=s.agiz; biy=lambda P:(P[:,2]>ag[2]+.035)&(np.abs(P[:,0])<.36)&(P[:,1]<ag[1]+.3); M=s.sakal_maske
    def ms(P):
        m=M(P)**1.3*np.clip(1.15-_kulak(s,P),0,1)
        if t=='biyik': m=m*biy(P)
        if t=='keci': m=m*np.where(biy(P),1,np.clip((.34-np.abs(P[:,0]))/.06,0,1))
        return m
    n=k.get('adet',15000); P,N=_serp(s,n,ms); b=k.get('boy',.12); bi=biy(P); alt=np.clip((ag[2]-P[:,2])/.5,0,1); L=np.where(bi,k.get('biyikboy',b*.9),b*(.6+.6*alt))*r.uniform(.7,1.15,n)
    def yon(p,u): x=p[:,0]; v=np.stack([np.where(bi,x*2.6,x*.25),np.where(bi,.06,-.06),np.where(bi,-.8,-1.)],1); return birim(v)
    S=_yur(s,P,N,yon,L,9,kalk=.28,yer=.3,tut=.4,puru=.16,ust=.004,kabar=b*.22); S=_tutam(s,S,26,.45,1.2,k.get('kiv',.008),1.6)
    # ağız açıkta kalır
    d=(np.abs(S[...,2]-ag[2])<.055)&(np.abs(S[...,0])<.24); S=S[~d.any(1)|~bi[:len(S)]] if t!='biyik' else S; mt=s.kil_mal(k.get('renk',s.k['sac'].get('renk','#2A1B12')),'sakal',.38,.3); ak=k.get('ak',0); f=r.random(len(S))<ak
    if f.any(): s.kil('sakalak',S[f],.0024,s.kil_mal('#CFCCC6','sak',.35,.12))
    s.kil('sakal',S[~f],.0024,mt)
def kumas(s,c,tip='penye',c2=None):
    m,o,bag=malzeme('kumas'); p=dugum(m,'ShaderNodeBsdfPrincipled',i_Roughness=.85); p.inputs['Sheen Weight'].default_value=.35; kon=dugum(m,'ShaderNodeTexCoord').outputs['Object']; n=dugum(m,'ShaderNodeTexNoise',i_Scale=2.2,i_Detail=3); bag(kon,n.inputs['Vector']); ince=dugum(m,'ShaderNodeTexNoise',i_Scale=120,i_Detail=2); bag(kon,ince.inputs['Vector']); mx=dugum(m,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY'); mx.inputs[0].default_value=.25; mx.inputs[6].default_value=renk(c); bag(ince.outputs[0],mx.inputs[7]); son=mx.outputs[2]
    if c2: w=dugum(m,'ShaderNodeTexWave',bands_direction='Z',i_Scale=1.1); bag(kon,w.inputs['Vector']); g=dugum(m,'ShaderNodeMath',operation='GREATER_THAN'); g.inputs[1].default_value=.55; bag(w.outputs[1],g.inputs[0]); q=dugum(m,'ShaderNodeMix',data_type='RGBA'); bag(g.outputs[0],q.inputs[0]); bag(son,q.inputs[6]); q.inputs[7].default_value=renk(c2); son=q.outputs[2]
    bag(son,p.inputs['Base Color']); a=dugum(m,'ShaderNodeMath',operation='MULTIPLY_ADD'); bag(n.outputs[0],a.inputs[0]); a.inputs[1].default_value=9.; 
    if tip=='orgu': w=dugum(m,'ShaderNodeTexWave',bands_direction='X',i_Scale=7.5,i_Distortion=.6); bag(kon,w.inputs['Vector']); bag(w.outputs[1],a.inputs[2]); a.inputs[1].default_value=3.
    else: bag(ince.outputs[0],a.inputs[2])
    b=dugum(m,'ShaderNodeBump',i_Strength=.6,i_Distance=.03 if tip=='orgu' else .02); bag(a.outputs[0],b.inputs['Height']); bag(b.outputs[0],p.inputs['Normal']); bag(p.outputs[0],o.inputs[0]); return m
def _kabuk(s,ad,sec,kay,mat,kes=(),duz=6):
    import bmesh
    me=bpy.data.meshes.new(ad); f=sec(s.EP)[s.ET].all(1); T=s.ET[f]; i,inv=np.unique(T,return_inverse=True); P=s.EP[i]+s.EN[i]*(kay(s.EP[i])[:,None] if callable(kay) else kay); me.from_pydata(P.tolist(),[],inv.reshape(-1,3).tolist()); bm=bmesh.new(); bm.from_mesh(me)
    for co,no in kes: bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=co,plane_no=no,clear_outer=True)
    ic=[v for v in bm.verts if not v.is_boundary]
    for _ in range(duz): bmesh.ops.smooth_vert(bm,verts=ic,factor=.5,use_axis_x=True,use_axis_y=True,use_axis_z=True)
    ke=[e for e in bm.edges if e.is_boundary]; bm.to_mesh(me); zc=me.polygons; me.polygons.foreach_set('use_smooth',[True]*len(zc)); o=bpy.data.objects.new(ad,me); bpy.context.scene.collection.objects.link(o); me.materials.append(mat); bm.free(); return o
def _kenar(o,zmin):
    """üstteki açık kenarın noktaları, sırayla"""
    import bmesh
    bm=bmesh.new(); bm.from_mesh(o.data); E=[e for e in bm.edges if e.is_boundary and min(v.co.z for v in e.verts)>zmin]; kom={}
    for e in E:
        a,b=e.verts; kom.setdefault(a.index,[]).append(b.index); kom.setdefault(b.index,[]).append(a.index)
    bm.verts.ensure_lookup_table(); co={i:np.array(bm.verts[i].co) for i in kom}; bm.free(); enb=[]; kal=set(kom)
    while kal:
        i=kal.pop(); y=[i]
        while True:
            nx=[j for j in kom[y[-1]] if j in kal]
            if not nx: break
            kal.discard(nx[0]); y.append(nx[0])
        if len(y)>len(enb): enb=y
    return np.array([co[i] for i in enb])
def boru(ad,P,r,mat,kapali=True,prof=10,ez=1.):
    c=bpy.data.curves.new(ad,'CURVE'); c.dimensions='3D'; q=c.splines.new('POLY'); q.points.add(len(P)-1); q.points.foreach_set('co',np.concatenate([P,np.ones((len(P),1))],1).astype(np.float32).ravel()); q.use_cyclic_u=kapali; c.bevel_depth=r; c.bevel_resolution=prof//2; o=bpy.data.objects.new(ad,c); bpy.context.scene.collection.objects.link(o); c.materials.append(mat); return o
def duzle(P,n,kez=8):
    d=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(np.vstack([P,P[:1]]),axis=0),axis=1))]); u=np.linspace(0,d[-1],n,endpoint=False); Q=np.stack([np.interp(u,d,np.append(P[:,i],P[0,i])) for i in range(3)],1)
    for _ in range(kez): Q=(np.roll(Q,1,0)+Q*2+np.roll(Q,-1,0))/4
    return Q
def _boyun(s,zk,n=180):
    by=s.P[idx('joint-neck')].mean(0); C=by+np.array([0,.02,0]); aa=np.linspace(0,2*np.pi,n,endpoint=False); R=[]
    for a in aa:
        z=zk(a); yn=np.array([math.sin(a),-math.cos(a),0]); h=s.BV.ray_cast(Vector((float(C[0]+yn[0]*3),float(C[1]+yn[1]*3),float(z))),Vector((-yn).tolist())); R.append(3-h[3] if h[0] else .6)
    R=np.array(R); R=np.minimum(R,np.median(R)*1.28)
    for _ in range(14): R=(np.roll(R,1)+2*R+np.roll(R,-1))/4
    return C,aa,R
def giysi(s):
    k=s.k.get('giysi',dict(tip='tisort',renk='#39506B')); t=k['tip']; c=k['renk']; by=s.P[idx('joint-neck')].mean(0); m=kumas(s,c,'orgu' if t in('kazak','bogazli') else 'penye',k.get('renk2')); ar=by[2]+.20
    if t in('tisort','kazak'): on=ar-.62; kes=[((0,.35+min(0,by[1]+.17)*1.15,ar),(0,-math.sin(.42),math.cos(.42)))]; o=_kabuk(s,'giysi',lambda P:P[:,2]<ar+.35,.045,m,kes); E=duzle(_kenar(o,ar-1.6),180); boru('yaka',E,.036 if t=='tisort' else .05,m)
    elif t=='vyaka':
        o=_kabuk(s,'giysi',lambda P:P[:,2]<ar+.35,.045,m,[((0,.35+min(0,by[1]+.17)*1.15,ar),(0,-math.sin(.42),math.cos(.42)))]); P=np.zeros(len(o.data.vertices)*3,np.float32); import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); zt=max(v.co.z for v in bm.verts); dl=[v for v in bm.verts if v.co.y<by[1]-.15 and abs(v.co.x)<.52*np.clip((v.co.z-(ar-1.55))/1.15,0,1)]; bmesh.ops.delete(bm,geom=dl,context='VERTS'); bm.to_mesh(o.data); bm.free(); E=duzle(_kenar(o,ar-1.9),220,14); boru('yaka',E,.036,m)
    elif t=='bogazli':
        o=_kabuk(s,'giysi',lambda P:P[:,2]<ar+.35,.06,m,[((0,by[1]+.35,by[2]+.16),(0,-math.sin(.40),math.cos(.40)))]); H=[]; oC=None
        for h,dr in [(-.34,.30),(-.22,.17),(-.12,.105),(.0,.085),(.14,.08),(.28,.08),(.40,.085),(.45,.07),(.44,.045)]:
            C,aa,R=_boyun(s,lambda a:by[2]+max(h,-.05)*.72-.30*(math.cos(a)*.5+.5)**1.2); P_=C*[1,1,0]+np.stack([np.sin(aa),-np.cos(aa),0*aa],1)*(R+dr)[:,None]; P_[:,2]=by[2]+h-.30*(np.cos(aa)*.5+.5)**1.2+(.06*np.sin(aa)**2 if h<-.1 else 0); H.append(P_)
        H=np.array(H); a,b=H.shape[:2]; q=yeni_ag('bogaz',H.reshape(-1,3),[[i*b+j,i*b+(j+1)%b,(i+1)*b+(j+1)%b,(i+1)*b+j] for i in range(a-1) for j in range(b)]); q.data.materials.append(m); mo=q.modifiers.new('s','SUBSURF'); mo.levels=mo.render_levels=2
    elif t=='gomlek':
        zk=lambda a:by[2]-.02-.30*(np.cos(a)*.5+.5)**1.3; C,aa,R=_boyun(s,zk)
        o=_kabuk(s,'giysi',lambda P:P[:,2]<ar+.35,.06,m,[((0,C[1]+.35,by[2]+.10),(0,-math.sin(.40),math.cos(.40)))]); import bmesh; bm=bmesh.new(); bm.from_mesh(o.data); zv=by[2]-(1.02 if k.get('acik',1) else .5); dl=[v for v in bm.verts if v.co.y<by[1]-.1 and abs(v.co.x)<.36*np.clip((v.co.z-zv)/.72,0,1)**.9]; bmesh.ops.delete(bm,geom=dl,context='VERTS'); bm.to_mesh(o.data); bm.free(); boru('kenar',duzle(_kenar(o,by[2]-1.5),260,10),.022,m); gap=.34; f=(aa>gap)&(aa<2*np.pi-gap); A=np.where(aa>np.pi,aa-2*np.pi,aa)[f]; RR=R[f]; n=len(A); YN=np.stack([np.sin(A),-np.cos(A),0*A],1); uc=np.clip(1-(np.abs(A)-gap)/.62,0,1)**1.4; H=[]
        for dz,dr in [(-.36,.20),(-.22,.13),(-.10,.10),(.0,.085),(.12,.07),(.215,.072),(.235,.10),(.205,.135),(.11,.165),(.0,.195),(-.075,.225)]:
            q=dr>.13; P_=C*[1,1,0]+YN*(RR+dr+(uc*.10*(dr-.13)/.1 if q else 0))[:,None]; P_[:,2]=zk(A)+dz*(1-.10*uc)-(uc*.34*((dr-.13)/.095)**1.2 if q else 0); P_[:,0]+=np.sign(A)*uc*(.10*((dr-.13)/.095) if q else .0); H.append(P_)
        H=np.array(H); b=n; E=H[0]; q=yeni_ag('yaka',H.reshape(-1,3),[[i*b+j,i*b+j+1,(i+1)*b+j+1,(i+1)*b+j] for i in range(len(H)-1) for j in range(b-1)]); q.data.materials.append(m); mo=q.modifiers.new('k','SOLIDIFY'); mo.thickness=.02; mo=q.modifiers.new('s','SUBSURF'); mo.levels=mo.render_levels=2
        zs=np.linspace(by[2]-(1.04 if k.get('acik',1) else .52),by[2]-2.2,40); D=[]
        for z in zs:
            h=s.BV.ray_cast(Vector((0,-6,float(z))),Vector((0,1,0)))
            if h[0]: D.append(np.array(h[0])+[0,-.085,0])
        D=np.array(D); w=.11; yeni_ag('pat',np.concatenate([D+[-w,.012,0],D+[w,0,0]]),[[i,i+1,len(D)+i+1,len(D)+i] for i in range(len(D)-1)]).data.materials.append(m); dm,ou,bag=malzeme('dugme'); pp=dugum(dm,'ShaderNodeBsdfPrincipled',i_Roughness=.3); pp.inputs['Base Color'].default_value=renk('#E9E3D6'); bag(pp.outputs[0],ou.inputs[0])
        for i in (3,18,33):
            if i<len(D): bpy.ops.mesh.primitive_uv_sphere_add(radius=.045,location=D[i]+[0,-.01,0]); d=bpy.context.object; d.scale=(1,.35,1); d.data.materials.append(dm)
def gozluk(s):
    k=s.k.get('gozluk'); 
    if not k: return
    m,o,bag=malzeme('cerceve'); p=dugum(m,'ShaderNodeBsdfPrincipled',i_Roughness=.22); p.inputs['Base Color'].default_value=renk(k.get('renk','#17130F')); p.inputs['Metallic'].default_value=k.get('metal',0); p.inputs['Coat Weight'].default_value=.6; bag(p.outputs[0],o.inputs[0]); cm,o,bag=malzeme('cam'); tr=dugum(cm,'ShaderNodeBsdfTransparent'); gl=dugum(cm,'ShaderNodeBsdfGlossy',i_Roughness=.02); fr=dugum(cm,'ShaderNodeFresnel',i_IOR=1.35); mx=dugum(cm,'ShaderNodeMixShader'); tr.inputs[0].default_value=renk(k.get('cam','#F6F8F8')); bag(fr.outputs[0],mx.inputs[0]); bag(tr.outputs[0],mx.inputs[1]); bag(gl.outputs[0],mx.inputs[2]); bag(mx.outputs[0],o.inputs[0])
    g=s.gz['l'][0]; kl=k.get('kalin',.019); a,b=k.get('en',.235),k.get('boy',.175); us=k.get('us',3.); yy=min(g[1]-.34,s.burun[1]+.10); gx=g[0]+.015; dz=-.03; t=np.linspace(0,2*np.pi,96,endpoint=False); ct,st=np.cos(t),np.sin(t)
    for y in(1,-1):
        x=a*np.sign(ct)*abs(ct)**(2/us); z=b*np.sign(st)*abs(st)**(2/us); z=np.where(z>0,z*.96,z*(1.02-.10*abs(ct))); P=np.stack([y*(gx+x),yy+.22*(x+.1).clip(0)**2*2+.05*(z/b)*-.4,g[2]+dz+z],1); boru('cer',P,kl,m); n=len(P); L=yeni_ag('cam',np.vstack([P.mean(0),P]),[[0,i+1,(i+1)%n+1] for i in range(n)]); L.data.materials.append(cm); L.visible_shadow=False
        ku=s.EP[(np.abs(s.EP[:,0])>s.genis*.93)]; kz=g[2]+.03; ba=np.array([y*(gx+a),yy+.22*(a+.1)**2*2,g[2]+dz+b*.45]); so=np.array([y*(s.genis*.89),s.merkez[1]-.02,kz+.06]); u=np.linspace(0,1,24)[:,None]; Q=ba*(1-u)+so*u; Q[:,0]+=y*.05*np.sin(u[:,0]*np.pi); Q=np.vstack([Q,so+np.array([0,.12,-.05]),so+np.array([-y*.02,.2,-.2])]); boru('sap',Q,kl*.8,m,False)
    u=np.linspace(-1,1,16); w=gx-a; boru('kopru',np.stack([u*w*1.03,yy-.03*(1-u**2),g[2]+dz+b*.30+.045*(1-u**2)],1),kl*.9,m,False)
def sapka(s):
    k=s.k.get('sapka'); 
    if not k: return
    g=s.gz['l'][0]; M=s.merkez; m=kumas(s,k['renk'],'orgu' if k['tip']=='bere' else 'penye'); al=g[2]+.50
    if k['tip']=='bere':
        kes=[((0,M[1]-.9,al),(0,math.sin(.20)*-1,-math.cos(.20)))]; o=_kabuk(s,'bere',lambda P:(P[:,2]>g[2]-.2),lambda P:.10+.12*np.clip((P[:,2]-g[2]-.7)/.5,0,1),m,kes,14); E=duzle(_kenar(o,g[2]-.6),200,16); C=E.mean(0); H=[]
        for h,dd in [(-.02,.0),(-.03,.05),(.05,.085),(.16,.09),(.27,.08),(.31,.04),(.30,.0)]: Q=E+birim((E-C)*[1,1,0])*dd; Q[:,2]+=h; H.append(Q)
        H=np.array(H); b=H.shape[1]; q=yeni_ag('kat',H.reshape(-1,3),[[i*b+j,i*b+(j+1)%b,(i+1)*b+(j+1)%b,(i+1)*b+j] for i in range(len(H)-1) for j in range(b)]); q.data.materials.append(m); mo=q.modifiers.new('s','SUBSURF'); mo.levels=mo.render_levels=1
    else: # fötr
        rx,ry=s.genis*1.0,(s.arka-s.burun[1])/2*.90; cy=M[1]-.10; al=g[2]+.60; n=128; a=np.linspace(0,2*np.pi,n,endpoint=False); H=[]
        for h,sc,ce in [(0,1.0,0),(.25,.99,0),(.55,.95,0),(.78,.88,0),(.88,.74,.02),(.90,.55,.06),(.86,.30,.12),(.84,.05,.14)]: H.append(np.stack([rx*sc*np.cos(a)*(1-.10*(h>.5)*np.clip(-np.sin(a),0,1)),cy+ry*sc*np.sin(a),al+h-ce*np.cos(a)**2*0-ce+h*.10*np.sin(a)],1))
        H=np.array(H); q=yeni_ag('tepe',H.reshape(-1,3),[[i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j] for i in range(len(H)-1) for j in range(n)]); q.data.materials.append(m); mo=q.modifiers.new('s','SUBSURF'); mo.levels=mo.render_levels=2; K=[]
        for w,zz in [(1.0,.0),(1.15,-.015),(1.32,-.02),(1.46,.02)]: K.append(np.stack([rx*w*np.cos(a),cy+ry*w*np.sin(a),al+zz+.16*(w-1)*2*np.cos(a)**2-.10*(w-1)*2*np.clip(-np.sin(a),0,1)],1))
        K=np.array(K); q=yeni_ag('kenar',K.reshape(-1,3),[[i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j] for i in range(len(K)-1) for j in range(n)]); q.data.materials.append(m); mo=q.modifiers.new('k','SOLIDIFY'); mo.thickness=.025; mo=q.modifiers.new('s','SUBSURF'); mo.levels=mo.render_levels=2; sm=kumas(s,k.get('serit','#15110E')); S=[np.stack([rx*1.012*sc*np.cos(a),cy+ry*1.012*sc*np.sin(a),al+h+h*.1*np.sin(a)],1) for h,sc in((.01,1.01),(.17,1.004))]; q=yeni_ag('serit',np.vstack(S),[[j,(j+1)%n,n+(j+1)%n,n+j] for j in range(n)]); q.data.materials.append(sm)
def kupe(s):
    k=s.k.get('kupe'); 
    if not k: return
    m,o,bag=malzeme('altin'); p=dugum(m,'ShaderNodeBsdfPrincipled',i_Roughness=.16); p.inputs['Base Color'].default_value=renk(k.get('renk','#D9A441')); p.inputs['Metallic'].default_value=0 if k['tip']=='inci' else 1; bag(p.outputs[0],o.inputs[0])
    for y in(1,-1):
        E=s.EP[(s.EP[:,0]*y>s.genis*.80)&(np.abs(s.EP[:,1]-s.merkez[1])<.4)&(s.EP[:,2]>s.agiz[2]-.02)&(s.EP[:,2]<s.gz['l'][0][2])]; l=E[E[:,2].argmin()]; 
        if k['tip']=='halka': R=k.get('r',.17); t=np.linspace(0,2*np.pi,64,endpoint=False); boru('halka',np.stack([np.full(64,l[0]+y*.015),l[1]+R*.55*np.sin(t),l[2]+.05-R+R*np.cos(t)],1) if False else np.stack([l[0]+y*.01+R*.80*np.sin(t)*.9,np.full(64,l[1]-.03),l[2]+.05-R+R*np.cos(t)],1),.014,m)
        else: bpy.ops.mesh.primitive_uv_sphere_add(radius=.05,location=(l[0]+y*.012,l[1]-.035,l[2]+.07)); d=bpy.context.object; d.data.materials.append(m); d.data.polygons.foreach_set('use_smooth',[True]*len(d.data.polygons))
def ciz(k,dosya,w=480,h=560,orn=96,acik=None):
    import time; t=time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); Y=Yuz(k); Y.bas(); _hazir(Y); Y.gozler()
    for f in(sac,kas,kirpik,sakal,giysi,gozluk,sapka,kupe): f(Y)
    sahne(w,h,orn,''); M=np.array([0,Y.merkez[1]-.1,(Y.tepe[2]+Y.cene[2])/2-.10]); th=k.get('tuval','#8FA7B3')
    isik('ana',(-3.4,-5.2,M[2]+2.7),M,(2.4,2.4),360,(1,.95,.88)); isik('dol',(4.8,-4.6,M[2]+.2),M,(4,4),105,(.86,.93,1)); isik('kon',(3.4,3.6,M[2]+2.6),M,(1.2,3),300,(1,.97,.92)); isik('kon2',(-3.6,3.4,M[2]+1.6),M,(1,3),120,(.9,.95,1)); isik('goz',(.6,-9.,M[2]+.9),M,(1.6,1.0),40)
    z=yeni_ag('fon',np.array([[-14,7,-4],[14,7,-4],[14,7,22],[-14,7,22.]]),[[0,1,2,3]]); mt,o,bag=malzeme('fon'); em=dugum(mt,'ShaderNodeEmission'); kn=dugum(mt,'ShaderNodeTexCoord'); mp=dugum(mt,'ShaderNodeMapping'); mp.inputs['Location'].default_value=(0,0,-M[2]-.3); bag(kn.outputs['Object'],mp.inputs[0]); gr=dugum(mt,'ShaderNodeTexGradient',gradient_type='SPHERICAL'); mp.inputs['Scale'].default_value=(.17,0,.17); mp.inputs['Location'].default_value=(0,0,-(M[2]+.4)*.17); bag(mp.outputs[0],gr.inputs[0]); r=dugum(mt,'ShaderNodeValToRGB'); q=renk(th); r.color_ramp.elements[0].color=tuple(x*.34 for x in q[:3])+(1,); r.color_ramp.elements[1].color=tuple(min(1,x*1.12) for x in q[:3])+(1,); bag(gr.outputs[1],r.inputs[0]); bag(r.outputs[0],em.inputs[0]); bag(em.outputs[0],o.inputs[0]); z.data.materials.append(mt)
    cam=bpy.data.cameras.new('k'); cam.lens=k.get('mercek',105); cam.dof.use_dof=False; co=bpy.data.objects.new('k',cam); bpy.context.scene.collection.objects.link(co); ac=math.radians(k.get('aci',0)); yon(co,(11*math.sin(ac),M[1]-11*math.cos(ac),M[2]+.15),M+np.array([0,0,k.get('kad',-.05)])); bpy.context.scene.camera=co; bpy.context.scene.render.filepath=dosya; bpy.ops.render.render(write_still=True); print('ÇİZİLDİ',dosya,round(time.time()-t),'sn')
