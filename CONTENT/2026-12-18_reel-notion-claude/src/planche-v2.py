import json, glob
from PIL import Image, ImageDraw, ImageFont
# (voix, écran, caméra, son) — une ligne par image de scene-29.html
L = [
("(silence, couverture)", "« 1 seul outil à brancher ? » + rail de 6 logos à droite (Notion caché sous « ? ») + tableau 1→6 vide", "fixe", "silence"),
("« Si tu ne branches qu'un seul outil à Claude… »", "Le rail s'allume, le « ? » brille", "PUSH-IN (×1,06)", "tic"),
("« …à Claude… »", "La case 1 pulse vide", "PUSH-IN (×1,12) sur la case 1", "battement"),
("« …lequel ? Je les ai classés, du sixième au premier. »", "« Mon classement : du 6e au 1er »", "fixe", "6 tics"),
("(silence, couverture)", "Même titre, cadre = page Connecteurs de Claude (Notion sous « ? »)", "fixe", "silence"),
("« Si tu ne branches qu'un seul outil… »", "Les tuiles respirent", "PUSH-IN (×1,08)", "tic"),
("« …lequel ? Je les ai classés… »", "Les tuiles filent dans le rail, le tableau tombe", "WHIP", "whoosh"),
("(silence, couverture)", "« Le n°1 des connecteurs est gratuit. » + rail + tableau", "fixe", "silence"),
("« J'ai classé les connecteurs de Claude. Le premier est gratuit. »", "Le rail s'allume", "PUSH-IN (×1,06)", "tic"),
("« Du sixième au premier. »", "Case 1 qui pulse", "fixe", "6 tics"),
("« Sixième : Canva. Il crée et exporte tes visuels… »", "Canva sort du rail ; commande « Crée un visuel pour ma promo de Noël » tapée ; outil canva · generate-design", "ZOOM (×1,12) sur le champ", "clavier"),
("« …mais il ne garde rien de toi. »", "Visuel fini (-20 %, Atelier Nova) + bulle + / − (verdict)", "CUT", "pop + ding"),
("(fin de la phrase)", "Canva jeté dans la case 6 (critère ✓ Visuel)", "fixe, arc + rebond", "impact"),
("« Cinquième : Slack. Il lit tes canaux et poste pour toi… »", "Commande « Préviens l'équipe que le devis est parti » → slack_send_message → message posté dans #clients", "ZOOM (×1,1)", "clavier + notif Slack"),
("« …surtout utile en équipe. »", "Slack dans la case 5 (½ tous les jours, ½ visuel) + verdict", "fixe", "impact"),
("« Quatrième : Google Drive. Il retrouve tes fichiers… »", "Commande « Retrouve le devis Café des Arts » → search_files → 3 fichiers (v2, final (1)…)", "ZOOM (×1,12)", "bip ×3"),
("« …mais des fichiers, pas une mémoire. »", "Drive dans la case 4 + verdict", "fixe", "impact"),
("« Égalité : Gmail contre Agenda. »", "Duel VS : Agenda / Gmail", "CUT + léger zoom", "impact VS"),
("« Agenda cale tes rendez-vous. Gmail prépare tes réponses… »", "Agenda : jeudi 10:00 créé · Gmail : brouillon rédigé", "fixe", "2 dings"),
("« …il passe deuxième. »", "Agenda case 3, Gmail case 2 + verdict", "fixe", "2 impacts"),
("« Et le premier… »", "Voile, case 1 et « ? » pulsent", "PUSH-IN lent", "montée"),
("« Notion. »", "Le « ? » se retourne : Notion en grand", "CUT", "flip + ding"),
("« Là, Claude range ta mémoire et tes méthodes… »", "Onglet Notion : base « Mémoire Claude » (client, règle, décision, méthode)", "ZOOM (×1,12)", "clic + frappe"),
("« …et te montre tout en tableau. »", "Vue kanban « Publications réseaux » (vraie base)", "PAN", "glissé"),
("(fin de la phrase)", "Notion jeté dans la case 1 : 3 critères sur 3", "fixe, arc + rebond", "impact + ding"),
("« Et il est gratuit pour démarrer. »", "Tableau complet + tampon GRATUIT + note des limites", "fixe", "2 dings"),
("« Enregistre… et dis-moi : toi, tu branches quoi en premier ? »", "Rail complet + tableau + bouton doré", "ZOOM ARRIÈRE final", "ding doré"),
]
m = json.load(open('frames-v2/meta.json')); t = m['t']; mini = m['mini']
fs = sorted(glob.glob('frames-v2/[0-9]*.png')); assert len(fs) == len(L), (len(fs), len(L))
F = lambda n, s: ImageFont.truetype('/usr/share/fonts/opentype/inter/Inter-%s.otf' % n, s)
ROWS = [('A', "Ouverture A (recommandée) · « Si tu ne branches qu'un seul outil à Claude… » · cadre : rail de 6 logos + tableau, Notion caché", (110, 159, 240)),
        ('B', "Ouverture B · même phrase · variable changée : le cadre = la page Connecteurs de Claude", (233, 135, 122)),
        ('C', "Ouverture C · cadre de A · variable changée : la phrase « J'ai classé les connecteurs de Claude. Le premier est gratuit. »", (140, 124, 240)),
        ('K', "Corps · ≈ 37 s à 3,5 mots/s · un rang = commande tapée + outil du connecteur + mini-résultat → verdict + / − → logo jeté dans sa case", (61, 179, 122))]
W, H = 300, 533; cols = 8; cap = 210
groups = {k: [i for i, x in enumerate(mini) if x == k] for k, _, _ in ROWS}
heights = sum(70 + ((len(groups[k]) + cols - 1) // cols) * (H + cap + 16) for k, _, _ in ROWS)
top = 200
sh = Image.new('RGB', (cols * (W + 14) + 20, top + heights + 20), (243, 245, 250)); d = ImageDraw.Draw(sh)
d.text((20, 14), "Reel n°29 v2 · Si tu ne branches qu'un seul outil à Claude — classement des connecteurs (avant voix)", font=F('Black', 50), fill=(14, 18, 32))
d.text((22, 84), "Tier list (réf. n°26) + DA interface et zoom (réf. n°28) · MON classement sur 3 critères (tous les jours · garde le contexte · rend visuel) · exemples FICTIFS", font=F('Medium', 21), fill=(90, 98, 117))
d.text((22, 118), "Faits : claude.com/connectors/{canva, slack, google-drive, google-calendar, gmail, notion} · claude.com/pricing (connecteurs dans Free) · notion.com/pricing (Free, limites) — 18/12/2026", font=F('Medium', 21), fill=(150, 90, 60))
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
sh.save('../planche-29-v2.png'); print(sh.size)
