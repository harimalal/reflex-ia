#!/bin/bash
# mix.sh <video muette> <sortie> : voix devant, bruits et rotative qui s'effacent sous la voix, -14 LUFS en deux passes
cd "$(dirname "$0")"; V="$1"; O="$2"
G="[0:a]highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=140,loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,pan=stereo|c0=c0|c1=c0,asplit=3[v][k1][k2];[1:a]volume=${BRUITS:-0.85}[f];[f][k1]sidechaincompress=threshold=0.05:ratio=2.6:attack=6:release=180[fd];[2:a]volume=${ROT:-0.30}[b];[b][k2]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=320[bd];[v][fd][bd]amix=inputs=3:normalize=0:duration=longest,alimiter=limit=0.89[m]"
M=$(ffmpeg -hide_banner -nostats -i voix.wav -i bruits.wav -i rotative.wav -filter_complex "$G;[m]loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json[o]" -map '[o]' -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
ffmpeg -y -loglevel error -i voix.wav -i bruits.wav -i rotative.wav -filter_complex "$G;[m]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000[o]" -map '[o]' mix.wav
ffmpeg -y -loglevel error -i "$V" -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$O"
ffmpeg -nostats -i "$O" -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
