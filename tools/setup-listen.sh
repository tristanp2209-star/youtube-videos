#!/usr/bin/env bash
# Fetch the speech-to-text model into .cache (not committed). About 500 MB, needed only for clips with talking.
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p .cache/asr; C=$PWD/.cache
B=https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models
M=sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8
[ -s $C/asr/silero_vad.onnx ] || curl -sfL --retry 3 -o $C/asr/silero_vad.onnx $B/silero_vad.onnx &
[ -s $C/asr/$M/tokens.txt ] || { curl -sfL --retry 3 -o $C/asr/m.tar.bz2 $B/$M.tar.bz2 && tar xjf $C/asr/m.tar.bz2 -C $C/asr && rm $C/asr/m.tar.bz2; } &
{ [ -x $C/venv/bin/python ] || python3 -m venv $C/venv; $C/venv/bin/pip install -q --disable-pip-version-check sherpa-onnx soundfile numpy; } &
for j in $(jobs -p); do wait $j; done
echo ready
