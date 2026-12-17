import json, glob, textwrap
from PIL import Image, ImageDraw, ImageFont
# (voix, écran, caméra, son) — une ligne par image de scene-28.html
L = [
("(silence, couverture)", "Titre « Tu es au niveau 1 ? » + fenêtre Claude à 8 onglets (1 ouvert, 7 cadenas) ; REFLEX·IA ici seulement", "fixe", "silence"),
("« Tu utilises Claude… au niveau 1 ? »", "Zoom sur la barre d'onglets : Discuter ouvert, 7 onglets verrouillés", "PUSH-IN sur les onglets (×1 → ×1,22)", "tic + bourdon"),
("« Il y en a huit. On monte. »", "Les 8 onglets en grand, en pile : seul « Discuter » coché", "TILT vers le haut (8 → 1)", "8 tics montants"),
("« Un : tu poses une question, »", "Onglet 1 : la commande s'écrit lettre par lettre dans le champ de Claude", "ZOOM sur le champ (×1,1)", "frappe clavier"),
("« …il répond. »", "Le mail de relance rédigé, fini (objet, montant, signature, boutons)", "DÉZOOM vers la réponse", "pop + ding"),
("« Deux : les projets. Tu y ranges… »", "Onglet 2 : projet « Atelier Nova » (instructions + 3 fichiers) ; commande tapée", "ZOOM léger (×1,05)", "clic onglet + clavier"),
("« …tes documents et tes consignes. »", "Workflow tarifs → charte → devis (≤ 1,5 s) puis le devis chiffré 3 600 € HT ; tampon", "CUT + glissé vers le bas", "3 tics + tampon"),
("« Trois : les artefacts. Tu demandes un outil, »", "Onglet 3 : commande « simulateur de trésorerie sur 6 mois »", "ZOOM sur le champ (×1,1)", "clavier"),
("« …il apparaît à côté. »", "Le simulateur rempli à droite (solde 18 400 €, graphique, curseurs) ; le curseur règle les ventes", "PAN vers la droite", "glissé + ding"),
("« Quatre : il se branche… »", "Onglet 4 + onglets Gmail / Agenda / Drive ; commande tapée", "ZOOM sur le champ (×1,1)", "clic + clavier"),
("« …ta messagerie, ton agenda… »", "Workflow Agenda → Mail de Sophie → Réponse qui se remplit", "fixe, flèches qui se remplissent", "whoosh ×2"),
("« …ton Drive. »", "Clic sur l'onglet Gmail : réponse rédigée + carte « Demain » (10:00, 15:30) ; tampon BROUILLON PRÊT", "WHIP vers l'onglet Gmail", "clic + tampon"),
("« Cinq : les skills. Ta méthode, »", "2 vrais dossiers nommés (devis-nova/, relance-client/) ; SKILL.md de devis-nova s'ouvre", "DOLLY-IN dans le dossier", "pop + frappe"),
("« …réutilisée à chaque fois. »", "Nouvelle commande → badge « Skill utilisée : devis-nova » → devis Maison Céleste au même format", "TILT vers le bas", "ding"),
("« Et jusqu'ici… c'est gratuit. »", "Les 8 onglets en pile : 1 à 5 tamponnés GRATUIT", "ZOOM ARRIÈRE", "5 dings"),
("« Six : tu lui confies un dossier. »", "Claude sur Mac : dossier « Factures 2026 » (18 fichiers) ; commande tapée", "ZOOM sur le champ", "clic + clavier"),
("« Ordi fermé, »", "Workflow 18 lues → 3 dossiers → tableau ; dossiers rangés + tableau rempli (14 150 € HT)", "fixe, le tableau défile", "tics + défilement"),
("« …il continue. »", "Capot fermé (flou) ; l'iPhone affiche la tâche terminée", "RACK FOCUS ordi → téléphone", "clac + ding"),
("« Sept : tu choisis l'heure, »", "Onglet 7 : tâche planifiée « tous les lundis 08:00 » ; commande tapée", "ZOOM léger", "clavier + ✓"),
("« …la tâche tourne… »", "Écran verrouillé lundi 08:00, notification Claude", "PUSH-IN sur la notification", "notification"),
("« …toute seule. »", "Le rapport de la semaine défile, rempli (encaissé 6 850 €, graphique, à-faire)", "DÉFILEMENT vertical", "défilement doux"),
("« Huit : Claude Code. »", "Onglet 8 claude.ai/code : commande « crée le site d'Atelier Nova »", "ZOOM sur le champ", "clavier"),
("« Il construit… »", "3 agents NOMMÉS en grand : Designer → Développeur → Testeur, chacun avec ce qu'il produit", "TRAVELLING vertical", "3 pops + dings"),
("« …ton logiciel. »", "Le site fini d'Atelier Nova (hero, services, formulaire de devis) ; tampon EN LIGNE", "DÉZOOM sur la page", "whoosh + tampon"),
("« Ce site, je l'ai construit comme ça. »", "VRAI site reflexi-ai.com (article OpenClaw) + vraie sortie npm run build / commit cdab3f8", "WHIP vers le vrai site", "tampon VRAI SITE"),
("« Six, sept, huit : avec l'abonnement Pro. »", "Pile des 8 onglets : 1–5 GRATUIT, 6–8 PRO ; prix affiché en note", "ZOOM ARRIÈRE", "3 dings dorés"),
("« Enregistre… et dis-moi ton niveau. »", "Miroir de la couverture : fenêtre à 8 onglets ouverts + bouton doré", "ZOOM ARRIÈRE final", "même son que l'ouverture + ding doré"),
]
m = json.load(open('frames/meta.json')); t = m['t']; mini = m['mini']
fs = sorted(glob.glob('frames/[0-9]*.png')); assert len(fs) == len(L), (len(fs), len(L))
NAMES = {'A': "Onglets", 'B': "Commande → mail", 'C': "→ simulateur", 'D': "→ Gmail", 'E': "Dossier → tableau", 'F': "08:00 → rapport", 'G': "→ agents → site"}
COL = {'A': (110, 159, 240), 'B': (233, 135, 122), 'C': (140, 124, 240), 'D': (61, 179, 122), 'E': (217, 119, 87), 'F': (90, 160, 200), 'G': (217, 169, 47)}
W, H = 360, 640; cols = 7; cap = 236; top = 230
rows = (len(fs) + cols - 1) // cols
sh = Image.new('RGB', (cols * (W + 16) + 16, top + rows * (H + cap + 20)), (243, 245, 250)); d = ImageDraw.Draw(sh)
F = lambda n, s: ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf' % n, s)
d.text((20, 14), "Reel n°28 · « Tu utilises Claude… au niveau 1 ? » — DA interface Claude + zoom", font=F('Black', 52), fill=(14, 18, 32))
d.text((22, 86), "Planche avant voix · 27 images · ≈ 53 s estimées à 2,6 mots/s (≈ 40 s à la vitesse réelle de Sadachbia) · onglets = niveaux · commande zoomée → workflow → résultat abouti", font=F('Medium', 25), fill=(90, 98, 117))
d.text((22, 122), "Exemples d'Atelier Nova, Café des Arts, Studio Lumen, Maison Céleste = FICTIFS (démo). Seule preuve réelle : reflexi-ai.com (image 25). Faits produits : claude.com/pricing, /product/cowork, /skills, /connectors, support.claude.com (17/12/2026).", font=F('Medium', 21), fill=(150, 90, 60))
x0 = 22
for k, v in NAMES.items():
    d.rounded_rectangle((x0, 170, x0 + 28, 198), 8, fill=COL[k]); d.text((x0 + 36, 170), f"{k} : {v}", font=F('Bold', 21), fill=(40, 44, 60)); x0 += 36 + d.textlength(f"{k} : {v}", font=F('Bold', 21)) + 24
cnt = {}
for i, f in enumerate(fs):
    x = 16 + (i % cols) * (W + 16); y = top + (i // cols) * (H + cap + 20)
    sh.paste(Image.open(f).convert('RGB').resize((W, H)), (x, y))
    g = mini[i]
    if g:
        cnt[g] = cnt.get(g, 0) + 1; tot = mini.count(g)
        d.rectangle((x, y, x + W, y + H), outline=COL[g], width=7)
        d.rounded_rectangle((x + 10, y + H - 48, x + 150, y + H - 10), 12, fill=COL[g]); d.text((x + 22, y + H - 44), f"{g} {cnt[g]}/{tot}", font=F('Black', 26), fill=(255, 255, 255))
    v, e, c, s = L[i]
    d.text((x, y + H + 6), f"28.{i + 1} · {t[i]:.1f} s", font=F('Black', 27), fill=(14, 18, 32))
    yy = y + H + 40
    for line in textwrap.wrap(v, 36)[:2]: d.text((x, yy), line, font=F('Bold', 18), fill=(30, 34, 48)); yy += 22
    for line in textwrap.wrap("caméra : " + c, 38)[:2]: d.text((x, yy), line, font=F('Bold', 17), fill=(140, 80, 40)); yy += 21
    for line in textwrap.wrap(e, 42)[:3]: d.text((x, yy), line, font=F('Regular', 16), fill=(80, 110, 170)); yy += 20
    d.text((x, yy), "son : " + s, font=F('Regular', 16), fill=(110, 116, 130))
sh.save('../planche-28.png'); print(sh.size)
