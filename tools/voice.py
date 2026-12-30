"""voice.py <cache> <workdir>  reads script.json, writes voice.wav and tl.json
voice: a Kokoro name (am_fenrir) or "st:N" for Supertonic voice N (5-9 are male).
per line: speed, pause, pitch (semitones up or down), range (1 = as spoken, 1.3 = livelier), gain (dB)
Mark stressed words and exact pauses in "say" (*word* and [0.5], see act.py). Finished lines are kept in <cache>/lines and reused."""
import sys,json,os,numpy as np,soundfile as sf
v,out=sys.argv[1:3];S=json.load(open(out+'/script.json'));L=S['lines'];V=S.get('voice','am_puck');SR=24000;_k=_s=None
def kokoro(x,n,sp):
    global _k
    if not _k:
        from kokoro_onnx import Kokoro
        _k=Kokoro(v+'/model.onnx',v+'/voices.bin')
    return _k.create(x,voice=n,speed=sp,lang='en-us')
def supertonic(x,n,sp):
    global _s
    import sherpa_onnx as so
    if not _s:
        m=so.OfflineTtsModelConfig(num_threads=1);D=v+'/supertonic/'
        for a in('duration_predictor','text_encoder','vector_estimator','vocoder'):setattr(m.supertonic,a,D+a+'.int8.onnx')
        m.supertonic.tts_json=D+'tts.json';m.supertonic.unicode_indexer=D+'unicode_indexer.bin';m.supertonic.voice_style=D+'voice.bin';_s=so.OfflineTts(so.OfflineTtsConfig(model=m))
    c=so.GenerationConfig();c.sid=n;c.speed=sp;c.num_steps=12;c.extra={'lang':'en'};r=_s.generate(x,c);a=np.array(r.samples,dtype=np.float32)
    import soxr
    return soxr.resample(a,r.sample_rate,SR),SR
def say(x,n,sp):return supertonic(x,int(n[3:]),sp) if n.startswith('st:') else kokoro(x,n,sp)
def shape(a,p,r,g):
    if p or r!=1:
        import pyworld as w
        d=a.astype(np.float64);f,t=w.harvest(d,SR,f0_floor=60,f0_ceil=420);f=w.stonemask(d,f,t,SR);sp=w.cheaptrick(d,f,t,SR);ap=w.d4c(d,f,t,SR);m=f>0
        if m.any():c=np.median(np.log(f[m]));f[m]=np.clip(np.exp(c+(np.log(f[m])-c)*r+p*np.log(2)/12),55,460)
        a=w.synthesize(f,sp,ap,SR)[:len(a)].astype(np.float32)
    return a*10**(g/20)
def line(l):
    """one finished line; spoken again only when its words, voice or speed change"""
    import hashlib,act,warnings;warnings.simplefilter('ignore')
    n=l.get('voice',V);sp=l.get('speed',1.14);k=hashlib.sha1(json.dumps([l['say'],n,sp,open(act.__file__).read()]).encode()).hexdigest()[:16];f=f'{v}/lines/{k}'
    if not os.path.exists(f+'.json'):
        a,r=act.perform(l['say'],lambda x:say(x,n,sp)[0]);os.makedirs(v+'/lines',exist_ok=True);sf.write(f+'.wav',a,SR,subtype='FLOAT');json.dump(r,open(f+'.json','w'))
    a=sf.read(f+'.wav',dtype='float32')[0];return shape(a,l.get('pitch',0),l.get('range',S.get('range',1)),l.get('gain',0)),json.load(open(f+'.json'))
if __name__=='__main__':
    import multiprocessing as mp,act
    with mp.Pool(4) as pool:R=pool.map(line,L,chunksize=1)
    t=.1;tl=[];parts=[np.zeros(int(.1*SR))]
    for n,l in enumerate(L):
        a,r=R[n];last=n+1<len(L) and L[n+1]['id']!=l['id'];g=int(l.get('pause',.26 if last else .12)*SR)
        tl.append(dict(id=l['id'],text=l.get('caption') or act.plain(l['say']),start=t,end=t+len(a)/SR));parts+=[a,np.zeros(g)];t+=(len(a)+g)/SR
    parts.append(np.zeros(int(.9*SR)));a=np.concatenate(parts);sf.write(out+'/voice.wav',a,SR);json.dump(dict(dur=len(a)/SR,lines=tl),open(out+'/tl.json','w'))
    for i,l in enumerate(tl):print(i,round(l['start'],2),round(l['end'],2),l['id'],l['text'][:50],R[i][1])
    print('duration',round(len(a)/SR,2))
