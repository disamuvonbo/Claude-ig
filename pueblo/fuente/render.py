import sys,json,base64,subprocess,time,os
from playwright.sync_api import sync_playwright
D=json.load(open('tl.json')); tl=D['tl']
def go(fn):
    with sync_playwright() as p:
        b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--allow-file-access-from-files"])
        pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',e)); pg.on('console',lambda m:print('LOG',m.text) if m.type=='error' else None)
        pg.goto('file://'+os.path.abspath('index.html')); pg.evaluate('d=>init(d)',D); fn(pg); b.close()
def bounds(i): return (0 if i==0 else round((tl[i]['t']-.06)*30)), (int(D['D']*30) if i==len(tl)-1 else round((tl[i+1]['t']-.06)*30))
if sys.argv[1]=='test':
    import io; from PIL import Image
    ids=sys.argv[2].split(','); fr=[float(x) for x in sys.argv[3].split(',')]; ims=[]
    def f(pg):
        t0=time.time()
        for i,c in enumerate(tl):
            if ids!=['all'] and c['id'] not in ids: continue
            a,b=bounds(i)
            for q in fr: ims.append(Image.open(io.BytesIO(base64.b64decode(pg.evaluate('f=>shot(f)',int(a+(b-a-1)*q))))))
        print('s/frame',(time.time()-t0)/len(ims))
    go(f); w=int(sys.argv[4]); h=w*16//9; n=int(sys.argv[5]); S=Image.new('RGB',(w*n,h*-(-len(ims)//n)))
    for k,im in enumerate(ims): S.paste(im.resize((w,h)),(k%n*w,k//n*h))
    S.save('test.jpg',quality=90)
else:
    k,n=int(sys.argv[2]),int(sys.argv[3])
    def f(pg):
        for i,c in enumerate(tl):
            if i%n!=k: continue
            o=f"v/{c['id']}.mp4"
            if os.path.exists(o): continue
            a,b=bounds(i); ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p','-video_track_timescale','15360',o[:-4]+'.tmp.mp4'],stdin=subprocess.PIPE)
            for q in range(a,b): ff.stdin.write(base64.b64decode(pg.evaluate('f=>shot(f)',q)))
            ff.stdin.close()
            if ff.wait()==0: os.rename(o[:-4]+'.tmp.mp4',o)
            print(c['id'],flush=True)
    go(f)
