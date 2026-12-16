"""Minutage ESTIMÉ (pas de voix) : 2,6 mots/s ; sortie timeline-v4.js au format de timeline.js."""
import json, re, sys
RATE = float(sys.argv[1]) if len(sys.argv) > 1 else 2.6
S = json.load(open('story-v4.json', encoding='utf-8'))
t = 0.0; scenes = []; rows = []
for sc in S['scenes']:
    st = t
    if not sc['sentences']: t += sc.get('min', 0)
    sents = []
    for k, s in enumerate(sc['sentences']):
        nv = len(s['voice'].split()); d = nv / RATE + .15 * len(re.findall(r'…', s['voice']))
        a = t + S['lead'] if k == 0 else t; b = a + d
        caps = s['cap'].split(); wts = [len(w) + 2 for w in caps]; tot = sum(wts); acc = 0; ws = []
        for w, wt in zip(caps, wts): ws.append({'w': w, 't0': round(a + d * acc / tot, 3), 't1': round(a + d * (acc + wt) / tot, 3)}); acc += wt
        sents.append({'id': s['id'], 'voice': s['voice'], 'cap': s['cap'], 'start': round(a, 3), 'end': round(b, 3), 'words': ws})
        rows.append((s['id'], nv, round(d, 1), round(a, 1)))
        t = b + (S['gap_sentence'] if k < len(sc['sentences']) - 1 else 0)
    if sc['sentences']: t += sc.get('hold_after', 0) + S['gap_scene']
    scenes.append({'id': sc['id'], 'start': round(st, 3), 'end': round(t, 3), 'sent': sents})
total = round(t + S['tail'], 2)
open('timeline-v4.js', 'w').write('window.TIMELINE=' + json.dumps({'total': total, 'scenes': scenes}, ensure_ascii=False) + ';')
for r in rows: print('%-4s %2d mots %4.1f s  début %5.1f s' % r)
print('TOTAL', total, 's ;', sum(r[1] for r in rows), 'mots')
