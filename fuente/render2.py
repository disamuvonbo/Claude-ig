import sys,subprocess
from playwright.sync_api import sync_playwright
v=sys.argv[1];part=int(sys.argv[2]);N=int(sys.argv[3]);a,b=(0,N//2) if part==0 else (N//2,N)
ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','veryfast','-pix_fmt','yuv420p',f'v{v}_{part}.mp4'],stdin=subprocess.PIPE)
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=br.new_page(viewport={'width':1080,'height':1920});pg.goto('file:///home/claude/canal/s'+v+'.html')
    for f in range(a,b):
        pg.evaluate(f'frame({f/30})');ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
ff.stdin.close();sys.exit(ff.wait())
