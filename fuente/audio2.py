import numpy as np,sys
V=int(sys.argv[1])
C={2:dict(D=32.6,bpm=100,tr=-3,minor=1,st=[0,3.6,8.4,12.8,17.6,22.2,26.2],q=(8.4,12.8),pops=[2,5.8,10.6,10,14.9,19.9,26.7,29.6],v=[(6.1,7.9,390),(13.0,14.4,260),(15.1,16.5,390),(17.8,19.1,390),(20,21,390),(26.8,28.7,170)],fast=(22.3,23.7,.07)),3:dict(D=33.8,bpm=128,tr=2,minor=0,st=[0,3.6,8.8,14,18.8,23,29.6],q=(23,26.2),pops=[3.75,5.8,9,11.3,14.1,16.3,18.9,20.8,23.2,24.6,26.4,29.8],v=[(3.9,5.3,260),(9.1,10.7,260),(16.5,17.6,330),(23.2,23.9,300),(24.7,25.4,260)],fast=(0,0,1)),4:dict(D=35.0,bpm=92,tr=-5,minor=1,st=[0,3.8,8.8,13.4,18.2,22.4,28.6],q=(13.4,22.4),pops=[1.2,3.9,6.2,9.1,10.8,13.6,15.8,18.3,19.9,22.5,24.1,25.7,28.7,30.6,32.3],v=[(10.9,12.2,190),(13.7,15.2,300),(22.6,26.9,150),(30.7,31.8,150)],fast=(0,0,1))}[V]
from scipy.io import wavfile
sr=44100;D=C['D'];n=int(sr*D);m=np.zeros(n+sr);rng=np.random.default_rng(3)
def add(t,w,g=1):
    i=int(t*sr);w=w[:max(0,len(m)-i)];m[i:i+len(w)]+=w*g
def tt(d):return np.arange(int(sr*d))/sr
hz=lambda k:440*2**((k+C['tr']-69)/12)
def pluck(k,d=.4):
    t=tt(d);f=hz(k);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(8*np.pi*f*t)*np.exp(-t*20))*np.exp(-t*8)*np.minimum(1,t/.004)
def hat():t=tt(.05);return np.diff(rng.normal(size=len(t)+1))*np.exp(-t*90)
def kick():t=tt(.18);return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*30))))*np.exp(-t*18)
def pop(f=500):t=tt(.12);return np.sin(2*np.pi*(f*t+2500*t*t))*np.exp(-t*32)
def whoosh(d=.3):
    t=tt(d);x=np.convolve(rng.normal(size=len(t)),np.ones(12)/12,'same');return x*np.sin(np.pi*t/d)**2
b=60/C['bpm']
prog=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]]
mel=[76,None,79,76,None,72,74,None, 72,None,76,72,None,69,71,72, 69,None,72,77,None,76,74,72, 74,None,71,74,79,None,78,79]
starts=C['st']
if C['minor']:
    prog=[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]] if V==2 else [[45,57,60,64],[43,59,62,67],[41,57,60,65],[40,56,59,64]]
    mel=[69,None,72,71,69,None,None,64, 65,None,69,68,65,None,None,60, 62,65,69,None,72,None,71,69, 68,None,71,None,76,None,75,76] if V==2 else [76,None,None,74,72,None,71,None, 74,None,None,72,71,None,67,None, 72,None,None,71,69,None,65,None, 68,69,71,None,68,None,64,None]
else:
    prog=[[48,60,64,67],[43,59,62,67],[45,57,60,64],[41,57,60,65]]
    mel=[79,76,None,72,76,None,79,None, 74,71,None,67,71,None,74,None, 72,None,76,None,81,79,76,None, 77,None,76,74,72,None,74,76]
k=0
while k*b/2<D-1.2:
    t=k*b/2;c=prog[(k//8)%4];quiet=C['q'][0]<=t<C['q'][1]
    if k%4==0:add(t,pluck(c[0]-12 if quiet else c[0],.6),.34);
    if k%4==2:add(t,pluck(c[0]+7,.4),.24)
    if k%2==1:[add(t,pluck(x,.22),.075) for x in c[1:]]
    if not quiet:
        if k%4==0:add(t,kick(),.4)
        add(t,hat(),.035)
    x=mel[k%32]
    if x:add(t,pluck(x-(12 if quiet else 0),.35),.13)
    k+=1
add(D-1.1,sum(pluck(x,1.1) for x in((45,57,60,64,69) if C['minor'] else (48,60,64,67,72))),.2)
for s in starts[1:]:add(s-.12,whoosh(),.5)
for t in C['pops']:add(t,pop(420+rng.integers(0,200)),.3)
def voice(a,e,base):
    t=a
    while t<e:
        d=.07;q=tt(d);f=base*rng.uniform(.85,1.25);w=np.sign(np.sin(2*np.pi*f*q))*.5+np.sin(2*np.pi*f*q);w=np.convolve(w,np.ones(18)/18,'same');add(t,w*np.sin(np.pi*q/d),.17);t+=.095
for x in C['v']:voice(*x)
f=C['fast']
for t in np.arange(f[0],f[1],f[2]):add(t,pop(700+t%1*200),.16)
if V==3:add(11.2,sum(pluck(x,.9) for x in(30,31,36)),.4)
if V==4:
    r=rng.normal(size=int(sr*6.6));r=np.convolve(r,np.ones(5)/5,'same');add(15.7,r*np.minimum(1,np.arange(len(r))/sr/.5)*np.minimum(1,np.arange(len(r))[::-1]/sr/.5),.05);add(20,sum(pluck(x,1.2) for x in(64,68,71,76)),.15)
m=m[:n];m[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr));m=np.tanh(m*1.5);m*=.85/abs(m).max()
wavfile.write(f'a{V}.wav',sr,(m*32767).astype(np.int16))
