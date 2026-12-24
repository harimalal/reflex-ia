"""Reprise courte d'UNE phrase (Sadachbia, sans consigne lue), puis contrôle par transcription.
Usage : python3 -I regen.py <work> <id> "<texte>"   -> <work>/trim/<id>.wav (l'ancienne est gardée en .old.wav) ; met à jour audio/voice-report.json
         python3 -I regen.py <work> <id> --asr       -> retranscrit seulement le fichier existant
Clé : GOOGLE_API_KEY (jamais affichée)."""
import base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.request, wave, time
HERE = os.path.dirname(os.path.abspath(__file__)); W, SID = os.path.abspath(sys.argv[1]), sys.argv[2]
CFG = json.load(open(HERE + '/story.json', encoding='utf-8')); KEY = os.environ['GOOGLE_API_KEY']
B = 'https://generativelanguage.googleapis.com/v1beta/models/'; LOG = HERE + '/audio/appels.log'
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r"[^\w\s']", ' ', unicodedata.normalize('NFKC', s).lower())).strip()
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
f = '%s/trim/%s.wav' % (W, SID)
sent = next(s for sc in CFG['scenes'] for s in sc['sentences'] if s['id'] == SID)
if sys.argv[3] != '--asr':
    text = sys.argv[3]
    body = {'contents': [{'parts': [{'text': text}]}], 'generationConfig': {'responseModalities': ['AUDIO'],
            'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
    d = post(CFG['model'], body); part = d['candidates'][0]['content']['parts'][0]['inlineData']
    raw = W + '/regen-%s.wav' % SID
    with wave.open(raw, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(base64.b64decode(part['data']))
    if os.path.exists(f): os.replace(f, f + '.old.wav')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af',
        'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse',
        '-ar', '24000', '-ac', '1', f], check=True)
h = asr(f); sim = difflib.SequenceMatcher(None, norm(h), norm(sent['voice'])).ratio()
print('%s %.2f s  %.2f | %s' % (SID, dur(f), sim, h))
rp = HERE + '/audio/voice-report.json'; rep = json.load(open(rp))
for r in rep:
    if r['id'] == SID: r.update({'attendu': sent['voice'], 'entendu': h, 'similarite': round(sim, 2), 'parole_s': round(dur(f), 2), 'ok_texte': sim >= .8, 'prise': r.get('prise') if sys.argv[3] == '--asr' else 'reprise'})
json.dump(rep, open(rp, 'w'), ensure_ascii=False, indent=1)
