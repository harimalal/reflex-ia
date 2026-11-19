def CAS():
    rep = [
        ('"ANALYSER"', '"ANALYSER"'),
        ('"FINALISER ET DÉPOSER"', '"FINALISER ET ENVOYER"'),
        ('card(72, 328, 212, 58, "Appel à projets", "critères, pièces, date", BLUE, icons=("doc",))', 'card(72, 328, 212, 58, "Chiffres du mois", "exports, tableurs", BLUE, icons=("google-drive",))'),
        ('card(304, 328, 224, 58, "Projet associatif", "objectifs, actions", BLUE, icons=("notion",))', 'card(304, 328, 224, 58, "Objectifs du client", "cibles, priorités", BLUE, icons=("notion",))'),
        ('card(548, 328, 224, 58, "Budget et pièces", "devis, comptes, statuts", BLUE, icons=("google-drive",))', 'card(548, 328, 224, 58, "Rapport précédent", "ton, gabarit, suites", BLUE, icons=("doc",))'),
        ('"Analyste", "critères, pièces, dates", TEAL', '"Analyste", "chiffres, écarts, tendances", TEAL'),
        ('"Chercheur", "contexte, chiffres sourcés", TEAL', '"Chercheur", "faits marquants, sourcés", TEAL'),
        ('"Vous validez le plan", "angle et budget visé"', '"Vous validez le plan", "angle et messages clés"'),
        ('"Rédacteur", "sections du dossier", ROSE', '"Rédacteur", "commentaires du rapport", ROSE'),
        ('"Budgétiste", "budget, cohérence", ROSE', '"Contrôleur", "chiffres recalculés", ROSE'),
        ('"Vérificateur", "critère par critère", ROSE', '"Vérificateur", "source par source", ROSE'),
        ('diamond(944, 749, "Conforme", "?", d=84)', 'diamond(944, 749, "Fiable", "?", d=84)'),
        ('"oui : conforme, on assemble"', '"oui : fiable, on assemble"'),
        ('"Assembleur", "pièces, checklist, export", PURPLE', '"Assembleur", "mise en page, export", PURPLE'),
        ('"Vous relisez", "contenu et chiffres"', '"Vous relisez", "chiffres et message"'),
        ('"Vous déposez", "vous seul déposez le dossier"', '"Vous envoyez", "vous seul envoyez au client"'),
        ('pk = [("Dossier complet", "texte et annexes", "notion", "Notion · Dossier"), ("Budget prévisionnel", "chiffres cohérents", "google-drive", "Drive"), ("Checklist des pièces", "présentes, à fournir", "notion", "Notion · Dossier"), ("Notes de conformité", "critère par critère", "notion", "Notion · Dossier")]',
         'pk = [("Rapport complet", "chiffres et analyse", "google-drive", "Drive"), ("Synthèse 1 page", "à lire en 2 minutes", "notion", "Notion · Rapports"), ("Brouillon du mail", "prêt à relire", "gmail", "Gmail"), ("Contrôle des chiffres", "source par source", "notion", "Notion · Rapports")]'),
        ('corrections : retour au Rédacteur', 'corrections : retour au Rédacteur'),
        ("<title>Dossier de subvention : vérifié avant dépôt, schéma de flux</title>", "<title>Rapport client mensuel : chiffres vérifiés avant envoi, schéma de flux</title>"),
        ('<h1><span class="hl">Dossier de subvention :</span><br><span class="st">vérifié avant d’être déposé</span></h1>', '<h1><span class="hl">Rapport client mensuel :</span><br><span class="st">chiffres vérifiés avant envoi</span></h1>'),
        ("dossier complet, conforme", "rapport clair, chiffres justes"),
        ("critère oublié, pièce manquante", "chiffre faux, 3 h perdues"),
        ("Système IA dossier de subvention (3 parties)", "Système IA rapport client mensuel (3 parties)"),
        ("# Texte du post LinkedIn : dossier de subvention (à publier avec le carrousel)", "# Texte du post LinkedIn : rapport client mensuel (à publier avec le carrousel)"),
        ("Dossier de subvention : le détail de chaque section", "Rapport client mensuel : le détail de chaque section"),
        ("Dossier de subvention : le prompt à coller dans Claude Code", "Rapport client mensuel : le prompt à coller dans Claude Code"),
        ("Dossier de subvention : recevez le système IA complet", "Rapport client mensuel : recevez le système IA complet"),
        ("Dossier de subvention : votre poste de pilotage", "Rapport client mensuel : votre poste de pilotage"),
        ('Système IA — dossier de subvention', 'Système IA — rapport client mensuel'),
    ]
    parts = r"""PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de rapports clients mensuels : pour chaque client, il applique le même processus d’un mois à l’autre, et rend un poste de pilotage Notion (tableau des rapports, contrôle des chiffres, rapport prêt à envoyer). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est envoyé sans moi : tu proposes, je décide.</p>
<p>{sec("ÉTAPE 1 · OUTILS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Notion, Google Drive et Gmail. La recherche web est intégrée à Claude Code. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Aide-moi à ranger, dans un dossier Drive par client, les exports de chiffres du mois et le rapport précédent. Teste chaque connexion : lis un fichier du dossier, une page Notion, crée un brouillon Gmail.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée la base Rapports : client, mois, échéance, statut (plan à valider, en rédaction, prêt à relire, envoyé), contrôle des chiffres, lien. Ajoute une vue Tableau. Chaque rapport a sa page : plan, commentaires, synthèse, notes de chaque tour.</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 7 questions : mes clients et leurs objectifs, les indicateurs suivis, le ton et le niveau de détail, le gabarit du rapport, le seuil de fiabilité (chaque chiffre recalculé, zéro écart toléré par défaut), le jour d’envoi, qui valide quoi. Puis écris CLAUDE.md (chaque chiffre vient d’une pièce, jamais d’envoi, jamais d’hypothèse présentée comme un fait) et learnings.md vide. Rappelle-moi que les données de mes clients sont à vérifier par moi et à traiter selon mes engagements de confidentialité. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• analyste (opus) : lit les chiffres du mois, calcule les écarts avec le mois d’avant et les objectifs, repère les tendances. Outils : Drive (lecture), Notion.<br>
• chercheur (sonnet) : réunit les faits marquants du mois (actualité du secteur, changements de plateforme) avec leur source. Outils : recherche web, Notion.<br>
• redacteur (sonnet) : rédige les commentaires du rapport d’après le plan validé et mon ton ; n’invente aucun chiffre. Outils : Notion.<br>
• controleur (sonnet) : recalcule chaque chiffre du rapport depuis l’export d’origine et signale tout écart. Outils : Drive (lecture).<br>
• verificateur (sonnet) : compare le rapport aux sources, chiffre par chiffre et phrase par phrase, et donne 3 corrections au plus, sans réécrire. Lecture seule.<br>
• assembleur (haiku) : met en page le rapport, écrit la synthèse d’une page et prépare un brouillon de mail. Outils : Drive, Notion, Gmail (brouillons seulement).<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Pour chaque client, exactement le même processus : analyste, puis chercheur. Le plan arrive dans Notion et JE VALIDE.<br>2. redacteur écrit, controleur recalcule, verificateur compare aux sources. Un écart : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans accord, le rapport me revient avec ses notes et JE DÉCIDE.<br>3. Fiable : assembleur met en page, écrit la synthèse et prépare un brouillon Gmail.<br>4. JE RELIS ET J’ENVOIE moi-même.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Quand je corrige un rapport ou qu’un client réagit, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucun envoi automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc avec des chiffres fictifs. Montre le plan, le contrôle des chiffres de chaque tour, le rapport, la synthèse, le brouillon de mail et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer et qu’aucun chiffre n’est resté sans source. Termine par la liste de ce qui reste à régler.</p>'''
"""
    caption = r"""CAPTION = [
 ("q", "« Voici les chiffres du mois d’un client. Rédige son rapport mensuel. »"),
 ("p", "Ça, c’est un prompt, et un bon. Mais il faut le relancer à la main pour chaque client, chaque mois. Au dixième rapport, un chiffre est recopié de travers, le ton change d’un mois à l’autre, et vous perdez des heures à tout revérifier."),
 ("p", "Un système traite chaque client avec le même processus du premier au dernier, et rend un poste de pilotage : le tableau des rapports, le contrôle des chiffres, le rapport complet avec sa synthèse et son brouillon de mail."),
 ("p", "Il analyse, rédige, puis contrôle avant de vous rendre le rapport :"),
 ("a", "<b>Des entrées claires</b> : les chiffres du mois, les objectifs du client, le rapport précédent, vos règles"),
 ("a", "<b>Des outils connectés</b> : Drive, Notion, Gmail et la recherche web de Claude Code"),
 ("a", "<b>6 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>Une boucle de fiabilité</b> : un contrôleur recalcule chaque chiffre, le Vérificateur compare aux sources, et le rapport repart au Rédacteur tant qu’un écart reste, 3 tours au plus"),
 ("a", "<b>Un humain aux points clés</b> : vous validez le plan, vous relisez, vous envoyez"),
 ("a", "<b>Des preuves</b> : chaque chiffre renvoie à sa source, sinon il est marqué « à confirmer »"),
 ("p", "L’objectif : un rapport clair et juste, chaque mois, sans refaire les vérifications à la main. Les données de vos clients restent à vérifier et à protéger par vous."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le système IA complet ? Commentez « SYSTÈME IA »."),
]
HASH = ["#RapportClient", "#Reporting", "#ClaudeCode", "#AgentsIA", "#IA"]
"""
    encarts = r"""e1 = en(EY[0], EH, BLUE, "DONNÉES D’ENTRÉE ET OUTILS",
   [it(lg("google-drive"), "Chiffres du mois", "exports, tableurs, PDF"), it(lg("notion"), "Objectifs du client", "cibles, priorités"),
    it(lg("doc"), "Rapport précédent", "ton, gabarit, suites"), it(lg("doc"), "Vos règles", "ton, indicateurs, mentions (CLAUDE.md)")],
   [it(lg("claude"), "Claude Code", "orchestre (abonnement ou API)", "s"), it(lg("web"), "Recherche web", "intégrée, faits du mois", "s"), it(lg("notion"), "Notion", "plan, synthèse, notes", "s"),
    it(lg("google-drive"), "Drive", "chiffres et rapport", "s"), it(lg("gmail"), "Gmail", "brouillon seulement", "s"), it(lg("user"), "Vous", "validez et envoyez", "s")])
e2 = en(EY[1], EH, TEAL, "SYSTÈME AGENT IA · LES 6 AGENTS",
   [ag("Analyste", "opus", "chiffres, écarts, tendances"), ag("Chercheur", "sonnet", "faits marquants sourcés"),
    ag("Rédacteur", "sonnet", "commentaires du rapport"), ag("Contrôleur", "sonnet", "chiffres recalculés")],
   [ag("Vérificateur", "sonnet", "compare aux sources"), ag("Assembleur", "haiku", "mise en page, synthèse, mail"),
    '<div class="it note">Tous lisent CLAUDE.md et learnings.md · aucun n’envoie</div>'])
e3 = en(EY[2], EH, ROSE, "SYSTÈME AGENT IA · LE PROCESSUS",
   [it(num(1, ROSE), "Analyser", "écarts et tendances", "", tag("AUTO", TEAL)), it(num(2, ROSE), "Chercher", "faits du mois, sourcés", "", tag("AUTO", TEAL)),
    it(num(3, ROSE), "Valider le plan", "vous décidez de l’angle", "", tag("VOUS", NAVY)), it(num(4, ROSE), "Rédiger et contrôler", "texte, chiffres recalculés", "", tag("AUTO", TEAL))],
   [it(num(5, ROSE), "Vérifier", "fiable ? sinon retour, 3 tours", "", tag("DÉCISION", DEC)), it(num(6, ROSE), "Assembler", "rapport, synthèse, mail", "", tag("AUTO", TEAL)),
    it(num(7, ROSE), "Relire", "chiffres et message", "", tag("VOUS", NAVY)), it(num(8, ROSE), "Envoyer", "vous seul envoyez", "", tag("VOUS", NAVY))])
e4 = en(EY[3], EH, GREEN, "LIVRABLES EN SORTIE · OÙ LES TROUVER",
   [it(lg("google-drive"), "Rapport complet", "chiffres et analyse · Drive"), it(lg("notion"), "Synthèse d’une page", "à lire en 2 minutes · Notion"),
    it(lg("gmail"), "Brouillon du mail", "prêt à relire · Gmail"), it(lg("notion"), "Contrôle des chiffres", "source par source · Notion")],
   [it(lg("notion"), "Tableau des rapports", "par client et échéance · Notion"), it(lg("notion"), "Journal des corrections", "ce qui change à chaque tour"),
    it(lg("doc"), "learnings.md", "écarts à ne plus refaire, après accord"), '<div class="it note">Rien n’est envoyé sans vous : vous relisez et envoyez.</div>'])
"""
    promptall = r"""PROMPT_ALL = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de rapports clients mensuels : chaque client traité avec le même processus d’un mois à l’autre, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie rien.</p>
<p>{sec("1 · OUTILS", C1)}<br>Avec /mcp, vérifie Notion, Google Drive et Gmail. Notion manquant : <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis /mcp. La recherche web est intégrée. Teste chaque connexion.</p>
<p>{sec("2 · NOTION", C2)}<br>Crée la base Rapports (client, mois, échéance, statut, contrôle des chiffres, lien) et une page par rapport : plan, commentaires, synthèse, notes de chaque tour.</p>
<p>{sec("3 · HARNAIS", C3)}<br>Pose-moi 7 questions (mes clients et leurs objectifs, indicateurs suivis, ton, gabarit, seuil de fiabilité, jour d’envoi, qui valide), puis écris CLAUDE.md (jamais d’envoi, chaque chiffre vient d’une pièce, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.</p>
<p>{sec("4 · 6 SOUS-AGENTS", C4)} dans .claude/agents/ (name, description, tools, model)<br>analyste (opus) : écarts et tendances · chercheur (sonnet) : faits du mois, sourcés · redacteur (sonnet) : commentaires du rapport · controleur (sonnet) : recalcule chaque chiffre · verificateur (sonnet) : compare aux sources, sans réécrire · assembleur (haiku) : mise en page, synthèse, brouillon Gmail. Tous lisent CLAUDE.md et learnings.md.</p>
<p>{sec("5 · ORCHESTRATION", C5)}<br>Pour chaque client : analyste, chercheur, puis je valide le plan. redacteur écrit, controleur recalcule, verificateur compare : un écart, retour avec les corrections, 3 tours maximum, puis le rapport me revient avec ses notes. Ensuite assembleur. Je relis et j’envoie moi-même.</p>
<p>{sec("6 · TEST", C3)}<br>Fais un tour à blanc avec des chiffres fictifs, montre le plan, le contrôle des chiffres, la synthèse, le brouillon et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.</p>'''
"""
    pil = r"""tableau = f'''<div class="pn" style="top:250px;height:282px;background:color-mix(in srgb,{BLUE} 13%,#fff)"><span class="pt" style="background:{BLUE}">NOTION · LE TABLEAU DES RAPPORTS</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Rapports d’octobre<i>4 clients en cours</i></div>
<div class="tr th"><span>Client</span><span>Contact</span><span>Échéance</span><span>Statut</span></div>
{row("Atelier Lumière", "Camille (exemple)", "5 nov.", "Prêt à relire", OKG)}
{row("Maison Verdier", "Jules (exemple)", "6 nov.", "En rédaction", AMBERD)}
{row("Studio Mosaïque", "Inès (exemple)", "7 nov.", "Plan à valider", BLUE)}
{row("Cave des Quais", "Sacha (exemple)", "10 nov.", "À venir", SLATE)}
</div></div>'''
def sr(lb, v, col=OKG): return f'<div class="sr"><span class="lb">{lb}</span><span class="bar"><i style="width:{v * 10}%;background:{col}"></i></span><span class="sc">{str(v).replace(".", ",")}</span></div>'
conf = f'''<div class="pn" style="top:576px;height:324px;background:color-mix(in srgb,{ROSE} 12%,#fff)"><span class="pt" style="background:{ROSE}">CONTRÔLE DES CHIFFRES · CE QUE VÉRIFIE LE CONTRÔLEUR</span><div class="card2">
<div class="hd2"><img src="{L["claude"]}">Atelier Lumière · rapport d’octobre<i>tour 2 sur 3 · 4 chiffres sur 5 recalculés</i></div>
<div class="ev"><div class="rows">{sr("Chiffre d’affaires", 10)}{sr("Visites du site", 10)}{sr("Taux de conversion", 9.5)}{sr("Nouveaux abonnés", 10)}{sr("Coût par contact", 6.5, AMBERD)}<div class="thr">Chaque chiffre recalculé depuis l’export · 3 tours maximum</div></div>
<div class="side"><div class="tour"><b>Tour 1</b>3 corrections : taux de conversion arrondi de travers, visites d’un autre mois, un total qui ne colle pas</div><div class="tour wa"><b>Tour 2 · à vous de décider</b>1 point restant : le coût par contact dépend d’une dépense que seul le client peut confirmer</div></div></div></div></div>'''
def fl(n, e, st, col): return f'<div class="fl"><img src="{L["doc"]}"><span>{n}<em>{e}</em></span>{pill(st, col)}</div>'
drive = f'''<div class="pn" style="top:934px;height:368px;background:color-mix(in srgb,{GREEN} 13%,#fff)"><span class="pt" style="background:{GREEN}">DRIVE ET GMAIL · LE RAPPORT ET SON ENVOI</span><div class="card2">
<div class="hd2"><img src="{L["google-drive"]}">Dossier Atelier Lumière · octobre<i>6 pièces sur 7 prêtes</i></div>
{fl("Rapport d’octobre", "12 pages", "Prêt à relire", OKG)}
{fl("Synthèse d’une page", "à lire en 2 minutes", "Prêt à relire", OKG)}
{fl("Brouillon du mail", "dans Gmail, non envoyé", "Prêt à relire", OKG)}
{fl("Export des chiffres", "source", "Présent", SLATE)}
{fl("Rapport de septembre", "référence", "Présent", SLATE)}
{fl("Objectifs du client", "fournis", "Présent", SLATE)}
{fl("Capture du tableau de bord", "manquante", "À fournir", RED)}
</div></div>'''
pil = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Rapport client mensuel : votre poste de pilotage</title><style>{BASE_CSS}{bgcss("sky")}{MCSS}{PIL_CSS}</style>
{BG}<h1><span class="hl">Votre poste de pilotage</span><br><span class="st">le tableau, les chiffres, le rapport</span></h1>{tableau}{conf}{drive}<div class="fnote">Exemple fictif : clients, chiffres, notes et pièces inventés pour illustrer · rien n’est envoyé sans vous</div></html>'''
(here / "pilotage.html").write_text(pil, encoding="utf-8")
"""
    return dict(dir="2026-11-21_systeme-agentique-rapport-client", build="build-rapport-client.py", rep=rep, parts=parts,
                caption=caption, encarts=encarts, promptall=promptall, pilotage=pil,
                icps=["Agence", "Freelance", "Consultant", "Cabinet", "Prestataire"])
