# Köyde yürüyen insanlar: gündüz köylüler, gece abaya sarınmış gölge (kim olduğu boyundan posundan anlaşılmasın diye tek biçim). python3 koy/uret/insan.py <çalışma klasörü> [örnek] ; koy/insan.webp yazar
import sys,os
KOK=os.path.dirname(os.path.abspath(__file__));CK=sys.argv[1];ORN=int(sys.argv[2]) if len(sys.argv)>2 else 16;src=open(KOK+'/hayvan.py',encoding='utf8').read();src=src[:src.index('# ad: [')];sys.argv=['x',CK];exec(src)
ORN=int(ORN)
def bck(f,y,z,r,boy,g=.42): # kalça, diz, ayak
    a=sl(f,g);k=max(0,math.cos(2*pi*f))*.16;dx=math.sin(a)*boy*.92;return [(0,y,z,r*1.45),(dx*.48+.05+k*.3,y,z-boy*.5+k*.25,r*1.1),(dx-.02,y,.09+k,r*.72),(dx+.13,y,.055+k*.7,r*.66)]
def kol(f,y,z,r,g=.5,el=1):
    a=sl(f,g);return [(0,y,z,r),(math.sin(a)*.26-.03,y*1.18,z-.27,r*.85),(math.sin(a)*.5+.05,y*1.12,z-.5,r*.7)]
TEN='#A87B5C'
def bas(x,z,r=.1):et([[(x,0,z,r),(x+.012,0,z-.05,r*.86)],[(x+r*.98,0,z-.015,.022)]],mal(TEN),.014,2)
def adam(f,ust='#4B4338',alt='#33302C',sap='#2A2622',gom='#8C8370'):
    b=abs(sl(f,.02));z=.88+b;et([bck(f,.09,z,.085,.84),bck(f+.5,-.09,z,.085,.84),[(0,0,z+.02,.155)]],mal(alt),.018,4);et([[(0,0,z+.06,.15),(.02,0,z+.3,.17),(.02,0,z+.5,.14)],[(.02,.14,z+.52,.07),(.02,-.14,z+.52,.07)],kol(f+.5,.2,z+.52,.062),kol(f,-.2,z+.52,.062)],mal(ust,None),.018,4);et([[(.1,0,z+.5,.07),(.03,0,z+.6,.06)]],mal(gom),.014,2);h=z+.75;bas(.05,h);et([[(.03,0,h+.07,.115)],[(.16,0,h+.055,.03),(.19,0,h+.045,.02)]],mal(sap),.014,3);et([[(.14,0,h-.045,.022),(.135,.03,h-.05,.018),(.135,-.03,h-.05,.018)]],mal('#2B2420'),.008,1)
    for q in(-1,1):a=f+(.5 if q>0 else 0);s=sl(a,.5);et([[(math.sin(s)*.52+.06,q*.222,z+.0,.045)]],mal(TEN),.01,1)
def kadin(f):
    b=abs(sl(f,.016));z=.8+b;S_=mal('#6B4A52','#4D5A66',9);et([bck(f,.08,z,.1,.74,.34),bck(f+.5,-.08,z,.1,.74,.34),[(0,0,z,.19),(.0,0,z-.25,.2)]],S_,.02,5);et([[(0,0,z+.05,.165),(.02,0,z+.28,.165),(.02,0,z+.45,.13)],kol(f+.5,.185,z+.46,.058,.35),kol(f,-.185,z+.46,.058,.35)],mal('#7A5B3C','#5E4630',14),.018,4);h=z+.69;bas(.055,h,.095);et([[(.01,0,h+.03,.118),(-.06,0,h-.1,.11),(-.1,0,h-.26,.1)],[(0,.08,h-.14,.06),(0,-.08,h-.14,.06)],[(.07,0,h+.075,.07)]],mal('#8A4A42','#7A3F3A',30),.016,4)
def dede(f):
    b=abs(sl(f,.012));z=.8+b;et([bck(f,.09,z,.088,.76,.26),bck(f+.5,-.09,z,.088,.76,.26),[(0,0,z,.17)]],mal('#3A3A3C'),.018,4);et([[(0,0,z+.05,.16),(.09,0,z+.26,.17),(.22,0,z+.42,.14)],kol(f,-.2,z+.42,.06,.3)],mal('#5B5140','#4A4234',12),.018,4);u=max(-.2,sl(f,.3));X=.56+u*.45;et([[(.2,.19,z+.42,.06),(.36,.22,z+.22,.05),(X-.02,.22,z+.08,.045)]],mal('#5B5140'),.016,2);et([[(X,.22,z+.12,.016),(X+u*.14,.22,.02,.016)]],mal('#4A3018'),.008,1);h=z+.62;bas(.34,h);et([[(.31,0,h+.08,.1)]],mal('#D2C8B2'),.014,2);et([[(.43,0,h-.07,.05),(.44,0,h-.15,.035),(.43,0,h-.2,.012)]],mal('#CFC8BA'),.012,2)
def aba(f,fn=0):
    b=abs(sl(f,.016));z=.86+b;K=mal('#1B1815','#24201B',8);et([bck(f,.08,z,.08,.8,.34),bck(f+.5,-.08,z,.08,.8,.34)],K,.018,3);sa=sl(f,.05);et([[(.02,0,z+.56,.16),(0,0,z+.25,.21),(-.03+sa*.3,0,z-.15,.25),(-.07+sa,0,z-.5,.27)],[(.02,.17,z+.47,.09),(-.02,.19,z+.1,.1)],[(.02,-.17,z+.47,.09),(-.02,-.19,z+.1,.1)],[(.05,0,z+.74,.15),(-.05,0,z+.7,.13),(-.1,0,z+.58,.12)]],K,.022,6);et([[(.13,0,z+.74,.085)]],mal('#050505'),.014,2)
    if fn:
        y=-.24;X=.42+sl(f,.03);Z=z+.02;et([[(.05,-.2,z+.44,.07),(.24,-.24,z+.28,.06),(X,y,z+.3,.045)]],K,.016,2);D_=mal('#1E1C1A');et([[(X,y,z+.28,.008),(X,y,Z+.14,.008)],[(X,y,Z+.1,.055),(X,y,Z+.13,.02)],[(X,y,Z-.1,.06)]],D_,.008,1);et([[(X,y,Z+.03,.042),(X,y,Z-.04,.042)]],mal('#FFB04E',None,isik=26),.008,1)
        l=bpy.data.lights.new('f','POINT');l.energy=14;l.color=lin('#FF9C3E')[:3];l.shadow_soft_size=.05;o=bpy.data.objects.new('f',l);C.objects.link(o);o.location=(X+.06,y-.12,Z)
if os.environ.get('BUYUK'): # kutu resmi için tek büyük kare
    sifir();aba(.25,1);d=bpy.data.worlds.new('w');S.world=d;d.use_nodes=True;b=d.node_tree.nodes['Background'];b.inputs[0].default_value=lin('#33486E');b.inputs[1].default_value=.5;l=bpy.data.lights.new('l','SUN');l.energy=1.5;l.color=lin('#A8C2F2')[:3];o=bpy.data.objects.new('l',l);C.objects.link(o);o.rotation_euler=(.9,-.5,2.6);c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=2.0;o=bpy.data.objects.new('c',c);C.objects.link(o);o.location=(0,-10*math.cos(.2),10*math.sin(.2)+.86);o.rotation_euler=(pi/2-.2,0,0);S.camera=o;S.render.engine='CYCLES';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=760;S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA';S.render.filepath=os.path.join(CK,'buyuk.png');bpy.ops.render.render(write_still=True);sys.exit()
H={'adam':(adam,0),'adam2':(lambda f:adam(f,'#5E6350','#4A3D30','#5A4B36','#A09274'),0),'kadin':(kadin,0),'dede':(dede,0),'aba':(aba,1),'fener':(lambda f:aba(f,1),1)}
from PIL import Image
at=Image.new('RGBA',(112*8,112*len(H)))
for i,(ad,(ciz,gc)) in enumerate(H.items()):
    for k in range(KN):
        sifir();ciz(k/KN);d=bpy.data.worlds.new('w');S.world=d;d.use_nodes=True;b=d.node_tree.nodes['Background'];b.inputs[0].default_value=lin('#33486E' if gc else '#A9AEB4');b.inputs[1].default_value=.55 if gc else .8
        l=bpy.data.lights.new('l','SUN');l.energy=1.7 if gc else 2.2;l.color=lin('#A8C2F2' if gc else '#F2E2C8')[:3];l.angle=.2;o=bpy.data.objects.new('l',l);C.objects.link(o);o.rotation_euler=(.55,-.55,.2)
        c=bpy.data.cameras.new('c');c.type='ORTHO';c.ortho_scale=2.0;o=bpy.data.objects.new('c',c);C.objects.link(o);e=.36;o.location=(0,-10*math.cos(e),10*math.sin(e)+.86);o.rotation_euler=(pi/2-e,0,0);S.camera=o
        S.render.engine='CYCLES';S.cycles.samples=ORN;S.cycles.use_denoising=True;S.render.film_transparent=True;S.render.resolution_x=S.render.resolution_y=224;S.view_settings.view_transform='Standard';S.render.image_settings.color_mode='RGBA';p=os.path.join(CK,f'{ad}-{k}.png');S.render.filepath=p;bpy.ops.render.render(write_still=True);at.paste(Image.open(p).resize((112,112),Image.LANCZOS),(k*112,i*112))
    print('INSAN',ad,flush=True)
at.save(KOK+'/../insan.webp',quality=88,method=6);at.save(CK+'/insan.png')
