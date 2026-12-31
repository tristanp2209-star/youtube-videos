"""act.py  makes a voice stress chosen words and pause where the script says.
In a line's "say":  *word* = stress it.  [0.5] = pause that many seconds there.
Unmarked punctuation gets a default pause (PAUSE). Each line is spoken TAKES times; the take
that says every word correctly and stresses the marked words best is kept."""
import re,difflib,numpy as np
from pathlib import Path
SR=24000;H=240;TAKES=6;PAUSE={',':.15,';':.25,':':.3,'.':.42,'!':.45,'?':.5,'…':.6}
A=Path(__file__).resolve().parent.parent/'.cache/asr';M=A/'sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8';_r=None
_o='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split();_t='twenty thirty forty fifty sixty seventy eighty ninety'.split()
NUM={str(i):_o[i] if i<20 else _t[i//10-2]+(_o[i%10] if i%10 else '') for i in range(100)}
def norm(s):s=re.sub(r'[^a-z0-9]','',s.lower());return NUM.get(s,s)
def parse(say):
    """-> words [text], stressed set, {word index: pause after it}"""
    w=[];st=set();p={};on=False
    for t in re.findall(r'\[[\d.]+\]|\S+?(?=\[)|\S+',say):
        m=re.fullmatch(r'\[([\d.]+)\]',t)
        if m:p[len(w)-1]=float(m[1]);continue
        a=t.startswith(('*','"*'));on=on or a
        if on:st.add(len(w))
        if '*' in t[1:]:on=False
        w.append(t.replace('*',''))
    for i,x in enumerate(w[:-1]):
        c='…' if x.endswith(('...','…')) else x.rstrip('"\'')[-1:]
        if i not in p and c in PAUSE:p[i]=PAUSE[c]
    p.pop(len(w)-1,None);return w,st,p
def plain(say):return ' '.join(parse(say)[0])
def hear(a):
    global _r
    import sherpa_onnx as so,soxr
    if not _r:_r=so.OfflineRecognizer.from_transducer(encoder=str(M/'encoder.int8.onnx'),decoder=str(M/'decoder.int8.onnx'),joiner=str(M/'joiner.int8.onnx'),tokens=str(M/'tokens.txt'),num_threads=1,model_type='nemo_transducer')
    s=_r.create_stream();s.accept_waveform(16000,np.concatenate([np.zeros(4800,np.float32),soxr.resample(a,SR,16000).astype(np.float32),np.zeros(4800,np.float32)]));_r.decode_stream(s);o=[]
    for k,t in zip(s.result.tokens,s.result.timestamps):
        if k[0] in ' \u2581' or not o:o.append([k.strip(' \u2581'),t-.3])
        else:o[-1][0]+=k
    r=[]
    for x,t in o:  # the recogniser writes "87%" for "eighty-seven percent"
        if re.fullmatch(r'\d+%\W*',x):r+=[[x.split('%')[0],t],['percent',t+.55]]
        else:r.append([x,t])
    return [x for x in r if norm(x[0])]
def rms(a):
    n=len(a)//H;return 20*np.log10(np.sqrt((a[:n*H].reshape(n,H)**2).mean(1))+1e-5)
def starts(w,a):
    """start second of each script word, None where it was not heard; and the share heard"""
    h=hear(a);s=[None]*len(w)
    for i,j,k in difflib.SequenceMatcher(None,[norm(x) for x in w],[norm(x[0]) for x in h],autojunk=False).get_matching_blocks():
        for q in range(k):s[i+q]=max(0,h[j+q][1])
    return s,sum(x is not None for x in s)/len(w)
def stress(a,s,st):
    """how far the marked words stand out in loudness, pitch and length"""
    import pyworld as pw
    e=rms(a);f,t=pw.harvest(a.astype(np.float64),SR,f0_floor=60,f0_ceil=420);v=f>0
    if not v.any():return 0
    base=np.median(np.log2(f[v]));loud=np.percentile(e,80);r=[];n=len(a)/SR
    for i in st:
        if s[i] is None:return -9
        z=next((x for x in s[i+1:] if x is not None),n);z=min(z,s[i]+.7);m=(t>=s[i])&(t<z)&v
        r.append((np.percentile(e[int(s[i]*100):max(int(z*100),int(s[i]*100)+3)],90)-loud)/3+((np.percentile(np.log2(f[m]),85)-base)*12/3 if m.any() else -1)+min((z-s[i])/.3,1.6)*.7)
    return float(np.mean(r)) if r else 0
def seam(a,lo,hi):
    """(start,end) in samples of the quietest stretch between two words"""
    e=rms(a);i,j=max(0,int(lo*100)),min(len(e),int(hi*100)+1);q=e[i:j]<max(-46,e.max()-34);b=(0,0);k=0
    while k<len(q):
        if q[k]:
            z=k
            while z<len(q) and q[z]:z+=1
            if z-k>b[1]-b[0]:b=(k,z)
            k=z
        else:k+=1
    if b[1]-b[0]<3:
        m=i+int(np.argmin(e[i:j]));return m*H,m*H,float(e[m]-e.max())
    x,y=i+b[0],i+b[1]
    while x>0 and e[x-1]<e.max()-34:x-=1
    while y<len(e) and e[y]<e.max()-34:y+=1
    return x*H,y*H,-60.
def cuts(a,w,s,p):
    """where each pause goes: (from,to,seconds). miss = no safe place, joined = words run together there"""
    cut=[];miss=[];joined=[]
    for i,g in p.items():
        lo=s[i];hi=s[i+1]
        if lo is None or hi is None:miss.append(w[i]);continue
        x,y,dip=seam(a,min(lo+.08,hi-.04),hi+.1)
        if x==y and dip>-14:miss.append(w[i]);continue
        if x==y:joined.append(w[i])
        cut.append((x,y,g))
    return cut,miss,joined
def perform(say,speak,takes=TAKES):
    """speak(text)->audio at SR. Returns audio, report"""
    w,st,p=parse(say);txt=' '.join(w);best=None;log=[]
    for k in range(takes if st else 3):
        a=np.asarray(speak(txt),dtype=np.float32);n=np.where(abs(a)>.01)[0];a=a[max(0,n[0]-300):n[-1]+900];s,h=starts(w,a);z=stress(a,s,st);log.append(round(z,2));c,m,j=cuts(a,w,s,p);q=h*12+z-1.5*len(j)-3*len(m)
        if best is None or q>best[0]:best=(q,a,s,h,z,c,m,j)
    _,a,s,h,z,cut,miss,joined=best;d=len(a)/SR
    gain=np.zeros(len(a))
    for i in st:
        if s[i] is not None:
            z=next((x for x in s[i+1:] if x is not None),d);z=min(z,s[i]+.7);gain[int(max(0,s[i]-.02)*SR):int(z*SR)]=2.
    best=best[4];k=np.hanning(int(.06*SR));a=a*10**(np.convolve(gain,k/k.sum(),'same')/20);o=[];c=0;f=int(.008*SR);r=np.linspace(0,1,f)
    for x,y,g in sorted(cut):
        if x<c:continue
        u=a[c:x].copy();v=min(f,len(u))
        if v:u[-v:]*=r[::-1][:v]
        if o and len(u)>f:u[:f]*=r
        o+=[u,np.zeros(int(g*SR))];c=y
    u=a[c:].copy()
    if o:u[:f]*=r[:len(u[:f])]
    return np.concatenate(o+[u]).astype(np.float32),dict(heard=round(h,2),takes=log,stress=round(best,2),missed=miss,joined=joined)
