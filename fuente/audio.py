import numpy as np
from scipy.io import wavfile
sr=44100;D=37.6;n=int(sr*D);m=np.zeros(n+sr);rng=np.random.default_rng(3)
def add(t,w,g=1):
    i=int(t*sr);w=w[:max(0,len(m)-i)];m[i:i+len(w)]+=w*g
def tt(d):return np.arange(int(sr*d))/sr
hz=lambda k:440*2**((k-69)/12)
def pluck(k,d=.4):
    t=tt(d);f=hz(k);return (np.sin(2*np.pi*f*t)+.45*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.2*np.sin(8*np.pi*f*t)*np.exp(-t*20))*np.exp(-t*8)*np.minimum(1,t/.004)
def hat():t=tt(.05);return np.diff(rng.normal(size=len(t)+1))*np.exp(-t*90)
def kick():t=tt(.18);return np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*30))))*np.exp(-t*18)
def pop(f=500):t=tt(.12);return np.sin(2*np.pi*(f*t+2500*t*t))*np.exp(-t*32)
def whoosh(d=.3):
    t=tt(d);x=np.convolve(rng.normal(size=len(t)),np.ones(12)/12,'same');return x*np.sin(np.pi*t/d)**2
b=60/116
prog=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]]
mel=[76,None,79,76,None,72,74,None, 72,None,76,72,None,69,71,72, 69,None,72,77,None,76,74,72, 74,None,71,74,79,None,78,79]
starts=[0,3.6,8.2,13,16.8,21.2,27.2,32.2]
k=0
while k*b/2<D-1.2:
    t=k*b/2;c=prog[(k//8)%4];quiet=8.2<=t<16.8
    if k%4==0:add(t,pluck(c[0]-12 if quiet else c[0],.6),.34);
    if k%4==2:add(t,pluck(c[0]+7,.4),.24)
    if k%2==1:[add(t,pluck(x,.22),.075) for x in c[1:]]
    if not quiet:
        if k%4==0:add(t,kick(),.4)
        add(t,hat(),.035)
    x=mel[k%32]
    if x:add(t,pluck(x-(12 if quiet else 0),.35),.13)
    k+=1
add(D-1.1,sum(pluck(x,1.1) for x in(48,60,64,67,72)),.2)
for s in starts[1:]:add(s-.12,whoosh(),.5)
for t in[0,3.7,4.1,5.9,6.0,8.3,10.5,13.1,16.9,18.8,21.3,21.5,22.2,23.4,24.7,25.9,27.3,28.7,29.9,32.25,33.3,33.7,35.7]:add(t,pop(420+rng.integers(0,200)),.3)
def voice(a,e,base):
    t=a
    while t<e:
        d=.07;q=tt(d);f=base*rng.uniform(.85,1.25);w=np.sign(np.sin(2*np.pi*f*q))*.5+np.sin(2*np.pi*f*q);w=np.convolve(w,np.ones(18)/18,'same');add(t,w*np.sin(np.pi*q/d),.17);t+=.095
voice(18.8,20.3,170);voice(21.4,22.7,170);voice(27.4,28.3,170);voice(29.9,30.7,150);voice(33.8,35.1,390)
for t in np.arange(9.8,12.8,.27):add(t,kick(),.3)
m=m[:n];m[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr));m=np.tanh(m*1.5);m*=.85/abs(m).max()
wavfile.write('a.wav',sr,(m*32767).astype(np.int16))
