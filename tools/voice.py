import sys,json,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
v,out=sys.argv[1:3];S=json.load(open(out+'/script.json'));L=S['lines'];V=S.get('voice','am_puck')
k=Kokoro(v+'/model.onnx',v+'/voices.bin');sr=24000;t=.1;tl=[];parts=[np.zeros(int(.1*sr))]
for n,l in enumerate(L):
    a,sr=k.create(l['say'],voice=l.get('voice',V),speed=l.get('speed',1.14),lang="en-us");nz=np.where(abs(a)>.01)[0];a=a[max(0,nz[0]-300):nz[-1]+900]
    last=n+1<len(L) and L[n+1]['id']!=l['id'];g=int(l.get('pause',.26 if last else .12)*sr)
    tl.append(dict(id=l['id'],text=l.get('caption') or l['say'],start=t,end=t+len(a)/sr));parts+=[a,np.zeros(g)];t+=(len(a)+g)/sr
parts.append(np.zeros(int(.9*sr)));a=np.concatenate(parts);sf.write(out+'/voice.wav',a,sr);json.dump(dict(dur=len(a)/sr,lines=tl),open(out+'/tl.json','w'))
for i,l in enumerate(tl):print(i,round(l['start'],2),round(l['end'],2),l['id'],l['text'][:50])
print('duration',round(len(a)/sr,2))
