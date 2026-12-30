import subprocess,time,base64,json,sys
from playwright.sync_api import sync_playwright
# pictures of this track get names of their own, so the other tracks keep theirs
O='/home/claude/godot/speedway/art/'; T='reef'; s=subprocess.Popen(['python3','-m','http.server','8162'],cwd='/tmp/bake',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); time.sleep(1)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=8000']); g=b.new_page(); g.set_default_timeout(600000); g.on('console',lambda m:print(m.type,m.text[:300]) if 'GPU' not in m.text else 0); g.on('pageerror',lambda e:print('ERR',str(e)[:500],(e.stack or '')[:600])); g.goto('http://localhost:8162/')
    for race in (True,False):
        j,u=g.evaluate('([a,b])=>track(a,b)',[T,race]); n=f"{T}-{'race' if race else 'arena'}"; J=json.loads(j)
        for m in J['mat']:
            for k in ('map','emissiveMap','normalMap','roughnessMap','alphaMap','bumpMap'):
                if k in m: m[k]=T+str(m[k])
        open(O+f'stage/{n}.json','w').write(json.dumps(J,separators=(',',':'))); d=base64.b64decode(u); open(O+f'stage/{n}.bin','wb').write(d); print(n,len(d)//1000,'KB geo',len(J['geo']),'mats',len(J['mat']),'inst',len(J['inst']),sum(i['n'] for i in J['inst']),J.get('odd'),flush=True)
    for i in range(g.evaluate('picsN()')): open(O+f'pic/{T}{i}.png','wb').write(base64.b64decode(g.evaluate('i=>picAt(i)',i).split(',')[1]))
    for k,v in g.evaluate('things9()').items(): open(O+f'car/{k}.glb','wb').write(base64.b64decode(v)); print(k,len(v))
s.kill()
