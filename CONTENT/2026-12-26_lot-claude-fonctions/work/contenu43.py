import json,os
from openpyxl import load_workbook
L='/home/user/reflex-ia/CONTENT/2026-12-26_lot-claude-fonctions/'
w=load_workbook(L+'work/atelier-2026.xlsx',data_only=True); P=json.load(open(L+'work/positions.json'))
def f(v,col):
    if v is None: return ''
    if hasattr(v,'strftime'): return v.strftime('%d/%m/%Y')
    if isinstance(v,(int,float)):
        if col in('Quantité','Délai (jours)') : return str(int(v))
        return f'{v:,.2f}'.replace(',','\u202f').replace('.',',')
    return str(v)
F={}
for n,l,lg in (('Clients',[.7,2,1,1,1.2,1.4,1.3],1560),('Commandes',[1.1,.8,1.25,1.6,1,1.25,1.2,1.1],1600),('Factures',[1,1.15,.8,1.2,1.2,1.15,1.05,1.05,1.1],1720),('Budget',[1.2,1.3,1.5,1.55,1.5,1.2,1.45],1640)):
    rs=[[c for c in r] for r in w[n].iter_rows(values_only=True)]; F[n]={"l":l,"large":lg,"lignes":[[f(v,rs[0][j]) if i else str(v) for j,v in enumerate(r)] for i,r in enumerate(rs)]}
xl=lambda **k:{"type":"xl","fichier":"atelier-2026.xlsx","feuilles":F,**k}
code=[l for l in open(L+'work/demo-application/application.html').read().split('\n') if l.strip()]; I='img/'
E=lambda n:I+'etroit-'+n+'.jpg'
bl=[[0,0,600,90],[10,95,580,130],[10,228,580,60],[10,292,580,130]]
ca=lambda y,h,n:[[12,y+i*h,576,h-6] for i in range(n)]
ap=[{"t0":.10,"t1":.22,"image":E('clients'),"blocs":bl+ca(430,140,5)},{"t0":.24,"t1":.36,"image":E('commandes'),"blocs":bl+ca(430,140,5)},{"t0":.38,"t1":.48,"image":E('factures'),"blocs":bl+ca(430,140,5)},{"t0":.50,"t1":.60,"image":E('budget'),"blocs":bl+ca(430,140,5)},{"t0":.63,"image":E('casse'),"erreur":1},{"t0":.80,"t1":.87,"image":E('budget'),"blocs":[[0,0,600,420],[0,420,600,740]]}]
app=lambda **k:{"type":"app","titre":"Atelier","adresse":"application.html, sur ton ordinateur",**k}
c9,q,ch,en,q2,l1,l2,mc,so=[P[k] for k in('cmd9','qte','change','enr','qte2','l1','l2','mai2c','somme')]; Y=96
c={"modele":"ecran-biais","theme":"papier","musique":"vif","scenes":[
xl(id="hook",pas=[{"t":-1,"onglet":"Factures","cel":[3,7],"fx":"=F4-G4","rouge":[[3,8],[4,8],[7,8],[8,8]]},{"t":1.5,"onglet":"Factures","cel":[3,5],"fx":"=RECHERCHEV(B4;Commandes!A:H;7;FAUX)*1,2"}],cam=[[0,1.5,1300,560],[.35,2.4,1200,440,.7]],etiquette="Ton Excel. *En application.*",min=2.4),
app(id="flash",vues=[{"t":0,"image":I+"app-factures.jpg"}],cam=[[0,1.5,560,520,.4,1]],min=1.8),
xl(id="relie",pas=[{"t":0,"onglet":"Clients","cel":[1,5],"fx":"=SOMME.SI(Commandes!B:B;A2;Commandes!G:G)"},{"t":1.1,"onglet":"Commandes","cel":[4,6],"fx":"=E5*F5"},{"t":2.1,"onglet":"Factures","cel":[2,4],"fx":"=D3+RECHERCHEV(C3;Clients!A:E;5;FAUX)"},{"t":3.2,"onglet":"Budget","cel":[2,2],"fx":"=SOMMEPROD((MOIS(Factures!D$2:D$9)=2)*Factures!F$2:F$9)"}],cam=[[0,1.7,1120,450,.4,1],[1.1,1.9,1330,520],[2.1,1.75,560,470],[3.2,1.75,570,470]],etiquettes=[[0,"4 onglets, tous reliés"],[3.2,"Personne n’ose y toucher"]],min=5),
{"id":"demande","type":"claude","fichier":"atelier-2026 (copie).xlsx","texte":"Transforme ce classeur en application : un écran par onglet, *tout reste relié.* Si je change une commande, la facture et le budget suivent. Dis-moi aussi ce qui cloche dans mes formules.","conseil":"travaille sur une *copie* de ton fichier","cam":[[0,1.45,752,640,.4,1],[.9,1.76,745,700,.6]],"etiquettes":[[0,"1. Ouvre Claude Code"],[1.3,"2. Colle cette phrase"]],"min":6.6},
{"id":"accelere","type":"accelere","code":code,"secondes":522,"etapes":[[.0,"Lit les 4 onglets et leurs formules"],[.12,"Dessine l’écran Clients"],[.26,"Dessine Commandes"],[.40,"Relie les Factures"],[.52,"Relie le Budget"],[.63,"Teste : l’écran *casse*","rouge"],[.74,"Corrige"],[.84,"Reteste, écran par écran"],[.92,"Vérifie l’export Excel"]],"apercus":ap,"cam":[[0,1.75,690,440,.4,1],[1.4,1.66,1275,560,.5],[5.9,2.3,1265,420,.3],[6.9,1.75,690,560,.5],[8.2,1.66,1275,560,.5]],"etiquettes":[[0,"8 min 42, *en accéléré*"],[5.7,"Ça casse…","rouge"],[7.0,"…il répare"]],"min":9.6},
app(id="voila",vues=[{"t":0,"image":I+"app-clients.jpg"},{"t":.9,"image":I+"app-commandes.jpg"},{"t":1.7,"image":I+"app-factures.jpg"},{"t":2.5,"image":I+"app-budget.jpg"}],souris=[[-1,900,600],[.9,P['navCommandes'][0]+90,48,1],[1.7,P['navFactures'][0]+70,48,1],[2.5,P['navBudget'][0]+60,48,1]],cam=[[0,1.5,415,520,.4,1]],etiquette="4 onglets, *4 écrans*",min=3.6),
app(id="change",vues=[{"t":0,"image":I+"cmd-tilleul.jpg"},{"t":1.0,"image":I+"fiche-6.jpg"},{"t":2.3,"image":I+"fiche-10.jpg"}],souris=[[-1,700,760],[1.0,c9[0]+60,c9[1]+16,1],[2.0,690,q[1]-20,1]],cam=[[0,1.6,390,560,.4,1],[1.0,1.7,760,720,.5],[1.75,2.5,745,650,.5]],cadres=[{"r":[q2[0]-8,q2[1]-8,q2[2]+16,q2[3]+16],"t":2.45}],etiquettes=[[0,"Change une commande"],[2.3,"6 devient *10*"]],min=3.6),
app(id="suit",suite=True,vues=[{"t":0,"image":I+"fiche-10.jpg"},{"t":3.3,"image":I+"mai-apres.jpg"}],souris=[[-1,690,q[1]-20],[2.0,1000,980],[3.2,en[0]+90,en[1]+30,1]],cadres=[{"r":[l1[0]-8,l1[1]-3,596,l1[3]+4],"t":.7,"fin":1.75},{"r":[l2[0]-8,l2[1]-3,596,l2[3]+4],"t":1.8,"fin":3.2},{"r":[mc[0]+80,mc[1]+8,mc[2]-76,mc[3]-16],"t":4.25,"vert":1}],cam=[[0,1.78,835,900,.6],[3.35,1.5,430,740,.3,1],[4.0,2.5,660,800,.6]],etiquettes=[[0,"La facture suit"],[1.8,"Le budget aussi"],[4.0,"Mai : 1 296 → *2 160 €*"]],min=5.9),
app(id="cloche",vues=[{"t":0,"image":I+"cloche.jpg"}],cam=[[0,1.45,750,420,.4,1],[.9,2.5,P['somme'][0]-40,P['somme'][1]+110,.7]],cadres=[{"r":[so[0]-10,so[1]-6,so[2]+20,so[3]+12],"t":1.6}],etiquette="Il a trouvé *816 € oubliés*",min=3.7),
app(id="fin",vues=[{"t":0,"image":I+"app-budget.jpg"}],cam=[[0,1.5,415,540,.4,1]],etiquettes=[[0,"Commente APPLI","appel"]],min=2.9)],
"voix":{"hook":"Ton Excel, avec tous ses onglets ?","flash":"Regarde-le devenir une application.","relie":"Clients, commandes, factures, budget : tout est relié, et plus personne n'ose y toucher.","demande":"Ouvre Claude Code. Choisis une copie de ton fichier, et colle cette phrase.","accelere":"Il lit tes formules. Il dessine un écran par onglet. Il teste : aïe, ça casse ! Alors, il répare.","voila":"Et voilà ton classeur, en vraie application.","change":"Maintenant, change une commande. Six devient dix.","suit":"Avant même d'enregistrer, tu vois tout ce qui bouge : la facture, et le budget.","cloche":"Et il a trouvé une erreur : ton budget oubliait deux factures.","fin":"Commente APPLI, je t'envoie la phrase."},
"voix_style":"Dis ce texte comme une personne complice qui montre une astuce à un ami : souriante, vive mais posée, chaque mot bien articulé : ","sources":[{"fait":"démonstration réelle, classeur inventé","valeur":"522 s, 816 €, 1 296 €, 2 160 €","url":"CONTENT/2026-12-26_lot-claude-fonctions/work/demo-application/","date":"2026-12-26"}]}
json.dump(c,open(L+'43-excel-appli.json','w'),ensure_ascii=False,indent=1)
