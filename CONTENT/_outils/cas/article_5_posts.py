def CAS():
    rep = [
        ('"FINALISER ET DÉPOSER"', '"FINALISER ET PUBLIER"'),
        ('"RÉDIGER EN BOUCLE"', '"RÉDIGER EN BOUCLE"'),
        ('card(72, 328, 212, 58, "Appel à projets", "critères, pièces, date", BLUE, icons=("doc",))', 'card(72, 328, 212, 58, "Article source", "texte ou lien", BLUE, icons=("notion",))'),
        ('card(304, 328, 224, 58, "Projet associatif", "objectifs, actions", BLUE, icons=("notion",))', 'card(304, 328, 224, 58, "Posts passés", "ton, bons formats", BLUE, icons=("doc",))'),
        ('card(548, 328, 224, 58, "Budget et pièces", "devis, comptes, statuts", BLUE, icons=("google-drive",))', 'card(548, 328, 224, 58, "Réseaux visés", "LinkedIn, Instagram…", BLUE, icons=("web",))'),
        ('"Analyste", "critères, pièces, dates", TEAL, model="opus"', '"Extracteur", "idées clés, citations", TEAL, model="sonnet"'),
        ('"Chercheur", "contexte, chiffres sourcés", TEAL, model="sonnet"', '"Stratège", "5 angles, 5 formats", TEAL, model="opus"'),
        ('"Vous validez le plan", "angle et budget visé"', '"Vous validez les angles", "les 5 posts retenus"'),
        ('"Rédacteur", "sections du dossier", ROSE', '"Rédacteur", "5 posts", ROSE'),
        ('"Budgétiste", "budget, cohérence", ROSE', '"Adaptateur", "format par réseau", ROSE'),
        ('"Vérificateur", "critère par critère", ROSE', '"Vérificateur", "fidèle à la source", ROSE'),
        ('diamond(944, 749, "Conforme", "?", d=84)', 'diamond(944, 749, "Fidèle", "?", d=84)'),
        ('"oui : conforme, on assemble"', '"oui : fidèle, on assemble"'),
        ('"Assembleur", "pièces, checklist, export", PURPLE', '"Planificateur", "calendrier, visuels", PURPLE'),
        ('"Vous relisez", "contenu et chiffres"', '"Vous relisez", "posts et ton"'),
        ('"Vous déposez", "vous seul déposez le dossier"', '"Vous publiez", "vous seul publiez les posts"'),
        ('pk = [("Dossier complet", "texte et annexes", "notion", "Notion · Dossier"), ("Budget prévisionnel", "chiffres cohérents", "google-drive", "Drive"), ("Checklist des pièces", "présentes, à fournir", "notion", "Notion · Dossier"), ("Notes de conformité", "critère par critère", "notion", "Notion · Dossier")]',
         'pk = [("5 posts rédigés", "un par angle et réseau", "notion", "Notion · Posts"), ("Calendrier", "jours et horaires", "notion", "Notion · Posts"), ("Idées de visuels", "une par post", "notion", "Notion · Posts"), ("Notes de fidélité", "post par post", "notion", "Notion · Posts")]'),
        ("<title>Dossier de subvention : vérifié avant dépôt, schéma de flux</title>", "<title>1 article = 5 posts : fidèles à la source, schéma de flux</title>"),
        ('<h1><span class="hl">Dossier de subvention :</span><br><span class="st">vérifié avant d’être déposé</span></h1>', '<h1><span class="hl">1 article = 5 posts :</span><br><span class="st">fidèles à votre texte</span></h1>'),
        ("dossier complet, conforme", "5 posts cohérents"),
        ("critère oublié, pièce manquante", "idées perdues, ton qui dérive"),
        ("Système IA dossier de subvention (3 parties)", "Système IA 1 article = 5 posts (3 parties)"),
        ("# Texte du post LinkedIn : dossier de subvention (à publier avec le carrousel)", "# Texte du post LinkedIn : 1 article = 5 posts (à publier avec le carrousel)"),
        ("Dossier de subvention : le détail de chaque section", "1 article = 5 posts : le détail de chaque section"),
        ("Dossier de subvention : le prompt à coller dans Claude Code", "1 article = 5 posts : le prompt à coller dans Claude Code"),
        ("Dossier de subvention : recevez le système IA complet", "1 article = 5 posts : recevez le système IA complet"),
        ("Dossier de subvention : votre poste de pilotage", "1 article = 5 posts : votre poste de pilotage"),
        ('Système IA — dossier de subvention', 'Système IA — 1 article = 5 posts'),
    ]
    parts = r"""PART1 = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA « 1 article = 5 posts » : pour chaque article, il applique le même processus du premier au dernier, et rend un poste de pilotage Notion (tableau des articles, fidélité à la source, 5 posts avec leur calendrier). Avance étape par étape et demande ma validation avant d’enregistrer quoi que ce soit. Rien n’est publié sans moi : tu proposes, je décide.</p>
<p>{sec("ÉTAPE 1 · OUTILS", C1)}<br>Avec /mcp, vérifie ce qui est connecté : Notion et Google Drive. S’il manque Notion, lance <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis authentifie-toi via /mcp. Aide-moi à déposer dans Notion mes articles source et un échantillon de mes posts passés. Teste chaque connexion : lis une page Notion, un fichier du dossier Drive.</p>
<p>{sec("ÉTAPE 2 · NOTION", C2)}<br>Crée la base Articles : titre, lien, statut (angles à valider, en rédaction, prêt à relire, publié), fidélité, lien. Ajoute une vue Tableau. Chaque article a sa page : idées clés, 5 angles, 5 posts, calendrier, notes de chaque tour.</p>
<p>{sec("ÉTAPE 3 · HARNAIS", C3)}<br>Pose-moi 7 questions : mes réseaux et mon public, mon ton avec 3 posts de référence, les formats qui marchent, les mots et sujets interdits, le rythme de publication, le seuil de fidélité à la source, qui valide quoi. Puis écris CLAUDE.md (chaque idée vient de l’article, jamais de publication, jamais de chiffre ou de citation inventés, un seul message par post) et learnings.md vide. Rappelle-moi que l’article source est de ma propriété et que je suis responsable de ce que je publie. Montre-moi les deux fichiers avant de les enregistrer.</p>'''
PART2 = f'''<p>{sec("ÉTAPE 4 · SOUS-AGENTS", C4)} (un fichier chacun dans .claude/agents/ ; renseigne name, description, tools utiles et model)<br>
• extracteur (sonnet) : lit l’article et en tire les idées clés, les chiffres et les citations exactes. Outils : Notion, Drive (lecture).<br>
• stratege (opus) : choisit 5 angles différents et le réseau de chacun d’après mes posts passés. Outils : Notion.<br>
• redacteur (sonnet) : écrit les 5 posts d’après les angles validés et mon ton ; n’invente rien. Outils : Notion.<br>
• adaptateur (sonnet) : ajuste chaque post au format de son réseau (longueur, accroche, hashtags) sans changer le fond. Outils : Notion.<br>
• verificateur (sonnet) : compare chaque post à l’article, signale tout ajout ou déformation, 3 corrections au plus, sans réécrire. Lecture seule.<br>
• planificateur (haiku) : propose un calendrier de publication et une idée de visuel par post. Outils : Notion.<br>
Tous lisent CLAUDE.md et learnings.md. Aucun n’a le droit de publier.</p>'''
PART3 = f'''<p>{sec("ÉTAPE 5 · ORCHESTRATION", C5)}<br>1. Pour chaque article, exactement le même processus : extracteur, puis stratege. Les 5 angles arrivent dans Notion et JE VALIDE.<br>2. redacteur écrit, adaptateur ajuste, verificateur compare à l’article. Un écart : retour au redacteur avec les corrections, 3 tours au maximum. Au 3e tour sans accord, les posts me reviennent avec leurs notes et JE DÉCIDE.<br>3. Fidèle : planificateur propose le calendrier et les idées de visuels.<br>4. JE RELIS ET JE PUBLIE moi-même.</p>
<p>{sec("ÉTAPE 6 · BOUCLE", C6)}<br>Quand je corrige un post ou qu’un post performe, propose une ligne pour learnings.md ; après mon accord, tu l’ajoutes. Tous les agents la liront. Aucune publication automatique.</p>
<p>{sec("ÉTAPE 7 · TEST", C3)}<br>Fais un premier tour à blanc avec un article fictif. Montre les 5 angles, les posts de chaque tour, les notes de fidélité, le calendrier et le tableau Notion, et attends mon feu vert. Vérifie qu’aucun agent ne peut publier et qu’aucune citation n’est inventée. Termine par la liste de ce qui reste à régler.</p>'''
"""
    caption = r"""CAPTION = [
 ("q", "« Voici mon article. Écris-moi 5 posts pour les réseaux. »"),
 ("p", "Ça, c’est un prompt, et un bon. Mais il faut le relancer à la main pour chaque article. Au quatrième, les 5 posts disent la même chose, une citation est déformée, et le ton ne ressemble plus au vôtre."),
 ("p", "Un système traite chaque article avec le même processus du premier au dernier, et rend un poste de pilotage : le tableau des articles, la fidélité à la source post par post, les 5 posts avec leur calendrier."),
 ("p", "Il extrait, rédige, puis vérifie avant de vous rendre les posts :"),
 ("a", "<b>Des entrées claires</b> : l’article source, vos posts passés, les réseaux visés, vos règles"),
 ("a", "<b>Des outils connectés</b> : Notion et Drive"),
 ("a", "<b>6 agents spécialisés</b>, chacun avec son rôle et le modèle d’IA adapté, orchestrés par Claude Code"),
 ("a", "<b>5 angles différents</b> : un stratège répartit les idées, pour éviter 5 fois le même post"),
 ("a", "<b>Une boucle de fidélité</b> : le Vérificateur compare chaque post à l’article, et les posts repartent au Rédacteur tant qu’un écart reste, 3 tours au plus"),
 ("a", "<b>Un humain aux points clés</b> : vous validez les angles, vous relisez, vous publiez"),
 ("a", "<b>Des preuves</b> : chaque chiffre et chaque citation renvoie à l’article, sinon il est refusé"),
 ("p", "L’objectif : 5 posts cohérents dans votre ton, tirés d’un seul article, sans rien inventer. Ce que vous publiez reste de votre responsabilité."),
 ("p", "Le carrousel détaille chaque brique, avec le prompt à copier-coller dans Claude Code."),
 ("p", "Vous voulez le système IA complet ? Commentez « SYSTÈME IA »."),
]
HASH = ["#ContentMarketing", "#ReseauxSociaux", "#ClaudeCode", "#AgentsIA", "#IA"]
"""
    encarts = r"""e1 = en(EY[0], EH, BLUE, "DONNÉES D’ENTRÉE ET OUTILS",
   [it(lg("notion"), "Article source", "texte ou lien"), it(lg("doc"), "Posts passés", "ton et formats qui marchent"),
    it(lg("web"), "Réseaux visés", "LinkedIn, Instagram…"), it(lg("doc"), "Vos règles", "ton, sujets interdits, rythme (CLAUDE.md)")],
   [it(lg("claude"), "Claude Code", "orchestre (abonnement ou API)", "s"), it(lg("notion"), "Notion", "angles, posts, notes", "s"), it(lg("google-drive"), "Drive", "article et visuels", "s"),
    it(lg("doc"), "2 fichiers", "CLAUDE.md · learnings.md", "s"), it(lg("user"), "Vous", "validez et publiez", "s")])
e2 = en(EY[1], EH, TEAL, "SYSTÈME AGENT IA · LES 6 AGENTS",
   [ag("Extracteur", "sonnet", "idées clés, citations"), ag("Stratège", "opus", "5 angles, 5 formats"),
    ag("Rédacteur", "sonnet", "les 5 posts"), ag("Adaptateur", "sonnet", "format par réseau")],
   [ag("Vérificateur", "sonnet", "fidélité à la source"), ag("Planificateur", "haiku", "calendrier et visuels"),
    '<div class="it note">Tous lisent CLAUDE.md et learnings.md · aucun ne publie</div>'])
e3 = en(EY[2], EH, ROSE, "SYSTÈME AGENT IA · LE PROCESSUS",
   [it(num(1, ROSE), "Extraire", "idées clés, citations", "", tag("AUTO", TEAL)), it(num(2, ROSE), "Choisir 5 angles", "un par post et réseau", "", tag("AUTO", TEAL)),
    it(num(3, ROSE), "Valider les angles", "vous retenez les 5", "", tag("VOUS", NAVY)), it(num(4, ROSE), "Rédiger et adapter", "5 posts, 1 format par réseau", "", tag("AUTO", TEAL))],
   [it(num(5, ROSE), "Vérifier", "fidèle ? sinon retour, 3 tours", "", tag("DÉCISION", DEC)), it(num(6, ROSE), "Planifier", "calendrier, idées de visuels", "", tag("AUTO", TEAL)),
    it(num(7, ROSE), "Relire", "posts et ton", "", tag("VOUS", NAVY)), it(num(8, ROSE), "Publier", "vous seul publiez", "", tag("VOUS", NAVY))])
e4 = en(EY[3], EH, GREEN, "LIVRABLES EN SORTIE · OÙ LES TROUVER",
   [it(lg("notion"), "5 posts rédigés", "un par angle et réseau · Notion"), it(lg("notion"), "Calendrier", "jours et horaires · Notion"),
    it(lg("notion"), "Idées de visuels", "une par post · Notion"), it(lg("notion"), "Notes de fidélité", "post par post · Notion")],
   [it(lg("notion"), "Tableau des articles", "par date de publication · Notion"), it(lg("notion"), "Journal des corrections", "ce qui change à chaque tour"),
    it(lg("doc"), "learnings.md", "écarts à ne plus refaire, après accord"), '<div class="it note">Rien n’est publié sans vous : vous relisez et publiez.</div>'])
"""
    promptall = r"""PROMPT_ALL = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA « 1 article = 5 posts » : chaque article traité avec le même processus du premier au dernier, avec un poste de pilotage Notion. Va étape par étape, demande ma validation avant d’enregistrer, ne publie rien.</p>
<p>{sec("1 · OUTILS", C1)}<br>Avec /mcp, vérifie Notion et Google Drive. Notion manquant : <code>claude mcp add --transport http notion https://mcp.notion.com/mcp</code> puis /mcp. Teste chaque connexion.</p>
<p>{sec("2 · NOTION", C2)}<br>Crée la base Articles (titre, lien, statut, fidélité) et une page par article : idées clés, 5 angles, 5 posts, calendrier, notes de chaque tour.</p>
<p>{sec("3 · HARNAIS", C3)}<br>Pose-moi 7 questions (mes réseaux et mon public, mon ton avec 3 posts de référence, formats qui marchent, sujets interdits, rythme, seuil de fidélité, qui valide), puis écris CLAUDE.md (jamais de publication, jamais de chiffre ou de citation inventés, « à confirmer » sinon) et un learnings.md vide. Montre-les-moi avant.</p>
<p>{sec("4 · 6 SOUS-AGENTS", C4)} dans .claude/agents/ (name, description, tools, model)<br>extracteur (sonnet) : idées clés et citations · stratege (opus) : 5 angles · redacteur (sonnet) : les 5 posts · adaptateur (sonnet) : format par réseau · verificateur (sonnet) : fidélité à la source, sans réécrire · planificateur (haiku) : calendrier et visuels. Tous lisent CLAUDE.md et learnings.md.</p>
<p>{sec("5 · ORCHESTRATION", C5)}<br>Pour chaque article : extracteur, stratege, puis je valide les angles. redacteur écrit, adaptateur ajuste, verificateur compare à l’article : un écart, retour avec les corrections, 3 tours maximum, puis les posts me reviennent avec leurs notes. Ensuite planificateur. Je relis et je publie moi-même.</p>
<p>{sec("6 · TEST", C3)}<br>Fais un tour à blanc avec un article fictif, montre les angles, les notes de fidélité, le calendrier et le tableau Notion, et attends mon feu vert. Termine par la liste de ce qui reste à régler.</p>'''
"""
    pil = r"""tableau = f'''<div class="pn" style="top:250px;height:282px;background:color-mix(in srgb,{BLUE} 13%,#fff)"><span class="pt" style="background:{BLUE}">NOTION · LE TABLEAU DES ARTICLES</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Articles du mois<i>4 articles en cours</i></div>
<div class="tr th"><span>Article</span><span>Réseaux</span><span>Début</span><span>Statut</span></div>
{row("Pourquoi vos devis restent sans réponse", "5 réseaux", "9 déc.", "Prêt à relire", OKG)}
{row("Le bon moment pour relancer", "4 réseaux", "16 déc.", "En rédaction", AMBERD)}
{row("Ce que dit votre facture (exemple)", "5 réseaux", "23 déc.", "Angles à valider", BLUE)}
{row("Bilan de l’année", "3 réseaux", "30 déc.", "À venir", SLATE)}
</div></div>'''
def sr(lb, v, col=OKG): return f'<div class="sr"><span class="lb">{lb}</span><span class="bar"><i style="width:{v * 10}%;background:{col}"></i></span><span class="sc">{str(v).replace(".", ",")}</span></div>'
conf = f'''<div class="pn" style="top:576px;height:324px;background:color-mix(in srgb,{ROSE} 12%,#fff)"><span class="pt" style="background:{ROSE}">FIDÉLITÉ · CE QUE VÉRIFIE LE VÉRIFICATEUR</span><div class="card2">
<div class="hd2"><img src="{L["claude"]}">Pourquoi vos devis restent sans réponse<i>tour 2 sur 3 · 4 posts sur 5 fidèles</i></div>
<div class="ev"><div class="rows">{sr("Post LinkedIn", 9.5)}{sr("Post Instagram", 9)}{sr("Fil de discussion", 8.5)}{sr("Extrait pour la newsletter", 9)}{sr("Post court", 6.5, AMBERD)}<div class="thr">Seuil : 8 / 10 par post · 3 tours maximum</div></div>
<div class="side"><div class="tour"><b>Tour 1</b>3 corrections : une citation raccourcie, un chiffre arrondi, une idée absente de l’article</div><div class="tour wa"><b>Tour 2 · à vous de décider</b>1 point restant : le post court ajoute un conseil qui n’est pas dans l’article, à garder ou à retirer</div></div></div></div></div>'''
def fl(n, e, st, col): return f'<div class="fl"><img src="{L["doc"]}"><span>{n}<em>{e}</em></span>{pill(st, col)}</div>'
drive = f'''<div class="pn" style="top:934px;height:368px;background:color-mix(in srgb,{GREEN} 13%,#fff)"><span class="pt" style="background:{GREEN}">NOTION · LES 5 POSTS ET LEUR CALENDRIER</span><div class="card2">
<div class="hd2"><img src="{L["notion"]}">Article « Pourquoi vos devis restent sans réponse »<i>5 posts sur 5 rédigés</i></div>
{fl("Post LinkedIn", "mardi 9 h", "Prêt à relire", OKG)}
{fl("Post Instagram", "mercredi 12 h", "Prêt à relire", OKG)}
{fl("Fil de discussion", "jeudi 8 h", "Prêt à relire", OKG)}
{fl("Extrait pour la newsletter", "vendredi", "Prêt à relire", OKG)}
{fl("Post court", "samedi 10 h", "À trancher", AMBERD)}
{fl("Article source", "référence", "Présent", SLATE)}
{fl("Visuel du post Instagram", "manquant", "À fournir", RED)}
</div></div>'''
pil = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>1 article = 5 posts : votre poste de pilotage</title><style>{BASE_CSS}{bgcss("sky")}{MCSS}{PIL_CSS}</style>
{BG}<h1><span class="hl">Votre poste de pilotage</span><br><span class="st">le tableau, la fidélité, les posts</span></h1>{tableau}{conf}{drive}<div class="fnote">Exemple fictif : articles, posts, notes et dates inventés pour illustrer · rien n’est publié sans vous</div></html>'''
(here / "pilotage.html").write_text(pil, encoding="utf-8")
"""
    return dict(dir="2026-11-23_systeme-agentique-article-5-posts", build="build-article-5-posts.py", rep=rep, parts=parts,
                caption=caption, encarts=encarts, promptall=promptall, pilotage=pil,
                icps=["Consultant", "Créateur", "Coach", "Indépendant", "Agence"])
