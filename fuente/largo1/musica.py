import json,numpy as np
from scipy.io import wavfile
sr=44100;S=json.loads(open('tim.js').read()[10:-1]);D=S[-1]['s']+S[-1]['d'];rng=np.random.default_rng(5);m=np.zeros(int((D+3)*sr));fx=np.zeros_like(m)
def add(b,t,w,g):i=int(max(0,t)*sr);w=w[:len(b)-i];b[i:i+len(w)]+=w*g
tt=lambda d:np.arange(int(sr*d))/sr
hz=lambda k:440*2**((k-69)/12)
def pl(k,d=.5,c=7):t=tt(d);f=hz(k);return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t*9)+.15*np.sin(8*np.pi*f*t)*np.exp(-t*20))*np.exp(-t*c)*np.minimum(1,t/.004)
def pad(k,d):t=tt(d);f=hz(k);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*1.003*t))*np.sin(np.pi*np.clip(t/d,0,1))**.6
kick=lambda:(lambda t:np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*30))))*np.exp(-t*18))(tt(.18))
hat=lambda:np.diff(rng.normal(size=int(sr*.05)+1))*np.exp(-tt(.05)*90)
pop=lambda f=500:(lambda t:np.sin(2*np.pi*(f*t+2500*t*t))*np.exp(-t*32))(tt(.12))
def who():t=tt(.3);return np.convolve(rng.normal(size=len(t)),np.ones(12)/12,'same')*np.sin(np.pi*t/.3)**2
at={s['n']:s for s in S};A=lambda n,l=0,o=0:at[n]['s']+(at[n]['l'][l]['s'] if at[n]['l'] else 0)+o
M=[('movil','alegre',112,0),('sospecha','misterio',90,-3),('titulo','alegre',126,2),('investiga','misterio',96,0),('cama','noche',80,-5),('arbusto','misterio',104,-2),('banco','misterio',92,-4),('ascenso','jazz',104,3),('trabajo1','rapido',138,0),('brunocasa','jazz',96,-2),('llora','rapido',132,2),('tarde','triste',66,0),('pata','alegre',108,5),('gato','misterio',88,-3),('final','alegre',118,0)]
PR=dict(alegre=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]],misterio=[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]],noche=[[45,57,64,71],[41,57,64,69],[38,57,65,69],[40,56,62,71]],jazz=[[41,57,60,64],[43,57,59,65],[40,55,59,62],[45,55,60,64]],rapido=[[45,57,60,64],[43,59,62,67],[41,57,60,65],[40,56,59,64]],triste=[[41,57,60,64],[43,59,62,67],[40,55,59,64],[45,57,60,64]])
ME=dict(alegre=[76,0,79,76,0,72,74,0,72,0,76,72,0,69,71,72,69,0,72,77,0,76,74,72,74,0,71,74,79,0,78,79],misterio=[69,0,0,72,71,0,69,0,65,0,0,69,68,0,65,0,62,0,65,0,69,0,68,0,64,0,68,0,71,0,0,0],noche=[76,0,0,0,71,0,0,0,72,0,0,0,69,0,0,0,65,0,0,0,69,0,0,0,68,0,0,0,71,0,0,0],jazz=[72,0,76,0,0,74,72,0,71,0,74,0,0,72,69,0,67,0,71,0,0,69,67,0,72,0,0,71,69,0,0,0],rapido=[69,72,76,72,69,72,76,79,71,74,79,74,71,74,79,83,69,72,77,72,69,72,77,81,68,71,76,71,68,71,76,80],triste=[72,0,0,0,76,0,74,0,71,0,0,0,74,0,0,0,71,0,0,0,67,0,69,0,72,0,0,0,0,0,0,0])
for i,(n,k,bpm,tr) in enumerate(M):
    a=at[n]['s'];b=at[M[i+1][0]]['s'] if i+1<len(M) else D;h=60/bpm/2;j=0;seg=np.zeros(int((b-a+2)*sr))
    while j*h<b-a-.05:
        t=j*h;c=[x+tr for x in PR[k][(j//8)%4]];x=ME[k][j%32]
        if k in('triste','noche'):
            if j%8==0:[add(seg,t,pad(q,h*8.6),.07) for q in c[1:]];add(seg,t,pl(c[0],2,2),.25)
            if k=='triste':add(seg,t,pl(c[1+j%3],.9,4),.08)
        else:
            if j%4==0:add(seg,t,pl(c[0],.6),.3)
            if j%4==2:add(seg,t,pl(c[0]+7,.4),.2)
            if j%2 and k!='misterio':[add(seg,t,pl(q,.22),.06) for q in c[1:]]
            if k!='misterio':
                if j%4==0:add(seg,t,kick(),.3)
                add(seg,t,hat(),.03)
        if x:add(seg,t,pl(x+tr,.9 if k in('triste','noche') else .35,4 if k in('triste','noche') else 7),.12)
        j+=1
    e=int((b-a)*sr);f=int(.35*sr);seg[e:e+f]*=np.linspace(1,0,f);seg[e+f:]=0;add(m,a,seg,1)
for s in S[1:]:add(fx,s['s']-.12,who(),.35)
for s in S:
    for l in s['l']:
        if l['w']!='N':add(fx,s['s']+l['s'],pop(420+rng.integers(0,200)),.16)
def ring(t,f=1):
    for q in range(3):[add(fx,t+q*.42+z*.07,pl(88+12*(z%2)*0+z%2*3,.12,20),.12*f) for z in range(4)]
ring(A('cama',1,1.0));ring(A('llamada',0,2.2),.7)
t=tt(.5);add(fx,A('pasillo',2,1.65),np.sign(np.sin(2*np.pi*(900*t+500*np.sin(t*14)/14)))*np.exp(-t*5)*.5,.35)
for q in(.3,1.0):add(fx,A('espejo',0,q),hat(),.1)
add(fx,A('trabajo2',2,1.8),kick(),.8);add(fx,A('trabajo2',2,1.8),pl(40,.4),.3)
for i,c in enumerate((72,76,79,84)):add(fx,A('arregla',3,.1+i*.08),pl(c,.8,4),.16);add(fx,A('escritura',5,.3+i*.1),pl(c,1.2,3),.12)
add(fx,A('gato',1,-.5),pop(900),.5);add(fx,A('sospecha',0,1.9),pop(700),.4)
for i in range(5):add(fx,A('banco',0,.3+i*.3),kick(),.2)
_,v=wavfile.read('voz.wav');v=v/32767;n=int(D*sr);v=np.pad(v,(0,n))[:n];m=m[:n];fx=fx[:n]
e=np.convolve(np.abs(v),np.ones(8000)/8000,'same');g=1-.66*np.clip(e/.05,0,1);g=np.convolve(g,np.ones(6000)/6000,'same')
m*=.5/np.abs(m).max();o=m*g*.75+fx*.8+v;o[-sr:]*=np.linspace(1,0,sr);o=np.tanh(o*1.15);o*=.92/np.abs(o).max()
wavfile.write('mix.wav',sr,(o*32767).astype(np.int16));print('ok',round(D,1))
