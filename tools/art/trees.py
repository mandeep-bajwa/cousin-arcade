# python3 trees.py <cache> <out> <node_modules>
import sys,json,os,base64,threading,http.server,functools,subprocess,cv2,numpy as np
from playwright.sync_api import sync_playwright
C,O,NM=map(os.path.abspath,sys.argv[1:4]); only=sys.argv[4:]; HERE=os.path.dirname(os.path.abspath(__file__)); os.makedirs(O+'/tree',exist_ok=True)
L=dict(island1=('island_tree_01',dict(k=72,solid='island_tree_01$')),island2=('island_tree_02',dict(k=64,solid='island_tree_02$')),island3=('island_tree_03',dict(k=80,solid='island_tree_03$')),small=('tree_small_02',dict(k=64,solid='trunk')),jacaranda=('jacaranda_tree',dict(k=80,solid='trunk')),firA=('fir_tree_01',dict(k=96,solid='bark|trunk',keep='01_a',tilt=.7)),firB=('fir_tree_01',dict(k=80,solid='bark|trunk',keep='01_b',tilt=.7)),firC=('fir_tree_01',dict(k=64,solid='bark|trunk',keep='01_c',tilt=.7)))
def get(u,f):
    f=os.path.join(C,f); os.makedirs(os.path.dirname(f),exist_ok=True)
    if not os.path.exists(f): subprocess.run(['curl','-sfL','--retry','3','-A','Mozilla/5.0 RajahsArcade','-o',f,u],check=True)
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,p):
        p=p.split('?')[0]
        return NM+p[3:] if p.startswith('/nm/') else C+p[2:] if p.startswith('/c/') else HERE+p
    def log_message(s,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8155),H); threading.Thread(target=sv.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    for n,(k,o) in L.items():
        if only and n not in only: continue
        if not only and os.path.exists(f'{O}/tree/{n}.json'): continue
        fs=json.load(open(f'{C}/files-{k}.json'))['gltf']; r=(fs.get('1k') or list(fs.values())[0])['gltf']; get(r['url'],f'm/{k}/x.gltf'); [get(v['url'],f'm/{k}/{p}') for p,v in r.get('include',{}).items()]
        F=json.load(open(f'{C}/files-{k}.json')); ak=[q for q in F if q in('leaves_alpha','twig_alpha')]
        if ak: q=F[ak[0]]['1k']; u=(q.get('png') or q.get('jpg'))['url']; a=f'm/{k}/alpha'+os.path.splitext(u)[1]; get(u,a); o['alpha']='/c/'+a
        br=pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--js-flags=--max-old-space-size=8000']); g=br.new_page(); g.set_default_timeout(560000); g.on('console',lambda m:print('  ',m.text[:200]) if m.type=='error' else None); g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
        g.goto('http://127.0.0.1:8155/trees.html'); g.wait_for_function('window.ready'); d=g.evaluate('([u,o])=>bake(u,o)',[f'/c/m/{k}/x.gltf',o]); br.close()
        im=cv2.imdecode(np.frombuffer(base64.b64decode(d.pop('atlas')),np.uint8),-1).astype(np.float32); a=im[...,3:]/255; rgb=im[...,:3]
        # spread leaf colour into the see-through parts, so edges do not go dark
        acc=rgb*a; w=a.copy(); fill=rgb.copy(); done=a>.5
        for s in (3,9,27,81): b=cv2.blur(acc,(s,s)); q=cv2.blur(w,(s,s))[...,None]; ok=(~done[...,0])&(q[...,0]>.004); fill[ok]=(b/np.maximum(q,1e-4))[ok]; done|=ok[...,None]
        m=(acc.sum((0,1))/w.sum())/255; d['mean']=[round(float(x**2.2),4) for x in m[::-1]]
        out=np.dstack([fill,im[...,3]]).clip(0,255).astype(np.uint8); cv2.imwrite(f'{O}/tree/{n}.webp',out,[cv2.IMWRITE_WEBP_QUALITY,90]); open(f'{O}/tree/{n}_raw.glb','wb').write(base64.b64decode(d.pop('trunk'))); json.dump(d,open(f'{O}/tree/{n}.json','w')); print(n,d['tris'],'>',len(d['quads'])*2,'size',[round(x,1) for x in d['size']],'low',round(d['low'],1),os.path.getsize(f'{O}/tree/{n}.webp')//1000,'KB',flush=True)
