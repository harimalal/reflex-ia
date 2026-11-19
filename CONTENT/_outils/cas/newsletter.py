def CAS():
    rep = [
        ('"FINALISER ET DÉPOSER"', '"FINALISER ET ENVOYER"'),
        ('"RÉDIGER EN BOUCLE"', '"RÉDIGER EN BOUCLE"'),
        ('card(72, 328, 212, 58, "Appel à projets", "critères, pièces, date", BLUE, icons=("doc",))', 'card(72, 328, 212, 58, "Idées de la semaine", "notes, liens, sujets", BLUE, icons=("notion",))'),
        ('card(304, 328, 224, 58, "Projet associatif", "objectifs, actions", BLUE, icons=("notion",))', 'card(304, 328, 224, 58, "Anciens numéros", "ton, structure", BLUE, icons=("doc",))'),
        ('card(548, 328, 224, 58, "Budget et pièces", "devis, comptes, statuts", BLUE, icons=("google-drive",))', 'card(548, 328, 224, 58, "Actualité du métier", "sources suivies", BLUE, icons=("web",))'),
        ('"Analyste", "critères, pièces, dates", TEAL, model="opus"', '"Veilleur", "actualité, sources", TEAL, model="sonnet"'),
        ('"Chercheur", "contexte, chiffres sourcés", TEAL, model="sonnet"', '"Éditeur", "angle et plan du numéro", TEAL, model="opus"'),
        ('"Vous validez le plan", "angle et budget visé"', '"Vous validez l’angle", "sujet et plan"'),
        ('"Rédacteur", "sections du dossier", ROSE', '"Rédacteur", "texte du numéro", ROSE'),
        ('"Budgétiste", "budget, cohérence", ROSE', '"Correcteur", "style, ton, langue", ROSE'),
        ('"Vérificateur", "critère par critère", ROSE', '"Vérificateur", "faits et liens", ROSE'),
        ('diamond(944, 749, "Conforme", "?", d=84)', 'diamond(944, 749, "Prête", "?", d=84)'),
        ('"oui : conforme, on assemble"', '"oui : prête, on assemble"'),
        ('"Assembleur", "pièces, checklist, export", PURPLE', '"Assembleur", "mise en forme, objets", PURPLE'),
        ('"Vous relisez", "contenu et chiffres"', '"Vous relisez", "texte et liens"'),
        ('"Vous déposez", "vous seul déposez le dossier"', '"Vous envoyez", "vous seul envoyez à la liste"'),
        ('pk = [("Dossier complet", "texte et annexes", "notion", "Notion · Dossier"), ("Budget prévisionnel", "chiffres cohérents", "google-drive", "Drive"), ("Checklist des pièces", "présentes, à fournir", "notion", "Notion · Dossier"), ("Notes de conformité", "critère par critère", "notion", "Notion · Dossier")]',
         'pk = [("Newsletter prête", "texte final", "notion", "Notion · Numéros"), ("Brouillon du mail", "dans Gmail, non envoyé", "gmail", "Gmail"), ("3 objets au choix", "titres du mail", "notion", "Notion · Numéros"), ("Notes de vérification", "faits et liens", "notion", "Notion · Numéros")]'),
        ("<title>Dossier de subvention : vérifié avant dépôt, schéma de flux</title>", "<title>Newsletter hebdomadaire : un numéro prêt chaque semaine, schéma de flux</title>"),
        ('<h1><span class="hl">Dossier de subvention :</span><br><span class="st">vérifié avant d’être déposé</span></h1>', '<h1><span class="hl">Newsletter hebdomadaire :</span><br><span class="st">un numéro prêt chaque semaine</span></h1>'),
        ("dossier complet, conforme", "un numéro chaque semaine"),
        ("critère oublié, pièce manquante", "page blanche, numéro sauté"),
        ("Système IA dossier de subvention (3 parties)", "Système IA newsletter hebdomadaire (3 parties)"),
        ("# Texte du post LinkedIn : dossier de subvention (à publier avec le carrousel)", "# Texte du post LinkedIn : newsletter hebdomadaire (à publier avec le carrousel)"),
        ("Dossier de subvention : le détail de chaque section", "Newsletter hebdomadaire : le détail de chaque section"),
        ("Dossier de subvention : le prompt à coller dans Claude Code", "Newsletter hebdomadaire : le prompt à coller dans Claude Code"),
        ("Dossier de subvention : recevez le système IA complet", "Newsletter hebdomadaire : recevez le système IA complet"),
        ("Dossier de subvention : votre poste de pilotage", "Newsletter hebdomadaire : votre poste de pilotage"),
        ('Système IA — dossier de subvention', 'Système IA — newsletter hebdomadaire'),
    ]
    parts = r"""PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de newsletter hebdomadaire : chaque semaine, il applique le même processus du premier au dernier numéro, et rend un poste de pilotage Notion (tableau des numéros, vérification, newsletter prête à envoyer). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est envoyé sans moi : tu proposes, je décide.</p>
<p>{sec("ÉTAPE 1 · OUTILS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Notion et Gmail. La recherche web est intégrée à Claude Code. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Aide-moi à déposer dans Notion mes idées de la semaine et mes anciens numéros. Teste chaque connexion : lis une page Notion, fais une recherche web, crée un brouillon Gmail.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée la base Numéros : titre, jour d’envoi, sujet, statut (angle à valider, en rédaction, prêt à relire, envoyé), vérification, lien. Ajoute une vue Tableau. Chaque numéro a sa page : angle, texte, objets au choix, notes de chaque tour.</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 7 questions : mon public, ma promesse et mon ton, la structure d’un numéro, les sources à suivre, la longueur visée, le jour d’envoi, qui valide quoi. Puis écris CLAUDE.md (jamais d’envoi, jamais de fait sans source, liens tous testés, un seul appel à l’action) et learnings.md vide. Rappelle-moi que le contenu publié est de ma responsabilité. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• veilleur (sonnet) : parcourt mes sources et l’actualité du métier, garde les sujets utiles avec leur lien. Outils : recherche web, Notion.<br>
• editeur (opus) : choisit l’angle du numéro et propose le plan d’après mes idées, mes anciens numéros et la veille. Outils : Notion.<br>
• redacteur (sonnet) : écrit le numéro d’après le plan validé et mon ton ; n’invente aucun fait. Outils : Notion.<br>
• correcteur (sonnet) : corrige style, ton et langue sans changer le fond, et garde ma voix. Outils : Notion.<br>
• verificateur (sonnet) : contrôle chaque fait et chaque lien, donne 3 corrections au plus, sans réécrire. Lecture seule, recherche web.<br>
• assembleur (haiku) : met en forme le numéro, propose 3 objets de mail et prépare un brouillon. Outils : Notion, Gmail (brouillons seulement).<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit d’envoyer.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Chaque semaine, exactement le même processus : veilleur, puis editeur. L’angle et le plan arrivent dans Notion et JE VALIDE.<br>2. redacteur écrit, correcteur polit, verificateur contrôle faits et liens. Une erreur : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans accord, le numéro me revient avec ses notes et JE DÉCIDE.<br>3. Prête : assembleur met en forme, propose 3 objets et prépare un brouillon Gmail.<br>4. JE RELIS ET J’ENVOIE moi-même.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Quand je corrige un numéro ou que mes lecteurs réagissent, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucun envoi automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc avec un numéro fictif. Montre l’angle, le texte de chaque tour, les notes de vérification, les 3 objets, le brouillon et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut envoyer et qu’aucun fait n’est resté sans source. Termine par la liste de ce qui reste à régler.</p>'''
"""
    caption = r"""CAPTION = [
 ("q", "« Voici mes idées de la semaine. Écris ma newsletter. »"),
 ("p", "Ça, c’est un prompt, et un bon. Mais il faut le relancer à la main chaque semaine. Au troisième numéro, le ton a dérivé, un lien est cassé, et le jeudi soir vous fixez une page blanche."),
 ("p", "Un système prépare chaque numéro avec le même processus du premier au dernier, et rend un poste de pilotage : le tableau des numéros, la vérification des faits et des liens, la newsletter prête avec ses 3 objets au choix."),
 ("p", "Il veille, rédige, puis vérifie avant de vous rendre le numéro :"),
 ("a", "<b>Des entrées claires</b> : vos idées de la semaine, vos anciens numéros, l’actualité du métier, vos règles"),
 ("a", "<b>Des outils connectés</b> : la recherche web de Claude Code, Notion et Gmail"),
 ("a", "<b>6 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>Une boucle de vérification</b> : le Vérificateur contrôle faits et liens, et le numéro repart au Rédacteur tant qu’une erreur reste, 3 tours au plus"),
 ("a", "<b>Votre voix</b> : un correcteur garde votre ton d’un numéro à l’autre"),
 ("a", "<b>Un humain aux points clés</b> : vous validez l’angle, vous relisez, vous envoyez"),
 ("a", "<b>Des preuves</b> : chaque fait a sa source, sinon il est marqué « à confirmer »"),
 ("p", "L’objectif : un numéro prêt chaque semaine, dans votre ton, sans page blanche. Le contenu envoyé reste de votre responsabilité."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le système IA complet ? Commentez « SYSTÈME IA »."),
]
HASH = ["#Newsletter", "#ContentMarketing", "#ClaudeCode", "#AgentsIA", "#IA"]
"""
    encarts = r"""e1 = en(EY[0], EH, BLUE, "DONNÉES D’ENTRÉE ET OUTILS",
   [it(lg("notion"), "Idées de la semaine", "notes, liens, sujets"), it(lg("doc"), "Anciens numéros", "ton et structure"),
    it(lg("web"), "Actualité du métier", "sources suivies"), it(lg("doc"), "Vos règles", "ton, longueur, appel à l’action (CLAUDE.md)")],
   [it(lg("claude"), "Claude Code", "orchestre (abonnement ou API)", "s"), it(lg("web"), "Recherche web", "intégrée, veille et faits", "s"), it(lg("notion"), "Notion", "angle, texte, notes", "s"),
    it(lg("gmail"), "Gmail", "brouillon seulement", "s"), it(lg("doc"), "2 fichiers", "CLAUDE.md · learnings.md", "s"), it(lg("user"), "Vous", "validez et envoyez", "s")])
e2 = en(EY[1], EH, TEAL, "SYSTÈME AGENT IA · LES 6 AGENTS",
   [ag("Veilleur", "sonnet", "actualité, sources, liens"), ag("Éditeur", "opus", "angle et plan du numéro"),
    ag("Rédacteur", "sonnet", "texte du numéro"), ag("Correcteur", "sonnet", "style, ton, langue")],
   [ag("Vérificateur", "sonnet", "faits et liens"), ag("Assembleur", "haiku", "mise en forme, objets, brouillon"),
    '<div class="it note">Tous lisent CLAUDE.md et learnings.md · aucun n’envoie</div>'])
e3 = en(EY[2], EH, ROSE, "SYSTÈME AGENT IA · LE PROCESSUS",
   [it(num(1, ROSE), "Veiller", "sujets et sources", "", tag("AUTO", TEAL)), it(num(2, ROSE), "Choisir l’angle", "plan du numéro", "", tag("AUTO", TEAL)),
    it(num(3, ROSE), "Valider l’angle", "vous décidez du sujet", "", tag("VOUS", NAVY)), it(num(4, ROSE), "Rédiger et corriger", "texte dans votre ton", "", tag("AUTO", TEAL))],
   [it(num(5, ROSE), "Vérifier", "prête ? sinon retour, 3 tours", "", tag("DÉCISION", DEC)), it(num(6, ROSE), "Assembler", "mise en forme, 3 objets", "", tag("AUTO", TEAL)),
    it(num(7, ROSE), "Relire", "texte et liens", "", tag("VOUS", NAVY)), it(num(8, ROSE), "Envoyer", "vous seul envoyez", "", tag("VOUS", NAVY))])
e4 = en(EY[3], EH, GREEN, "LIVRABLES EN SORTIE · OÙ LES TROUVER",
   [it(lg("notion"), "Newsletter prête", "texte final · Notion"), it(lg("gmail"), "Brouillon du mail", "non envoyé · Gmail"),
    it(lg("notion"), "3 objets au choix", "titres du mail · Notion"), it(lg("notion"), "Notes de vérification", "faits et liens · Notion")],
   [it(lg("notion"), "Tableau des numéros", "par jour d’envoi · Notion"), it(lg("notion"), "Journal des corrections", "ce qui change à chaque tour"),
    it(lg("doc"), "learnings.md", "écarts à ne plus refaire, après accord"), '<div class="it note">Rien n’est envoyé sans vous : vous relisez et envoyez.</div>'])
"""
    promptall = r"""PROMPT_ALL = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de newsletter hebdomadaire : chaque numéro préparé avec le même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, n’envoie rien.</p>
<p>{sec("1 · OUTILS", C1)}<br>Avec /mcp, vérifie Notion et Gmail. Notion manquant : <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis /mcp. La recherche web est intégrée. Teste chaque connexion.</p>
<p>{sec("2 · NOTION", C2)}<br>Crée la base Numéros (titre, jour d’envoi, sujet, statut, vérification, lien) et une page par numéro : angle, texte, objets, notes de chaque tour.</p>
<p>{sec("3 · HARNAIS", C3)}<br>Pose-moi 7 questions (mon public, ma promesse et mon ton, structure, sources, longueur, jour d’envoi, qui valide), puis écris CLAUDE.md (jamais d’envoi, jamais de fait sans source, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.</p>
<p>{sec("4 · 6 SOUS-AGENTS", C4)} dans .claude/agents/ (name, description, tools, model)<br>veilleur (sonnet) : actualité et sources · editeur (opus) : angle et plan · redacteur (sonnet) : texte du numéro · correcteur (sonnet) : style, ton, langue · verificateur (sonnet) : faits et liens, sans réécrire · assembleur (haiku) : mise en forme, 3 objets, brouillon Gmail. Tous lisent CLAUDE.md et learnings.md.</p>
<p>{sec("5 · ORCHESTRATION", C5)}<br>Chaque semaine : veilleur, editeur, puis je valide l’angle. redacteur écrit, correcteur polit, verificateur contrôle : une erreur, retour avec les corrections, 3 tours maximum, puis le numéro me revient avec ses notes. Ensuite assembleur. Je relis et j’envoie moi-même.</p>
<p>{sec("6 · TEST", C3)}<br>Fais un tour à blanc avec un numéro fictif, montre l’angle, les notes de vérification, les objets, le brouillon et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.</p>'''
"""
    pil = r"""tableau = f'''<div class="pn" style="top:250px;height:282px;background:color-mix(in srgb,{BLUE} 13%,#fff)"><span class="pt" style="background:{BLUE}">NOTION · LE TABLEAU DES NUMÉROS</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Numéros de décembre<i>4 numéros en cours</i></div>
<div class="tr th"><span>Numéro</span><span>Sujet</span><span>Envoi</span><span>Statut</span></div>
{row("Numéro 47", "Les 3 erreurs de devis", "jeu. 4 déc.", "Prêt à relire", OKG)}
{row("Numéro 48", "Relancer sans harceler", "jeu. 11 déc.", "En rédaction", AMBERD)}
{row("Numéro 49", "Bilan de l’année (exemple)", "jeu. 18 déc.", "Angle à valider", BLUE)}
{row("Numéro 50", "Idées pour janvier", "jeu. 25 déc.", "À venir", SLATE)}
</div></div>'''
def sr(lb, v, col=OKG): return f'<div class="sr"><span class="lb">{lb}</span><span class="bar"><i style="width:{v * 10}%;background:{col}"></i></span><span class="sc">{str(v).replace(".", ",")}</span></div>'
conf = f'''<div class="pn" style="top:576px;height:324px;background:color-mix(in srgb,{ROSE} 12%,#fff)"><span class="pt" style="background:{ROSE}">VÉRIFICATION · CE QUE CONTRÔLE LE VÉRIFICATEUR</span><div class="card2">
<div class="hd2"><img src="{L["claude"]}">Numéro 47 · Les 3 erreurs de devis<i>tour 2 sur 3 · 4 contrôles sur 5 réussis</i></div>
<div class="ev"><div class="rows">{sr("Faits vérifiés", 10)}{sr("Liens qui fonctionnent", 9.5)}{sr("Ton fidèle à vos numéros", 9)}{sr("Lecture en 4 minutes", 9)}{sr("Appel à l’action clair", 6.5, AMBERD)}<div class="thr">Seuil : 8 / 10 par contrôle · 3 tours maximum</div></div>
<div class="side"><div class="tour"><b>Tour 1</b>3 corrections : un lien cassé, une statistique sans source, un ton trop formel au milieu</div><div class="tour wa"><b>Tour 2 · à vous de décider</b>1 point restant : l’appel à l’action, qui dépend de l’offre que vous voulez mettre en avant</div></div></div></div></div>'''
def fl(n, e, st, col): return f'<div class="fl"><img src="{L["doc"]}"><span>{n}<em>{e}</em></span>{pill(st, col)}</div>'
drive = f'''<div class="pn" style="top:934px;height:368px;background:color-mix(in srgb,{GREEN} 13%,#fff)"><span class="pt" style="background:{GREEN}">NOTION ET GMAIL · LE NUMÉRO ET SON ENVOI</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Numéro 47 · jeudi 4 décembre<i>6 éléments sur 7 prêts</i></div>
{fl("Newsletter", "4 minutes de lecture", "Prêt à relire", OKG)}
{fl("3 objets au choix", "titres du mail", "Prêt à relire", OKG)}
{fl("Brouillon du mail", "dans Gmail, non envoyé", "Prêt à relire", OKG)}
{fl("Notes de vérification", "faits et liens", "Présent", SLATE)}
{fl("Angle validé", "par vous", "Présent", SLATE)}
{fl("Liste des sources", "5 liens", "Présent", SLATE)}
{fl("Visuel d’en-tête", "manquant", "À fournir", RED)}
</div></div>'''
pil = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Newsletter hebdomadaire : votre poste de pilotage</title><style>{BASE_CSS}{bgcss("sky")}{MCSS}{PIL_CSS}</style>
{BG}<h1><span class="hl">Votre poste de pilotage</span><br><span class="st">le tableau, la vérification, le numéro</span></h1>{tableau}{conf}{drive}<div class="fnote">Exemple fictif : numéros, sujets, notes et éléments inventés pour illustrer · rien n’est envoyé sans vous</div></html>'''
(here / "pilotage.html").write_text(pil, encoding="utf-8")
"""
    return dict(dir="2026-11-22_systeme-agentique-newsletter", build="build-newsletter.py", rep=rep, parts=parts,
                caption=caption, encarts=encarts, promptall=promptall, pilotage=pil,
                icps=["Consultant", "Coach", "Indépendant", "Commerçant", "Association"])
