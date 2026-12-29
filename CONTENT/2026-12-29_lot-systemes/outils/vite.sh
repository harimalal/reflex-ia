pl () 
{ 
    bash outils/pl.sh $1 planches/_$1.jpg "${@:2}" 2>&1 | cut -c1-230;
    ffmpeg -y -loglevel error -i planches/_$1.jpg -vf scale=1600:-1 /tmp/claude-0/s/006980379383/scratchpad/$1.jpg
}
