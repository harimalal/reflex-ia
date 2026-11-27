"""
Voix off du reel : génère chaque segment de voice.json avec la voix Google (Gemini TTS), puis VÉRIFIE
sans l'écouter : transcription inverse par Gemini (ce qui est dit = ce qui est écrit ?) et mesure des
durées contre les fenêtres de la timeline.

Usage :  python3 -I tts.py <dossier_de_travail> [--regen]
  - les audios bruts sont mis en cache dans audio/voice-raw/ (un appel facturé par segment, jamais refait sans --regen)
  - sortie : <dossier_de_travail>/trim/<id>.wav (silences de début/fin retirés) et audio/voice-report.json
Clé : variable d'environnement GOOGLE_API_KEY (jamais écrite dans un fichier ni affichée).
Seul le texte des phrases de la vidéo est envoyé à l'API : aucune donnée personnelle.
"""
import base64, difflib, json, os, re, subprocess, sys, unicodedata, wave

HERE = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(HERE, 'voice.json'), encoding='utf-8'))
RAW = os.path.join(HERE, 'audio', 'voice-raw')
WORK = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else '/tmp/reel-audio'
REGEN = '--regen' in sys.argv
KEY = os.environ.get('GOOGLE_API_KEY')
if not KEY:
    sys.exit('GOOGLE_API_KEY absente')
os.makedirs(RAW, exist_ok=True)
os.makedirs(os.path.join(WORK, 'trim'), exist_ok=True)
os.makedirs(os.path.join(WORK, 'tmp'), exist_ok=True)
BASE = 'https://generativelanguage.googleapis.com/v1beta/models/'


def call(model, body, name):
    req = os.path.join(WORK, 'tmp', name + '.req.json')
    out = os.path.join(WORK, 'tmp', name + '.resp.json')
    json.dump(body, open(req, 'w', encoding='utf-8'))
    subprocess.run(['curl', '-sS', '--max-time', '120', '-X', 'POST', '-H', 'x-goog-api-key: ' + KEY,
                    '-H', 'Content-Type: application/json', '--data', '@' + req, BASE + model + ':generateContent', '-o', out],
                   check=True, capture_output=True)
    d = json.load(open(out, encoding='utf-8'))
    if 'error' in d:
        sys.exit('API : ' + json.dumps(d['error'], ensure_ascii=False)[:300])
    return d


def wav_dur(p):
    w = wave.open(p)
    return w.getnframes() / w.getframerate()


def gen(seg):
    path = os.path.join(RAW, seg['id'] + '.wav')
    if os.path.exists(path) and not REGEN:
        return path, False
    body = {'contents': [{'parts': [{'text': seg['text']}]}],
            'generationConfig': {'responseModalities': ['AUDIO'],
                                 'speechConfig': {'voiceConfig': {'prebuiltVoiceConfig': {'voiceName': CFG['voice']}}}}}
    d = call(CFG['model'], body, 'tts-' + seg['id'])
    open(path, 'wb').write(base64.b64decode(d['candidates'][0]['content']['parts'][0]['inlineData']['data']))
    return path, True


def trim(seg, raw):
    out = os.path.join(WORK, 'trim', seg['id'] + '.wav')
    af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', raw, '-af', af, '-ar', '24000', '-ac', '1', out], check=True)
    return out


def norm(s):
    s = unicodedata.normalize('NFKC', s).lower()
    s = re.sub(r"[^\w\s']", ' ', s)
    return re.sub(r'\s+', ' ', s).strip()


def asr(path, seg):
    raw = open(path, 'rb').read()
    prompt = ("Transcris exactement, en français, ce qui est dit dans cet audio. Écris tous les nombres en toutes lettres "
              "(par exemple « vingt-trois »). Réponds uniquement par la transcription.")
    body = {'contents': [{'parts': [{'text': prompt}, {'inlineData': {'mimeType': 'audio/wav', 'data': base64.b64encode(raw).decode()}}]}]}
    d = call(CFG['asr_model'], body, 'asr-' + seg['id'])
    return d['candidates'][0]['content']['parts'][0]['text'].strip()


rows, spent = [], 0
for seg in CFG['segments']:
    raw, fresh = gen(seg)
    spent += fresh
    tr = trim(seg, raw)
    heard = asr(tr, seg)
    sim = difflib.SequenceMatcher(None, norm(seg['text']), norm(heard)).ratio()
    speech = wav_dur(tr)
    window = seg['deadline'] - seg['start']
    tempo = max(1.0, speech / window)
    rows.append({'id': seg['id'], 'hooks': seg['hooks'], 'attendu': seg['text'], 'entendu': heard, 'similarite': round(sim, 2),
                 'parole_s': round(speech, 2), 'fenetre_s': round(window, 2), 'tempo_requis': round(tempo, 2),
                 'ok_tempo': tempo <= CFG['max_tempo'], 'ok_texte': sim >= 0.85})

json.dump(rows, open(os.path.join(HERE, 'audio', 'voice-report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('segments générés cette fois (appels facturés) :', spent, '/', len(rows))
print('%-4s %-5s %5s %6s %6s  %s' % ('id', 'sim', 'parole', 'fenêtre', 'tempo', 'entendu'))
for r in rows:
    flag = ('' if r['ok_tempo'] else ' [TROP LONG]') + ('' if r['ok_texte'] else ' [TEXTE DIFFÉRENT]')
    print('%-4s %-5s %6.2f %6.2f %6.2f  %s%s' % (r['id'], r['similarite'], r['parole_s'], r['fenetre_s'], r['tempo_requis'], r['entendu'], flag))
