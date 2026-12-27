#!/usr/bin/env python3
"""Puts Cousin Crossfire's own page together for Godot. The rules, menus and tables stay as they are; the picture and the sound are exchanged."""
import re, os, sys; sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); import pc
S = open('/home/claude/cousin-arcade/games/cousin-crossfire/index.html').read(); H = os.path.dirname(os.path.abspath(__file__)) + '/'; O = '/home/claude/godot/cross/js/'; os.makedirs(O, exist_ok=True); me = lambda n: open(H + n).read()
def swap(s, a, b): assert a in s, a[:100]; return s.replace(a, b, 1)
def cut(s, a, b, new): i = s.index(a); j = s.index(b, i + len(a)); return s[:i] + new + s[j:]
scr = re.findall(r'<script(?: src="[^"]*")?>([\s\S]*?)</script>', S); net = [x for x in scr if 'Peer-to-peer tables' in x][0]; g = max((x for x in scr if 'const ARMS' in x), key=len)
g = cut(g, "let retro=store.get('retro')", 'function fx(k,x,y,v){', me('sound3.js')); g = cut(g, 'function fx(k,x,y,v){', '/* ---------- photographed ground', '')
g = cut(g, '/* ---------- photographed ground', '/* ---------- drawing ---------- */', me('field3.js').replace('const PH={};for(const k in PC)PH[k]=hx(PC[k]);', 'const PH={};'))
g = cut(g, "const cv=$('cv')", 'const face=()', "const cv=$('cv');cv.live=2;const main=cv.getContext('2d');let c=main,vw=0,vh=0,sc=1;\n")
g = cut(g, '// on a very large screen the picture', 'let zoom=1;', "const size=()=>{const r=cv.getBoundingClientRect();vw=r.width;vh=r.height;cv.width=vw;cv.height=vh;setScale()};\n")
g = swap(g, "const mini=$('mini'),mc=", "const mini=$('mini');mini.live=2;const mc=")
g = cut(g, 'const range=(off,base', 'let breeze=0;', ''); g = cut(g, 'let layC=null', '// emblem and topper art', '')
g = cut(g, 'function pot(p,on){', '// a knocked-out player', ''); i = g.index("c.save();c.translate(x,y);c.strokeStyle='#14160f';c.lineWidth=3;c.beginPath();c.moveTo(-15,-3)"); j = g.index(" const k=Math.max(1,.72/sc);c.scale(k,k);c.font='700 13px '", i); g = g[:i] + 'drone3(p,i,x,y);c.save();c.translate(x,y+12);\n' + g[j:]
i = g.index("function shell(p){"); j = g.index(' if(p.y<-(vh/sc-H)-8)', i); g = g[:i] + 'for(const k in PC)PH[k]=hx(PC[k]);\nfunction shell(p){\n' + g[j:]
i = g.index("// a soft glow around bright things"); j = g.index('let fast=false;', i); g = g[:i] + g[j:]
g = swap(g, "if(was&&!document.hidden)keepUp(now-was);was=now;", ""); g = swap(g, "let was=0;", "")
g = swap(g, "for(const[z,k]of[[3.4,'#14160f'],[1.7,'#ffffff']]){", "for(const[z,k]of[[1.8,'#ffffff']]){"); g = swap(g, "\n drawMap();", "\n if(++map9%3===0)drawMap();"); g = swap(g, 'let fast=false;', 'let map9=0;let fast=false;')
# a bot thinks a little in every picture instead of all at once
g = swap(g, 'function botShot(S){', 'function*botPlan(S){'); g = swap(g, 'if(v>bs)bs=v,best=s}\n const e=hard', 'if(v>bs)bs=v,best=s;yield 0}\n const e=hard')
g = swap(g, '/* ---------- game flow ---------- */', "const botShot=S=>{const g=botPlan(S);let r;while(!(r=g.next()).done);return r.value};\nlet plan9=null;const ponder=()=>{const k=S.seed+'_'+S.round+'_'+S.n+'_'+S.turn;if(!plan9||plan9.k!==k||plan9.S!==S)plan9={k,S,g:botPlan(S),r:null};if(plan9.r)return true;const t=clock9();do{const r=plan9.g.next();if(r.done){plan9.r=r.value;return true}}while(clock9()-t<2.5);return false};\n/* ---------- game flow ---------- */")
g = swap(g, "if(p.kind!=='human'&&(mode!=='online'||(table&&table.driver===me))&&w>(fast&&botsOnly()?450:1100)&&!thinking){thinking=true;commit(botShot(S));thinking=false}", "if(p.kind!=='human'&&(mode!=='online'||(table&&table.driver===me))&&!thinking&&ponder()&&w>(fast&&botsOnly()?450:1100)){thinking=true;const shot=plan9.r;plan9=null;commit(shot);thinking=false}")
g = swap(g, " shake*=Math.pow(.88,dt*60);const ox=vw/2+(Math.random()-.5)*shake,oy=vh-H*sc+(Math.random()-.5)*shake;offX=ox-vw/2;offY=oy-(vh-H*sc);", " shake*=Math.pow(.88,dt*60);const sx=(Math.random()-.5)*shake,sy=(Math.random()-.5)*shake,ox=vw/2+sx,oy=vh-H*sc+sy;const bx=cv.getBoundingClientRect();pose9=[X3(cam+(innerWidth/2-bx.left-vw/2-sx)/sc),(bx.top+vh+sy-innerHeight/2)/sc*U,innerHeight/sc*U,vh/sc*U];")
i = g.index(" if(retro){const q=Math.min(1,Math.max(.42,200/vh))"); j = g.index(" {const t=trail();if(t){", i); g = g[:i] + " c=main;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,vw,vh);scene3(dt);blow(dt);world();\n" + g[j:]
i = g.index("S.players.forEach((q,i)=>pot(q,"); j = g.index(' if(can()&&!anim&&!ARMS[arm].self)', i); g = g[:i] + g[j:]
i = g.index(" fxs=fxs.filter(f=>(f.t+=dt)<f.l);"); j = g.index(" c.restore();if(retro){crunch()", i); g = g[:i] + " fxs=fxs.filter(f=>(f.t+=dt)<f.l);\n" + g[j:]; i = g.index(" c.restore();if(retro){crunch()"); j = g.index('\n', i); g = g[:i] + ' c.restore();' + g[j:]
g = swap(g, "c.font=`${z*u}px sans-serif`;c.textAlign='center';c.fillStyle='#fff';c.fillText(f.s,f.x,f.y-f.t*22);", "{const E=EMP[EMO.indexOf(f.s)],Z=z*u*1.15;if(E)c.drawImage(E,0,0,136,128,f.x-Z/2,f.y-f.t*22-Z*.85,Z,Z*.94)}")
g = swap(g, "const EMO=['", "const EMP=[0,1,2,3,4,5].map(i=>{const e=new Image();e.src='pic/emo'+i;e.width=136;e.height=128;return e}),EMO=['"); g = swap(g, 'aria-label="${EMN[i]}">${e}</button>', 'aria-label="${EMN[i]}"><img src="pic/emo${i}" style="width:32px;height:30px;display:block"></button>')
g = cut(g, '// F3 shows how fast', "if(/Electron", ''); g = swap(g, "if(/Electron\\//.test(navigator.userAgent)){$('quitB').hidden=false;$('quitB').onclick=()=>closeGame()}", "$('quitB').hidden=false;$('quitB').onclick=()=>cmd('quit');for(const q of['gfxB','gfxP'])$(q).onclick=()=>cmd('graphics');")
g = swap(g, "if(NET&&/^#[A-Z2-9]{5}$/i.test(location.hash)){$('code').value=location.hash.slice(1).toUpperCase();tab(true)}", "{const q=globalThis.START||{};if(q.name)$('nick').value=q.name.slice(0,12);if(NET&&/^[A-Z2-9]{5}$/i.test(q.room||'')){$('code').value=q.room.toUpperCase();tab(true);if($('nick').value)setTimeout(()=>$('codeGo').click(),60)}}")
i = g.index('function gFrame(t){'); j = g.index('\n', i); g = g[:i] + "function gFrame(t){if($('garage').hidden)return;gx=calm.matches?0:t/60;gd.clear();tank3(gd,0,0,0,{skin:gSkin.join('-'),col:0,ang:calm.matches?20:22+Math.sin(t/900)*12,x:gx},0,false,{yaw:.62+Math.sin(t/2600)*.75,f:1,k:1.18})}" + g[j:]
g = swap(g, "$(i).hidden=!PX.on||retro", "$(i).hidden=retro"); i = g.index('const hot=null;'); g = g[:i] + me('hooks.js') + '\n}\n'
g = swap(g, "`<i class=\"${i<lit?'on':''}\"></i>`", "`<i class=\"${i<lit?'on':''}\">${w<0?'◀':'▶'}</i>`")
g = pc.words(g); open(O + 'pre.js.txt', 'w').write(me('pre.js')); open(O + 'game.js.txt', 'w').write('(()=>{\n' + net + g + '\n})();')
h = re.sub(r'<script[\s\S]*?</script>', '', S); h = swap(h, 'body{margin:0;background:var(--plum)', 'body{margin:0;background:transparent'); h = swap(h, 'overflow:hidden;background:var(--mint)}', 'overflow:hidden}'); h = re.sub(r'<canvas id="gcv"[^>]*></canvas>', '<img id="gcv" src="pic/garage">', h); h = h.replace('#gcv{width:100%;height:190px', '#gcv{width:100%;height:270px')
h = swap(h, '<button id="retro2"></button>', '<button id="retro2"></button><button id="gfxB">Graphics</button>'); h = swap(h, '<button id="retro" class="wide"></button>', '<button id="retro" class="wide"></button><button id="gfxP" class="wide">Graphics</button>'); h = h.replace('<button id="quitB" hidden>', '<button id="quitB">')
h = re.sub(r'#windS \.ch i\{[^}]*\}#windS \.ch\.l i\{[^}]*\}#windS \.ch i\.on\{background:([^}]*)\}#windS \.ch\.hi i\.on\{background:([^}]*)\}', r'#windS .ch i{font-style:normal;font-size:16px;line-height:18px;width:13px;color:#1f231833}#windS .ch i.on{color:\1}#windS .ch.hi i.on{color:\2}', h); assert 'clip-path' not in h
h = h.replace('</style></head>', '#acts button{white-space:nowrap}#wl,#wr{flex:0 0 150px}#foot{flex-wrap:wrap}#menu #foot button{flex:1 0 30%}</style></head>', 1)
h = swap(h, '<div id="menu" class="over"><div class="card">\n<h1>', '<div id="menu" class="over"><div class="card"><div id="hero">\n<h1>')
i = h.index('<div id="foot">'); j = h.index('</div></div>', i); foot = h[i:j]; h = h[:i] + '</div></div></div>' + h[j + 12:]; assert 'quitB' in foot
q = re.search(r'<button id="quitB">[^<]*</button>', foot).group(0); foot = foot.replace(q, '').replace('</div>', q + '</div>')
h = swap(h, '<div id="savL"></div></details>\n', '<div id="savL"></div></details><div class="sp"></div>' + foot + '</div>\n<div id="main">')
h = swap(h, '<button id="start" class="go wide">Start</button><button id="prac" class="wide">Practice range</button>', '<div class="acts"><button id="start" class="go wide">Start</button><button id="prac" class="wide">Practice range</button></div>')
h = swap(h, '<div class="tip">', '<div class="tips"><div class="tip"><svg></svg><p><b>Mouse and keyboard.</b> Left and right arrows aim, up and down set the power, Space fires, A and D drive. The wheel zooms, and dragging the ground looks around.</p></div>\n<div class="tip">'); h = swap(h, '<button id="hX"', '</div><button id="hX"')
i = h.index('<button id="mute" class="wide">'); j = h.index('<button id="resume"'); h = h[:i] + '<button id="resume" class="go wide">Back to the fight</button><div class="grid">' + h[i:j] + '</div>' + h[j:].replace('<button id="resume" class="go wide">Back to the fight</button>', '', 1)
h = h.replace('Tap to look there', 'Click to look there'); h = pc.words(h); i = h.rindex('</style>'); h = h[:i] + me('desk.css') + h[i:]
tips = re.findall(r'<svg[\s\S]*?</svg>', h)
import subprocess, sys
for i, v in enumerate(tips): v != '<svg></svg>' and open('/tmp/tip%d.svg' % i, 'w').write(v.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="144" height="144" ', 1)); h = h.replace(v, '<img src="pic/tip%d" style="width:48px;height:48px">' % (i - 1 if i else 5), 1)
open(O + 'page.html.txt', 'w').write(h); print('built', len(g)); print('tips', len(tips))
