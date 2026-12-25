# Draws the animated pictures for the chat. Needs Playwright with Chromium, and Pillow.
import base64, io, os
from PIL import Image
from playwright.sync_api import sync_playwright
here=os.path.dirname(os.path.abspath(__file__)); out=os.path.join(here,'..','gifs')
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.goto('file://'+here+'/gifs.html')
    f=base64.b64encode(open(here+'/../fonts/bagel.woff2','rb').read()).decode()
    g.evaluate("async f=>{const q=new FontFace('Bagel','url(data:font/woff2;base64,'+f+')');await q.load();document.fonts.add(q)}",f)
    sheet=None; ks=g.evaluate('keys')
    for n,k in enumerate(ks):
        F=[Image.open(io.BytesIO(base64.b64decode(g.evaluate('([k,i])=>frame(k,i)',[k,i]).split(',')[1]))).convert('RGB') for i in range(16)]
        pal=Image.new('RGB',(800,800)); [pal.paste(x,((i%4)*200,(i//4)*200)) for i,x in enumerate(F)]; pal=pal.quantize(64,dither=0)
        Q=[x.quantize(palette=pal,dither=0) for x in F]; Q[0].save(f'{out}/{k}.gif',save_all=True,append_images=Q[1:],duration=60,loop=0,optimize=False,disposal=1)
        sheet=sheet or Image.new('RGB',(200*7,200*((len(ks)+6)//7))); sheet.paste(F[9],((n%7)*200,(n//7)*200)); print(k,os.path.getsize(f'{out}/{k}.gif')//1024,'KB')
    sheet.save('/tmp/dev/gifs.png')
