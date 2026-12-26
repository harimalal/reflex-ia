# Les plans du reel. Chaque plan construit son décor une fois, puis pose l'image à l'instant t (secondes dans le plan).
from decor import *
CREME='#FFF4E6'; CIEL='#58B7F0'; PECHE='#FFA27A'; ROSE='#FF9DB8'; LILAS='#B79BFF'; SABLE='#FFD9B8'
COUL={'zapier':[('#E8400A','#FF6A1F',CREME),('#FF6A1F','#FF9A4D','#FFFFFF'),('#C93205','#F2530F','#FFD2A8')],
 'n8n':[('#C4124E','#F03A70',CREME),('#F03A70','#FF7FA3','#FFFFFF'),('#A60C3F','#DB2560','#FFC6D6')],
 'make':[('#4A12C8','#7B3BF2',CREME),('#7B3BF2','#A77BFF','#FFFFFF'),('#380A9E','#5E22DB','#D9C8FF')]}
def billes_mats(k): return [bille_opale(f'{k}{i}',*c) for i,c in enumerate(COUL[k])]
def tous_mats(): return billes_mats('zapier')+billes_mats('n8n')+billes_mats('make')+[bille_opale('cr','#FFE3C4','#FFF4E6','#FF8A4D')]
def studio(mur,ambiance,y=5,ray=3,k=1.0,rough=.6,z=0):
    cyclo(papier('mur',mur,rough),y=y,ray=ray,z=z); monde(ambiance,.26*k,f_ref=.8)
def lumieres(k=1.0,cx=0,cz=1.4,d=1.0,oy=0,ref=1.0):
    # éclairage : boîte principale à gauche, liseré à droite, plafonnier ; reflets : trois cartes dégradées, cadrées comme en studio
    aire((cx-5.5*d,oy-4.5*d,cz+6.5*d),(cx,oy,cz),4*d,1250*k*d*d,'#FFF1DE',ty=5*d); aire((cx+6*d,oy-1.5*d,cz+2.5*d),(cx,oy,cz),1.6*d,230*k*d*d,'#FFFFFF',ty=6*d); aire((cx,oy+2.5,cz+8.5*d),(cx,oy+3,cz-1),5*d,330*k*d*d)
    carte((cx-6*d,oy-6.5*d,cz+6.5*d),(cx,oy,cz),5*d,6*d,24*ref,'#FFF8F0'); carte((cx+8*d,oy-3*d,cz+2.0*d),(cx,oy,cz),1.4*d,9*d,13*ref); carte((cx,oy-1*d,cz+12*d),(cx,oy,cz),7*d,4*d,7*ref)

def sort(t,t0,d=.28):
    # une lettre sort du mur : 0 cachée, 1 en place, avec un léger dépassement
    k=max(0,min(1,(t-t0)/d)); return 0 if k<=0 else 1+2.2*(k-1)**3+1.2*(k-1)**2
class Plan:
    def __init__(s,sc): s.sc=sc; s.build()
    def pose(s,t): pass

CLAIRE={'zapier':'#FF6A1F','n8n':'#F03A70','make':'#7B3BF2'}   # quelques billes crème veinées de la couleur de l'outil
def B_(sim,k,**o): return Billes(sim,billes_mats(k)+[bille_opale(k+'c','#FFE3C4','#FFF6EA',CLAIRE[k])],choix=lambda i:(i*7919%100)*3//86 if i*7919%100<86 else 3,**o)
ENCRE={'zapier':'#E8400A','n8n':'#CF1652','make':'#5A1FD6'}
NOMS=[('zapier','ZAPIER',12),('n8n','n8n',116),('make','MAKE',208),('n8n','n8n\nchez toi',None)]
XS=[-3.15,-1.17,.81,2.79]; HS=[1.0,1.4,1.8,2.2]; TL=[.52,.8,.66,.5]; EB=.86
def podium():
    v=verre(); bl=laque('bloc',CREME,.45)
    for (k,nom,n),x,h,tl in zip(NOMS,XS,HS,TL):
        bloc(bl,x,0,h/2,1.95,2.3,h,.07); bocal(v,(x,0,h+.002),EB); deux='\n' in nom
        texte(nom,laque('t'+k+nom[-1],ENCRE[k],.35,.6),tl,(x,-1.16,h-(.5 if not deux else .62)),relief=.02,bis=.006,esp=1.02)

LET=lambda: laque('let',CREME,.28,.6)
def vitre(sim,ech=1.42): return Billes(sim,tous_mats()[:-1],loc=(0,-14.2,6+(-4.05*1.62-1.9)*.878),ech=ech)
def lum_vitre(k=1):
    aire((-7,-28,15),(0,-14,6),6,3600*k,'#FFF1DE',ty=7); aire((8,-23,8),(0,-14,6),2,700*k,ty=8); carte((-7,-24,15),(0,-14,6),5,6,24,'#FFF8F0'); carte((8.5,-22,7),(0,-14,6),1.6,10,12)
class Hook(Plan):
    dur=2.6
    def build(s):
        studio(CIEL,'#D8F0FF',y=6,ray=3.5); podium(); lumieres(1.15,cz=4,d=1.35); lum_vitre(.8)
        s.cam=camera((0,-30,6),(0,0,6),66,f=5,net=14.4,haut=290)
        s.B=vitre('vitre_vide'); m=LET()
        for txt,ta,z in (('1 $',1.28,7.22),('REMPLIT',.86,6.42),('LEQUEL ?',.8,5.83)): texte(txt,m,ta,(0,-15.6,z),relief=.13,bis=.03)
    def pose(s,t):
        s.B.pose(round(t*30)); k=max(0,min(1,(t-.35)/.7)); k=k*k*(3-2*k); s.cam.data.dof.focus_distance=14.4+15.2*k; s.cam.data.dof.aperture_fstop=3+6*k

class Fin(Plan):
    # appel à l'action : les billes remontent et remplissent l'écran = image 0 du reel
    dur=3.4
    def build(s):
        studio(CIEL,'#D8F0FF',y=6,ray=3.5); lumieres(1.15,cz=4,d=1.35); lum_vitre(.8)
        s.cam=camera((0,-30,6),(0,0,6),66,f=4,net=14.4,haut=290); s.B=vitre('vitre_remplit'); m=LET()
        for txt,ta,z in (('COMMENTE',.68,7.0),('BILLES',1.13,6.22)): texte(txt,m,ta,(0,-15.6,z),relief=.13,bis=.03)
    def pose(s,t): s.B.pose(round(t*30))

class Regle(Plan):
    dur=4.4
    def build(s):
        studio('#FFE3C2','#FFF3E6',y=5,ray=2,z=-10); lumieres(1.0,cz=-3.4,d=1.35)
        s.M=[]; cols=['#FFB07A','#FF985C','#FF8140','#FF6A24']; nez=[-1.75,-.15,1.45,3.05]
        for i,(x,mot) in enumerate(zip(nez,('REÇU','RANGÉ','CONFIRMÉ','ANNONCÉ'))):
            b=bloc(laque(f'm{i}',cols[i],.42),x-5,0,-i*2-1-(1.5 if i==3 else 0),10,2.4,1.99+(3 if i==3 else 0),.07)
            m=texte(mot,laque(f'mt{i}',CREME,.4),.9,(x-.3,-1.215,-i*2-1),relief=.03,bis=.01,align='RIGHT'); s.M.append((b,m,m.location.y))
        texte('1 BILLE =',laque('n','#E8400A',.4),1.3,(.35,4.8,1.72),relief=.1,bis=.02)
        s.B=B_('escalier','zapier'); s.B.o[0].scale=(2.3,)*3
        s.cam=camera((1.0,-26.5,-1.2),(-.5,0,-1.9),62,f=1.4,net=25.6,haut=292)
    def pose(s,t):
        s.B.pose(round(t*30))
        for (b,m,y),t0 in zip(s.M,(1.49,2.24,2.94,3.96)):
            k=sort(t,t0-.02,.22); m.location.y=y+.16*(1-k); m.hide_render=k<=0; u=t-t0; b.delta_location.z=m.delta_location.z=-.09*math.exp(-9*u)*math.cos(26*u) if u>=0 else 0

class Bocal(Plan):
    dur=4
    def compte(s,t):
        a=s.B.a[min(round(t*30),len(s.B.a)-1)]; return int(np.sum(~np.isnan(a[:,0])&(a[:,2]<3.0)))
    def pose(s,t): s.B.pose(round(t*30)); s.num.data.body=str(s.compte(t))

def socle(nom,k,col,H=1.3): 
    bloc(laque('socle',col,.42),0,.05,H/2,3.5,2.7,H,.08); texte(nom,laque('z',ENCRE[k],.35,.4),.92,(0,-1.315,H/2-.02),relief=.04,bis=.015); return H
class Zapier(Bocal):
    # tout près, à hauteur du fond : on voit chaque bille rebondir
    def build(s):
        studio(PECHE,'#FFE9DA',y=4.5,ray=2.5); lumieres(.72,cz=2.6); H=socle('ZAPIER','zapier','#FFE6D0'); bocal(verre(),(0,0,H)); s.B=B_('zapier','zapier',loc=(0,0,H))
        s.num=texte('12',laque('n',CREME,.4),3.0,(0,4.1,5.75),relief=.16,bis=.04)
        s.cam=camera((0,-19.6,2.9),(0,0,3.3),74,f=.6,net=18.6,haut=184)
class N8n(Bocal):
    # plongée : on regarde les billes tomber dans le bocal
    def build(s):
        studio(ROSE,'#FFE6EE',y=16,ray=3); lumieres(.72,cz=1); bocal(verre(sortie=True)); s.sc.cycles.glossy_bounces=10; s.B=B_('n8n','n8n')
        s.num=texte('116',laque('n',CREME,.4),2.1,(0,2.95,.13),rot=(0,0,0),relief=.13,bis=.035)
        texte('n8n CLOUD',laque('z','#A30D40',.45),.76,(0,-2.15,.1),rot=(0,0,0),relief=.1,bis=.015)
        s.cam=camera((0,-6,18),(0,.72,.6),74,f=.9,net=17,haut=232)
class Make(Bocal):
    def build(s):
        studio(LILAS,'#EFE6FF',y=5,ray=3); lumieres(.78,cz=2.6); H=socle('MAKE','make','#F1E9FF'); bocal(verre(),(0,0,H)); s.B=B_('make','make',loc=(0,0,H))
        s.num=texte('208',laque('n',CREME,.4),2.5,(1.15,4.55,5.2),relief=.14,bis=.035)
        s.cam=camera((-4.4,-19,5.2),(.1,0,3.2),72,f=.7,net=18.7,haut=200)

class Deborde(Plan):
    dur=6
    def build(s):
        studio(CIEL,'#E2F4FF',y=6,ray=3.5); lumieres(.85,cz=1.8); bocal(verre()); s.B=B_('deborde','n8n')
        texte('SANS\nCOMPTEUR',laque('n',CREME,.4),1.08,(0,5.5,5.35),relief=.12,bis=.025,inter=1.0)
        texte('n8n CHEZ TOI',laque('z','#B8124A',.4,.2),.6,(0,-2.1,0),relief=.15,bis=.02,sol=0)
        s.cam=camera((0,-17,3.6),(0,0,3.0),66,f=1.2,net=18.9,haut=265)
    def pose(s,t):
        s.B.pose(round(t*30)); k=max(0,min(1,(t-2.0)/3.2)); k=k*k*(3-2*k); vise(s.cam,(0,-19.5+3*k,3.6-.9*k),(0,0,3.0+.1*k)); s.cam.data.dof.focus_distance=18.9-3*k

def pelle(mat,mat2):
    # pelle : tôle pliée ouverte vers le fond, manche vers toi (c'est toi qui la tiens)
    v,f=[],[]; prof=[(-1.12,.6),(-1.1,.14),(-1.04,.03),(1.04,.03),(1.1,.14),(1.12,.6)]; n=6
    for y,k in ((1.0,.45),(-.95,1),(-1.06,1)):
        for x,z in prof: v.append((x,y,z*k if z>.1 else z*(.3 if y>0 else 1)))
    for j in range(2):
        for i in range(n-1): f.append((j*n+i,j*n+i+1,(j+1)*n+i+1,(j+1)*n+i))
    f.append(tuple(2*n+i for i in range(n)))
    me=bpy.data.meshes.new('pelle'); me.from_pydata(v,[],f); o=ajoute(me,'pelle',mat); so=o.modifiers.new('s','SOLIDIFY'); so.thickness=.07; so.offset=1; bv=o.modifiers.new('b','BEVEL'); bv.width=.03; bv.segments=4; me.shade_smooth(); o.modifiers.new('wn','WEIGHTED_NORMAL')
    e=bpy.data.objects.new('pelle0',None); bpy.context.scene.collection.objects.link(e); o.parent=e
    fer=[(0,0),(.11,0),(.13,.03),(.13,.5),(.12,.54),(0,.54)]; man=[(0,0),(.1,0),(.15,.04),(.17,.12),(.15,.3),(.135,.55),(.15,1.0),(.185,1.5),(.2,1.85),(.185,2.08),(.12,2.2),(0,2.23)]
    for p,m,c in ((fer,mat,(0,-1.0,.36)),(man,mat2,(0,-1.45,.49))):
        h=ajoute(tour(lisse(p),64,'manche'),'manche',m); h.location=c; h.rotation_euler=(math.radians(74),0,0); h.parent=e
    return e
class Ramasse(Plan):
    dur=3
    def build(s):
        studio(CIEL,'#E2F4FF',y=12,ray=4); lumieres(.95,cz=.5,d=1.3); s.tr=json.load(open(SIM+'/pelle.json'))
        s.B=B_('mer','n8n'); s.p=pelle(laque('p','#FF6A1F',.3,.8),laque('p2',CREME,.35,.6))
        s.t=texte('C’EST TOI\nQUI RAMASSES',laque('n',CREME,.4),.96,(0,9.6,3.3),relief=.12,bis=.03,inter=1.0)
        s.cam=camera((0,-12.4,7.4),(0,.6,1.0),54,f=1.4,net=12.6,haut=-190)
    def pose(s,t): i=round((3+t)*30); s.B.pose(i); s.p.location=(0,s.tr[min(i,len(s.tr)-1)],0); u=t-.80; s.t.hide_render=u<0; s.t.location.z=3.3+(5.5*(1-u/.3)**1.6 if u<.3 else .28*math.exp(-8*(u-.3))*abs(math.sin(14*(u-.3))))

class Choix(Plan):
    # trois étagères : à chaque réponse, son bocal arrive en glissant
    dur=4
    def build(s):
        studio('#FFE7CC','#FFF3E6',y=2.6,ray=.3,z=-6); lumieres(.5,cz=6,d=1.5); aire((-3,-24,8),(0,0,3),9,4200,'#FFF6EA'); v=verre(); bl=laque('bloc','#FFFFFF',.4); s.L=[]; s.X=[]
        for i,(k,sim,mot,nom,x,xt) in enumerate((('zapier','zapier','PRESSÉ ?','ZAPIER',-3.35,1.35),('make','make','ÉCONOME ?','MAKE',3.35,-1.35),('n8n','deborde','BRICOLEUR ?','n8n',-3.35,1.35))):
            z=8.6-i*4.0; bloc(bl,0,1.0,z-.16,30,3.2,.3,.06); o=bocal(v,(x,.4,z)); B=B_(sim,k,loc=(x,.4,z)); s.L.append((B,o,x,z,i))
            a=texte(mot,laque('m'+k,'#3B1C4A',.6),1.15 if i<2 else 1.05,(xt,2.4,z+2.35),relief=.08,bis=.02)
            b=texte(nom,laque('e'+k,ENCRE[k],.4,.25),1.55 if i<2 else 1.75,(xt,.1,z),relief=.2,bis=.025,sol=z-.01); s.X.append((a,b,b.location.z))
        s.cam=camera((0,-34,6.6),(0,0,5.6),64,f=2.5,net=34,haut=70)
    def pose(s,t):
        for i,(a,b,zb) in enumerate(s.X):
            k=sort(t,i*1.25+.04,.24); a.hide_render=k<=0; a.location.y=2.4+.4*(1-k); u=t-i*1.25-.42; b.hide_render=u<0; b.location.z=zb+(1.3*(1-u/.16) if u<.16 else .16*math.exp(-9*(u-.16))*abs(math.sin(18*(u-.16))))
        for B,o,x,z,i in s.L:
            k=max(0,min(1,(t-i*1.25)/.55)); k=1-(1-k)**3; dx=(1-k)*(6 if x>0 else -6); o.location.x=x+dx; B.loc=Vector((x+dx,.4,z)); B.pose(999,flou=False)
            if i==2:
                a=B.a[-1]
                for b,q in zip(B.o,a): b.hide_render=bool(math.hypot(q[0],q[1])>1.0 or q[2]>3.05)
PLANS={'hook':Hook,'regle':Regle,'zapier':Zapier,'n8n':N8n,'make':Make,'deborde':Deborde,'ramasse':Ramasse,'choix':Choix,'fin':Fin}
