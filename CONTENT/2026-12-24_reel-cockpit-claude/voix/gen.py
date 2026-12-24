"""n°33 v2 : UNE prise Sadachbia (consigne de ton en tête, coupée ensuite), découpe aux silences, vérification de chaque phrase
par transcription. Clé : GOOGLE_API_KEY (jamais affichée).
Usage : python3 -I gen.py <work> [--bounds s1:a-b,...]   -> <work>/trim/<id>.wav + audio/voice-report.json
La prise brute est en cache (audio/voice-raw/prise.wav) : relancer ne refait PAS l'appel de synthèse."""
import base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.request, wave, time
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.abspath(sys.argv[1]); os.makedirs(W + '/trim', exist_ok=True)
CFG = json.load(open(HERE + '/story.json', encoding='utf-8')); KEY = os.environ['GOOGLE_API_KEY']
SENTS = [s for sc in CFG['scenes'] for s in sc['sentences']]
RAW = HERE + '/audio/voice-raw/prise.wav'; ORIG = RAW + '.orig.wav'
B = 'https://generativelanguage.googleapis.com/v1beta/models/'
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r"[^\w\s']", ' ', unicodedata.normalize('NFKC', s).lower())).strip()
LOG = HERE + '/audio/appels.log'
def post(model, body):
    for a in range(5):
        try:
            q = urllib.request.Request(B + model + ':generateContent', data=json.dumps(body).encode(), headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'})
            d = json.load(urllib.request.urlopen(q, timeout=180)); open(LOG, 'a').write('%s %s\n' % (time.strftime('%H:%M:%S'), model)); return d
        except urllib.error.HTTPError as e:
            if e.code == 429 and a < 4: time.sleep(20 * (a + 1)); continue
            sys.exit('API %d %s' % (e.code, e.read()[:300]))
def asr(f):
    body = {'contents': [{'parts': [{'text': "Transcris exactement, en français, ce qui est dit dans cet audio. Écris tous les nombres en toutes lettres. Réponds uniquement par la transcription."},
            {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(open(f, 'rb').read()).decode()}}]}]}
    return post(CFG['asr_model'], body)['candidates'][0]['content']['parts'][0]['text'].strip()
def dur(p): w = wave.open(p); return w.getnframes() / w.getframerate()
def sil(p, n='-38dB', d='0.12'):
    e = subprocess.run(['ffmpeg', '-i', p, '-af', 'silencedetect=n=%s:d=%s' % (n, d), '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
if not os.path.exists(RAW):
    full = '\n\n'.join(s['voice'] for s in SENTS)
    body = {'contents': [{'parts': [{'text': CFG['style'] + full}]}], 'generationConfig': {'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
    d = post(CFG['model'], body); part = d['candidates'][0]['content']['parts'][0]['inlineData']
    with wave.open(ORIG, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(base64.b64decode(part['data']))
    # consigne lue à voix haute : on cherche la coupe après laquelle la prise commence par la 1re phrase
    cut = None
    for k, (a, b) in enumerate([c for c in sil(ORIG, '-35dB', '0.25') if 2.0 < c[0] < 22]):
        seg = W + '/style-%d.wav' % k
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % b, '-t', '2.6', '-i', ORIG, seg], check=True)
        h = asr(seg); print('coupe %.2f : %s' % (b, h[:60]), flush=True)
        if difflib.SequenceMatcher(None, norm(h)[:14], norm(SENTS[0]['voice'])[:14]).ratio() >= .7: cut = b; break
    if cut is None: sys.exit('coupe de la consigne introuvable (prise gardée en .orig.wav)')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % max(0, cut - .05), '-i', ORIG, RAW], check=True)
tot = dur(RAW); S = [c for c in sil(RAW) if c[0] > .2 and c[1] < tot - .1]
print('prise %.2f s, %d silences' % (tot, len(S)))
for a, b in S: print('  silence %.2f-%.2f (%.2f)' % (a, b, b - a))
# frontières : forcées (--bounds) sinon les N-1 silences les plus longs, dans l'ordre
FB = {}
if '--bounds' in sys.argv:
    for x in sys.argv[sys.argv.index('--bounds') + 1].split(','):
        k, v = x.split(':'); a, b = v.split('-'); FB[k] = (float(a), float(b))
if FB: seg = [FB[s['id']] for s in SENTS]
else:
    longest = sorted(sorted(S, key=lambda c: c[1] - c[0], reverse=True)[:len(SENTS) - 1])
    edges = [0.0] + [x for c in longest for x in c] + [tot]; seg = [(edges[2 * i], edges[2 * i + 1]) for i in range(len(SENTS))]
rep = []
for s, (a, b) in zip(SENTS, seg):
    f = '%s/trim/%s.wav' % (W, s['id'])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % a, '-to', '%.3f' % b, '-i', RAW, '-af',
        'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse',
        '-ar', '24000', '-ac', '1', f], check=True)
    h = asr(f); sim = difflib.SequenceMatcher(None, norm(h), norm(s['voice'])).ratio()
    rep.append({'id': s['id'], 'attendu': s['voice'], 'entendu': h, 'similarite': round(sim, 2), 'parole_s': round(dur(f), 2), 'ok_texte': sim >= .8, 'prise': '%.2f-%.2f' % (a, b)})
    print('%-4s %.2f-%.2f %.2f s  %.2f | %s' % (s['id'], a, b, dur(f), sim, h), flush=True)
json.dump(rep, open(HERE + '/audio/voice-report.json', 'w'), ensure_ascii=False, indent=1)
