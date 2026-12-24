"""Reprise d'une phrase seule (prise courte Sadachbia + coupe de la consigne + vérification par transcription).
Usage : python3 -I regen.py <work> <id> "<indice de prononciation>" [n_essais]   (clé : GOOGLE_API_KEY, jamais affichée)"""
import base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.request, wave, time
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.abspath(sys.argv[1]); SID = sys.argv[2]; HINT = sys.argv[3] if len(sys.argv) > 3 else ''; N = int(sys.argv[4]) if len(sys.argv) > 4 else 2
CFG = json.load(open(HERE + '/story.json', encoding='utf-8')); KEY = os.environ['GOOGLE_API_KEY']
sent = [s for sc in CFG['scenes'] for s in sc['sentences'] if s['id'] == SID][0]
B = 'https://generativelanguage.googleapis.com/v1beta/models/'; LOG = HERE + '/audio/appels.log'
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r"[^\w\s']", ' ', unicodedata.normalize('NFKC', s).lower())).strip()
def post(model, body):
    q = urllib.request.Request(B + model + ':generateContent', data=json.dumps(body).encode(), headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'})
    d = json.load(urllib.request.urlopen(q, timeout=180)); open(LOG, 'a').write('%s %s regen-%s\n' % (time.strftime('%H:%M:%S'), model, SID)); return d
def asr(f):
    body = {'contents': [{'parts': [{'text': "Transcris exactement, en français, ce qui est dit dans cet audio. Réponds uniquement par la transcription."}, {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(open(f, 'rb').read()).decode()}}]}]}
    return post(CFG['asr_model'], body)['candidates'][0]['content']['parts'][0]['text'].strip()
def dur(p): w = wave.open(p); return w.getnframes() / w.getframerate()
def sil(p, n='-35dB', d='0.25'):
    e = subprocess.run(['ffmpeg', '-i', p, '-af', 'silencedetect=n=%s:d=%s' % (n, d), '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
best = None
for k in range(N):
    ORIG = HERE + '/audio/voice-raw/regen-%s-%d.wav' % (SID, k)
    if not os.path.exists(ORIG):
        style = "Dis ce texte comme une créatrice de contenu enthousiaste qui partage une super astuce : très enjouée, dynamique, souriante, rythme vif et net. " + HINT + " Texte à dire : "
        body = {'contents': [{'parts': [{'text': style + sent['voice']}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
        d = post(CFG['model'], body); part = d['candidates'][0]['content']['parts'][0]['inlineData']
        with wave.open(ORIG, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(base64.b64decode(part['data']))
    tot = dur(ORIG); S = sil(ORIG); cands = [b for a, b in S if b < tot - .6]; st = cands[-1] if cands else 0.0
    f = W + '/trim/%s.try%d.wav' % (SID, k)
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % max(0, st - .05), '-i', ORIG, '-af',
      'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse', '-ar', '24000', '-ac', '1', f], check=True)
    h = asr(f); sim = difflib.SequenceMatcher(None, norm(h), norm(sent['voice'])).ratio(); print('essai %d : %.2f s  sim %.2f | %s' % (k, dur(f), sim, h), flush=True)
    if best is None or sim > best[0]: best = (sim, f, h)
    if sim >= .97: break
subprocess.run(['cp', best[1], W + '/trim/%s.wav' % SID], check=True)
R = json.load(open(HERE + '/audio/voice-report.json'))
for r in R:
    if r['id'] == SID: r.update(entendu=best[2], similarite=round(best[0], 2), parole_s=round(dur(W + '/trim/%s.wav' % SID), 2), ok_texte=best[0] >= .8, prise='regen')
json.dump(R, open(HERE + '/audio/voice-report.json', 'w'), ensure_ascii=False, indent=1); print('retenu', SID, round(best[0], 2), round(dur(W + '/trim/%s.wav' % SID), 2), 's')
