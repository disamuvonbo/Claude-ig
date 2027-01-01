import numpy as np, subprocess, json
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(3); A='/home/claude/claude-ig/pueblo/audio/'
def load(n,p,t):
    b=subprocess.run(['ffmpeg','-v','error','-i',f'{A}{n}.flac','-af',f'asetrate={int(22050*p)},aresample={SR},atempo={t}','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(b,'<f4').astype(float); e=np.convolve(np.abs(x),np.ones(400)/400,'same'); i=np.where(e>.012)[0]
    x=x[max(0,i[0]-900):i[-1]+2500]; f=400; x[:f]*=np.linspace(0,1,f); x[-f:]*=np.linspace(1,0,f); return x/np.sqrt(np.mean(x**2))*.13
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def huss():
    # tres jadeos: vocal corta de la voz + aire
    v=load('07_2',1.13,1.0); n=int(.62*SR); o=np.zeros(3*n)
    for k in range(3):
        m=int(.36*SR); env=np.sin(np.pi*np.linspace(0,1,m)**.6)**1.5
        o[k*n:k*n+m]+=bp(rng.normal(size=m),700,5200)*env*.34
    e=np.convolve(np.abs(v),np.ones(900)/900,'same')>.02
    idx=np.flatnonzero(np.diff(np.r_[0,e.astype(int),0])); segs=[(a,b) for a,b in zip(idx[::2],idx[1::2]) if b-a>.07*SR]
    print('jadeos en voz',len(segs),[round((b-a)/SR,2) for a,b in segs])
    if len(segs)==3:
        for k,(a,b) in enumerate(segs): s=v[a:b][:int(.5*SR)]; o[k*n:k*n+len(s)]+=s*.9
    else: o[:min(len(v),len(o))]+=v[:len(o)]*.8
    return o
T=[l.split('|',2) for l in open('/home/claude/claude-ig/pueblo/textos.txt').read().strip().split('\n')]
order=['01','02','03','04','05','06','07','08','09','10','11','07b','12','13','14','15','16','07c','17','18','19','20']
txt={a:c for a,b,c in T}; gap={'02':.35,'07':.1,'07b':.1,'07c':.1,'10':.3,'12':.55,'15':.35,'16':.45,'17':.3,'19':.45,'20':1.0}
t=.12; tl=[]; clips=[]
for o in order:
    k=o[:2]; x=huss() if k=='07' else load(k+'_1',.9,1.1) if k=='10' else load(k+'_1',1.13,.95 if k in('02','19','20') else .99)
    d=len(x)/SR; g=gap.get(o,.2); tl.append(dict(id=o,t=round(t,3),d=round(d,3),end=round(t+d+g,3),text='HUSS HUSS HUSS' if k=='07' else txt[k])); clips.append((t,x)); t+=d+g
tl[0]['start']=0
D=t; N=int(D*SR)+1; V=np.zeros(N); M=np.zeros(N)
for s,x in clips: i=int(s*SR); x=x[:N-i]; V[i:i+len(x)]+=x
at={c['id']:c for c in tl}
def add(s,x,g=1):
    i=int(s*SR); 
    if i<0 or i>=N: return
    x=x[:N-i]; M[i:i+len(x)]+=x*g
def mar(f,d=.45): tt=np.arange(int(d*SR))/SR; return (np.sin(2*np.pi*f*tt)+.35*np.sin(2*np.pi*4*f*tt)*np.exp(-tt*22))*np.exp(-tt*9)
def kick(): tt=np.arange(int(.25*SR))/SR; return np.sin(2*np.pi*(45*tt+95*(1-np.exp(-tt*28))/28))*np.exp(-tt*12)
def hat(): m=int(.05*SR); return bp(rng.normal(size=m),6000,12000)*np.exp(-np.arange(m)/SR*70)
def clap(): m=int(.14*SR); return bp(rng.normal(size=m),900,3800)*np.exp(-np.arange(m)/SR*28)
n=lambda m:440*2**((m-69)/12)
B=60/112/2; prog=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]]
blackout=at['12']['t']+1.1; back=at['18']['t']-.1; fin=at['19']['t']-.1
step=0; s=0
while s<D:
    c=prog[(step//8)%4]; dark=blackout<s<back; end=s>=fin; h=any(at[k]['t']-.05<=s<at[k]['end'] for k in('07','07b','07c'))
    if not dark:
        if step%8 in(0,3,6): add(s,mar(n(c[0]-12),.6),.10)
        if step%8 in(2,4,5,7): add(s,mar(n(c[step%3]+12)),.05)
        if step%2==1: add(s,hat(),.05)
        if not end and step%8 in(0,4): add(s,kick(),.16)
        if end and step%2==0: add(s,mar(n(c[(step//2)%3]+7+12),.7),.05)
    elif step%4==0: add(s,mar(n([45,44,45,48][(step//8)%4]),.9),.11)
    if h and step%8 in(0,3,6): add(s,kick(),.38)
    if h and step%8 in(2,5): add(s,clap(),.3)
    step+=1; s=step*B
def ding(): 
    tt=np.arange(int(1.1*SR))/SR; return (np.sin(2*np.pi*1318*tt)+.5*np.sin(2*np.pi*2637*tt))*np.exp(-tt*5)
for k in('03','04','05','19'): add(at[k]['t']+.05,ding(),.05)
tt=np.arange(int(1.0*SR))/SR; add(blackout-.1,np.sin(2*np.pi*(320*tt-130*tt**2))*np.exp(-tt*2.2),.2); add(blackout-.1,kick(),.5)
for c in tl: m=int(.16*SR); add(c['end']-.08,bp(rng.normal(size=m),800,4000)*np.sin(np.pi*np.linspace(0,1,m))**2,.05)
mix=V+M*.9; mix=np.tanh(mix*1.5)/1.3
mix.astype('<f4').tofile('m.raw')
subprocess.run(f'ffmpeg -y -v error -f f32le -ar {SR} -ac 1 -i m.raw -af loudnorm=I=-14:TP=-1.5:LRA=9 -ar 48000 -c:a aac -b:a 192k a/mix.m4a',shell=True,check=True)
json.dump(dict(D=D,blackout=blackout,tl=tl),open('tl.json','w'),ensure_ascii=False); print(round(D,2)); print([(c['id'],c['t'],c['d']) for c in tl])
