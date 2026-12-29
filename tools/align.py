"""align.py <workdir>  puts the real start time of every caption word into tl.json (needs heard/words.json from listen.py)"""
import sys,json,re,difflib
W=sys.argv[1];t=json.load(open(W+'/tl.json'));H=json.load(open(W+'/heard/words.json'));n=lambda s:re.sub(r"[^a-z0-9]",'',s.lower());tot=hit=0
for l in t['lines']:
    c=[x for x in l['text'].replace('|',' ').split()];h=[x for x in H if l['start']-.15<=x['start']<l['end']+.05];s=[None]*len(c)
    for a,b,k in difflib.SequenceMatcher(None,[n(x) for x in c],[n(x['word']) for x in h],autojunk=False).get_matching_blocks():
        for i in range(k):s[a+i]=max(0,h[b+i]['start']-l['start'])
    tot+=len(c);hit+=sum(x is not None for x in s);d=l['end']-l['start']
    if s[0] is None or s[0]<.35:s[0]=0
    i=0
    while i<len(c):
        if s[i] is None:
            j=i
            while j<len(c) and s[j] is None:j+=1
            a,b=s[i-1],(s[j] if j<len(c) else d);w=[len(x)+2 for x in c[i-1:j]];u=0
            for q in range(i,j):u+=w[q-i];s[q]=a+(b-a)*u/sum(w)
            i=j
        else:i+=1
    for i in range(1,len(s)):s[i]=max(s[i],s[i-1]+.04)
    l['w']=[round(x,3) for x in s]
json.dump(t,open(W+'/tl.json','w'));print(f'captions timed from speech: {hit}/{tot} words')
