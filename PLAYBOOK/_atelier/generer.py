"""Fabrique les playbooks vidéo depuis contenu/*.py : index.html (atelier), SLIDES.html (deck), PLAYBOOK.md, SESSION_LOG.md.
python3 generer.py [dossier_artefact]   # avec un dossier : copie aussi une version autonome par playbook (images + vidéos allégées de VIDEOS=…)"""
import os, re, sys, json, html, glob, base64, shutil, subprocess, importlib.util
ICI = os.path.dirname(os.path.abspath(__file__)); PB = os.path.dirname(ICI); RAC = os.path.dirname(PB)
SORTIE = sys.argv[1] if len(sys.argv) > 1 else None
GH = 'https://github.com/harimalal/reflex-ia/tree/claude/article-titles-purchase-intent-ph6ku8/'
CSS = open(ICI + '/atelier.css').read(); DCSS = open(ICI + '/deck.css').read(); DJS = open(ICI + '/deck.js').read()
E = lambda s: re.sub(r' (?=[»:;?!])', '\u00a0', re.sub(r'« ', '«\u00a0', re.sub(r'(\d) (?=(?:s|min|px|\$|€|h)\b|[$€])', '\\1\u00a0', html.escape(str(s), quote=True))))
BRUT = lambda s: html.escape(str(s), quote=True)   # textes à copier : espaces d'origine
def md(s):   # **gras**, `code`, [texte](lien)
    s = E(s); s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s); s = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', s)
    return re.sub(r'\[([^\]]+)\]\((https?:[^)]+)\)', r'<a href="\2" target="_blank" rel="noopener">\1</a>', s)
def video(n): return f'reel-instagram-reflexia-{n}.mp4'
class Page:
    def __init__(s, P): s.P = P; s.img = set(); s.vid = {}
    def vignette(s, nom, cap, vid=None, h=260):
        f = f'{ICI}/img/{nom}.webp'; assert os.path.exists(f), nom
        from PIL import Image
        w, hh = Image.open(f).size; s.img.add(nom); L = round(h * w / hh)
        d = f'data-video="@V@{vid}"' if vid else f'data-src="@I@{nom}.webp"'
        play = '<i class="play" aria-hidden="true"></i>' if vid else ''
        return f'<li><button class="thumb" type="button" {d} data-cap="{E(cap)}" aria-label="{E(("Lire : " if vid else "Agrandir : ") + cap)}"><img src="@I@{nom}.webp" alt="{E(cap)}" loading="lazy" width="{L}" height="{h}">{play}</button><span>{E(cap)}</span></li>'
    def bande(s, titre, items): return (f'<p class="bt-t">{E(titre)}</p>' if titre else '') + f'<ul class="strip" aria-label="{E(titre or "Images")}">' + ''.join(items) + '</ul>'
    def carte(s, c):
        o = '<article class="car"><header><div class="car-head">' + (f'<p class="when">{E(c["quand"])}</p>' if c.get('quand') else '') + f'<h3>{E(c["titre"])}</h3>' + (f'<p class="src">{md(c["src"])}</p>' if c.get('src') else '') + '</div>'
        if c.get('chips'): o += '<ul class="chips">' + ''.join(f'<li><b>{E(a)}</b> {E(b)}</li>' for a, b in c['chips']) + '</ul>'
        o += '</header>'
        if c.get('videos'):
            it = []
            for v in c['videos']:
                n, cap = v[:2]; couv = 'c-' + n if os.path.exists(f'{ICI}/img/c-{n}.webp') else 'c-' + (v[2] if len(v) > 2 else n.split('-')[0])
                s.vid[video(n)] = f'{RAC}/CONTENT/REELS_INSTAGRAM/{video(n)}'; assert os.path.exists(s.vid[video(n)]), n
                it.append(s.vignette(couv, cap, video(n)))
            o += s.bande('Vidéos', it)
        if c.get('clips'):
            for nom, cap, chemin in c['clips']: s.vid[os.path.basename(chemin)] = f'{RAC}/{chemin}'
            o += s.bande('Essais filmés', [s.vignette(nom, cap, os.path.basename(ch)) for nom, cap, ch in c['clips']])
        if c.get('images'): o += s.bande(c.get('images_titre', 'Planches'), [s.vignette(n, cap) for n, cap in c['images']])
        if c.get('note'): o += f'<p class="note">{md(c["note"])}</p>'
        if c.get('regle'): o += f'<p class="regle"><b>À garder</b> {md(c["regle"])}</p>'
        if c.get('dossier'): o += '<p class="links">' + ' '.join(f'<a href="{GH}{E(d)}" target="_blank" rel="noopener">{E(d)}</a>' for d in c['dossier']) + '</p>'
        return o + '</article>'
    def bloc(s, b):
        o = f'<section id="{b["id"]}"><h2>{md(b["titre"])}</h2>' + (f'<p class="sec-lead">{md(b["intro"])}</p>' if b.get('intro') else '')
        t = b['t']
        if t == 'cartes': o += ''.join(s.carte(c) for c in b['cartes'])
        if t == 'etapes':
            o += '<div class="two"><ol class="steps">' + ''.join(f'<li><b>{md(a)}</b><span>{md(x)}</span></li>' for a, x in b['etapes']) + '</ol>'
            o += f'<div class="card"><h3>{E(b["ctitre"])}</h3><ul class="checks">' + ''.join(f'<li>{md(x)}</li>' for x in b['controle']) + '</ul></div></div>'
        if t == 'table':
            o += '<div class="tw"><table class="stack"><thead><tr>' + ''.join(f'<th>{E(x)}</th>' for x in b['tetes']) + '</tr></thead><tbody>'
            for i, l in enumerate(b['lignes']):
                o += ('<tr class="win">' if i in b.get('gagne', ()) else '<tr>') + ''.join((f'<th scope="row">{md(x)}</th>' if j == 0 else f'<td data-l="{E(b["tetes"][j])}">{md(x)}</td>') for j, x in enumerate(l)) + '</tr>'
            o += '</tbody></table></div>'
        if t == 'cles': o += '<ul class="finds">' + ''.join(f'<li><b>{md(a)}</b>{md(x)}</li>' for a, x in b['items']) + '</ul>'
        if t == 'copier':
            o += '<div class="two">' + ''.join(f'<div class="card"><h3>{E(a)}</h3><pre>{BRUT(x)}</pre><button class="copy" type="button">Copier</button></div>' for a, x in b['items']) + '</div>'
        return o + '</section>'
    def html(s):
        P = s.P; corps = ''.join(s.bloc(b) for b in P['blocs'])
        nav = ''.join(f'<a href="#{b["id"]}">{E(b["nav"])}</a>' for b in P['blocs'])
        return f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{E(P["nom"])}</title><meta name="claude:search" content="{E(P["recherche"])}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body><div class="wrap">
<p class="eyebrow">Reflex IA · Playbook</p><h1>{P["h1"]}</h1><p class="lead">{md(P["lead"])}</p>
<nav aria-label="Sections">{nav}<a class="sl" href="@S@" target="_blank" rel="noopener">Voir les slides</a></nav>
<ul class="totals">{''.join(f'<li><b>{E(a)}</b><span>{E(x)}</span></li>' for a, x in P["totaux"])}</ul>
{corps}
<p class="foot">{md(P["pied"])}</p></div>
<dialog id="vue"><div id="vue-c"></div><p id="vue-l"></p><button class="close" type="button">Fermer</button></dialog>
<script>{{const v=document.getElementById('vue'),c=document.getElementById('vue-c'),l=document.getElementById('vue-l');
document.addEventListener('click',e=>{{const b=e.target.closest('.thumb');if(b){{c.replaceChildren();const m=document.createElement(b.dataset.video?'video':'img');
if(b.dataset.video){{m.controls=true;m.playsInline=true;m.autoplay=true;m.poster=b.querySelector('img').src;m.src=b.dataset.video}}else{{m.src=b.querySelector('img').dataset.i?b.querySelector('img').src:b.dataset.src;m.alt=b.dataset.cap}}
c.append(m);c.className=b.dataset.video?'film':'';l.textContent=b.dataset.cap;v.showModal()}}
if(e.target.closest('.close')||e.target===v)v.close();
const k=e.target.closest('.copy');if(k)navigator.clipboard.writeText(k.previousElementSibling.textContent).then(()=>{{k.textContent='Copié';setTimeout(()=>k.textContent='Copier',1600)}},()=>{{k.textContent='Sélectionne le texte'}})}});
v.addEventListener('close',()=>c.replaceChildren())}}</script></body></html>'''
# ---------- deck
def b64(nom): return 'data:image/webp;base64,' + base64.b64encode(open(f'{ICI}/img/{nom}.webp', 'rb').read()).decode()
def deck(P):
    o = ''
    for i, s in enumerate(P['slides']):
        c = s.get('c', 'light'); o += f'<section class="slide {c}{" active" if i == 0 else ""}"><p class="eyebrow">{E(s["sur"])}</p><{"h1" if i == 0 else "h2"} class="display">{E(s["h"])}</{"h1" if i == 0 else "h2"}>'
        if s.get('mono'): o += f'<div class="io-card"><div class="mono-body mono">{E(s["mono"])}</div></div>'
        if s.get('vo'): o += f'<p class="vo ink-soft">{md(s["vo"])}</p>'
        if s.get('stats'): o += '<div class="stat-grid">' + ''.join(f'<div class="stat-card"><div class="stat-value">{E(a)}</div><div>{E(x)}</div></div>' for a, x in s['stats']) + '</div>'
        if s.get('cases'): o += '<div class="case-steps">' + ''.join(f'<div class="case-step"><div class="case-num">{j+1}</div><div class="case-title">{md(a)}</div><div class="case-desc">{md(x)}</div></div>' for j, (a, x) in enumerate(s['cases'])) + '</div>'
        if s.get('grille'): o += '<div class="grid-2">' + ''.join(f'<div class="io-card"><h3>{E(a)}</h3><p>{md(x)}</p></div>' for a, x in s['grille']) + '</div>'
        if s.get('liste'): o += '<ul class="checklist">' + ''.join(f'<li><svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 12.5l5 5L20 6.5"/></svg><span>{md(x)}</span></li>' for x in s['liste']) + '</ul>'
        if s.get('images'): o += '<div class="visuels">' + ''.join(f'<img src="{b64(n)}" alt="{E(a)}">' for n, a in s['images']) + '</div>'
        if s.get('terme'): o += f'<div class="terme"><div class="terme-label">terme à retenir</div><div class="terme-mot">{E(s["terme"][0])}</div><div class="terme-def">{md(s["terme"][1])}</div></div>'
        if s.get('loop'): o += f'<p class="loop">{E(s["loop"])}</p>'
        o += '</section>'
    return f'''<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(P["nom"])} · slides</title>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>{DCSS}</style></head><body><div class="deck">{o}</div><div class="rail" id="rail"></div><div class="counter" id="counter"></div><div class="nav-buttons"><button class="nav-btn" id="prev">← préc.</button><button class="nav-btn" id="next">suiv. →</button></div><script>{DJS}</script></body></html>'''
# ---------- markdown
def markdown(P):
    cel = lambda x: str(x).replace('|', '\\|').replace('\n', ' ')
    o = [f'# Playbook : {P["nom"]}', '', f'> Fabriqué par `PLAYBOOK/_atelier/generer.py` depuis `_atelier/contenu/{P["dossier"]}.py`. Pour corriger : modifier ce fichier, puis relancer.', '', P['lead'], '', 'Version à regarder : `index.html` (galerie) · version à raconter : `SLIDES.html` · historique : `SESSION_LOG.md`.', '']
    for b in P['blocs']:
        o += [f'## {b["titre"]}', '']
        if b.get('intro'): o += [b['intro'], '']
        if b['t'] == 'cartes':
            for c in b['cartes']:
                o += [f'### {c["titre"]}', '']
                if c.get('src'): o += [c['src'], '']
                if c.get('videos'): o += ['Vidéos : ' + ' · '.join(f'[{v[1]}](../../CONTENT/REELS_INSTAGRAM/{video(v[0])})' for v in c['videos']), '']
                if c.get('clips'): o += ['Essais : ' + ' · '.join(f'[{a}](../../{ch})' for _, a, ch in c['clips']), '']
                if c.get('images'): o += [f'{c.get("images_titre", "Planches")} : ' + ' · '.join(f'[{a}](../_atelier/img/{n}.webp)' for n, a in c['images']), '']
                if c.get('note'): o += [c['note'], '']
                if c.get('regle'): o += ['**À garder :** ' + c['regle'], '']
                if c.get('dossier'): o += ['Dossiers : ' + ', '.join(f'`{d}`' for d in c['dossier']), '']
        if b['t'] == 'etapes': o += [f'{i}. **{a}** : {x}' for i, (a, x) in enumerate(b['etapes'], 1)] + ['', f'**{b["ctitre"]}**', ''] + [f'- [ ] {x}' for x in b['controle']] + ['']
        if b['t'] == 'table': o += ['| ' + ' | '.join(b['tetes']) + ' |', '|' + '---|' * len(b['tetes'])] + ['| ' + ' | '.join(cel(x) for x in l) + ' |' for l in b['lignes']] + ['']
        if b['t'] == 'cles': o += [f'- **{a}** : {x}' for a, x in b['items']] + ['']
        if b['t'] == 'copier':
            for a, x in b['items']: o += [f'**{a}**', '', '```text', x, '```', '']
    return '\n'.join(o + ['---', P['pied'], ''])
def journal(P):
    J = P['journal']
    o = [f'# Journal : {P["nom"]}', '', '## Travail fait', '', '| Quand | Fait | Verdict |', '|---|---|---|'] + [f'| {a} | {b} | {c} |' for a, b, c in J['fait']]
    for t, k in (('Erreurs et corrections', 'erreurs'), ('Décisions', 'decisions'), ('Ce qu’on a appris', 'appris')): o += ['', f'## {t}', ''] + [f'- {x}' for x in J[k]]
    return '\n'.join(o + ['', '## Coût et temps', '', J['cout'], '', '## Point d’arrêt', '', J['arret'], '', '## Suite', ''] + [f'- {x}' for x in J['suite']] + [''])
def charger(f):
    sp = importlib.util.spec_from_file_location('c', f); m = importlib.util.module_from_spec(sp); sys.dont_write_bytecode = True; sp.loader.exec_module(m); return m.P
for f in sorted(glob.glob(ICI + '/contenu/2*' + os.environ.get('SEUL', '') + '*.py')):
    P = charger(f); P['dossier'] = os.path.basename(f)[:-3]; D = f'{PB}/{P["dossier"]}'; os.makedirs(D, exist_ok=True)
    pg = Page(P); h = pg.html()
    def rel(m): return os.path.relpath(pg.vid[m[1]], D)
    open(D + '/index.html', 'w').write(re.sub(r'@V@([^"]+)', rel, h.replace('@S@', 'SLIDES.html').replace('@I@', '../_atelier/img/')))
    open(D + '/SLIDES.html', 'w').write(deck(P)); open(D + '/PLAYBOOK.md', 'w').write(markdown(P)); open(D + '/SESSION_LOG.md', 'w').write(journal(P))
    if SORTIE:   # version en ligne : images regroupées dans i1.js, i2.js… (peu de fichiers à envoyer)
        A = f'{SORTIE}/{P["dossier"]}'; shutil.rmtree(A, ignore_errors=True); os.makedirs(A + '/v')
        lots, t = [{}], 0
        for n in sorted(pg.img):
            d = b64(n)
            if t + len(d) > 5e6: lots.append({}); t = 0
            lots[-1][n] = d; t += len(d)
        for i, l in enumerate(lots, 1): open(f'{A}/i{i}.js', 'w').write('for(const[k,v]of Object.entries(' + json.dumps(l) + '))document.querySelectorAll(`img[data-i="${k}"]`).forEach(e=>e.src=v)')
        x = re.sub(r'src="@I@([^"]+)\.webp"', r'data-i="\1"', re.sub(r' data-src="@I@[^"]+"', ' data-image', h)).replace('@S@', 'slides.html').replace('@V@', 'v/')
        open(A + '/index.html', 'w').write(x.replace('</body>', ''.join(f'<script src="i{i}.js" async></script>' for i in range(1, len(lots) + 1)) + '</body>'))
        shutil.copy(D + '/SLIDES.html', A + '/slides.html')
        for n in pg.vid: shutil.copy(f'{os.environ["VIDEOS"]}/{n.replace("reel-instagram-reflexia-", "")}', f'{A}/v/{n.replace("reel-instagram-reflexia-", "")}')
        i = A + '/index.html'; s = open(i).read().replace('v/reel-instagram-reflexia-', 'v/'); open(i, 'w').write(s)
    print(P['dossier'], len(P['slides']), 'slides', len(pg.img), 'images', len(pg.vid), 'vidéos')
