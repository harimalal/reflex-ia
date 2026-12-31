"""Images des playbooks vidéo : planches et couvertures en webp, une seule fois. python3 images.py"""
import os, re, glob, json, subprocess, tempfile
from PIL import Image, ImageDraw
ICI = os.path.dirname(os.path.abspath(__file__)); RAC = os.path.dirname(os.path.dirname(ICI)); IMG = os.path.join(ICI, 'img'); os.makedirs(IMG, exist_ok=True)
def webp(src, nom, L, H, q=68):
    dst = f'{IMG}/{nom}.webp'
    if not os.path.exists(dst):
        im = Image.open(src).convert('RGB'); im.thumbnail((L, H), Image.LANCZOS); im.save(dst, quality=q, method=5)
    return dst
P = f'{RAC}/CONTENT/'
def cle(p): return re.sub(r'[^a-z0-9]+', '-', re.sub(r'\.(png|jpg)$', '', p).lower().replace('content/', '')).strip('-')[-80:]
R = f'{P}REELS_INSTAGRAM/'
# couvertures
for f in glob.glob(R + 'couverture-*.png'):
    webp(f, 'c-' + re.search(r'reflexia-(.*)\.png', f)[1], 360, 640, 70)
# planches tirées des vidéos corrigées ou sans planche d'époque
def planche_video(n, col=6, nb=12, f=None):
    dst = f'{IMG}/p-video-{n}.webp'
    if os.path.exists(dst): return
    f = f or f'{R}reel-instagram-reflexia-{n}.mp4'
    d = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
    S = Image.new('RGB', (col * 270 + 10, (nb + col - 1) // col * 490 + 10), (240, 238, 246)); dr = ImageDraw.Draw(S)
    with tempfile.TemporaryDirectory() as T:
        for i in range(nb):
            t = .4 + (d - 1.2) * i / (nb - 1)
            subprocess.run(['ffmpeg', '-y', '-nostdin', '-loglevel', 'error', '-ss', f'{t:.2f}', '-i', f, '-frames:v', '1', '-vf', 'scale=260:-2', f'{T}/i.png'], check=True)
            im = Image.open(f'{T}/i.png').convert('RGB'); x, y = 10 + i % col * 270, 10 + i // col * 490
            S.paste(im, (x, y)); dr.text((x + 4, y + 466), f'{t:.1f} s', fill=(60, 56, 90))
    S.save(dst, quality=68, method=5)
for n in '1 2 3 4 5 6 7 7b 8 9 10 11 12 13 14 15 16 17 18 19 20 27 27-noncodeurs 28 40 41 42 43 50 51 52 53 54 59 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 93 94 95 96 97 98 99 100 101 102 103'.split(): planche_video(n)
planche_video('92', f=f'{P}2026-12-29_lot-classements/92-course/92-course.mp4')
# planches du dépôt
INTERDIT = ('carousel-factory-v7', 'claude-partout', 'niveaux-claude', 'video-captures')   # anciennes versions montrant des projets privés
liste = {}
fs = subprocess.check_output(['git', '-C', RAC, 'ls-files', 'CONTENT'], text=True).split('\n')
for f in fs:
    if re.search(r'planche[^/]*\.(png|jpg)$', f) and 'REELS_VEILLE' not in f and not re.search(r'CONTENT/planches|2026-(09|10)', f) and not any(i in f for i in INTERDIT):
        webp(f'{RAC}/{f}', 'p-' + cle(f), 1700, 2200); liste[cle(f)] = f
for f in glob.glob(f'{P}2026-12-26_modeles-video/*.jpg'):
    if 'planche' not in f: webp(f, 'm-' + os.path.basename(f)[:-4], 1700, 1700)
# visuels hors « planche* » : classements et styles
CL = f'{P}2026-12-29_lot-classements/'
for n in ('87-applis', '88-montage', '89-auto', '90-images', '91-reunions'): webp(f'{CL}planches/{n}.jpg', 'cl-' + n, 1700, 1700)
webp(f'{CL}styles-classement/images/00-les-10-styles.png', 'cl-10-styles', 1700, 1700)
webp(f'{CL}concepts-reunions/images/00-les-10-concepts.png', 'cl-10-concepts', 1700, 1700)
for n in ('1-typo-geante', '2-cartes', '3-tableau', '4-duel', '7-studio-3d'): webp(f'{CL}styles-niveau2/images/{n}.png', 'cl-n2-' + n, 1500, 1500)
for f in glob.glob(f'{P}2026-12-30_styles-animes/s*/s*.mp4'):   # mini-films : une image chacun
    n = os.path.basename(f)[:-4]; dst = f'{IMG}/mf-{n}.webp'
    if os.path.exists(dst) or n == 'fond': continue
    with tempfile.TemporaryDirectory() as T:
        subprocess.run(['ffmpeg', '-y', '-nostdin', '-loglevel', 'error', '-ss', {'s01-typo': '1.4', 's11-verre': '5.6', 's12-donnees': '6.2'}.get(n, '3.5'), '-i', f, '-frames:v', '1', T + '/i.png'], check=True); webp(T + '/i.png', 'mf-' + n, 360, 640, 70)
if not os.path.exists(f'{IMG}/pl-12-styles.webp'):   # les 12 styles en largeur, pour les slides
    S = Image.new('RGB', (6 * 290 + 10, 2 * 512 + 10), (240, 238, 246))
    for i in range(12): S.paste(Image.open(f'{P}2026-12-30_planche-styles/vignettes/{i + 1:02d}.png').convert('RGB').resize((280, 502), Image.LANCZOS), (10 + i % 6 * 290, 10 + i // 6 * 512))
    S.save(f'{IMG}/pl-12-styles.webp', quality=72, method=5)
json.dump(liste, open(ICI + '/planches.json', 'w'), ensure_ascii=False, indent=1)
print(len(liste), 'planches', len(os.listdir(IMG)), 'images', sum(os.path.getsize(f'{IMG}/{x}') for x in os.listdir(IMG)) // 1e6, 'Mo')
