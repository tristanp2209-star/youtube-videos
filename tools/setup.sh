#!/usr/bin/env bash
# Fetch the voice model, Python packages and fonts into .cache (not committed).
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p .cache; C=$PWD/.cache
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s $C/model.onnx ] || curl -sfL --retry 3 -o $C/model.onnx $B/kokoro-v1.0.int8.onnx &
[ -s $C/voices.bin ] || curl -sfL --retry 3 -o $C/voices.bin $B/voices-v1.0.bin &
{ [ -x $C/venv/bin/python ] || python3 -m venv $C/venv; $C/venv/bin/pip install -q --disable-pip-version-check kokoro-onnx soundfile sherpa-onnx soxr pyworld 'setuptools<81'; } &
ST=sherpa-onnx-supertonic-3-tts-int8-2026-05-11
[ -s $C/supertonic/voice.bin ] || { mkdir -p $C/supertonic; curl -sfL --retry 3 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$ST.tar.bz2 | tar xj -C $C/supertonic --strip-components=1; } &
for j in $(jobs -p); do wait $j; done
if [ ! -s $C/ps.woff2 ] || [ ! -s $C/ph.woff2 ]; then cd $C; for f in press-start-2p:ps luckiest-guy:lg permanent-marker:mk patrick-hand:ph; do t=$(npm pack --silent @fontsource/${f%:*}); mkdir -p f_${f#*:}; tar xzf $t -C f_${f#*:}; cp f_${f#*:}/package/files/*-latin-400-normal.woff2 ${f#*:}.woff2; done; fi
[ -d $C/three/node_modules/esbuild ] || { mkdir -p $C/three; cd $C/three; npm init -y >/dev/null; npm i --silent three@0.188.0 esbuild; }
echo ready
