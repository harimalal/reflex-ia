"""Planche : 6 sujets, 6 styles, présentateur en bas. python3 planche.py (aucun appel payant)."""
import json, os, subprocess, tempfile, wave
from PIL import Image, ImageDraw, ImageFont
ICI = os.path.dirname(os.path.abspath(__file__)); K = os.path.join(ICI, '../../.claude/skills/presentateur-reflexia/scripts/presentateur.py')
T = tempfile.mkdtemp()
js = ("const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});"
      "await p.goto('file://%s/planche.html');await p.evaluate(()=>document.fonts.ready);for(let i=1;i<=6;i++)await p.locator('#s'+i).screenshot({path:'%s/s'+i+'.png'});await b.close()})()") % (ICI, T)
subprocess.run(['node', '-e', js], check=True, timeout=100)
with wave.open(T + '/muet.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); t = __import__('numpy').sin(__import__('numpy').arange(48000) / 9) * 4000; t[12000:] = 0;   # silence à 1,5 s : sourire du modèle
    w.writeframes(t.astype('int16').tobytes())
REGLAGES = [('marine', 'accroche', 'g'), ('bordeaux', 'affirmation', 'd'), ('vert', 'etapes', 'g'), ('noir', 'explication', 'g'), ('anthracite', 'accroche', 'd'), ('bordeaux', 'appel', 'd')]
for n, (polo, hum, cote) in enumerate(REGLAGES, 1):
    json.dump({'voix': 'muet.wav', 'fond': f's{n}.png', 'polo': polo, 'phrases': [{'debut': 0, 'humeur': hum, 'cote': cote}]}, open(f'{T}/t.json', 'w'))
    subprocess.run(['python3', K, f'{T}/t.json', f'{T}/i{n}', '--images', '1.5'], check=True, timeout=110, capture_output=True)
NOMS = ['A · Construire sans coder · écran filmé', 'B · Automatise une tâche · motion design', 'C · Fabriquer son contenu · coulisses',
        'D · Choisir le bon outil · duel', 'E · Construire sans coder · fichier vivant', 'F · Automatise une tâche · au stylo']
F = ImageFont.truetype('/root/.fonts/work-sans-700.ttf', 26)
P = Image.new('RGB', (3 * 560 + 20, 2 * 1040 + 20), (250, 248, 244)); d = ImageDraw.Draw(P)
for n in range(6):
    x, y = 20 + (n % 3) * 560, 20 + (n // 3) * 1040
    P.paste(Image.open(f'{T}/i{n+1}/v0.png').convert('RGB').resize((540, 960), Image.LANCZOS), (x, y))
    d.text((x + 270, y + 992), NOMS[n], font=F, fill=(31, 35, 48), anchor='mm')
P.save(os.path.join(ICI, 'planche.jpg'), quality=92); print('planche.jpg')
