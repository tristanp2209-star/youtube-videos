#!/usr/bin/env bash
# build.sh <episode-name> [preview]   preview = voice + contact sheet only
set -euo pipefail
cd "$(dirname "$0")/.."; R=$PWD; E=$R/episodes/$1; W=$R/.cache/work/$1; P=$R/.cache/venv/bin/python
mkdir -p $W; cp $E/script.json tools/engine.js tools/doodle.js .cache/*.woff2 $W/
echo '<!DOCTYPE html><meta charset=utf8><style>@font-face{font-family:L;src:url(lg.woff2)}@font-face{font-family:S;src:url(ps.woff2)}@font-face{font-family:M;src:url(mk.woff2)}@font-face{font-family:P;src:url(ph.woff2)}*{margin:0}body{width:1080px;height:1920px;overflow:hidden}canvas{display:block}</style><canvas id=c width=1080 height=1920></canvas><script src=engine.js></script><script src=doodle.js></script><script src=scene.js></script>' > $W/index.html
if [ -f $E/scene.mjs ]; then NODE_PATH=$R/.cache/three/node_modules $R/.cache/three/node_modules/.bin/esbuild $E/scene.mjs --bundle --outfile=$W/scene.js --log-level=error; else cp $E/scene.js $W/; fi
$P tools/voice.py .cache $W
[ -d .cache/asr ] && $P tools/listen.py $W/voice.wav $W/heard >/dev/null && $P tools/align.py $W
if [ "${2:-}" = preview ]; then rm -f $W/s*.jpg; node tools/render.js $W $(python3 -c "import json;print(','.join(['0.03']+[str(l['end']-.1) for l in json.load(open('$W/tl.json'))['lines']]))"); ffmpeg -y -loglevel error -i $W/s%02d.jpg -vf scale=320:-1,tile=8x3 -frames:v 1 $W/sheet.jpg; echo $W/sheet.jpg; exit; fi
$P tools/music.py $W; node tools/render.js $W
(cd $W; printf 'file p%s.mp4\n' 0 1 2 3 > l.txt; ffmpeg -y -loglevel error -f concat -i l.txt -i mix.wav -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart out.mp4; ffmpeg -y -loglevel error -i out.mp4 -vf "fps=1/2.5,scale=230:-1,tile=10x4" -frames:v 1 sheet.jpg)
mkdir -p videos; cp $W/out.mp4 videos/$1.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv videos/$1.mp4; ffmpeg -i videos/$1.mp4 -af volumedetect -vn -f null - 2>&1 | grep -E 'mean_vol|max_vol'; echo $W/sheet.jpg
