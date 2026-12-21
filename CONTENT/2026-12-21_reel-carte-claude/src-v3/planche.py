# Planche treemap n°31 v3 : vignette héros + 21 images clés légendées
import json, os, textwrap
from PIL import Image, ImageDraw, ImageFont
D = os.path.dirname(os.path.abspath(__file__))
F = '/usr/share/fonts/opentype/inter/'
f = lambda n, s: ImageFont.truetype(F + n, s)
meta = json.load(open(os.path.join(D, 'frames', 'meta.json')))
TW, TH = 330, 587            # vignette (1080×1920 réduit)
COLS, PADX, GAP = 6, 40, 26
CAPH = 215
hero = meta[0]; rest = meta[1:]
rows = (len(rest) + COLS - 1) // COLS
W = PADX * 2 + COLS * TW + (COLS - 1) * GAP
HEROW, HEROH = 600, 1067
HEAD = 200 + HEROH + 60
H = HEAD + rows * (TH + CAPH + GAP) + 40
im = Image.new('RGB', (W, H), (246, 244, 247)); d = ImageDraw.Draw(im)
d.text((PADX, 40), 'Reel n°31 v3 · « Claude à son maximum » · format TREEMAP', font=f('Inter-Black.otf', 54), fill=(14, 18, 32))
d.text((PADX, 116), 'Planche avant vidéo · 6 tuiles, zoom dans chaque tuile qui s’allume · fond validé n°29 · exemples fictifs · voix à venir (crédits Google à 402)',
       font=f('Inter-SemiBold.otf', 26), fill=(90, 88, 104))
h = Image.open(os.path.join(D, 'frames', 'hero.png')).resize((HEROW, HEROH), Image.LANCZOS)
im.paste(h, (PADX, 190))
x0 = PADX + HEROW + 50
d.text((x0, 200), 'Le bloc entier allumé (image de référence)', font=f('Inter-Black.otf', 38), fill=(14, 18, 32))
lines = [
 ('Ouverture', 'tout est verrouillé sauf la petite tuile « Discuter » : « Toi, tu utilises ça. »'),
 ('Révélation', 'zoom arrière, le contour du bloc s’allume : « Mais Claude, c’est ça. »'),
 ('Chaque ajout', 'la tuile s’allume, la lueur glisse vers ses voisines, la caméra plonge dedans : le résultat fini s’affiche en grand, puis elle ressort.'),
 ('Ordre', 'Discuter → Mémoire → Connecteurs → Skills → Créer → (relance « tout gratuit ») → Déléguer (Pro) → bloc entier.'),
 ('Compteur', '« 1/6 blocs » … « 6/6 » en haut à gauche, mis à jour à chaque tuile.'),
 ('Fin', 'bouton doré + « Tu en es à combien de blocs ? », puis retour à la tuile de départ (boucle).'),
 ('Tuiles', 'Discuter · Mémoire · Connecteurs (Gmail, Agenda, Drive, Notion) · Skills · Créer (tableaux, docs, présentations) · Déléguer ★ PRO, NOUVEAU (+ Claude Code, Dans Chrome).'),
 ('Sources', 'claude.com/pricing (21/12/2026), support.claude.com (mémoire, projets), code.claude.com/docs (skills, sous-agents, tâches). Tailles des tuiles : décoratives, aucun pourcentage.'),
]
y = 270
for k, v in lines:
    d.text((x0, y), k, font=f('Inter-Black.otf', 28), fill=(217, 119, 87))
    for i, ln in enumerate(textwrap.wrap(v, 74)):
        d.text((x0 + 200, y + i * 36), ln, font=f('Inter-SemiBold.otf', 27), fill=(40, 40, 56))
    y += 36 * max(1, len(textwrap.wrap(v, 74))) + 30
for i, m in enumerate(rest):
    r, c = divmod(i, COLS)
    x = PADX + c * (TW + GAP); yy = HEAD + r * (TH + CAPH + GAP)
    t = Image.open(os.path.join(D, 'frames', m['id'] + '.png')).resize((TW, TH), Image.LANCZOS)
    im.paste(t, (x, yy))
    d.text((x, yy + TH + 8), f"31T.{int(m['id'])} · {m['t']}", font=f('Inter-Black.otf', 24), fill=(14, 18, 32))
    cy = yy + TH + 40
    for j, (lab, txt, col) in enumerate([('écran', m['cap'][0], (40, 40, 56)), ('caméra', m['cap'][1], (61, 111, 199)), ('son', m['cap'][2], (120, 118, 134))]):
        wrap = textwrap.wrap(txt, 33)[:3]
        for k2, ln in enumerate(wrap):
            d.text((x, cy), (lab + ' : ' if k2 == 0 else '') + ln, font=f('Inter-SemiBold.otf', 17), fill=col)
            cy += 21
im.save(os.path.join(os.path.dirname(D), 'planche-31-v3-treemap.png'), optimize=True)
print(im.size)
