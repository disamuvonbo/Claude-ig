import sys,json,subprocess,re,numpy as np
from scipy.io import wavfile
V=int(sys.argv[1]);sr=44100
SC={1:[3.6,4.6,4.8,3.8,4.4,6,5,5.4],2:[3.6,4.8,4.4,4.8,4.6,4,6.4],3:[3.6,5.2,5.2,4.8,4.2,6.6,4.2],4:[3.8,5,4.6,4.8,4.2,6.2,6.4]}[V]
CU={1:"1:0:.15 2a:1:.1 2b:1:2.3 3:2:.2 4:3:.2 5a:4:.1 5b:4:2 6:5:.1 7a:6:.1 7b:6:1.5 7c:6:2.7 8a:7:.05 8b:7:1.5",
2:"1:0:.15 2a:1:.1 2b:1:2 3:2:.2 4a:3:.1 4b:3:2.1 5a:4:.1 5b:4:2.2 6:5:.1 7a:6:.4 7b:6:3.3",
3:"1:0:.15 2a:1:.15 2b:1:2.2 3a:2:.15 3b:2:2.5 4a:3:.1 4b:3:2.3 5a:4:.1 5b:4:1.9 6a:5:.15 6b:5:1.6 6c:5:3.3 7:6:.15",
4:"1:0:.1 2a:1:.1 2b:1:2.4 3a:2:.1 3b:2:2 4a:3:.15 4b:3:2.4 5:4:.1 6a:5:.1 6b:5:1.7 6c:5:3.3 7a:6:.1 7b:6:2 7c:6:3.7"}[V]
PIT=dict(N=1.03,P=.86,G=1.2,M=1.13,K=.84,L=.95,A=1.3,X=1.22)
who={l.split('|')[0]:l.split('|')[1] for l in open('../claude-ig/voz/textos.txt') if '|' in l and l[0]!='#'}
def clip(i):
    p=PIT[who[i]]
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'../claude-ig/voz/audio/{i}.flac','-af',f'aresample=44100,asetrate={int(44100*p)},aresample=44100,atempo={1/p:.4f},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,'<f4').astype(float);a=np.abs(x)>.012*max(1e-6,np.abs(x).max()/.5);k=np.flatnonzero(a);x=x[max(0,k[0]-800):k[-1]+2500]
    return x*.8/np.abs(x).max()
cu=[]
for c in CU.split():
    a,b,t=c.split(':');cu.append([int(b),float(t),clip(f's{V}_{a}')])
K=[]
for s,d in enumerate(SC):
    L=[(t,len(x)/sr) for z,t,x in cu if z==s];k=.9
    for i,(t,l) in enumerate(L):
        n=L[i+1][0] if i+1<len(L) else d
        k=max(k,(l+(.12 if i+1<len(L) else .3))/(n-t))
    K.append(round(k,4))
new=[d*k for d,k in zip(SC,K)];S0=np.r_[0,np.cumsum(SC)];S1=np.r_[0,np.cumsum(new)]
W=lambda t:float(np.interp(t,S0,S1))
D=S1[-1];json.dump(K,open(f'k{V}.json','w'));print(V,'dur',round(D,2),'K',K)
vo=np.zeros(int(sr*D)+sr)
for s,t,x in cu:
    i=int((S1[s]+t*K[s])*sr);vo[i:i+len(x)]+=x[:len(vo)-i]
vo=vo[:int(sr*D)]
# musica y efectos en los tiempos nuevos, sin las voces de pitidos
a=open('audio2.py').read()
a=a.replace("C={2:","C={1:dict(D=37,bpm=116,tr=0,minor=0,st=[0,3.6,8.2,13,16.8,21.2,27.2,32.2],q=(8.2,16.8),pops=[3.7,4.1,5.9,8.3,10.5,13.1,16.9,18.8,21.5,22.2,23.4,24.7,27.3,28.7,29.9,32.3,33.7],v=[],fast=(0,0,1)),2:")
a=re.sub(r"for x in C\['v'\]:voice\(\*x\)","",a)
a=a.replace("rng=np.random","C['st']=[W(t) for t in C['st']];C['q']=tuple(W(t) for t in C['q']);C['pops']=[W(t) for t in C['pops']];C['fast']=(W(C['fast'][0]),W(C['fast'][1]),C['fast'][2]);rng=np.random",1)
a=a.replace("D=C['D']","D=DUR").replace("add(11.2,","add(W(11.2),").replace("add(15.7,","add(W(15.7),").replace("add(20,sum","add(W(20),sum")
exec(a,{'W':W,'DUR':D,'__name__':'x'})
_,m=wavfile.read(f'a{V}.wav');m=m.astype(float)/32767
n=min(len(m),len(vo));m=m[:n];vo=vo[:n]
e=np.convolve(np.abs(vo),np.ones(6000)/6000,'same');g=1-.68*np.clip(e/.05,0,1);g=np.convolve(g,np.ones(4000)/4000,'same')
o=m*g*.55+vo*1.0;o=np.tanh(o*1.15);o*=.92/np.abs(o).max()
wavfile.write(f'n{V}.wav',sr,(o*32767).astype(np.int16))
html=f"<!doctype html><meta charset=utf8><style>body{{margin:0;background:#000}}svg{{display:block}}</style><svg id=v width=1080 height=1920 viewBox='0 0 1080 1920'></svg><script src=art.js></script><script src=lib.js></script><script src=s{V}.js></script><script>const K={K};S.forEach((s,i)=>{{const f=s[1],k=K[i];s[0]*=k;s[1]=t=>f(t/k)}})</script><script src=fin.js></script>"
open(f's{V}n.html','w').write(html);open(f'f{V}.txt','w').write(str(int(D*30)))
