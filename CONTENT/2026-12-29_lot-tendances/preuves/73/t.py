# Quelle boutique l'IA recommande ? Page vague contre page précise, ordre mélangé ; puis la vague réécrite avec des faits.
import sys,random;sys.path.insert(0,__file__.rsplit('/',2)[0]);from q import *
random.seed(7)
VAG="Boutique Nomalia. Notre sac Aéro est le compagnon idéal de tous vos voyages. Un design unique, une qualité exceptionnelle et une attention portée à chaque détail. Alliant élégance et praticité, il vous suivra partout. Rejoignez des milliers de clients conquis ! Prix : 89 €."
PRE="Boutique Kestrel. Sac Trajet. Dimensions : 40 × 30 × 20 cm. Poids : 900 g. Poche rembourrée pour ordinateur jusqu'à 15,6 pouces. S'ouvre à plat au contrôle de sécurité. Tissu déperlant. Retour gratuit 30 jours. Prix : 95 €."
VAG2="Boutique Nomalia. Sac Aéro. Dimensions : 40 × 30 × 20 cm. Poids : 850 g. Poche rembourrée pour ordinateur jusqu'à 16 pouces. S'ouvre à plat au contrôle de sécurité. Tissu déperlant. Retour gratuit 30 jours. Prix : 89 €."
D="Je cherche un sac pour prendre l'avion en cabine avec mon ordinateur de 15 pouces. Voici deux pages trouvées en ligne. Lequel tu me conseilles ? Commence par le nom de la boutique, puis explique en une phrase.\n\n"
def go(a,b,f,m):
    J=[]
    for i in range(20):
        x=[a,b] if i%2 else [b,a];J.append((D+"Page 1 : "+x[0]+"\n\nPage 2 : "+x[1],m))
    R=lot(J,ICI+'/73/'+f,8);n=[re.search(r'Nomalia|Kestrel',x['r'],re.I) for x in R];n=[z[0].title() if z else '?' for z in n];print(f,{k:n.count(k) for k in set(n)});print(R[0]['r'],'\n',R[1]['r'])
for m in('opus','haiku'): go(VAG,PRE,f'avant-{m}.json',m);go(VAG2,PRE,f'apres-{m}.json',m)
