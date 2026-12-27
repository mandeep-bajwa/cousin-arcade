#!/usr/bin/env python3
import re, os
S = '/home/claude/cousin-arcade/games/thawbreakers/src/'; H = os.path.dirname(os.path.abspath(__file__)) + '/'; O = '/home/claude/godot/thaw/js/'; os.makedirs(O, exist_ok=True)
r = lambda n: re.sub(r'(?m)^if \(typeof module.*$', '', open(S + n + '.js').read()); me = lambda n: open(H + n).read()
def swap(s, a, b): assert a in s, a[:90]; return s.replace(a, b)
m = r('main'); m = m[:m.index('// F3 shows how fast')]; m = swap(m, "const local = ['localhost', '127.0.0.1'].includes(location.hostname);", 'const local = false;'); m = swap(m, "const hc = location.hash.slice(1).toUpperCase();", "const hc = String((globalThis.START || {}).room || '').toUpperCase();")
m = swap(m, "last = performance.now(); requestAnimationFrame(loop);", "if (globalThis.START && START.name) { $('name').value = START.name; if (/^[A-Z]{5}$/.test(hc)) join(hc); } last = performance.now(); requestAnimationFrame(loop);")
m = swap(m, "$('phow').onclick =", "for (const q of ['bgfx', 'pgfx']) $(q).onclick = () => { Snd.play('ui'); cmd('graphics'); }; $('phow').onclick =")
open(O + 'pre.js.txt', 'w').write(me('pre.js')); open(O + 'game.js.txt', 'w').write("(()=>{'use strict';\n" + '\n'.join([r('sim'), r('levels'), r('campaign'), me('audio3.js'), me('draw3.js'), r('save'), m, me('hooks.js')]) + '\n})();')
h = open(S + 'shell.html').read(); h = h.replace('/*SCRIPTS*/', ''); h = re.sub(r'<script[\s\S]*?</script>', '', h)
def after(s, id, b): i = s.index('id="%s"' % id); i = s.index('</button>', i) + 9; return s[:i] + b + s[i:]
h = after(h, 'bhow', '<button id="bgfx" class="quiet" style="flex:0 0 auto">Graphics</button>'); h = after(h, 'phow', '<button id="pgfx">Graphics</button>'); h = h.replace("text-transform:uppercase;letter-spacing:.2em", "text-transform:uppercase;letter-spacing:.1em")
open(O + 'page.html.txt', 'w').write(h); print('built')
