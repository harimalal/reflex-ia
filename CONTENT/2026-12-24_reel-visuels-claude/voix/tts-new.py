"""
n°26 v7 autonomie : régénère UNE phrase nouvelle (s0, s1 ou s14) avec la même voix et la même consigne de style que la prise v4,
puis la coupe (consigne lue à voix haute retirée, choix de la coupe vérifié par transcription), la nettoie et la vérifie.
Les autres phrases restent celles de la prise v4 (audio/voice-raw de v4, découpées par tts.py v4).
Usage : python3 -I tts-new.py <dossier_de_travail> <id>   (écrit une prise <dossier>/takes/<id>-<n>.wav + .json ; choix : pick.py)
Clé : GOOGLE_API_KEY lue dans l'environnement, jamais affichée.
"""
import base64, difflib, json, os, re, subprocess, sys, time, unicodedata, wave

HERE = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(HERE, 'story.json'), encoding='utf-8'))
WORK = os.path.abspath(sys.argv[1]); KEY = os.environ.get('GOOGLE_API_KEY')
if not KEY: sys.exit('GOOGLE_API_KEY absente')
RAW = os.path.join(HERE, 'audio', 'voice-raw'); TMP = os.path.join(WORK, 'tmp')
for d in (RAW, TMP, os.path.join(WORK, 'trim')): os.makedirs(d, exist_ok=True)
BASE = 'https://generativelanguage.googleapis.com/v1beta/models/'
SID = sys.argv[2]
S0 = next(s for sc in CFG['scenes'] for s in sc['sentences'] if s['id'] == SID)
os.makedirs(os.path.join(WORK, 'takes'), exist_ok=True)


def call(model, body, name):
    req = os.path.join(TMP, name + '.req.json'); out = os.path.join(TMP, name + '.resp.json')
    json.dump(body, open(req, 'w', encoding='utf-8'))
    for attempt in range(5):
        r = subprocess.run(['curl', '-sS', '--max-time', '120', '-X', 'POST', '-H', 'x-goog-api-key: ' + KEY, '-H', 'Content-Type: application/json',
                            '--data', '@' + req, BASE + model + ':generateContent', '-o', out], capture_output=True)
        if r.returncode != 0:
            time.sleep(5 * (attempt + 1)); continue
        d = json.load(open(out, encoding='utf-8'))
        if d.get('error', {}).get('code') == 429: time.sleep(20 * (attempt + 1)); continue
        if 'error' in d: sys.exit('API : ' + json.dumps(d['error'], ensure_ascii=False)[:300])
        return d
    sys.exit('appel impossible')


def norm(s):
    s = unicodedata.normalize('NFKC', s).lower(); s = re.sub(r"[^\w\s']", ' ', s); return re.sub(r'\s+', ' ', s).strip()


def asr(path, name):
    p = ("Transcris exactement, en français, ce qui est dit dans cet audio. Écris tous les nombres en toutes lettres. Réponds uniquement par la transcription.")
    body = {'contents': [{'parts': [{'text': p}, {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(open(path, 'rb').read()).decode()}}]}]}
    return call(CFG['asr_model'], body, name)['candidates'][0]['content']['parts'][0]['text'].strip()


tag = str(len(os.listdir(RAW)))
orig = os.path.join(RAW, '%s-v7-%s.orig.wav' % (SID, tag))
body = {'contents': [{'parts': [{'text': CFG['style'] + S0['voice']}]}], 'generationConfig': {'responseModalities': ['AUDIO'],
        'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
d = call(CFG['model'], body, 'tts-%s-%s' % (SID, tag))
part = d['candidates'][0]['content']['parts'][0]['inlineData']; pcm = base64.b64decode(part['data'])
rate = int(re.search(r'rate=(\d+)', part.get('mimeType', '')).group(1)) if 'rate=' in part.get('mimeType', '') else 24000
with wave.open(orig, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(pcm)
# coupe de la consigne : silence après lequel la transcription commence par l'accroche
e0 = subprocess.run(['ffmpeg', '-i', orig, '-af', 'silencedetect=n=-35dB:d=0.25', '-f', 'null', '-'], capture_output=True, text=True).stderr
ss = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', e0)]; se = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', e0)]
cands = [(a, b) for a, b in zip(ss, se) if 2.5 < a < 22.0]
first = norm(S0['voice'])[:12]; cut = None
for k, (a, b) in enumerate(cands):
    seg = os.path.join(TMP, '%s-style-%d.wav' % (SID, k))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % b, '-t', '3.0', '-i', orig, '-ar', '24000', '-ac', '1', seg], check=True)
    h = asr(seg, '%s-style-%d' % (SID, k)); print('coupe candidate %.2f s : %s' % (b, h[:60]), flush=True)
    if norm(h)[:8] and difflib.SequenceMatcher(None, norm(h)[:12], first).ratio() >= .7: cut = b; break
if cut is None: sys.exit('aucune coupe ne fait commencer la prise par l\'accroche')
raw = os.path.join(RAW, '%s-v7-%s.wav' % (SID, tag))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', '%.3f' % max(0, cut - .05), '-i', orig, raw], check=True)
tr = os.path.join(WORK, 'takes', '%s-%s.wav' % (SID, tag))
af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, '-ar', '24000', '-ac', '1', tr], check=True)
w = wave.open(tr); dur = w.getnframes() / w.getframerate(); w.close()
heard = asr(tr, '%s-check-%s' % (SID, tag))
sim = difflib.SequenceMatcher(None, norm(S0['voice']), norm(heard)).ratio()
json.dump({'id': SID, 'attendu': S0['voice'], 'entendu': heard, 'similarite': round(sim, 2), 'parole_s': round(dur, 2), 'ok_texte': sim >= .85, 'prise': os.path.basename(raw)},
          open(tr[:-4] + '.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('%s prise %s : %.2f s · similarité %.2f · entendu : %s' % (SID, tag, dur, sim, heard))
