"""Speech to text with word times. English only.
Usage: .cache/venv/bin/python tools/listen.py <video or audio> <output folder>
Writes words.json [{word,start,end}], transcript.txt (timed lines) and captions.srt."""
import json, subprocess, sys
from pathlib import Path
import numpy as np, sherpa_onnx as so

SR = 16000
A = Path(__file__).resolve().parent.parent / '.cache/asr'
M = A / 'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8'

def stamp(t, sep='.'):
    ms = round(t * 1000)
    return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{sep}{ms%1000:03}'

def main(src, out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-map', '0:a:0', '-ac', '1', '-ar', str(SR),
                          '-f', 'f32le', '-'], stdout=subprocess.PIPE, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32)
    rec = so.OfflineRecognizer.from_transducer(
        encoder=str(M/'encoder.int8.onnx'), decoder=str(M/'decoder.int8.onnx'), joiner=str(M/'joiner.int8.onnx'),
        tokens=str(M/'tokens.txt'), num_threads=4, model_type='nemo_transducer')
    c = so.VadModelConfig()
    c.silero_vad.model = str(A/'silero_vad.onnx'); c.silero_vad.threshold = 0.4
    c.silero_vad.min_silence_duration = 0.35; c.silero_vad.max_speech_duration = 20; c.sample_rate = SR
    vad = so.VoiceActivityDetector(c, buffer_size_in_seconds=120)
    segs = []
    def drain():
        while not vad.empty():
            segs.append((vad.front.start, len(vad.front.samples))); vad.pop()
    for i in range(0, len(x), 512):
        b = x[i:i+512]
        vad.accept_waveform(np.pad(b, (0, 512-len(b)))); drain()
    vad.flush(); drain()
    words, prev = [], 0
    for s, n in segs:
        a = max(prev, s - int(.2*SR)); b = min(len(x), s + n + int(.1*SR)); prev = b
        st = rec.create_stream(); st.accept_waveform(SR, x[a:b]); rec.decode_stream(st)
        r, first = st.result, len(words)
        for tok, t in zip(r.tokens, r.timestamps):
            t += a / SR
            if tok.startswith((' ', '\u2581')) or len(words) == first:
                words.append({'word': tok.strip(' \u2581'), 'start': round(t, 2), 'end': 0})
            else:
                words[-1]['word'] += tok
            words[-1]['end'] = round(min(t + .24, b / SR), 2)
        for w, nx in zip(words[first:], words[first+1:]): w['end'] = min(w['end'], nx['start'])
    words = [w for w in words if w['word']]
    lines = []
    for w in words:
        if lines and w['start'] - lines[-1][-1]['end'] < .6 and len(lines[-1]) < 8 and lines[-1][-1]['word'][-1] not in '.?!':
            lines[-1].append(w)
        else: lines.append([w])
    L = [(l[0]['start'], l[-1]['end'], ' '.join(w['word'] for w in l)) for l in lines]
    (out/'words.json').write_text(json.dumps(words, indent=1))
    (out/'transcript.txt').write_text(''.join(f'[{stamp(a)}] {t}\n' for a, _, t in L))
    (out/'captions.srt').write_text(''.join(f'{i}\n{stamp(a, ",")} --> {stamp(b, ",")}\n{t}\n\n' for i, (a, b, t) in enumerate(L, 1)))
    print(f'{len(x)/SR:.1f}s audio, {len(segs)} speech parts, {len(words)} words')

main(*sys.argv[1:3])
