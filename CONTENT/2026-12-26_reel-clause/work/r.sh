O=/tmp/claude-0/-home-user-reflex-ia/e82fb097-23ce-5cff-acb1-83ca43b635e7/scratchpad/n42
cd "$(dirname "$0")/../video"; timeout 580 node images.cjs $O $1 2>&1 | grep -E "ERR|rror|THREE" | head; python3 ../work/vue.py $O $1 ${2:-540}
