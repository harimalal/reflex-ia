# Classeur fictif d'un petit atelier : 4 onglets reliés par des formules, avec 3 défauts ordinaires (notés dans verite.md, jamais donnés à l'agent)
import datetime as D, random, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill
R=random.Random(7); d=lambda m,j:D.date(2026,m,j)
wb=Workbook(); c=wb.active; c.title='Clients'; T=lambda w,l:(w.append(l),[setattr(x,'font',Font(bold=True)) or setattr(x,'fill',PatternFill('solid',fgColor='DDE6F5')) for x in w[1]])
cl=[('C01','Boulangerie Pontier','Nadia','Lyon',30),('C02','Studio Marelle','Sam','Nantes',30),('C03','Vélos Garrigue','Hugo','Nîmes',15),('C04','Clinique du Meuble','Inès','Lille',45),('C05','Épicerie Tilleul','Marc','Tours',30),('C06','Gîte des Trois Sources','Lina','Annecy',30),('C07','Librairie Ombelle','Paul','Rennes',30),('C08','Fleurs Cassiopée','Rosa','Dijon',15)]
T(c,['Code','Client','Contact','Ville','Délai (jours)','Total commandé','Reste à payer'])
for i,x in enumerate(cl,2): c.append([*x,f"=SUMIF(Commandes!B:B,A{i},Commandes!G:G)",f"=SUMIF(Factures!C:C,A{i},Factures!H:H)"])
o=wb.create_sheet('Commandes'); T(o,['N°','Client','Date','Article','Quantité','Prix unitaire','Total HT','Statut'])
art=[('Enseigne bois',420),('Panneau gravé',95),('Plaque de porte',38),('Totem vitrine',260),('Lettrage mural',180)]; cmd=[]
for i in range(18):
    a=art[R.randrange(5)]; m=1+i//2; cmd.append((f'CMD-{i+1:03}',cl[R.randrange(8)][0],d(m,3+R.randrange(22)),a[0],R.choice([1,1,2,3,4,6]),a[1],R.choice(['Livrée']*4+['En cours']) if i<14 else 'En cours'))
for i,x in enumerate(cmd,2): o.append([*x[:6],f'=E{i}*F{i}',x[6]])
o['G9']=o['E9'].value*o['F9'].value+40   # total tapé à la main, ne suit plus la quantité
f=wb.create_sheet('Factures'); T(f,['N°','Commande','Client','Date','Échéance','Total TTC','Payé','Reste','État'])
for i,x in enumerate([q for q in cmd if q[6]=='Livrée'],2):
    k=int(x[0][-3:])+1; paye=R.random()<.62
    f.append([f'F26-{i-1:03}',x[0],f'=VLOOKUP(B{i},Commandes!A:H,2,FALSE)',x[2]+D.timedelta(days=4),f'=D{i}+VLOOKUP(C{i},Clients!A:E,5,FALSE)',f'=VLOOKUP(B{i},Commandes!A:H,7,FALSE)*1.2',round(x[4]*x[5]*1.2,2) if paye else (round(x[4]*x[5]*.36,2) if i%4==0 else 0),f'=F{i}-G{i}',f'=IF(H{i}<=0,"Payée",IF(E{i}<DATE(2026,12,26),"En retard","À payer"))'])
b=wb.create_sheet('Budget'); T(b,['Mois','Objectif CA','CA facturé TTC','Dépenses prévues','Dépenses réelles','Résultat','Écart objectif'])
n=f.max_row
for i,m in enumerate(['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],2):
    fin=n-2  # la plage s'arrête deux lignes trop tôt
    b.append([m,1500,f'=SUMPRODUCT((MONTH(Factures!D$2:D${fin})={i-1})*Factures!F$2:F${fin})',600,R.randrange(380,820,5) if i<13 else 0,f'=C{i}-E{i}',f'=C{i}-B{i}'])
b.append(['Total']+[f'=SUM({x}2:{x}13)' for x in 'BCDEFG'])
for w in wb:
    for col in w.columns: w.column_dimensions[col[0].column_letter].width=max(12,max(len(str(q.value or '')) for q in col if not str(q.value).startswith('='))+3)
    for row in w.iter_rows(min_row=2):
        for q in row:
            if isinstance(q.value,D.date): q.number_format='DD/MM/YYYY'
os.makedirs('/tmp/essai-xl',exist_ok=True); wb.save('atelier-2026.xlsx'); wb.save('/tmp/essai-xl/atelier-2026.xlsx')
open('verite.md','w').write(f'Défauts semés : Commandes!G9 tapé à la main (+40 €) ; Budget colonne C s’arrête à la ligne {n-2} au lieu de {n} (2 dernières factures oubliées). {n-1} factures, 18 commandes, 8 clients.\n')
