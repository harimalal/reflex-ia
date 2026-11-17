#!/usr/bin/env python3
"""Slide 2 : le prompt à copier-coller dans Claude Code + appel à commenter « SYSTÈME IA ». Rendu : node render.cjs slide-2-prompt.html <png>."""
import base64, pathlib
here = pathlib.Path(__file__).parent
claude = "data:image/png;base64," + base64.b64encode((here / ".." / "post-ia" / "logos" / "claude.png").read_bytes()).decode()
NAVY, GREY = "#0B1433", "#5B6285"
def sec(name, col): return f'<b style="color:{col}">{name}</b>'
PROMPT = f'''<p><em>›</em> Tu es mon chef d’orchestre. Mets en place mon système IA de freelance, du devis au paiement.</p>
<p>{sec("OUTILS", "#8DB8FF")} Connecte Gmail, Google Agenda, Notion et Qonto (lecture seule, sauf brouillons Gmail). Dis-moi comment connecter chacun.</p>
<p>{sec("HARNAIS", "#FFD93B")} Crée un CLAUDE.md : ma voix, mes tarifs (TJM, acompte, délais), mes modèles de devis et de relance. Règle : rien ne part sans ma validation.</p>
<p>{sec("AGENTS", "#5EE6A0")} Crée 3 sous-agents, un SKILL.md chacun :<br>
1. Demandes : lit mes mails clients, prépare le devis en brouillon Gmail.<br>
2. Paiements : compare Qonto et mes factures Notion, repère les retards.<br>
3. Relances : rédige la relance adaptée, en brouillon Gmail.</p>
<p>{sec("LIVRABLES", "#FFB066")} Devis à valider, relance à valider, suivi des paiements à jour dans Notion.</p>
<p>Avant de commencer, pose-moi les questions qui te manquent.</p>'''
page = f'''<!doctype html><html lang="fr"><meta charset="utf-8"><title>Système IA Freelance — slide 2, le prompt</title><style>
*{{box-sizing:border-box;margin:0}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:Inter,sans-serif;color:{NAVY};background:linear-gradient(160deg,#F1ECFF 0%,#E3E4FF 55%,#EEF2FF 100%)}}
.bg{{position:absolute;border-radius:50%;background:rgba(255,255,255,.35)}}
.badge{{position:absolute;left:50%;transform:translateX(-50%);top:36px;height:48px;padding:0 24px;border-radius:30px;background:#fff;font-weight:900;font-size:26px;display:flex;align-items:center;gap:7px;box-shadow:0 4px 14px rgba(11,20,51,.1)}}.badge i{{width:11px;height:11px;border-radius:50%;background:#FF3B4E}}
h1{{position:absolute;left:60px;top:116px;width:960px;text-align:center;font-weight:900;font-size:84px;line-height:1.1;letter-spacing:-2px;white-space:nowrap;color:#000}}h1 span{{background:#FFD93B;border-radius:22px;padding:0 18px}}
.sub{{position:absolute;left:60px;width:960px;text-align:center;top:340px;font-weight:800;font-size:38px;letter-spacing:-.5px;color:{NAVY}}}
.term{{position:absolute;left:60px;top:424px;width:960px;height:596px;background:{NAVY};border-radius:34px;box-shadow:0 18px 44px rgba(11,20,51,.28);padding:0 40px}}
.bar{{height:70px;display:flex;align-items:center;gap:10px;color:#fff}}.bar .d{{width:14px;height:14px;border-radius:50%}}.bar img{{width:30px;height:30px;margin-left:14px}}.bar b{{font-size:20px;font-weight:800;margin-left:2px}}.bar .cp{{margin-left:auto;font-size:17px;font-weight:700;background:rgba(255,255,255,.14);padding:7px 16px;border-radius:14px}}
.code{{font-family:"JetBrains Mono","DejaVu Sans Mono",monospace;color:#EEF0FB;font-size:21px;line-height:1.46;font-weight:500}}.code p{{margin-bottom:14px}}.code b{{font-weight:800}}.code em{{font-style:normal;color:#8A92B8;margin-right:6px}}
.cta{{position:absolute;left:60px;top:1066px;width:960px;height:220px;border-radius:38px;background:#FFD93B;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 12px 30px rgba(11,20,51,.16)}}
.cta .t{{display:flex;align-items:center;gap:18px;font-weight:900;font-size:58px;letter-spacing:-1.2px}}.cta .s{{font-size:32px;font-weight:700;margin-top:10px}}
</style>
<div class="bg" style="width:420px;height:420px;right:-120px;top:-150px"></div><div class="bg" style="width:300px;height:300px;right:-60px;top:70px"></div>
<div class="badge">REFLEX<i></i>IA</div>
<h1>Collez ce prompt<br>dans <span>Claude Code</span></h1>
<div class="sub">pour mettre en place votre système IA</div>
<div class="term"><div class="bar"><i class="d" style="background:#FF5F57"></i><i class="d" style="background:#FEBC2E"></i><i class="d" style="background:#28C840"></i><img src="{claude}"><b>Claude Code</b><span class="cp">Copier</span></div><div class="code">{PROMPT}</div></div>
<div class="cta"><div class="t"><svg width="64" height="64" viewBox="0 0 64 64"><path d="M8 10h48a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H30L16 58V46H8a4 4 0 0 1-4-4V14a4 4 0 0 1 4-4z" fill="{NAVY}"/><circle cx="20" cy="28" r="3.6" fill="#FFD93B"/><circle cx="32" cy="28" r="3.6" fill="#FFD93B"/><circle cx="44" cy="28" r="3.6" fill="#FFD93B"/></svg>Commentez « SYSTÈME IA »</div><div class="s">pour recevoir le tuto détaillé</div></div>
<script>const c=document.querySelector('.code'),t=document.querySelector('.term');let f=21;while(c.getBoundingClientRect().bottom>t.getBoundingClientRect().bottom-34&&f>14){{f-=.5;c.style.fontSize=f+'px'}}document.title+=' f='+f</script></html>'''
(here / "slide-2-prompt.html").write_text(page, encoding="utf-8")
print("ok")
