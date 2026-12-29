# Pages à envoyer (mot REFLEXIA) : la grille du comparatif + la consigne pour choisir selon ton cas. python3 outils/ressources.py
import os,re,glob,html
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));B=D+'/../../src/content/blog/'
T=open(D+'/../2026-12-26_lot-claude-fonctions/ressources/APPLI_excel-en-application.html').read()
style=T[T.index('<style>'):T.index('</head>')].replace('.q p{margin:0}','.q p{margin:0;white-space:pre-line}')+'<style>table{border-collapse:collapse;width:100%;margin:12px 0 24px;font-size:15px}td,th{border-bottom:1px solid #ECE9F8;padding:8px 6px;text-align:left;vertical-align:top}th{font-size:13px;color:#6A6B80}</style>'
fin=T[T.index('</main>'):]
X=lambda x:re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>',' ',x))).strip()
q=lambda t:f'<div class="q"><p>{html.escape(t,quote=False)}</p><button type="button">Copier</button></div>'
def grille(cle):
    p=glob.glob(B+f'compare*{cle}*.md')[0];s=open(p).read();perma=re.search(r'^permalink: *(\S+)',s,re.M)[1]
    t=next(t for t in re.findall(r'<table.*?</table>',s,re.S) if 'cmp-pip' in t);H=[X(c) for c in re.findall(r'<th[^>]*>(.*?)</th>',t,re.S)]
    L=[]
    for r in re.findall(r'<tr[^>]*>(.*?)</tr>',t,re.S):
        c=re.findall(r'<td[^>]*>(.*?)</td>',r,re.S)
        if len(c)>7:
            nom=X(re.search(r'cmp-tool-name-text">(.*?)</div>',c[1])[1]);L.append([X(c[0]),nom]+[str(len(re.findall(r'cmp-pip-c\d',c[i])))+'/5' for i in range(2,6)]+[X(c[6]),X(c[7]),X(c[-1])])
    h=['#','Outil']+H[2:6]+['Note','Gratuit · prix','Verdict']
    tab='<table><tr>'+''.join(f'<th>{x}</th>' for x in h)+'</tr>'+''.join('<tr>'+''.join(f'<td>{html.escape(x)}</td>' for x in l)+'</tr>' for l in L)+'</table>'
    return tab,perma,H[2:6],[l[1] for l in L]
def page(nom,cle,titre,intro,cas):
    tab,perma,crit,outils=grille(cle)
    consigne=(f"Rôle : tu m'aides à choisir un outil, sans me pousser vers le plus cher.\nContexte : je suis [ton activité]. Je veux [ce que tu veux faire]. Je sais coder : [oui / non]. Budget : [montant] par mois.\n"
      f"Outils à comparer : {', '.join(outils)}.\nCritères : {', '.join(crit)}.\n"
      "Mission : donne-moi le meilleur choix pour mon cas, un second choix, et l'outil à éviter pour moi.\nFormat : 3 lignes, chacune avec la raison en une phrase, puis ce que je dois tester pendant l'essai gratuit.\n"
      "Limites : n'invente aucun prix ni aucune fonction. Si tu n'es pas sûr, écris [À VÉRIFIER SUR LE SITE].")
    c=(f'<h2>Le classement</h2><p>Notes de la grille de notre comparatif (chaque critère sur 5, total sur 20). <a href="https://reflex-ia.com/blog/{perma}/">Le comparatif complet</a>.</p>'+tab+
       '<h2>Qui prendre selon ton cas</h2><ul>'+''.join(f'<li>{x}</li>' for x in cas)+'</ul>'+
       '<h2>Le système à copier-coller</h2><p>Remplis les cases entre crochets, puis colle tout dans Claude :</p>'+q(consigne)+
       '<h2>Vérifie</h2><ul><li>Les prix et les quotas changent : ouvre la page de prix de l’outil avant de payer.</li><li>Teste ton vrai cas pendant l’essai gratuit, pas la démo.</li></ul>')
    open(f'{D}/ressources/{nom}.html','w').write(f'<!doctype html>\n<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n<title>{titre}</title>\n<meta name="description" content="{intro}">\n{style}</head><body><main><h1>{titre}</h1><p>{intro}</p>{c}{fin}')
page('87_REFLEXIA_classement-app-builders','app-builders','Créer ton appli sans coder : le classement','Six app builders IA notés sur quatre critères.',
 ['Tu ne codes pas, premier produit : <b>Lovable</b>.','Tu veux mettre en ligne vite : <b>Replit</b> (surveille la facture à l’usage).','De belles interfaces : <b>v0</b>.','Une appli avec des clients qui paient : <b>Emergent</b>.','Montrer une idée aujourd’hui : <b>Bolt</b>.','Tout au même endroit : <b>Base44</b>, mais seule l’interface s’exporte.'])
page('88_REFLEXIA_podium-video-ia','video-ia-generation','Monter tes vidéos avec l’IA : le podium','Huit outils vidéo IA notés sur quatre critères.',
 ['Seul sur les réseaux : <b>CapCut</b>, puis <b>Descript</b> pour le long format.','Plusieurs langues avec un avatar : <b>HeyGen</b> (les quotas peuvent changer).','Podcast et vidéos longues : <b>Descript</b>.','Plans façon cinéma : <b>Runway</b>.','Formation en ligne : <b>Synthesia</b>.','Partir d’un texte : <b>InVideo AI</b> ou <b>Pictory</b>.'])
page('89_REFLEXIA_carte-automatisation','dify-n8n','Automatiser avec l’IA : la carte des outils','Onze plateformes d’automatisation et d’agents IA notées sur quatre critères.',
 ['Tu ne codes pas : <b>Make</b> (moins cher à volume égal) ou <b>Zapier</b> (le plus simple, mais payé à la tâche).','Petit budget, IA dès le départ : <b>Gumloop</b>.','Tes données chez toi : <b>Dify</b> ou <b>n8n</b>, si tu sais maintenir un serveur.','Tu codes en Python : <b>CrewAI</b> ou <b>LangGraph</b>.'])
page('90_REFLEXIA_images-ia-par-critere','generateurs-images','Quelle IA d’image : le classement par critère','Neuf générateurs d’images IA notés sur quatre critères.',
 ['Images artistiques : <b>Midjourney</b> (pas d’essai gratuit).','Ton propre style, personnages cohérents : <b>Leonardo</b>.','Pub et usage commercial : <b>Firefly</b>, entraîné sur des contenus sous licence.','Texte lisible dans l’image : <b>Ideogram</b>.','Logos et icônes vectoriels : <b>Recraft</b>.','Posts du quotidien : <b>Canva</b>. Petit budget : <b>NightCafe</b>.'])
page('91_REFLEXIA_notes-de-reunion-ia','notes-reunion','Tes notes d’appel avec l’IA : le classement','Huit preneurs de notes IA notés sur quatre critères.',
 ['Seul, gratuit sans limite : <b>Fathom</b>.','Équipe qui vend, fichier clients rempli : <b>Fireflies</b>.','Ordre du jour et suivi des actions : <b>Fellow</b>.','Pas de robot dans la visio : <b>Granola</b> (sans lien avec ton fichier clients).','Préviens toujours avant d’enregistrer un appel.'])
