import sys,subprocess,os
from playwright.sync_api import sync_playwright
p0=int(sys.argv[1]);N=int(float(sys.argv[2])*30);C=600;parts=[k for k in range(-(-N//C)) if k%2==p0]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1920,'height':1080});pg.goto('file:///home/claude/largo/l.html');pg.wait_for_timeout(300)
    for k in parts:
        o=f'p{k:02d}.mp4'
        if os.path.exists(o):continue
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','21','-preset','veryfast','-pix_fmt','yuv420p',f't_{o}'],stdin=subprocess.PIPE)
        for i in range(k*C,min(N,(k+1)*C)):pg.evaluate(f'frame({i/30})');f.stdin.write(pg.screenshot(type='jpeg',quality=92))
        f.stdin.close()
        if f.wait()==0:os.rename('t_'+o,o)
