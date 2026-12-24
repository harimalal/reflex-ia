"""Reprise de s1 seule (la 1re prise disait « un mois »). Une synthèse + coupe de consigne + vérif. Usage : python3 -I gen-s1.py <work>"""
import base64, difflib, json, os, re, subprocess, sys, unicodedata, urllib.request, wave, time
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.abspath(sys.argv[1])
CFG = json.load(open(HERE + '/story.json', encoding='utf-8')); KEY = os.environ['GOOGLE_API_KEY']
s1 = [s for sc in CFG['scenes'] for s in sc['sentences'] if s['id'] == 's1'][0]
ORIG = HERE + '/audio/voice-raw/prise-v3-s1.orig.wav'; B = 'https://generativelanguage.googleapis.com/v1beta/models/'; LOG = HERE + '/audio/appels.log'
norm = lambda s: re.sub(r'\s+', ' ', re.sub(r"[^\w\s']", ' ', unicodedata.normalize('NFKC', s).lower())).strip()
def post(model, body):
    q = urllib.request.Request(B + model + ':generateContent', data=json.dumps(body).encode(), headers={'x-goog-api-key': KEY, 'Content-Type': 'application/json'})
    d = json.load(urllib.request.urlopen(q, timeout=180)); open(LOG, 'a').write('%s %s v3-s1\n' % (time.strftime('%H:%M:%S'), model)); return d
def asr(f, p="Transcris exactement, en français, ce qui est dit dans cet audio. Réponds uniquement par la transcription."):
    body = {'contents': [{'parts': [{'text': p}, {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(open(f, 'rb').read()).decode()}}]}]}
    return post(CFG['asr_model'], body)['candidates'][0]['content']['parts'][0]['text'].strip()
def dur(p): w = wave.open(p); return w.getnframes() / w.getframerate()
def sil(p, n='-35dB', d='0.25'):
    e = subprocess.run(['ffmpeg', '-i', p, '-af', 'silencedetect=n=%s:d=%s' % (n, d), '-f', 'null', '-'], capture_output=True, text=True).stderr
    return list(zip([float(x) for x in re.findall(r'silence_start: ([\d.]+)', e)], [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e)]))
if not os.path.exists(ORIG):
    style = "Dis ce texte comme une créatrice de contenu enthousiaste qui partage une astuce choc : très enjouée, punchy, rythme rapide et net. Articule bien le mot « mot » (mo) : "
    body = {'contents': [{'parts': [{'text': style + s1['voice']}]}], 'generationConfig': {'responseModalities': ['AUDIO'], 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
    d = post(CFG['model'], body); part = d['candidates'][0]['content']['parts'][0]['inlineData']
    with wave.open(ORIG, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(24000); w.writeframes(base64.b64decode(part['data']))
tot = dur(ORIG); S = sil(ORIG); print('brute %.2f' % tot, S)
# la phrase = dernier tronçon parlé après le plus long silence (la consigne lue est devant)
cands = [b for a, b in S if b < tot - .8]; st = cands[-1] if cands else 0.0
f = W + '/trim/s1.wav'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % max(0, st - .05), '-i', ORIG, '-af',
  'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,afade=t=in:d=0.006,areverse,afade=t=in:d=0.02,areverse', '-ar', '24000', '-ac', '1', f], check=True)
h = asr(f); h2 = asr(f, "La personne dit-elle « un seul mot » ou « un seul mois » ? Réponds MOT ou MOIS, puis la transcription.")
sim = difflib.SequenceMatcher(None, norm(h), norm(s1['voice'])).ratio(); print('s1 %.2f s %.2f | %s | %s' % (dur(f), sim, h, h2))
R = json.load(open(HERE + '/audio/voice-report.json'))
for r in R:
    if r['id'] == 's1': r.update(attendu=s1['voice'], entendu=h, similarite=round(sim, 2), parole_s=round(dur(f), 2), ok_texte=sim >= .8, prise='v3-s1 %.2f-' % st, verif_mot=h2)
json.dump(R, open(HERE + '/audio/voice-report.json', 'w'), ensure_ascii=False, indent=1)
