"""
Mixage du son du reel : voix Google (segments de voice.json, déjà générés par tts.py) + bruitages + nappe (synth.cjs).
  - chaque segment est calé à son instant (adelay), accéléré au besoin (atempo ≤ max_tempo, hauteur conservée) pour tenir dans sa fenêtre,
    et ramené à un niveau moyen commun ;
  - la nappe et les bruitages baissent sous la voix (sidechain) ;
  - normalisation EBU R128 à -14 LUFS, crête vraie ≤ -1,5 dBTP (deux passes) ;
  - la vidéo n'est PAS ré-encodée (copie) : seul le son est ajouté.
Usage : python3 -I mix.py <dossier_de_travail> <A|B> <video_muette.mp4> <sortie.mp4>
"""
import json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
WORK, HOOK, VIDEO, OUT = os.path.abspath(sys.argv[1]), sys.argv[2].upper(), os.path.abspath(sys.argv[3]), os.path.abspath(sys.argv[4])
CFG = json.load(open(os.path.join(HERE, 'voice.json'), encoding='utf-8'))
REPORT = {r['id']: r for r in json.load(open(os.path.join(HERE, 'audio', 'voice-report.json'), encoding='utf-8'))}
SEGS = [s for s in CFG['segments'] if HOOK in s['hooks']]
TOTAL = 42.0
TARGET_MEAN_DB = -21.0       # niveau moyen visé pour chaque segment de voix avant le mixage
os.makedirs(os.path.join(WORK, 'seg'), exist_ok=True)


def run(args, **kw):
    return subprocess.run(args, capture_output=True, text=True, **kw)


def mean_volume(path):
    r = run(['ffmpeg', '-hide_banner', '-nostats', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'])
    m = re.search(r'mean_volume:\s*(-?[\d.]+) dB', r.stderr)
    return float(m.group(1))


# 1) segments : tempo, 48 kHz, niveau
inputs, filters, labels = [], [], []
for i, s in enumerate(SEGS):
    rep = REPORT[s['id']]
    tempo = max(1.0, rep['parole_s'] / (s['deadline'] - s['start']))
    if tempo > CFG['max_tempo'] + 1e-6:
        sys.exit(f"segment {s['id']} : tempo {tempo:.2f} > {CFG['max_tempo']}")
    src = os.path.join(WORK, 'trim', s['id'] + '.wav')
    tmp = os.path.join(WORK, 'seg', s['id'] + '.wav')
    af = (f'atempo={tempo:.4f},' if tempo > 1.0005 else '') + 'aresample=48000'
    r = run(['ffmpeg', '-y', '-loglevel', 'error', '-i', src, '-af', af, '-ac', '1', tmp])
    if r.returncode: sys.exit(r.stderr)
    gain = TARGET_MEAN_DB - mean_volume(tmp)
    ms = int(round(s['start'] * 1000))
    inputs += ['-i', tmp]
    filters.append(f'[{i}:a]volume={gain:.2f}dB,adelay={ms}|{ms}[s{i}]')
    labels.append(f'[s{i}]')
n = len(SEGS)
filters.append(''.join(labels) + f'amix=inputs={n}:normalize=0:duration=longest,apad=whole_dur={TOTAL},atrim=0:{TOTAL},asetpts=N/SR/TB[voice]')
voice_wav = os.path.join(WORK, f'voice-{HOOK}.wav')
r = run(['ffmpeg', '-y', '-loglevel', 'error', *inputs, '-filter_complex', ';'.join(filters), '-map', '[voice]', '-ar', '48000', '-ac', '1', voice_wav])
if r.returncode: sys.exit(r.stderr)

# 2) mixage avec ducking + normalisation à deux passes
sfx, bed = os.path.join(WORK, 'sfx.wav'), os.path.join(WORK, 'bed.wav')
mix = (
    '[0:a]pan=stereo|c0=c0|c1=c0,volume=1.0[v];'
    '[v]asplit=3[vm][vk1][vk2];'
    '[2:a]volume=0.62[b];[b][vk1]sidechaincompress=threshold=0.015:ratio=9:attack=15:release=350:makeup=1[bd];'
    '[1:a]volume=0.5[x];[x][vk2]sidechaincompress=threshold=0.03:ratio=3:attack=10:release=200:makeup=1[xd];'
    '[vm][bd][xd]amix=inputs=3:normalize=0:duration=first[m]'
)
ln = 'loudnorm=I=-14:TP=-1.5:LRA=11'
common = ['-i', voice_wav, '-i', sfx, '-i', bed]
p1 = run(['ffmpeg', '-hide_banner', '-nostats', *common, '-filter_complex', mix + f';[m]{ln}:print_format=json[o]', '-map', '[o]', '-f', 'null', '-'])
js = json.loads(p1.stderr[p1.stderr.rindex('{'):p1.stderr.rindex('}') + 1])
ln2 = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={js['input_i']}:measured_TP={js['input_tp']}:measured_LRA={js['input_lra']}"
       f":measured_thresh={js['input_thresh']}:offset={js['target_offset']}:linear=true")
final_wav = os.path.join(WORK, f'mix-{HOOK}.wav')
r = run(['ffmpeg', '-y', '-loglevel', 'error', *common, '-filter_complex', mix + f';[m]{ln2},aresample=48000[o]', '-map', '[o]', '-ac', '2', final_wav])
if r.returncode: sys.exit(r.stderr)

# 3) assemblage : vidéo copiée telle quelle + son AAC 192 kb/s
os.makedirs(os.path.dirname(OUT), exist_ok=True)
r = run(['ffmpeg', '-y', '-loglevel', 'error', '-i', VIDEO, '-i', final_wav, '-map', '0:v:0', '-map', '1:a:0',
         '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', str(TOTAL), '-movflags', '+faststart', OUT])
if r.returncode: sys.exit(r.stderr)
print(f'{OUT} ({os.path.getsize(OUT) / 1048576:.1f} Mo) · voix : {n} segments · mesure avant normalisation : {js["input_i"]} LUFS')
