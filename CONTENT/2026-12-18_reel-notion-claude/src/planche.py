import json, glob
from PIL import Image, ImageDraw, ImageFont
# (voix, écran, caméra, son) — une ligne par image de scene-29.html
L = [
("(silence, couverture)", "« 1 seule chose à connecter ? » + page Connecteurs de Claude : 9 tuiles, Notion caché sous « ? »", "fixe", "silence"),
("« Si tu ne connectes qu'une chose… »", "Les tuiles respirent, le « ? » brille", "PUSH-IN lent (×1 → ×1,08)", "tic"),
("« …à Claude… »", "Les 8 autres tuiles s'éteignent une à une, seul le « ? » reste", "PUSH-IN (×1,15) sur le « ? »", "8 tics descendants"),
("« …connecte Notion. »", "Le « ? » se retourne : logo Notion en grand", "CUT, tuile qui grossit", "flip + ding"),
("« Plus tu utilises Claude, plus c'est le bazar. »", "Explosion : conversations et artefacts éparpillés", "WHIP + zoom arrière", "whoosh + froissé"),
("(silence, couverture)", "Même titre, cadre = le bazar d'abord (conversations et artefacts éparpillés)", "fixe", "silence"),
("« Si tu ne connectes qu'une chose… »", "Le bazar se met à tourner", "PUSH-IN (×1,08), légère rotation", "froissé"),
("« …à Claude… »", "Tout s'aspire vers un « ? » central", "fixe", "aspiration"),
("« …connecte Notion. »", "Le « ? » devient Notion", "CUT", "flip + ding"),
("(silence, couverture)", "« Tes conversations, c'est le bazar ? » sur le bazar", "fixe", "silence"),
("« Tes conversations Claude, c'est le bazar ? »", "Le bazar tourne", "PUSH-IN (×1,08)", "froissé"),
("« Connecte Notion. Claude range. »", "Logo Notion", "CUT", "flip + ding"),
("« Des dizaines de conversations… Tu ne retrouves plus rien. »", "claude.ai : 18 conversations, recherche « devis café » → 12 conversations, 7 artefacts, « Devis v2 · Devis final ? »", "ZOOM (×1,12) sur la recherche", "frappe + bip"),
("« Avec Notion branché, tu lui demandes de ranger… »", "La commande « Range tout ça dans mon Notion, par projet. » s'écrit lettre par lettre", "ZOOM sur le champ", "clavier"),
("« …et c'est Claude qui crée la base… »", "Outils Notion appelés (create-database, create-pages ×6, update-page) + workflow Claude → Base → Pages", "fixe, flèches qui se remplissent (≤ 1,5 s)", "3 tics"),
("« …les pages, les étiquettes. »", "Onglet Notion : base « Mémoire Claude » remplie (clients, règles, décisions, étiquettes colorées) ; tampon FAIT PAR CLAUDE", "WHIP vers l'onglet Notion + ZOOM (×1,18)", "clic + tampon"),
("« Mais le vrai bonus, c'est ce qu'il comble. »", "3 cartes : Mémoire · Méthodes · Visuel (la 1re allumée)", "CUT + glissé", "3 pops"),
("« Un : ta mémoire, rangée en pages. »", "Base « Mémoire Claude », ligne « Jamais de chiffres inventés » surlignée", "ZOOM (×1,3) sur la ligne", "ding"),
("« Clients, règles, décisions. »", "La page « Café des Arts » s'ouvre par-dessus : à retenir, mis à jour par Claude", "DOLLY-IN dans la page", "pop"),
("« Deux : tes méthodes, rangées dans Notion. »", "Base « Mes méthodes (skills) » : reel-factory-reflexia et hook-patterns (vraies méthodes)", "ZOOM (×1,3)", "frappe"),
("« Et Claude les suit. »", "Onglet Claude : « Fais-moi le reel de la semaine » → notion-search « Mes méthodes » → « J'ai trouvé ta méthode reel-factory-reflexia »", "WHIP vers Claude", "clic + ding"),
("« Trois : du visuel. Tableau, kanban… »", "VRAIE base « Publications réseaux Reflex IA » en kanban : 5 carrousels « À valider »", "PAN (×1,15)", "glissé"),
("« …calendrier. »", "Même base en calendrier (dates d'exemple)", "PAN vertical", "glissé"),
("« La preuve : mes carrousels… »", "VRAIE base « Systèmes IA — 50 carrousels » : 67 pages, galerie ; tampon VRAIE BASE", "ZOOM (×1,15)", "tampon"),
("« …sont rangés comme ça. »", "Carte « Ma vraie base · 67 pages ✓ »", "DÉZOOM", "ding"),
("« Notion gratuit, connecteur gratuit. »", "Notion ⟷ Claude reliés ; tampon GRATUIT ; note des limites", "fixe", "2 dings"),
("« Enregistre… et dis-moi : toi, tu ranges où ? »", "Miroir de l'ouverture : page Connecteurs, Notion « Connecté ✓ » + bouton doré", "ZOOM ARRIÈRE final", "même son que l'ouverture + ding doré"),
]
m = json.load(open('frames/meta.json')); t = m['t']; mini = m['mini']
fs = sorted(glob.glob('frames/[0-9]*.png')); assert len(fs) == len(L), (len(fs), len(L))
F = lambda n, s: ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf' % n, s)
ROWS = [('A', "Ouverture A (recommandée) · « Si tu ne connectes qu'une chose à Claude… connecte Notion. » · cadre : la page Connecteurs", (110, 159, 240)),
        ('B', "Ouverture B · même phrase · variable changée : le cadre visuel = le bazar d'abord", (233, 135, 122)),
        ('C', "Ouverture C · cadre de B · variable changée : la phrase « Tes conversations Claude, c'est le bazar ? »", (140, 124, 240)),
        ('K', "Corps (après l'ouverture A) · ≈ 36 s estimées à 3,5 mots/s · interface Claude ↔ Notion, commande zoomée, workflow, résultats aboutis", (61, 179, 122))]
W, H = 300, 533; cols = 8; cap = 210
groups = {k: [i for i, x in enumerate(mini) if x == k] for k, _, _ in ROWS}
heights = sum(70 + ((len(groups[k]) + cols - 1) // cols) * (H + cap + 16) for k, _, _ in ROWS)
top = 200
sh = Image.new('RGB', (cols * (W + 14) + 20, top + heights + 20), (243, 245, 250)); d = ImageDraw.Draw(sh)
d.text((20, 14), "Reel n°29 · Notion + Claude — 3 ouvertures + storyboard (avant voix)", font=F('Black', 50), fill=(14, 18, 32))
d.text((22, 84), "DA interface + zoom (réf. n°28) · exemples Café des Arts / Studio Lumen = FICTIFS · réel : bases « Publications réseaux Reflex IA », « Systèmes IA — 50 carrousels » (67 pages), skills reel-factory-reflexia + hook-patterns", font=F('Medium', 21), fill=(90, 98, 117))
d.text((22, 118), "Faits : claude.com/connectors/notion (rechercher, créer et mettre à jour des pages et bases ; « stocke mémoires et skills dans Notion ») · notion.com/pricing (Free 0 $, bases incluses, stockage limité) · claude.com/pricing (connecteurs dans Free)", font=F('Medium', 21), fill=(150, 90, 60))
y = top
for k, title, col in ROWS:
    d.rounded_rectangle((20, y, 52, y + 36), 8, fill=col); d.text((62, y), title, font=F('Bold', 25), fill=(30, 34, 50)); y += 60
    for n, i in enumerate(groups[k]):
        x = 16 + (n % cols) * (W + 14); yy = y + (n // cols) * (H + cap + 16)
        sh.paste(Image.open(fs[i]).convert('RGB').resize((W, H)), (x, yy))
        d.rectangle((x, yy, x + W, yy + H), outline=col, width=4)
        v, e, c, s = L[i]; ty = yy + H + 8
        d.text((x, ty), f"29{k}.{n+1} · {t[i]:.1f} s", font=F('Black', 24), fill=(14, 18, 32)); ty += 32
        def wrap(txt, font, mw):
            out, cur = [], ''
            for w in txt.split(' '):
                if d.textlength((cur + ' ' + w).strip(), font=font) > mw: out.append(cur); cur = w
                else: cur = (cur + ' ' + w).strip()
            return out + [cur]
        for txt, fnt, fill, mx in [(v, F('Bold', 17), (30, 34, 50), 2), (e, F('Medium', 16), (70, 90, 160), 3), ('caméra : ' + c, F('Bold', 16), (160, 80, 50), 2), ('son : ' + s, F('Medium', 15), (110, 116, 130), 1)]:
            for ln in wrap(txt, fnt, W)[:mx]: d.text((x, ty), ln, font=fnt, fill=fill); ty += fnt.size + 3
    y += ((len(groups[k]) + cols - 1) // cols) * (H + cap + 16)
sh.save('../planche-29.png'); print(sh.size)
