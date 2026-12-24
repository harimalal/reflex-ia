#!/usr/bin/env python3
"""Plans du reel n°35, calés sur la voix (voix/timeline.json). Vraies captures (img/) + 3 plans dessinés (flat)."""
import json, os
H = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(H, 'voix', 'timeline.json'), encoding='utf-8'))
T = {sc['sent'][0]['id']: sc for sc in TL['scenes']}
st = lambda k: round(T[k]['start'], 2); en = lambda k: round(T[k]['end'], 2)
total = round(TL['total'], 2)
shots = [
 dict(id='notes', t0=0, t1=en('s0'), type='flat', flat='notes', src='Dessin : vidéo longue + carnet de notes'),
 dict(id='lien', t0=st('s1'), t1=en('s1'), type='flat', flat='lien', src='Dessin : un lien YouTube collé dans Claude (déclencheur du skill video-playbook, SKILL.md)'),
 dict(id='accueil', t0=st('s2'), t1=en('s2'), type='zoom', img='ea_top.png', z=.035, src='Playbook « L\'entreprise autonome », accueil (worthit/app/playbooks)'),
 dict(id='toc', t0=st('s3'), t1=en('s3'), type='zoom', img='ea_toc.png', z=.04, src='Même playbook, menu « Toutes les pages » ouvert'),
 dict(id='fiche', t0=st('s4'), t1=en('s4'), type='flat', flat='fiche', src='Dessin : vidéo (horodatages jusqu\'à 1:55:14) → playbook de 14 pages et 17 schémas (fichier publié)'),
 dict(id='carte', t0=st('s5'), t1=en('s5'), type='zoom', img='ea_map.png', z=.04, src='Carte interactive de la page d\'accueil'),
 dict(id='table', t0=st('s6'), t1=en('s6'), type='pan', img='c_table4.png', x0=0, x1=0, y0=0, y1=0, z=.05, src='Page « La méthode transposable », tableau des huit éléments par métier'),
 dict(id='schemas', t0=st('s7'), t1=en('s8'), type='swap', imgs=[['c_boucle.png', 0], ['c_prod.png', round((en('s8') - st('s7')) * .36, 2)], ['c_acq.png', round((en('s8') - st('s7')) * .68, 2)]], src='Schémas réels : la boucle (méthode), le pipeline (production par agents), le lead magnet (acquisition)'),
 dict(id='outils', t0=st('s9'), t1=en('s9'), type='swap', imgs=[['hack_seo-geo.png', 0], ['saas_outil.png', round((en('s9') - st('s9')) * .38, 2)], ['hack_saas-rentable.png', round((en('s9') - st('s9')) * .7, 2)]], src='Tableau d\'outils avec prix (SEO et GEO), calculateur (SaaS rentable), encadré hack (SaaS rentable)'),
 dict(id='def', t0=st('s10'), t1=en('s11'), type='zoom', img='ea_def.png', z=.16, ox='22%', oy='18%', src='Infobulle du lexique au survol du mot « agents »'),
 dict(id='pepites', t0=st('s12'), t1=en('s12'), type='pan', img='ea_pepites_tall.png', y0=0, y1=1500, src='Page « Pépites »'),
 dict(id='biblio', t0=st('s13'), t1=en('s13'), type='pan', img='lib_tall.png', y0=0, y1=700, src='Bibliothèque « OpenSource | The Playbooks » (5 playbooks)'),
 dict(id='accueils', t0=st('s14'), t1=en('s14'), type='swap', imgs=[['acc_saas-rentable.png', 0], ['acc_seo-geo.png', .32], ['acc_premiers-clients.png', .64], ['acc_communaute-apify.png', .96]], src='Accueils de 4 autres playbooks'),
 dict(id='cta', t0=st('s15'), t1=total, type='flat', flat='cta', src='Dessin : commentaire « PLAYBOOK » → lien envoyé en message'),
]
for a, b in zip(shots, shots[1:]): a['t1'] = b['t0']
caps = [
 ('s0', 'Tu prends encore des notes ?', 'notes'), ('s1', 'Je colle juste le lien', 'lien'), ('s2', 'Claude me rend ça', 'ça'),
 ('s3', 'Une page par thème', 'thème'), ('s4', '2 h de vidéo = 1 fiche', 'fiche'), ('s5', 'La carte de tout', 'carte'),
 ('s6', 'Transposé à ton métier', 'métier'), ('s7', 'Mais encore.', 'encore.'), ('s8', 'Des schémas partout', 'schémas'),
 ('s9', 'Outils, pièges, hacks', 'hacks'), ('s10', 'Encore mieux.', 'mieux.'), ('s11', 'Survole : la définition', 'définition'),
 ('s12', 'Le geste à faire demain', 'demain'), ('s13', '5 playbooks déjà faits', '5'), ('s14', 'Tu veux la voir ?', 'voir'),
 ('s15', 'Commente PLAYBOOK', 'PLAYBOOK')]
ks = [c[0] for c in caps]
captions = []
for i, (k, txt, hl) in enumerate(caps):
    t1 = st(ks[i + 1]) if i + 1 < len(ks) else total
    captions.append(dict(t0=st(k), t1=t1, text=txt, hl=hl))
json.dump(dict(total=total, xf=.14, shots=shots, captions=captions), open(os.path.join(H, 'shots.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(shots), 'plans', total, 's')
for s in shots: print(' %-9s %5.2f-%5.2f  %.2f s' % (s['id'], s['t0'], s['t1'], s['t1'] - s['t0']))
