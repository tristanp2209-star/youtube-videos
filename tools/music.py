import sys,json,numpy as np,soundfile as sf
D=sys.argv[1];v,sr=sf.read(D+'/voice.wav');L=json.load(open(D+'/tl.json'))['lines'];N=len(v);rng=np.random.default_rng(2);bed=np.zeros(N);fx=np.zeros(N)
def add(m,s,a):
    i=max(0,int(s*sr))
    if i<N:a=a[:N-i];m[i:i+len(a)]+=a
def sq(f,d,dec):t=np.arange(int(d*sr))/sr;return sum(np.sin(2*np.pi*f*k*t)/k for k in(1,3,5))*np.exp(-t*dec)*np.minimum(1,t*400)
b=60/140;C=[(110,[220,261.6,329.6,440]),(87.3,[174.6,220,261.6,349.2]),(130.8,[261.6,329.6,392,523.3]),(98,[196,246.9,293.7,392])]
for i in range(int(N/sr/b)+1):
    B,A=C[(i//4)%4];t=np.arange(int(.2*sr))/sr
    add(bed,i*b,.9*np.sin(2*np.pi*(48*t+4.5*(1-np.exp(-t*28))))*np.exp(-t*16))
    if i%2:add(bed,i*b,.3*rng.standard_normal(len(t))*np.exp(-t*28))
    for k in(0,1):add(bed,(i+k/2)*b,.4*sq(B,.2,8))
    for k in range(4):add(bed,(i+k/4)*b,.13*sq(A[(i+k)%4]*2,.1,18))
prev=None
for l in L:
    if prev and l['id']!=prev:
        n=int(.22*sr);x=np.convolve(rng.standard_normal(n),np.ones(4)/4,'same')*np.linspace(0,1,n)**2;add(fx,l['start']-.3,.35*x)
        t=np.arange(int(.35*sr))/sr;add(fx,l['start']-.08,.6*np.sin(2*np.pi*(45*t+6*(1-np.exp(-t*20))))*np.exp(-t*9))
    prev=l['id']
for x in json.load(open(D+'/script.json')).get('sfx',[]):
    s=L[x['line']]['start']+x['at']
    if x['kind']=='hit':t=np.arange(int(.08*sr))/sr;add(fx,s,.22*rng.standard_normal(len(t))*np.exp(-t*55))
    if x['kind']=='rise':t=np.arange(int(.8*sr))/sr;add(fx,s,.13*np.sign(np.sin(2*np.pi*(200*t+350*t*t)))*np.exp(-t*2))
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.clip(env/.05,0,1)
o=v/abs(v).max()*.85+bed*.12*duck+fx*.6;f=int(.4*sr);o[-f:]*=np.linspace(1,0,f);sf.write(D+'/mix.wav',o/max(1,abs(o).max()/.95),sr)
