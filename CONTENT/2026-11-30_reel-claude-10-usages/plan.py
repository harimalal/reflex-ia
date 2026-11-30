"""
Plan de montage piloté par la voix : à partir de story.json et des durées mesurées (audio/voice-report.json),
calcule l'instant de début/fin de chaque scène, de chaque phrase et de chaque mot de la légende.
Sorties : timeline.json (outils) et timeline.js (chargé par story.html).
Usage : python3 -I plan.py [dossier_de_travail]     (ex. /tmp/w24, celui de tts.py)

v3 (30/11/2026, voix qui se chevauchait chez Hari) :
- avec le dossier de travail, chaque trim/<id>.wav est mesuré : si sa durée diffère du rapport (rapport périmé, synthèse
  interrompue), le script S'ARRÊTE au lieu de monter des phrases qui se recouvrent ;
- les mots sont calés sur les PAUSES réellement entendues (ffmpeg silencedetect) : chaque ponctuation (, ; : . ! ?) est
  accrochée à la pause la plus proche, puis les mots d'un groupe sont répartis selon leurs syllabes.
  Sans dossier de travail : ancienne estimation (proportionnelle aux lettres).
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = sys.argv[1] if len(sys.argv) > 1 else None
S = json.load(open(os.path.join(HERE, 'story.json'), encoding='utf-8'))
dur = {r['id']: r['parole_s'] for r in json.load(open(os.path.join(HERE, 'audio', 'voice-report.json'), encoding='utf-8'))}

def wav_dur(p):
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout
    return float(out.strip())

def pauses(p, d):
    err = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'silencedetect=noise=-36dB:d=0.08', '-f', 'null', '-'], capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]; en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
    return [(a, b) for a, b in zip(st, en) if a > .15 and b < d - .08]

def syl(w):
    w = re.sub(r"[^a-zàâäéèêëîïôöùûüÿœæ0-9]", '', w.lower())
    if re.fullmatch(r'\d+', w): return 2 * len(w)
    n = len(re.findall(r'[aeiouyàâäéèêëîïôöùûüÿœæ]+', w))
    if n > 1 and w.endswith(('e', 'es', 'ent')) and not w.endswith(('ée', 'ées')): n -= 1
    return max(1, n)

if WORK:
    bad = []
    for sc in S['scenes']:
        for s in sc['sentences']:
            real = wav_dur(os.path.join(WORK, 'trim', s['id'] + '.wav'))
            if abs(real - dur[s['id']]) > .06: bad.append('%s : rapport %.2f s, fichier %.2f s' % (s['id'], dur[s['id']], real))
    if bad:
        sys.exit('RAPPORT DE VOIX PÉRIMÉ (relancer tts.py jusqu\'au bout) :\n  ' + '\n  '.join(bad))

def timed_words(s, t, d):
    words = s['cap'].split()
    PUN = re.compile(r'[,;:.!?»]$')
    if not WORK:
        wts = [len(w) + (3 if PUN.search(w) else 0) for w in words]; tot = float(sum(wts)); a, b = t + .05, t + d - .02; acc, ws = 0.0, []
        for w, wt in zip(words, wts):
            ws.append({'w': w, 't0': round(a + (b - a) * acc / tot, 3), 't1': round(a + (b - a) * (acc + wt) / tot, 3)}); acc += wt
        return ws
    wav = os.path.join(WORK, 'trim', s['id'] + '.wav'); P = pauses(wav, d)
    sy = [syl(w) for w in words]; tot = float(sum(sy))
    # frontières de groupes : après chaque mot ponctué (sauf le dernier)
    bounds = [i for i, w in enumerate(words[:-1]) if PUN.search(w) or (i + 1 < len(words) and words[i + 1] in ('?', '!', ':', ';', '»'))]
    anchors = []   # (indice du dernier mot du groupe, fin de ce mot, début du mot suivant)
    used = -1
    for i in bounds:
        exp = d * sum(sy[:i + 1]) / tot
        best = None
        for k, (a, b) in enumerate(P):
            if k <= used: continue
            if abs((a + b) / 2 - exp) < .8 and (best is None or abs((a + b) / 2 - exp) < abs((P[best][0] + P[best][1]) / 2 - exp)): best = k
        if best is not None: anchors.append((i, P[best][0], P[best][1])); used = best
    # segments [début, fin] de chaque groupe, puis répartition par syllabes
    segs, prev_i, prev_t = [], -1, .02
    for i, a, b in anchors: segs.append((prev_i + 1, i, prev_t, a)); prev_i, prev_t = i, b
    segs.append((prev_i + 1, len(words) - 1, prev_t, d - .02))
    ws = []
    for i0, i1, a, b in segs:
        tt = float(sum(sy[i0:i1 + 1])); acc = 0.0
        for j in range(i0, i1 + 1):
            ws.append({'w': words[j], 't0': round(t + a + (b - a) * acc / tt, 3), 't1': round(t + a + (b - a) * (acc + sy[j]) / tt, 3)}); acc += sy[j]
    return ws

cursor, scenes = 0.0, []
for sc in S['scenes']:
    start = cursor
    t = start + S['lead']
    sents = []
    for k, s in enumerate(sc['sentences']):
        d = dur[s['id']]
        sents.append({'id': s['id'], 'voice': s['voice'], 'cap': s['cap'], 'start': round(t, 3), 'end': round(t + d, 3), 'words': timed_words(s, t, d)})
        t = t + max(d, s.get('hold', 0)) + (S['gap_sentence'] if k < len(sc['sentences']) - 1 else 0)   # hold = durée mini de la phrase à l'image
    end = max(t + S['tail'], start + sc.get('min', 0))
    scenes.append({'id': sc['id'], 'bg': sc['bg'], 'caption': sc['caption'], 'start': round(start, 3), 'end': round(end, 3), 'sent': sents})
    cursor = end

TL = {'total': round(cursor + 0.0, 2), 'scenes': scenes}
json.dump(TL, open(os.path.join(HERE, 'timeline.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(HERE, 'timeline.js'), 'w', encoding='utf-8').write('window.TIMELINE=' + json.dumps(TL, ensure_ascii=False) + ';\n')
print('durée totale : %.1f s (%d scènes, %d phrases)%s' % (TL['total'], len(scenes), sum(len(s['sent']) for s in scenes), ' · mots calés sur les pauses' if WORK else ' · mots estimés'))
for s in scenes:
    print('  %-12s %5.1f → %5.1f  (%4.1f s)  phrases : %s' % (s['id'], s['start'], s['end'], s['end'] - s['start'], ' '.join('%s@%.1f' % (x['id'], x['start']) for x in s['sent'])))
