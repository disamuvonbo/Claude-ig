import json,subprocess,numpy as np
from scipy.io import wavfile
sr=44100;PIT=dict(N=1.03,P=.86,G=1.2,M=1.13,L=.95,T=1.28,C=.9,D=1.24,B=.93)
def clip(i,p):
    raw=subprocess.run(['ffmpeg','-loglevel','error','-i',f'../claude-ig/voz/audio/{i}.flac','-af',f'aresample=44100,asetrate={int(44100*p)},aresample=44100,atempo={1/p:.4f},highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80','-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(raw,'<f4').astype(float);k=np.flatnonzero(np.abs(x)>.024*np.abs(x).max());x=x[max(0,k[0]-800):k[-1]+2500];return x*.8/np.abs(x).max()
T=0;n=0;shots=[];vo=[]
for l in open('guion.txt',encoding='utf8'):
    l=l.strip()
    if not l:continue
    if l.startswith('##'):
        shots.append(dict(n=l[3:],s=T,l=[]));continue
    w,p,*t=l.split('|');T+=float(p)*1.15
    if w=='-':continue
    n+=1;x=clip(f'l_{n:03d}',PIT[w]);vo.append((T,x));e=T+len(x)/sr
    shots[-1]['l'].append(dict(w=w,t=t[0],s=round(T-shots[-1]['s'],3),e=round(e-shots[-1]['s'],3)));T=e+.06
for i,s in enumerate(shots):s['d']=round((shots[i+1]['s'] if i+1<len(shots) else T+.3)-s['s'],3);s['s']=round(s['s'],3)
D=T+.3;v=np.zeros(int(D*sr)+sr)
for t,x in vo:i=int(t*sr);v[i:i+len(x)]+=x
wavfile.write('voz.wav',sr,(v*32000).clip(-32767,32767).astype(np.int16))
open('tim.js','w').write('const TIM='+json.dumps(shots,ensure_ascii=False)+';');print(len(shots),round(D,1))
