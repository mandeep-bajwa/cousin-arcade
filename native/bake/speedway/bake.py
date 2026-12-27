import subprocess,time,base64,json,sys,os
from playwright.sync_api import sync_playwright
O='/home/claude/godot/speedway/art/'; [os.makedirs(O+d,exist_ok=True) for d in('stage','pic','icon')]
s=subprocess.Popen(['python3','-m','http.server','8162'],cwd='/tmp/bake',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=8000']); g=b.new_page(); g.set_default_timeout(600000); g.on('console',lambda m:print(m.type,m.text[:200]) if 'GPU' not in m.text else 0); g.on('pageerror',lambda e:print('ERR',str(e)[:500],(e.stack or '')[:600])); g.goto('http://localhost:8162/')
    for t in (sys.argv[1].split(',') if len(sys.argv)>1 else ['beach','jungle','snow','space','planet','world','neon']):
        for race in (True,False):
            j,u=g.evaluate('([a,b])=>track(a,b)',[t,race]); n=f"{t}-{'race' if race else 'arena'}"; J=json.loads(j); open(O+f'stage/{n}.json','w').write(j); d=base64.b64decode(u); open(O+f'stage/{n}.bin','wb').write(d)
            print(n,len(d)//1000,'KB geo',len(J['geo']),'mats',len(J['mat']),'inst',len(J['inst']),sum(i['n'] for i in J['inst']),J.get('odd'),[m['t'] for m in J['mat'] if 'un' in m],flush=True)
    open(O+'pic/detail.png','wb').write(base64.b64decode(g.evaluate('det()').split(',')[1]))
    for i in range(g.evaluate('picsN()')): open(O+f'pic/{i}.png','wb').write(base64.b64decode(g.evaluate('i=>picAt(i)',i).split(',')[1]))
    for k,v in g.evaluate('things()').items(): open(O+f'car/{k}.glb','wb').write(base64.b64decode(v))
    for k,v in g.evaluate('icons()').items(): open(O+f'icon/{k}.webp','wb').write(base64.b64decode(v.split(',')[1]))
s.kill()
