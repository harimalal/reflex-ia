"""n°33 v3 : UNE prise courte Sadachbia pour les 2 phrases qui changent (s0, s1), consigne de ton coupée ;
s2–s17 recoupées dans la prise v2 (audio/voice-raw/prise.wav) aux frontières du rapport v2, sans nouvel appel.
Clé GOOGLE_API_KEY (jamais affichée). Usage : python3 -I gen-v3.py <work>"""
import base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.request, wave, time
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.abspath(sys.argv[1]); os.makedirs(W + '/trim', exist_ok=True)
CFG = json.load(open(HERE + '/story.json', encoding='utf-8')); KEY = os.environ['GOOGLE_API_KEY']
SENTS = [s for sc in CFG['scenes'] for s in sc['sentences']]; NEW = ['s0', 's1']
RAW = HERE + '/audio/voice-raw/prise-v3.wav'; ORIG = RAW + '.orig.wav'; OLD = HERE + '/audio/voice-raw/prise.wav'
B = 'https://generativelanguage.googleapis.com/v1beta/models/'; LOG = HERE + '/audio/appels.log'
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r"[^\w\s']", ' ', unicodedata.normalize('NFKC', s).lower())).strip()
OLDREP = {r['id']: r for r in json.load(open(HERE + '/audio/voice-report.json'))}
def post(model, body):
    for a in range(5):
        try:
            q = urllib.request.Request(B + model + ':generateContent', data=json.dumps(body).encode(), headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'})
            d = json.load(urllib.request.urlopen(q, timeout=180)); open(LOG, 'a').write('%s %s v3\n' % (time.strftime('%H:%M:%S'), model)); return d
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
FLT = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse'
def cut(src, a, b, f): subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % a, '-to', '%.3f' % b, '-i', src, '-af', FLT, '-ar', '24000', '-ac', '1', f], check=True)
ns = [s for s in SENTS if s['id'] in NEW]
if not os.path.exists(RAW):
    if not os.path.exists(ORIG):
        style = "Dis ce texte comme une créatrice de contenu enthousiaste qui partage une astuce choc : très enjouée, punchy, rythme rapide et net, une courte pause entre les deux phrases : "
        body = {'contents': [{'parts': [{'text': style + '\n\n'.join(s['voice'] for s in ns)}]}], 'generationConfig': {'responseModalities': ['AUDIO'],
                'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
        d = post(CFG['model'], body); part = d['candidates'][0]['content']['parts'][0]['inlineData']
        with wave.open(ORIG, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(base64.b64decode(part['data']))
    print('prise brute %.2f s' % dur(ORIG)); print(sil(ORIG, '-35dB', '0.25'))
    c0 = None
    for k, (a, b) in enumerate([c for c in sil(ORIG, '-35dB', '0.25') if 1.5 < c[0] < 15]):
        seg = W + '/style-%d.wav' % k; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % b, '-t', '2.0', '-i', ORIG, seg], check=True)
        h = asr(seg); print('coupe %.2f : %s' % (b, h[:60]), flush=True)
        if difflib.SequenceMatcher(None, norm(h)[:12], norm(ns[0]['voice'])[:12]).ratio() >= .7: c0 = b; break
    if c0 is None:
        h = asr(ORIG); print('prise entière :', h)
        if difflib.SequenceMatcher(None, norm(h)[:12], norm(ns[0]['voice'])[:12]).ratio() >= .7: c0 = 0.0
        else: sys.exit('coupe de la consigne introuvable')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % max(0, c0 - .05), '-i', ORIG, RAW], check=True)
tot = dur(RAW); S = [c for c in sil(RAW) if c[0] > .2 and c[1] < tot - .1]
print('prise v3 %.2f s, silences %s' % (tot, S))
if '--bounds' in sys.argv:
    v = sys.argv[sys.argv.index('--bounds') + 1].split(','); seg = [tuple(map(float, x.split('-'))) for x in v]
else:
    lg = max(S, key=lambda c: c[1] - c[0]); seg = [(0.0, lg[0]), (lg[1], tot)]
rep = []
for s, (a, b) in zip(ns, seg):
    f = '%s/trim/%s.wav' % (W, s['id']); cut(RAW, a, b, f)
    h = asr(f); sim = difflib.SequenceMatcher(None, norm(h), norm(s['voice'])).ratio()
    rep.append({'id': s['id'], 'attendu': s['voice'], 'entendu': h, 'similarite': round(sim, 2), 'parole_s': round(dur(f), 2), 'ok_texte': sim >= .8, 'prise': 'v3 %.2f-%.2f' % (a, b)})
    print('%-4s %.2f-%.2f %.2f s %.2f | %s' % (s['id'], a, b, dur(f), sim, h), flush=True)
for s in SENTS:
    if s['id'] in NEW: continue
    r = dict(OLDREP[s['id']]); a, b = map(float, r['prise'].split('-')); f = '%s/trim/%s.wav' % (W, s['id']); cut(OLD, a, b, f)
    r['parole_s'] = round(dur(f), 2); rep.append(r)
rep.sort(key=lambda r: [x['id'] for x in SENTS].index(r['id']))
json.dump(rep, open(HERE + '/audio/voice-report.json', 'w'), ensure_ascii=False, indent=1)
print('ok', [(r['id'], r['parole_s']) for r in rep])
