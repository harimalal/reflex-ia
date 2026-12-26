cd "$(dirname "$0")/.." && export NODE_PATH=$(npm root -g); rm -f img/02-* img/06-*; node work/02-ecrans.cjs && node work/06-ecrans.cjs && node work/02-06-json.cjs
R=../../.claude/skills/video-moteur/rendre.cjs; for f in 02-verifier 06-article-3-contenus; do node $R $PWD/$f.json verifier|tail -1;done
node $R $PWD/02-verifier.json planche $PWD/02-planche.jpg --t 1.2,3.9,9.2,13.2,17,20.6 --col 6 --l 360
node $R $PWD/06-article-3-contenus.json planche $PWD/06-planche.jpg --t 1.2,4,9.4,13.15,17.4,25.8 --col 6 --l 360
