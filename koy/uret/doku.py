# İzbe Köy'ün malzemeleri: çatlak ahşap, çentik oyma çerçeve, eskimiş boyalı düğmeler, soluk kilim, sararmış dantel, yanık kâğıt. Hepsi yükseklik haritasından ışıklandırılır. python3 koy/uret/doku.py ; koy/doku/*.webp yazar
import os,math,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as N
CK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','doku');os.makedirs(CK,exist_ok=True);pi=math.pi
hx=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)],np.float32)
lin=lambda a:np.power(a,2.2);srg=lambda a:np.power(np.clip(a,0,1),1/2.2)
def gur(h,w,s,t,sar=1):
    """s: (dikey, yatay) yumuşaklık; döşenebilir gürültü, ortalaması 0 sapması 1"""
    g=np.random.default_rng(t).normal(size=(h,w)).astype(np.float32);g=N.gaussian_filter(g,s,mode='wrap' if sar else 'nearest');return (g-g.mean())/g.std()
def isik(H,A,guc=1.,L=(-.45,-.62,.64),par=.0,ao=6,aog=.05,sar=0,puruz=24):
    """H: yükseklik (px), A: renk (doğrusal). Sol üstten vuran ışık, oyuklarda karanlık"""
    m='wrap' if sar else 'nearest';gy=N.sobel(H,0,mode=m)/8*guc;gx=N.sobel(H,1,mode=m)/8*guc;n=np.sqrt(gx*gx+gy*gy+1);l=np.array(L)/np.linalg.norm(L);d=np.clip((-gx*l[0]-gy*l[1]+l[2])/n,0,None);o=np.clip(1-np.clip(N.gaussian_filter(H,ao,mode=m)-H,0,None)*aog*guc,.18,1);h=(l+np.array([0,0,1]));h/=np.linalg.norm(h);s=np.clip((-gx*h[0]-gy*h[1]+h[2])/n,0,1)**puruz*par
    return (A*(d/l[2]*.86+.14)[...,None]*o[...,None]+s[...,None]*o[...,None])
def damar(h,w,t,yon=1,sar=1):
    """ahşap damarı: yon 1 yatay"""
    a=(3*1.,w/5) if yon else (h/5,3.);b=(1.1,w/9) if yon else (h/9,1.1);c=(9,w/4) if yon else (h/4,9);g=gur(h,w,c,t,sar)*.55+gur(h,w,a,t+1,sar)*.6+gur(h,w,b,t+2,sar)*.6;return g/g.std()
def catlak(h,w,n,t,yon=1,boy=(.2,.7),kal=1.6):
    """liflerle giden ince uzun yarıklar: derinlik maskesi"""
    r=np.random.default_rng(t);im=Image.new('L',(w*2,h*2),0);d=ImageDraw.Draw(im)
    for _ in range(n):
        L=int((w if yon else h)*r.uniform(*boy));a=r.uniform(-L*.4,(w if yon else h)-L*.3);b=r.uniform(0,h if yon else w);K=r.uniform(.5,1)*kal;P=[];y=b
        for i in range(25):y+=r.normal()*.55;P.append((a+L*i/24,y))
        for i in range(24):
            q=max(1,int(round(K*2*math.sin(pi*(i+.5)/24)**.6)));p=[P[i],P[i+1]];p=[(u*2,v*2) if yon else (v*2,u*2) for u,v in p];d.line(p,fill=255,width=q)
    return np.asarray(im.resize((w,h),Image.LANCZOS)).astype(np.float32)/255
def kayit(ad,I,al=None,q=82):
    a=(srg(I)*255+.5).astype(np.uint8);im=Image.fromarray(a)
    if al is not None:im.putalpha(Image.fromarray((np.clip(al,0,1)*255+.5).astype(np.uint8)))
    im.save(f'{CK}/{ad}.webp',quality=q,method=6);print(ad,im.size,os.path.getsize(f'{CK}/{ad}.webp')//1024,'KB')
def renkli(g,K,n=1.6):
    """g gürültüsünü renk sırasına çevirir"""
    u=np.clip(g/(2*n)+.5,0,.9999)*(len(K)-1);i=u.astype(int);f=(u-i)[...,None];K=np.stack([lin(hx(k)) for k in K]);return K[i]*(1-f)+K[i+1]*f
def civi(H,A,x,y,r):
    h,w=H.shape;Y,X=np.mgrid[0:h,0:w];d=np.hypot(X-x,Y-y);m=np.clip(r-d+.5,0,1);H+=np.where(d<r,np.sqrt(np.clip(r*r-d*d,0,None))*.5,0);A[:]=A*(1-m[...,None])+lin(hx('#3A2E26'))*m[...,None];p=np.clip(1-np.abs(d-r*1.3)/(r*.9),0,1)*.55;A*=(1-p*(1-m))[...,None];ak=np.clip(1-np.abs(X-x)/(r*.9),0,1)*np.clip((Y-y)/r,0,1)*np.exp(-np.clip(Y-y,0,None)/(r*6))*.45;A*=(1-ak[...,None]*np.array([.5,.8,1]))
KOYU=['#150E09','#241810','#35251A','#4A3525','#5A4330'];ORTA=['#2A1C12','#46311F','#62472E','#7C5D3E','#93734F'];ACIK=['#4A3624','#6E5337','#8D6F4C','#A98B62','#BFA47A']

def ahsap():
    """sayfanın zemini: eski kapı tahtaları, dikey, döşenir"""
    h,w=900,520;H=np.zeros((h,w),np.float32);A=np.zeros((h,w,3),np.float32);Kn=[0,118,262,388,520]
    for i in range(4):
        a,b=Kn[i],Kn[i+1];n=b-a;g=damar(h,n,30+i*7,0);r=np.random.default_rng(i);H[:,a:b]=g*.55+r.normal()*1.2;A[:,a:b]=renkli(g*.75+gur(h,n,(60,20),90+i)*.5+r.normal()*.35,KOYU);X=np.arange(n);k=np.minimum(X,n-1-X).astype(np.float32);H[:,a:b]-=np.clip(3.2-k,0,None)[None,:]*2.4;A[:,a:b]*=(np.clip(k/5,.12,1))[None,:,None]
    c=catlak(h,w,26,5,0,(.12,.5),1.5);c*=1;H-=c*5;A*=(1-c*.82)[...,None]
    for x in(20,98,140,240,284,366,410,498):
        for y in(70,):civi(H,A,x,y+(x%7),4.2)
    lk=np.clip(gur(h,w,(38,30),77)-.6,0,1.6);A*=(1-lk*.3)[...,None];kayit('ahsap',isik(H,A,.9,par=.012,sar=1)*.72,q=72)
def oyma_maske(w,h,ciz,S=4):
    im=Image.new('L',(w*S,h*S),0);d=ImageDraw.Draw(im);ciz(d,S);return N.distance_transform_edt(np.asarray(im)>127).astype(np.float32)/S
def yaprak(d,S,x,y,r1,r2,a,g):
    """merkezden a açısına uzanan mercimek biçimli çentik"""
    P=[]
    for i in range(13):t=i/12;r=r1+(r2-r1)*t;q=g*math.sin(pi*t);P.append((r,q))
    P+= [(r,-q) for r,q in reversed(P)];c,s=math.cos(a),math.sin(a);d.polygon([((x+r*c-q*s)*S,(y+r*s+q*c)*S) for r,q in P],fill=255)
def cark(d,S,x,y,R,n=8):
    for i in range(n):
        a=2*pi*i/n;yaprak(d,S,x,y,R*.12,R*.94,a,R*.155)
    for i in range(n):
        a=2*pi*(i+.5)/n;p=[(x+math.cos(a+da)*r,y+math.sin(a+da)*r) for r,da in((R*.95,-.2),(R*.95,.2),(R*.58,0))];d.polygon([(u*S,v*S) for u,v in p],fill=255)
def cerceve(ad,K,pan,ic=1.,pr=48,ks=4,par=.03,toh=11):
    """9 dilim: köşesi 72, kenarı 48'lik dört desen. Oyma kuşak iki çıta arasında"""
    kn=72;w=h=kn*2+pr*ks;Y,X=np.mgrid[0:h,0:w].astype(np.float32);e=np.minimum(np.minimum(X,w-1-X),np.minimum(Y,h-1-Y));yat=np.minimum(Y,h-1-Y)<=np.minimum(X,w-1-X);g1,g2=damar(h,w,toh,1,0),damar(h,w,toh+5,0,0);g=np.where(yat,g1,g2);gi=damar(h,w,toh+9,1,0);ick=e>=kn-10;g=np.where(ick,gi,g)
    def ciz(d,S):
        orta=33
        for i in range(ks+1):
            for (x,y,yn) in((kn+pr*i,orta,0),(kn+pr*i,h-orta,0),(orta,kn+pr*i,1),(w-orta,kn+pr*i,1)):
                # baklava: dört üçgen çentik
                if 0<i<ks or True:
                    for sx,sy in((1,1),(1,-1),(-1,1),(-1,-1)):
                        a,b=(20,15) if not yn else (15,20);d.polygon([((x+sx*2.)*S,(y+sy*1.6)*S),((x+sx*a)*S,(y+sy*1.6)*S),((x+sx*2.)*S,(y+sy*b)*S)],fill=255)
        for i in range(ks):
            for (x,y,yn) in((kn+pr*(i+.5),orta,0),(kn+pr*(i+.5),h-orta,0),(orta,kn+pr*(i+.5),1),(w-orta,kn+pr*(i+.5),1)):
                for s in(1,-1):
                    p=[(-9,s*15.5),(9,s*15.5),(0,s*5)];d.polygon([((x+(u if not yn else v))*S,(y+(v if not yn else u))*S) for u,v in p],fill=255)
        for x in(orta+1,w-orta-1):
            for y in(orta+1,h-orta-1):d.rectangle([(x-26)*S,(y-26)*S,(x+26)*S,(y+26)*S],fill=0);cark(d,S,x,y,25)
    D=oyma_maske(w*1,h*1,ciz)[1::4,1::4][:h,:w];H=np.minimum(e,7)*1.1+g*.45;H-=np.clip(1-np.abs(e-11.5)/2.2,0,1)*3.6;H-=np.clip(1-np.abs(e-54.5)/2.2,0,1)*3.6;H-=np.clip(D,0,9)*1.55;H-=np.clip(e-61,0,7)*1.7
    c=catlak(h,w,7,toh+3,1,(.25,.8),1.7)*(yat|ick)+catlak(h,w,4,toh+4,0,(.25,.7),1.6)*(~yat)*(~ick);H-=c*6;mt=(np.abs(X-Y)<1.1)|(np.abs((w-1-X)-Y)<1.1);mt=mt&(e<61);H-=mt*2.2
    A=renkli(g*.8+gur(h,w,(26,26),toh+6,0)*.5,K);A=np.where(ick[...,None],renkli(gi*.7+gur(h,w,(50,50),toh+7,0)*.4,pan)*ic,A);A*=(1-c*.8)[...,None];A*=(1-np.clip(D,0,6)[...,None]/6*.4);tz=np.clip(gur(h,w,(5,5),toh+8,0)-.9,0,1);A=A*(1-tz[...,None]*.25);A*=np.clip(.55+e/10,0,1)[...,None];I=isik(H,A,.95,par=par,ao=5,aog=.07);return ad,I
def dugme(ad,boya,K=ORTA,toh=3,soy=.5,w=420,h=150):
    """boyası dökülmüş tahta; 9 dilim, köşe 34"""
    Y,X=np.mgrid[0:h,0:w].astype(np.float32);e=np.minimum(np.minimum(X,w-1-X),np.minimum(Y,h-1-Y));g=damar(h,w,toh,1,0);r=np.random.default_rng(toh);kd=gur(h,w,(2,7),toh+9,0)*1.1;e2=e+kd*np.clip(1-e/9,0,1);H=np.minimum(np.clip(e2,0,None),9)*1.25+g*.6;c=catlak(h,w,6,toh+2,1,(.15,.55),2.);H-=c*7;A=renkli(g*.8,K)
    if boya:
        p=gur(h,w,(2.2,9),toh+4,0)*.7+gur(h,w,(9,24),toh+5,0)*.7+g*.35;ke=np.clip(1-e/13,0,1)*1.9;m=np.clip((p+1.9*(1-soy)+.35-ke-c*3)*2.6,0,1);m=N.gaussian_filter(m,.5);b=lin(hx(boya))*(1+.13*gur(h,w,(14,40),toh+6,0)[...,None]+.05*g[...,None]);A=A*(1-m[...,None])+b*m[...,None];H+=m*1.1
    A*=(1-c*.85)[...,None]
    for x in(17,w-18):
        for y in(h//2,):civi(H,A,x,y,5.2)
    al=np.clip(e2+.6,0,1);kayit(ad,isik(H,A,.95,par=.035,ao=5,aog=.06),al,84)
# kilim deseni: her harf bir renk, satırlar düğüm
def kilim_desen(kucuk=0):
    R={'k':'#7C3B2D','l':'#2E2620','h':'#A07F42','k2':'#B9A983','c':'#45566A','z':'#62613C','g':'#8C605A'}
    if kucuk:
        W,Hh=32,10;M=np.full((Hh,W),'k',object)
        for y in range(Hh):
            for x in range(W):
                u=abs((x%16)-7.5);v=abs(y-4.5);s=u+v*1.5
                if s<7.2:M[y,x]='l'
                if s<5.2:M[y,x]='h' if (x//16)%2 else 'c'
                if s<2.6:M[y,x]='k2'
        M[0]=['l' if x%4<2 else 'k2' for x in range(W)];M[-1]=M[0];return M,R
    W,Hh=64,96;M=np.full((Hh,W),'k',object)
    for y in range(Hh):
        for x in range(W):
            u=abs(x-31.5);v=abs((y%48)-23.5);s=u*.95+v*1.25
            if s<30:M[y,x]='l'
            if s<27:M[y,x]='c' if (y//48)%2 else 'z'
            if 17<s<20:M[y,x]='k2'
            if s<17:M[y,x]='h'
            if s<12:M[y,x]='l'
            if s<9:M[y,x]='g'
            if s<4.5:M[y,x]='k2'
            # koçboynuzu uçları
            uu=u-22;vv=v
            if 0<=uu<8 and 9<vv<20 and (abs(uu-3)+abs(vv-14)<5) and not abs(uu-3)+abs(vv-14)<2.5:M[y,x]='h'
            if u>29 and v>14:M[y,x]='l' if (int(v)+int(u))%2 else 'h'
        if y%48 in(0,1,46,47):
            for x in range(W):M[y,x]='k2' if (x//4)%2 else 'l'
    return M,R
def kilim(ad,kucuk,d=5,guc=1.):
    """her düğüm balıksırtı yatan kısa iplik; renkler güneşte solmuş, yer yer havı dökülmüş"""
    M,R=kilim_desen(kucuk);hh,ww=M.shape;h,w=hh*d,ww*d;C=np.stack([[lin(hx(R[c])) for c in r] for r in M]).astype(np.float32);A=np.repeat(np.repeat(C,d,0),d,1);Y,X=np.mgrid[0:h,0:w].astype(np.float32);H=np.abs(np.sin(pi*(Y/d)))**.6*2.1*(.75+.25*np.sin(2*pi*(X/d+((Y//d)%2)*.5)))+gur(h,w,(.8,1.6),3)*.25
    ab=1+.10*gur(h,w,(d*.45,w/7),8)[...,None]+.1*gur(h,w,(.7,1.5),5)[...,None];sol=np.clip(gur(h,w,(26,30),6)*.16+.50,.28,.8)[...,None];gri=A.mean(2,keepdims=True);A=A*ab;A=A*(1-sol)+(gri*.5+lin(hx('#8A775A'))*.5)*sol;ys=np.clip(gur(h,w,(5,8),12)-1.55,0,1);A=A*(1-ys[...,None]*.6)+lin(hx('#5E4D38'))*ys[...,None]*.6;H-=ys*1.6;kir=np.clip(gur(h,w,(18,22),14)-.5,0,1.5);A*=(1-kir*.22)[...,None];kayit(ad,isik(H,A,.8,ao=3,aog=.10,sar=1)*guc,q=76)
def dantel():
    """tığ işi: ipler çizilir, uzaklık haritasından yuvarlak ip olur; sararmış, lekeli"""
    w,h=384,112;S=4;im=Image.new('L',(w*S*1,h*S),0);d=ImageDraw.Draw(im);k=lambda P,g:d.line([(x*S,y*S) for x,y in P],fill=255,width=int(g*S),joint='curve')
    yay=lambda x,y,r,a,b,g,n=28:k([(x+r*math.cos(a+(b-a)*i/n),y+r*math.sin(a+(b-a)*i/n)) for i in range(n+1)],g)
    for y in(4,9):k([(-5,y),(w+5,y)],3.2)
    for i in range(-1,49):x=i*8;k([(x,9),(x+4,21)],1.7);k([(x+8,9),(x+4,21)],1.7)
    k([(-5,21),(w+5,21)],2.6)
    for j in range(-1,5):
        cx=j*96+48
        for r,g in((45,2.8),(38,1.8),(25,2.2)):yay(cx,24,r*1.,0,pi,g,44)
        for i in range(13):a=pi*i/12;k([(cx+25*math.cos(a),24+25*math.sin(a)),(cx+38*math.cos(a),24+38*math.sin(a))],1.7)
        for i in range(12):
            a=pi*(i+.5)/12;yay(cx+38*math.cos(a),24+38*math.sin(a),4.6,0,2*pi,1.5,14)
        for i in range(7):a=pi*i/6;k([(cx,24),(cx+25*math.cos(a),24+25*math.sin(a))],1.6);yay(cx+16*math.cos(a),24+16*math.sin(a),4.4,0,2*pi,1.7,16)
        yay(cx,24,7,0,pi,2.4)
        for i in range(11):
            a=pi*(i+.5)/11;x,y=cx+49.5*math.cos(a),24+49.5*math.sin(a);yay(x,y,4.2,0,2*pi,1.7,14)
        q=j*96;yay(q,27,6,0,2*pi,1.8);yay(q,40,5,0,2*pi,1.7);k([(q,33),(q,35)],1.6)
    m=np.asarray(im)>127;m=np.concatenate([m]*1,1);D=N.distance_transform_edt(m)/S;H=np.sqrt(np.clip(D,0,2))*2.2;HH=N.zoom(H,1/S*1.0,order=1)[:h,:w];al=np.asarray(im.resize((w,h),Image.LANCZOS)).astype(np.float32)/255;Y,X=np.mgrid[0:h,0:w].astype(np.float32);HH+=.35*np.sin((X+Y)*2.1)*(al>.3);HH[:,:2]=HH[:,2:4];A=renkli(gur(h,w,(18,26),4)*.9+(Y/h-.5)*-1.,['#8C7850','#AE9A6E','#C9B88E','#D6C8A2']);lk=np.clip(gur(h,w,(9,12),9)-1.1,0,1)*.55;A*=(1-lk[...,None]*np.array([.3,.5,.7]));kayit('dantel',isik(HH,A,1.1,ao=3,aog=.05,sar=1)*.95,np.clip(al*1.25,0,1),84)
def kagit(ad,w=560,h=560,toh=5,ana=('#8F7344','#B2945F','#C9AF7C','#D8C396')):
    """kenarı yanmış vasiyet kâğıdı; 9 dilim, köşe 80"""
    Y,X=np.mgrid[0:h,0:w].astype(np.float32);e=np.minimum(np.minimum(X,w-1-X),np.minimum(Y,h-1-Y));y=gur(h,w,(13,13),toh,0)*7+gur(h,w,(4,4),toh+1,0)*2.4+gur(h,w,(1.2,1.2),toh+2,0)*.8;z=e-17+y;lif=gur(h,w,(.9,2.6),toh+3,0);A=renkli(gur(h,w,(70,70),toh+4,0)*.8+gur(h,w,(8,8),toh+5,0)*.25+lif*.16+np.clip(z/60,0,1)*.9-.35,ana);H=lif*.25
    for a,b in((.33,0),(.66,0),(.5,1)):
        q=(X/w if b else Y/h)-a;q=q*(w if b else h)+gur(h,w,(30,30),toh+int(a*90),0)*1.2;H+=np.where(q>0,1,-1)*np.exp(-np.abs(q)/2.2)*1.1;A*=(1-np.exp(-np.abs(q)/1.6)*.22)[...,None]
    bu=gur(h,w,(22,22),toh+8,0)*.9;H+=N.gaussian_filter(bu,2)*1.6
    for cx,cy,r in((.76,.22,46),(.2,.8,34)):d=np.hypot(X-cx*w,Y-cy*h)+gur(h,w,(9,9),toh+30,0)*2;A*=(1-np.clip(1-np.abs(d-r)/3.5,0,1)*.28-np.clip(1-d/r,0,1)*.10)[...,None]
    yn=np.clip(1-z/26,0,1);A=A*(1-yn[...,None]**1.3*np.array([.72,.88,.97]));kor=np.clip(1-np.abs(z-3.2)/3.4,0,1);A=A*(1-kor[...,None]*.85)+lin(hx('#1B100A'))*kor[...,None]*.85;al=np.clip(z+.5,0,1);kayit(ad,isik(H,A,.8,ao=5,aog=.05),al,84)
if __name__=='__main__':
    ahsap();ad,I=cerceve('cerceve',ORTA,KOYU,.8);kayit(ad,I,q=84);ad,I=cerceve('levha',ACIK,ORTA,.72,toh=23);kayit(ad,I,q=84)
    dugme('dg-sade',None,ORTA,3);dugme('dg-ana','#97763F',ORTA,7,.42);dugme('dg-kir','#70392B',KOYU,11,.42);dugme('dg-yes','#50563F',KOYU,15,.45);dugme('dg-acik',None,ACIK,19)
    kilim('kilim',0);kilim('serit',1,6);dantel();kagit('kagit')
