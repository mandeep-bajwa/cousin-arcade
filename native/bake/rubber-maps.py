import base64,re
from playwright.sync_api import sync_playwright
M=open('/home/claude/godot/games-js/rubber/maps.js').read()
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.on('pageerror',lambda e:print('ERR',e)); g.set_content('<p>'); g.add_script_tag(content='const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));'+M+';window.go=i=>{useMap(i);const c=document.createElement("canvas");c.width=2560;c.height=Math.round(2560*(2*HZ+12)/(2*HX+16));paintMap(c.getContext("2d"),c.width,c.height,MAP);return c.toDataURL("image/png")};window.chk=i=>{useMap(i);return MAP.at.map(a=>land(a[0],a[1],6)).concat(MAP.nodes.map(n=>land(n[0],n[1],2.6)))}')
    for i in range(1,5): d=g.evaluate(f'go({i})'); open(f'/home/claude/godot/rubber/art/pic/war{i}.png','wb').write(base64.b64decode(d.split(',')[1])); print(i,len(d),g.evaluate(f'chk({i})'))
