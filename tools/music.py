import sys,json,numpy as np,soundfile as sf
D=sys.argv[1];v,sr=sf.read(D+'/voice.wav');L=json.load(open(D+'/tl.json'))['lines'];N=len(v);rng=np.random.default_rng(2);bed=np.zeros(N);fx=np.zeros(N)
def add(m,s,a):
    i=max(0,int(s*sr))
    if i<N:a=a[:N-i];m[i:i+len(a)]+=a
def sq(f,d,dec):t=np.arange(int(d*sr))/sr;return sum(np.sin(2*np.pi*f*k*t)/k for k in(1,3,5))*np.exp(-t*dec)*np.minimum(1,t*400)
TOWN=json.load(open(D+'/script.json')).get('music')=='town'
b=60/140;C=[(110,[220,261.6,329.6,440]),(87.3,[174.6,220,261.6,349.2]),(130.8,[261.6,329.6,392,523.3]),(98,[196,246.9,293.7,392])]
def pl(f,d,dec):t=np.arange(int(d*sr))/sr;return(np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*9))*np.exp(-t*dec)*np.minimum(1,t*300)
MODE=json.load(open(D+'/script.json')).get('music')
if MODE=='dark':
    T=np.arange(N)/sr
    bed+=.55*np.sin(2*np.pi*55*T+.8*np.sin(2*np.pi*.13*T))*(.7+.3*np.sin(2*np.pi*.09*T))+.3*np.sin(2*np.pi*58.3*T)+.2*np.sin(2*np.pi*82.4*T)*(.5+.5*np.sin(2*np.pi*.07*T))
    w=rng.standard_normal(N);bed+=.5*np.convolve(w,np.ones(90)/90,'same')*(.6+.4*np.sin(2*np.pi*.11*T))
    for i in range(int(N/sr/1.1)+1):
        for o,g in((0,1.0),(.2,.6)):t=np.arange(int(.22*sr))/sr;add(bed,i*1.1+o,g*np.sin(2*np.pi*(46*t+2*(1-np.exp(-t*25))))*np.exp(-t*16))
    for i,f in enumerate([622.3,587.3,466.2,554.4]*4):add(bed,2+i*3.7,.16*pl(f,2.4,1.6))
elif TOWN:
    q=60/108;CT=[(130.8,[523.3,659.3,784]),(110,[440,523.3,659.3]),(87.3,[349.2,440,523.3]),(98,[392,493.9,587.3])]
    for i in range(int(N/sr/q)+1):
        B,A=CT[(i//4)%4];add(bed,i*q,.9*pl(B*(1 if i%2==0 else 1.5),.5,5))
        for k,n in enumerate([0,2] if i%2==0 else [1,2]):add(bed,(i+k/2)*q,.42*pl(A[n],.45,8))
        if i%2:add(bed,i*q,.12*rng.standard_normal(int(.05*sr))*np.exp(-np.arange(int(.05*sr))/sr*70))
else:
  for i in range(int(N/sr/b)+1):
      B,A=C[(i//4)%4];t=np.arange(int(.2*sr))/sr
      add(bed,i*b,.9*np.sin(2*np.pi*(48*t+4.5*(1-np.exp(-t*28))))*np.exp(-t*16))
      if i%2:add(bed,i*b,.3*rng.standard_normal(len(t))*np.exp(-t*28))
      for k in(0,1):add(bed,(i+k/2)*b,.4*sq(B,.2,8))
      for k in range(4):add(bed,(i+k/4)*b,.13*sq(A[(i+k)%4]*2,.1,18))
hu=json.load(open(D+'/script.json')).get('hush')  # [first line, last line]: music drops to a low hum there
if hu:
    T=np.arange(N)/sr;a,z=L[hu[0]]['start']-.3,L[hu[1]]['start']+1.6;k=np.clip((T-a)/.4,0,1)*np.clip((z-T)/.5,0,1)
    bed=bed*(1-.94*k)+k*(.8*np.sin(2*np.pi*55*T+.8*np.sin(2*np.pi*.13*T))+.45*np.sin(2*np.pi*82.4*T)*(.6+.4*np.sin(2*np.pi*.3*T)))
prev=None
for l in L:
    if prev and l['id']!=prev:
        n=int(.22*sr);x=np.convolve(rng.standard_normal(n),np.ones(4)/4,'same')*np.linspace(0,1,n)**2;add(fx,l['start']-.3,.35*x)
        t=np.arange(int(.35*sr))/sr;add(fx,l['start']-.08,.6*np.sin(2*np.pi*(45*t+6*(1-np.exp(-t*20))))*np.exp(-t*9))
    prev=l['id']
for x in json.load(open(D+'/script.json')).get('sfx',[]):
    s=L[x['line']]['start']+x['at']
    if x['kind']=='hit':t=np.arange(int(.08*sr))/sr;add(fx,s,.22*rng.standard_normal(len(t))*np.exp(-t*55))
    if x['kind']=='ding':add(fx,s,.8*pl(1318.5,1.2,4));add(fx,s+.09,.8*pl(1760,1.3,3.5))
    if x['kind']=='clink':
        for j,(f,o) in enumerate(((3150,0),(4270,.05),(3720,.11))):t=np.arange(int(.35*sr))/sr;add(fx,s+o,(.5-.1*j)*(np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.53*t))*np.exp(-t*17)*np.minimum(1,t*900))
    if x['kind']=='knock':t=np.arange(int(.2*sr))/sr;add(fx,s,1.5*(np.sin(2*np.pi*(95*t+3*(1-np.exp(-t*60))))*np.exp(-t*26)+.25*rng.standard_normal(len(t))*np.exp(-t*90)))
    if x['kind']=='sting':t=np.arange(int(1.6*sr))/sr;add(fx,s,.22*sum(np.sin(2*np.pi*f*t*(1+.004*np.sin(37*t))) for f in(311,329.6,466,493.9,698))*np.exp(-t*1.9)*np.minimum(1,t*60))
    if x['kind']=='rise':t=np.arange(int(.8*sr))/sr;add(fx,s,.13*np.sign(np.sin(2*np.pi*(200*t+350*t*t)))*np.exp(-t*2))
env=np.convolve(abs(v),np.ones(4800)/4800,'same');duck=1-.45*np.clip(env/.05,0,1)
o=v/abs(v).max()*.85+bed*.12*duck+fx*.6;f=int(.4*sr);o[-f:]*=np.linspace(1,0,f);sf.write(D+'/mix.wav',o/max(1,abs(o).max()/.95),sr)
