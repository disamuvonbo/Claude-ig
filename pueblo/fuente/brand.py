import base64,io,json,os
from PIL import Image
from playwright.sync_api import sync_playwright
D=json.load(open('tl.json'))
JS='''([k])=>{stk.length=0;m=I();const o=out.getContext('2d');
if(k==0){for(let i=0;i<5;i++)cloud((i%2?1:-1)*(3+i),1.5+i,-9,1.6);hero({y:0,r:.18,brow:.7,mouth:.75,sweat:.3,lean:.1});flush(C([.1,2.15,5.6],[.03,1.95,0],46),{...DAY,a:col('#ff8a3c'),b:col('#ffd166'),fog:col('#ffd166')},8)}
if(k==1){town(6);flush(C([0,16,26],[0,9,-8],62),DAY,45)}
if(k==2){for(let i=0;i<5;i++)any(i*2+1,{x:-2.4+i*1.2,z:-1.3,mouth:.9,smile:1,blink:i%2,y:0});hero({brow:.5,mouth:.1,z:1});G.d('box',0,-.5,0,60,1,60,'#6cc24a');flush(C([0,2.2,13],[0,2,0],46),DAY,14)}
return cv.toDataURL('image/png').slice(22)}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--allow-file-access-from-files"])
    pg=b.new_page(); pg.goto('file://'+os.path.abspath('index.html')); pg.evaluate('d=>init(d)',D)
    im=[Image.open(io.BytesIO(base64.b64decode(pg.evaluate(JS,[k])))).convert('RGB') for k in range(3)]
    im[0].crop((0,420,1080,1500)).resize((800,800),Image.LANCZOS).save('foto-de-perfil.png')
    im[2].crop((0,480,1080,1480)).save('grupo.png'); im[1].save('pueblo.png')
    pg=b.new_page(viewport={'width':2560,'height':1440})
    pg.goto('file://'+os.path.abspath('index.html'))
    pg.set_content(f'''<style>@font-face{{font-family:Mo;src:url(data:font/ttf;base64,{base64.b64encode(open('mont.ttf','rb').read()).decode()});font-weight:100 900}}body{{margin:0;width:2560px;height:1440px;background:linear-gradient(#2f8fe8,#9bd9ff 62%,#6cc24a 62%);position:relative;overflow:hidden;font-family:Mo}}
    i{{position:absolute;bottom:550px;border-radius:14px 14px 0 0;background-image:linear-gradient(#ffffff88,#ffffff88);background-size:0 0}}
    .t{{position:absolute;left:507px;width:1546px;top:508px;height:424px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#fff;font-weight:900;font-size:150px;line-height:1.02;-webkit-text-stroke:26px #0d1020;paint-order:stroke fill}}.t b{{color:#ffd21f}}.t small{{font-size:54px;-webkit-text-stroke:14px #0d1020;margin-top:26px}}</style>
    <body>'''+''.join(f'<i style="left:{k*200-20}px;width:180px;height:{180+(k*137)%330}px;background-color:{c}"></i>' for k,c in enumerate(['#ff8a5c','#ffd166','#6fcf97','#5fb4f0','#c792ea','#ff7fa8','#f6efe0','#4fd1c5']*2) if k<13)+'''<div class=t><div>TODOS <b>MENOS NILO</b></div><small>Un pueblo. Una regla absurda. Un niño cansado.</small></div>''')
    pg.wait_for_timeout(500); pg.screenshot(path='banner.png'); b.close()
a=Image.open('foto-de-perfil.png').resize((500,500)); c=Image.open('banner.png').resize((889,500)); S=Image.new('RGB',(1389,500)); S.paste(a,(0,0)); S.paste(c,(500,0)); S.save('brand.jpg')
