import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for k in sys.argv[1:]:
        pg=b.new_page(viewport={'width':1080,'height':1920});pg.on('pageerror',lambda e:print('ERR',k,e));pg.goto(f'file:///home/claude/canal/s{k}.html')
        ds=pg.evaluate('S.map(s=>s[0])');print(k,ds,sum(ds));a=0;ims=[]
        for d in ds:
            for f in(.33,.9):pg.evaluate(f'frame({a+d*f})');ims.append(Image.open(io.BytesIO(pg.screenshot())).resize((324,576)))
            a+=d
        o=Image.new('RGB',(324*7,1152))
        for i,m in enumerate(ims):o.paste(m,(324*(i//2),576*(i%2)))
        o.save(f'sheet{k}.png')
