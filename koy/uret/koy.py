# Köy görselinden oyunun sahneleri: gece, sabah, pencere ışıkları, ay. python3 koy/uret/koy.py <görsel> ; koy/ içine webp ve koy/yer.js yazar
import sys,os,json,math,random
import numpy as np
from PIL import Image,ImageFilter,ImageDraw
from scipy import ndimage as N
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');W,H=1920,1080;O=W/2576
im=Image.open(sys.argv[1]).convert('RGB');im=im.resize((W,round(im.height*W/im.width)),Image.LANCZOS).crop((0,0,W,H));A=np.asarray(im).astype(np.float32)/255;L=A@np.array([.3,.59,.11],np.float32);Y=np.mgrid[0:H,0:W][0].astype(np.float32);XX=np.mgrid[0:H,0:W][1].astype(np.float32)
g=lambda a,s:N.gaussian_filter(a,(s,s,0) if a.ndim==3 else s);rng=np.random.default_rng(5);random.seed(5)
z0=lambda *r:(380+r[0]/2,260+r[1]/2,380+r[2]/2,260+r[3]/2);z1=lambda *r:(900+r[0]/2,260+r[1]/2,900+r[2]/2,260+r[3]/2);z2=lambda *r:(1480+r[0]*.342,380+r[1]*.342,1480+r[2]*.342,380+r[3]*.342)
za=lambda *r:(500+r[0]/2,600+r[1]/2,500+r[2]/2,600+r[3]/2);zb=lambda *r:(1420+r[0]*.3947,660+r[1]*.3947,1420+r[2]*.3947,660+r[3]*.3947);zc=lambda *r:(1340+r[0]/2,1160+r[1]/2,1340+r[2]/2,1160+r[3]/2)
# evler: [çatının tepesi, kapı önü], pencereler. Az kişide önce birbirinden uzak evler dolar
EV=[((735,608),(790,830),[za(335,185,430,272),za(752,142,832,222),za(530,172,632,235),za(188,188,230,268),za(82,158,112,235),za(750,335,845,398),za(372,385,400,425)]),
((1795,590),(1745,705),[z2(938,790,1034,852),z2(730,778,768,850),z2(782,780,818,850),z2(1125,782,1147,850),z2(1167,765,1183,837),z2(1202,746,1219,811)]),
((868,425),(770,545),[z0(948,422,978,475),z0(995,422,1021,472),z0(1060,415,1090,475),z0(1125,417,1148,467),z0(1166,417,1189,465),z0(853,420,866,467),z0(874,420,886,468),z0(895,422,910,470),z0(772,415,783,460),z0(788,417,799,461),z0(803,419,814,463),z0(980,530,1012,563),z0(890,527,906,565)]),
((1520,1190),(1440,1420),[zc(390,485,450,540),zc(718,402,738,450),zc(752,382,772,440),zc(785,362,800,425),zc(820,338,860,410),zc(882,348,915,402)]),
((1655,448),(1735,545),[z2(420,310,467,333),z2(530,314,560,349),z2(603,316,664,369),z2(708,305,723,358),z2(731,296,749,349),z2(703,400,715,450)]),
((490,385),(520,520),[z0(212,346,264,393),z0(330,343,379,388),z0(107,346,141,391),z0(248,443,271,482),z0(103,429,139,458)]),
((1058,560),(1010,770),[za(1045,70,1083,138),za(982,57,1000,118),za(917,42,943,98),za(1058,220,1097,315),za(1150,240,1195,305)]),
((1935,470),(1800,560),[z2(990,355,1066,404),z2(1126,356,1170,404),z2(1227,358,1283,404),z2(1228,446,1310,478)]),
((610,508),(725,600),[z0(460,588,494,632),z0(548,584,580,632),z0(270,608,298,668)]),
((2010,1185),(1880,1430),[zc(1250,527,1380,577),zc(1095,458,1118,490)]),
((870,345),(860,430),[z0(888,254,914,291),z0(934,254,957,291),z0(990,255,1010,291),z0(1044,255,1065,292),z0(1080,255,1107,282),z0(783,252,791,290),z0(803,252,812,290),z0(846,252,855,290)]),
((1610,494),(1640,590),[z2(446,453,475,502),z2(524,459,584,510),z2(632,460,641,505),z2(648,446,657,498),z2(664,437,672,486)]),
((1330,368),(1340,450),[z1(818,281,850,310),z1(868,281,884,309),z1(889,281,906,309),z1(912,281,927,310),z1(778,280,792,306),z1(722,201,743,224),z1(760,202,775,222)]),
((978,322),(985,362),[z0(1167,96,1198,123),z0(1222,97,1262,118),z0(1285,101,1309,126),z0(1174,151,1198,176),z0(1286,154,1310,180),z0(1220,150,1262,173)]),
((528,348),(560,410),[z0(292,161,328,197),z0(356,163,411,197),z0(434,164,468,198),z0(294,237,328,270),z0(133,161,153,196),z0(183,160,200,187),z0(454,236,469,272)])]
# her zaman yanan yerler: kahve ve cami
KHV=[za(710,935,888,1035),za(1125,870,1290,960),za(395,735,418,820),za(962,935,1070,1038)];CAMI=[zb(541,365,575,470),zb(635,340,668,440),zb(724,315,757,415),zb(552,195,577,275),zb(641,170,668,250),zb(733,150,757,230),z2(124,770,160,835),z2(346,785,390,838),z2(548,768,572,828),zb(637,58,655,102),zb(240,362,272,450),zb(342,372,400,468)]
def isik(R,renk=(1,.47,.14),guc=1.,yay=1.):
    """pencere ışığı: cam parlar, doğramalar karanlık kalır, çevreye ve yere ışık vurur"""
    c=np.zeros((H,W),np.float32);s=np.zeros((H,W),np.float32)
    for (x0,y0,x1,y1) in R:
        x0,y0,x1,y1=[v*O for v in(x0,y0,x1,y1)];a,b,cc,d=int(x0),int(y0),max(int(x1),int(x0)+2),min(H,max(int(y1),int(y0)+3))
        if b>=H:continue
        p=L[b:d,a:cc];e=np.clip((np.percentile(p,80)-p)/(np.ptp(p)+.05)*1.3+.25,.12,1);yy=np.linspace(.75,1.1,d-b)[:,None];f=random.choice((.55,.75,1,1,.9));c[b:d,a:cc]=np.maximum(c[b:d,a:cc],e*yy*f);h=d-b;s[min(H-1,b+h//2):min(H,d+int(h*1.3)),max(0,a-h//3):cc+h//3]+=.55*f
    M=c[...,None]*np.array([1.35,.74,.27],np.float32);r=np.array(renk,np.float32);tx=(.35+1.1*A)
    return (M+g(c,3)[...,None]*r*.55+g(c,11*yay)[...,None]*r*.85+g(c,38*yay)[...,None]*r*1.1+g(s,15*yay)[...,None]*r*tx*.5)*guc
# Kahvehane eğik durur: camlar dörtgen çizilir, önündeki asma, direk ve doğrama karanlık kalır. Köşeler fotoğrafın kendi ölçüsünde
KHP=[[(856,1049),(944,1036),(945,1108),(857,1127)],[(1064,1044),(1142,1022),(1143,1063),(1065,1079)],[(980,1060),(1027,1050),(1028,1130),(980,1138)]];KHY=[[(980,1138),(1028,1130),(1100,1222),(962,1246)],[(862,1134),(944,1114),(972,1196),(858,1226)],[(1068,1086),(1143,1070),(1196,1128),(1080,1156)]]
def kahve_isik():
    Z=3;cam=np.zeros((H,W),np.float32);yer=np.zeros((H,W),np.float32)
    def dol(P,a):
        m=Image.new('L',(W*Z,H*Z));ImageDraw.Draw(m).polygon([(x*O*Z,y*O*Z) for x,y in P],fill=255);return np.asarray(m.resize((W,H),Image.BOX)).astype(np.float32)/255*a
    yesil=np.clip((A[...,1]-A[...,0])*9,0,1);koyu=np.clip((.235-L)*9,0,1)*(1-yesil)
    for P,a in zip(KHP,(1,.95,.7)):
        m=dol(P,1);ys=[y*O for _,y in P];gr=np.clip(1.16-.5*(Y-min(ys))/(max(ys)-min(ys)),.5,1.2);cam=np.maximum(cam,m*koyu*gr*a)
    for P,a in zip(KHY,(.95,.7,.6)):yer+=g(dol(P,a),19)
    cam=g(cam,.45);r=np.array([1,.5,.17],np.float32);tx=.2+1.5*A;golge=.35+.65*np.clip((L-.05)*4,0,1)[...,None]
    return cam[...,None]*np.array([1.3,.74,.3],np.float32)+g(cam,3)[...,None]*r*.4*tx+g(cam,13)[...,None]*r*1.0*tx+g(cam,34)[...,None]*r*.9*tx+yer[...,None]*r*.62*tx*golge
# gökyüzü: üstten bağlı parlak alan
S=(L>.60)&(Y<205*O*1.0)&((A[...,2]-A[...,0])>-.06);lb,n=N.label(S);S=np.isin(lb,np.unique(lb[0][lb[0]>0]));S=N.binary_opening(N.binary_fill_holes(S),iterations=1);SM=np.clip(g(S.astype(np.float32),1.3),0,1)[...,None]
def gece():
    d=A-L[...,None];x=np.clip(L[...,None]+d*.42,0,1);x=x**1.75;x=x/(1+x*.9);B=x*np.array([.27,.42,.66],np.float32)*1.05
    yk=np.clip((470*O-Y)/(470*O),0,1)[...,None];sis=np.array([.050,.085,.135],np.float32);B=B*(1-yk*.55)+sis*yk*.75 # uzak tepeler pusa karışır
    t=(Y/(210*O))[...,None];gk=np.array([.012,.022,.05])*(1-t)+np.array([.075,.12,.19])*t;bl=g(L,2);bul=np.clip((bl-.78)*3.2,0,1)[...,None];gk=gk+bul*np.array([.045,.06,.085])*.8
    st=np.zeros((H,W),np.float32)
    for _ in range(150):yy,xx=int(rng.random()*150*O),int(rng.random()*W);st[yy,xx]=rng.random()**2*.9
    gk=gk+(st+g(st,.8)*1.4)[...,None]*(1-bul*.9);B=B*(1-SM)+gk*SM
    v=1-.5*(((XX-W/2)/(W*.62))**2+((Y-H*.5)/(H*.78))**2)[...,None];return np.clip(B*np.clip(v,.25,1)+.006,0,None)
def sabah():
    d=A-L[...,None];x=np.clip(L[...,None]+d*.55,0,1);x=x**1.2*.90;B=x*np.array([.90,.93,.98],np.float32);yk=np.clip((720*O-Y)/(720*O),0,1)[...,None]**1.15;sis=np.array([.60,.61,.63],np.float32);B=B*(1-yk*.80)+sis*yk*.72
    q=np.zeros((H,W),np.float32)
    for s,a in((160,1),(70,.5),(30,.25)):q+=a*(lambda z:(z-z.mean())/z.std())(g(rng.normal(size=(H,W)).astype(np.float32),s))
    q=np.clip(q*.16+.22,0,.55)[...,None]*np.clip(1.15-Y/H,0,1)[...,None];B=B*(1-q)+sis*q;gk=np.array([.60,.60,.62])+np.clip((g(L,3)-.8),-.2,.2)[...,None]*.5;B=B*(1-SM)+gk*SM
    v=1-.42*(((XX-W/2)/(W*.62))**2+((Y-H*.5)/(H*.74))**2)[...,None];return B*np.clip(v,.3,1)
ek=lambda a:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8));ton=lambda a:1-np.exp(-np.clip(a,0,None)*1.25)
GC=gece()*1.42;SB=sabah();ORT=isik(CAMI,(1,.66,.32),.62,.8);G2=ton(GC+ORT);ek(G2).save(K+'/gece.webp',quality=82,method=6);ek(SB).save(K+'/sabah.webp',quality=80,method=6)
# her evin ışığı ayrı parça: karanlık fon üstünde, sahneye toplanarak çizilir
PR=[];YER=[]
# son parça kahvehane: ışığı yalnız gerektiğinde yanar
for i,(c,t,R) in enumerate(EV+[((900,905),(950,1180),KHV)]):
    E=ton(GC+ORT+(kahve_isik() if i==15 else isik(R)))-G2;m=E.max(2);ys,xs=np.where(m>.012);x0,x1,y0,y1=max(0,xs.min()-4),min(W,xs.max()+5),max(0,ys.min()-4),min(H,ys.max()+5)
    wx,wy=[r[0] for r in R],[r[1] for r in R];py=150 if i==15 else 95;bx=(min(wx)*O-py,min(wy)*O-85,max(r[2] for r in R)*O+py,max(r[3] for r in R)*O+(190 if i==15 else 120));x0,y0,x1,y1=int(max(x0,bx[0])),int(max(y0,bx[1])),int(min(x1,bx[2],W)),int(min(y1,bx[3],H))
    kn_=110 if i==15 else 40;p=E[y0:y1,x0:x1];h,w=p.shape[:2];f=np.minimum.reduce([np.clip((np.arange(w)+1)/kn_,0,1)[None,:].repeat(h,0),np.clip((w-np.arange(w))/kn_,0,1)[None,:].repeat(h,0),np.clip((np.arange(h)+1)/36,0,1)[:,None].repeat(w,1),(np.clip((h-np.arange(h))/36,0,1) if y1<H else np.ones(h))[:,None].repeat(w,1)]);PR.append(ek(p*(f*f*(3-2*f))[...,None]));YER.append([x0,y0,w,h])
AW=1400;x=y=sh=0;AT=[]
for i in sorted(range(len(PR)),key=lambda i:-PR[i].height):
    w,h=PR[i].size
    if x+w>AW:x=0;y+=sh+4;sh=0
    AT.append((i,x,y));x+=w+4;sh=max(sh,h)
at=Image.new('RGB',(AW,y+sh))
for i,a,b in AT:at.paste(PR[i],(a,b))
at.save(K+'/isik.webp',quality=86,method=6);kn={i:(a,b) for i,a,b in AT}
# ay: dolunay; ince ay aynı resimden gölgeyle
R=46;q=np.mgrid[-R*3:R*3,-R*3:R*3].astype(np.float32);rr=np.hypot(*q);n=sum(a*(lambda z:(z-z.mean())/z.std())(g(rng.normal(size=rr.shape).astype(np.float32),s)) for s,a in((14,1),(7,.5),(3,.25)));ds=np.clip(R-rr+.5,0,1);hl=np.exp(-np.clip(rr-R,0,None)/26)*.34*np.clip((R*3-rr)/40,0,1);ay=np.dstack([np.full(rr.shape,c) for c in(.97,.93,.82)])*(1-np.clip(n,0,2)*.10)[...,None];al=np.maximum(ds,hl)
Image.fromarray((np.dstack([np.clip(ay*(1-.25*(rr/R)**4*(rr<R))[...,None],0,1),al])*255).astype(np.uint8),'RGBA').save(K+'/ay.webp',quality=88)
# sis bulutu: kayarak geçen saydam katman
q=np.zeros((300,1400),np.float32)
for s,a in((60,1),(28,.55),(12,.3)):q+=a*(lambda z:(z-z.mean())/z.std())(N.gaussian_filter(rng.normal(size=q.shape).astype(np.float32),(s*.5,s*1.6),mode=('constant','wrap')))
q=np.clip(q*.28+.34,0,1)*np.sin(np.linspace(0,math.pi,300))[:,None]**1.3;Image.fromarray((np.dstack([np.full(q.shape,.62),np.full(q.shape,.68),np.full(q.shape,.76),q*.62])*255).astype(np.uint8),'RGBA').save(K+'/sis.webp',quality=60)
# sallanan ağaçlar: [x0,y0,x1,y1, salınım]; yaprak maskeli parçalar, gece ve gündüz ayrı atlas
AG=[(785,318,1155,665,.5),(1420,452,1602,655,1.1),(1300,686,1525,886,1.2),(1668,214,1792,560,.9),(1460,212,1540,404,.9),(140,150,296,716,.35),(246,250,398,690,.4)]
def agac():
    xx=yy=0;sh=0;YR=[]
    for x0,y0,x1,y1,_ in AG:
        w,h=x1-x0,y1-y0
        if xx+w>1100:xx=0;yy+=sh+2;sh=0
        YR.append((xx,yy));xx+=w+2;sh=max(sh,h)
    yes=np.clip(((A[...,1]-A[...,0])*9+.75),0,1)*np.clip((.66-L)*6,0,1);yes=g(N.grey_closing(yes,(5,5)),1.4)
    for ad,I in(('gece',ton(GC+ORT)),('gunduz',SB)):
        T=Image.new('RGBA',(1100,yy+sh))
        for (x0,y0,x1,y1,_),(a,b) in zip(AG,YR):
            Yy,Xx=np.mgrid[y0:y1,x0:x1].astype(np.float32);u=(Xx-(x0+x1)/2)/((x1-x0)/2);v=(Yy-(y0+y1)/2)/((y1-y0)/2);e=np.clip((1-np.sqrt(u*u+np.abs(v)**3))*7,0,1);al=np.clip(yes[y0:y1,x0:x1]*1.5,0,1)*e;T.paste(Image.fromarray((np.dstack([np.clip(I[y0:y1,x0:x1],0,1),al])*255).astype(np.uint8),'RGBA'),(a,b))
        T.save(f'{K}/agac-{ad}.webp',quality=80,method=6)
    return [[x0,y0,x1-x0,y1-y0,a,b,s_] for (x0,y0,x1,y1,s_),(a,b) in zip(AG,YR)]
# gölgelerin yürüdüğü kısa yollar: kapıdan karanlığa (1920x1080)
YL=[[(597,616),(660,612),(716,612),(765,622)],[(1300,503),(1340,514),(1392,512)],[(578,424),(552,418),(540,388),(545,362)],[(1022,985),(965,962),(905,950)],[(1294,408),(1304,424),(1284,448)],[(385,372),(425,380),(470,382)],[(776,580),(762,598),(792,634)],[(1392,402),(1432,404),(1470,400)],[(388,432),(430,444),(505,446)],[(1392,862),(1330,850),(1262,842)],[(600,312),(560,322),(535,345)],[(1262,432),(1278,440),(1290,452)],[(975,338),(1010,342),(1050,344)],[(740,268),(775,270),(812,266)],[(445,300),(475,306),(512,318)]]
r=lambda p:[round(p[0]*O),round(p[1]*O)];pn=lambda R,n:[[round(v*O) for v in(x0,y0,x1-x0,y1-y0)] for x0,y0,x1,y1 in sorted(R,key=lambda q:-(q[2]-q[0])*(q[3]-q[1]))[:n]]
open(K+'/yer.js','w',encoding='utf8').write("// Üretilen dosya (koy/uret/koy.py): evlerin 1920x1080 sahnedeki yerleri. c çatı, t kapı önü, y ışığın sahnedeki yeri, k atlastaki yeri, p en büyük pencereler, g kapıdan karanlığa yol. kh kahvehane, ag sallanan ağaçlar [x,y,en,boy,atlas x,atlas y,salınım]\n(function (g) { g.KOY_YER = "+json.dumps({'ev':[{'c':r(c),'t':r(t),'y':YER[i],'k':list(kn[i]),'p':pn(R,3),'g':YL[i]} for i,(c,t,R) in enumerate(EV)],'kh':{'y':YER[15],'k':list(kn[15]),'p':[[round(min(x for x,_ in P)*O),round(min(y for _,y in P)*O),round((max(x for x,_ in P)-min(x for x,_ in P))*O),round((max(y for _,y in P)-min(y for _,y in P))*O)] for P in KHP],'pg':[[r(q) for q in P] for P in KHP]},'ag':agac()},separators=(',',':'))+"; })(typeof globalThis !== 'undefined' ? globalThis : window);\n")
on=GC+ORT+kahve_isik()
for e in EV:on=on+isik(e[2])
ek(ton(on)).save('/tmp/ky/hepsi.png');ek(SB).save('/tmp/ky/sabah.png');print(at.size)
