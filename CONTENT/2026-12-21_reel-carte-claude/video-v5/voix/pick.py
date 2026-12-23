"""n°27 : remplace dans <work>/trim les phrases choisies par une prise séparée (tts-new.py), coupe la salve parasite de fin de synthèse
(bloc bref et fort après un silence), puis met à jour audio/voice-report.json. Usage : python3 -I pick.py <work> s0=13 s2=21"""
import json, os, sys, wave, struct, math, shutil
HERE = os.path.dirname(os.path.abspath(__file__)); W = sys.argv[1]
rep = json.load(open(os.path.join(HERE, 'audio', 'voice-report.json'), encoding='utf-8'))
for a in sys.argv[2:]:
    sid, n = a.split('='); src = os.path.join(W, 'takes', '%s-%s.wav' % (sid, n)); dst = os.path.join(W, 'trim', sid + '.wav')
    w = wave.open(src); sr = w.getframerate(); N = w.getnframes(); x = struct.unpack('<%dh' % N, w.readframes(N)); w.close()
    win = int(.02 * sr); db = [20 * math.log10(math.sqrt(sum(v * v for v in x[i:i + win]) / win) / 32768 + 1e-9) for i in range(0, N - win, win)]
    cut = N
    for e in range(len(db) - 15, len(db)):
        if db[e - 1] < -38 and db[e] > -15 and (len(db) - e) * .02 <= .3: cut = e * win; break
    out = wave.open(dst, 'wb'); out.setnchannels(1); out.setsampwidth(2); out.setframerate(sr); out.writeframes(struct.pack('<%dh' % cut, *x[:cut])); out.close()
    js = json.load(open(src[:-4] + '.json', encoding='utf-8'))
    r = next(r for r in rep if r['id'] == sid); r.update({'entendu': js['entendu'], 'similarite': js['similarite'], 'parole_s': round(cut / sr, 2), 'prise': 'séparée ' + js['prise']})
    print(sid, 'prise', n, '%.2f s -> %.2f s (salve retirée : %.2f s)' % (N / sr, cut / sr, (N - cut) / sr))
json.dump(rep, open(os.path.join(HERE, 'audio', 'voice-report.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
