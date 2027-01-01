# Dişler ve saydam arka planlı çizim
def disler(s):
    """ağız açık gülüşte görünen dişler: tek tek biçimlendirilmiş mine, diş eti"""
    if not s.k.get('dis'): return
    m,o,bag=malzeme('mine'); p=dugum(m,'ShaderNodeBsdfPrincipled',i_Roughness=.17); p.inputs['Base Color'].default_value=renk(s.k.get('disrenk','#EFE6D6')); p.inputs['Subsurface Weight'].default_value=.25; p.inputs['Subsurface Scale'].default_value=.02; p.inputs['Coat Weight'].default_value=.4; bag(p.outputs[0],o.inputs[0]); em=malzeme('dise'); q=dugum(em[0],'ShaderNodeBsdfPrincipled',i_Roughness=.3); q.inputs['Base Color'].default_value=renk('#B2605C'); q.inputs['Subsurface Weight'].default_value=.3; q.inputs['Subsurface Scale'].default_value=.02; em[2](q.outputs[0],em[1].inputs[0])
    for a,yn,W,Hh in (('upper',1,[.088,.070,.078,.072,.072,.10,.10],[.118,.104,.116,.098,.092,.085,.08]),('lower',-1,[.056,.060,.070,.070,.072,.10,.10],[.09,.092,.10,.09,.085,.08,.08])):
        P=s.P[idx(f'helper-{a}-teeth')]; yb=P[:,1].min()+(.03 if yn>0 else .075); ze=(P[:,2].min()-.055 if yn>0 else P[:,2].max()-.13); ys=P[:,1].max(); xm=.315; f=lambda x:yb+(ys-yb)*(np.abs(x)/xm)**2.4*.9
        xs=np.linspace(0,xm,400); L=np.concatenate([[0],np.cumsum(np.hypot(np.diff(xs),np.diff(f(xs))))]); E=[]
        for si in(1,-1):
            c=.001
            for i,(w,h) in enumerate(zip(W,Hh)):
                x=np.interp(c+w/2,L,xs); x2=np.interp(c+w/2+.01,L,xs); te=birim(np.array([x2-x,f(x2)-f(x),0])); no=np.array([te[1],-te[0],0]); c+=w+.0015; A,V=np.meshgrid(np.linspace(0,2*np.pi,28,endpoint=False),np.linspace(0,1,16),indexing='ij'); ca,sa=np.cos(A),np.sin(A); g=np.interp(V,[0,.06,.2,.5,.85,1.],[.80,.93,1.,.97,.84,.74] if i!=2 else [.35,.66,.93,1.,.86,.76]); d=np.interp(V,[0,.1,.5,1],[.25,.42,.85,1.])*.042; su=lambda q,e:np.sign(q)*np.abs(q)**e
                X=su(ca,.62)*w/2*g; D=su(sa,.75)*d; Z=V*h+ (.006 if i==1 else 0)-.02*(V<.02)*np.abs(X/w)**2; C=np.array([x,f(x),ze]); G=C+X[...,None]*te+D[...,None]*no; G[...,2]+=yn*Z; G[...,1]+=.10*(Z**2)*3; G[...,0]*=si; n,mm=A.shape; F=[[i_*mm+j,((i_+1)%n)*mm+j,((i_+1)%n)*mm+j+1,i_*mm+j+1] for i_ in range(n) for j in range(mm-1)]+[[j*mm for j in range(n)]]; yeni_ag('dis',G.reshape(-1,3),F).data.materials.append(m)
        xx=np.linspace(-xm,xm,60); H=[np.stack([xx,f(xx)+dy,np.full(60,ze+yn*dz)+yn*.008*np.cos(xx*70)],1) for dz,dy in((.085,.035),(.10,-.035),(.13,-.05),(.20,-.02),(.26,.04))]; H=np.array(H); yeni_ag('eti',H.reshape(-1,3),[[i*60+j,i*60+j+1,(i+1)*60+j+1,(i+1)*60+j] for i in range(4) for j in range(59)]).data.materials.append(em[0])
def ciz2(k,dosya,w=400,h=400,orn=80,bakis=None,sad=False):
    import time; t=time.time(); bpy.ops.wm.read_factory_settings(use_empty=True); Y=Yuz(k); Y.bas(); _hazir(Y); Y.gozler()
    for f in((kas,disler) if sad else (sac,kas,kirpik,sakal,disler,giysi,gozluk,sapka,kupe)): f(Y)
    sahne(w,h,orn,''); sc=bpy.context.scene; sc.render.film_transparent=True; sc.render.image_settings.color_mode='RGBA'; M=np.array([0,Y.merkez[1]-.1,(Y.tepe[2]+Y.cene[2])/2-.10])
    isik('ana',(-3.4,-5.2,M[2]+2.7),M,(2.4,2.4),360,(1,.95,.88)); isik('dol',(4.8,-4.6,M[2]+.2),M,(4,4),105,(.86,.93,1)); isik('kon',(3.4,3.6,M[2]+2.6),M,(1.2,3),300,(1,.97,.92)); isik('kon2',(-3.6,3.4,M[2]+1.6),M,(1,3),120,(.9,.95,1)); isik('goz',(.6,-9.,M[2]+.9),M,(1.6,1.0),40)
    cam=bpy.data.cameras.new('k'); cam.lens=k.get('mercek',150); co=bpy.data.objects.new('k',cam); bpy.context.scene.collection.objects.link(co); ac=math.radians(k.get('aci',0)); hd=M+np.array([0,0,k.get('kad',.06)])
    if bakis=='agiz': cam.lens=330; hd=Y.agiz+np.array([0,.3,.05])
    yon(co,(11*math.sin(ac),M[1]-11*math.cos(ac),M[2]+.15),hd); sc.camera=co; sc.render.filepath=dosya; bpy.ops.render.render(write_still=True); print('ÇİZİLDİ',dosya,round(time.time()-t),'sn',flush=True)
