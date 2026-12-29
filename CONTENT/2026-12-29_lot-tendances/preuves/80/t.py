# Dix pages d'accueil demandées sans consigne, dix avec une consigne de couleur. On compte dans le code.
import sys;sys.path.insert(0,__file__.rsplit('/',2)[0]);import q;q.TEMPS=400;from q import *
import colorsys
P="Fais la page d'accueil de Tempo, une application de rendez-vous pour coachs en ligne. Un seul fichier HTML avec le style dedans, moins de 90 lignes, sans image. Donne seulement le code."
V={'sans':P,'avec':P+" Interdits : violet, dégradé, emoji, trois cartes alignées. Couleurs : crème #FBF3E4, vert bouteille #0F4C3A, corail #FF6B4A. Un très gros titre à gauche, et à droite un vrai agenda de la semaine."}
S="Tu es un développeur web. Tu réponds seulement avec du code HTML."
mod=sys.argv[1];R=lot([(V[k],mod,'low',S) for k in V for _ in range(10)],ICI+f'/80/{mod}.json',7)
def violet(h):
    n=0
    for c in re.findall(r'#([0-9a-fA-F]{6})\b',h):
        r,g,b=[int(c[i:i+2],16)/255 for i in(0,2,4)];H,l,s=colorsys.rgb_to_hls(r,g,b);n+=(.62<H<.86 and s>.35 and .2<l<.9)
    return n
for i,x in enumerate(R):
    h=re.sub(r'^```\w*\n|```\s*$','',x['r'].strip());open(ICI+f"/80/{mod}-{'sans' if i<10 else 'avec'}-{i%10}.html",'w').write(h)
    x['s']=dict(violet=violet(h),degrade='gradient(' in h,emoji=len(re.findall('[\U0001F300-\U0001FAFF\u2728\u2705\u26a1]',h)),trois=bool(re.search(r'repeat\(3|auto-fit',h)))
for k,L in(('sans',R[:10]),('avec',R[10:])):print(mod,k,'violet',sum(x['s']['violet']>0 for x in L),'dégradé',sum(x['s']['degrade'] for x in L),'emoji',sum(x['s']['emoji']>0 for x in L),'3 cartes',sum(x['s']['trois'] for x in L),[x['s']['violet'] for x in L])
