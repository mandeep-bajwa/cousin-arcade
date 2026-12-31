#!/usr/bin/env python3
import re, os
S = '/home/claude/cousin-arcade/games/thawbreakers/src/'; H = os.path.dirname(os.path.abspath(__file__)) + '/'; O = '/home/claude/godot/thaw/js/'; os.makedirs(O, exist_ok=True)
r = lambda n: re.sub(r'(?m)^if \(typeof module.*$', '', open(S + n + '.js').read()); me = lambda n: open(H + n).read()
def swap(s, a, b): assert a in s, a[:90]; return s.replace(a, b)
m = r('main'); m = m[:m.index('// F3 shows how fast')]; m = swap(m, "const local = ['localhost', '127.0.0.1'].includes(location.hostname);", 'const local = false;'); m = swap(m, "const hc = location.hash.slice(1).toUpperCase();", "const hc = String((globalThis.START || {}).room || '').toUpperCase();")
m = swap(m, "last = performance.now(); requestAnimationFrame(loop);", "if (globalThis.START && START.name) { $('name').value = START.name; if (/^[A-Z]{5}$/.test(hc)) join(hc); } last = performance.now(); requestAnimationFrame(loop);")
m = swap(m, "meta = m.m; setWorld(meta); }", "meta = m.m; setWorld(meta); if (m.late) setTimeout(() => { if (w && role === 'client' && !w.P.some(p => p.slot === mySlot)) toast('You are watching. You play in the next round.', 9000); }, 1500); }")
m = swap(m, "$('phow').onclick =", "for (const q of ['bgfx', 'pgfx']) $(q).onclick = () => { Snd.play('ui'); cmd('graphics'); }; $('phow').onclick =")
import sys; sys.path.insert(0, '/home/claude/godot/games-js'); import pc; m = pc.words(m)
open(O + 'pre.js.txt', 'w').write(me('pre.js')); open(O + 'game.js.txt', 'w').write("(()=>{'use strict';\n" + '\n'.join([r('sim'), r('levels'), r('campaign'), me('audio3.js'), me('draw3.js'), r('save'), m, me('hooks.js')]) + '\n})();')
h = open(S + 'shell.html').read(); h = h.replace('/*SCRIPTS*/', ''); h = re.sub(r'<script[\s\S]*?</script>', '', h)
def after(s, id, b): i = s.index('id="%s"' % id); i = s.index('</button>', i) + 9; return s[:i] + b + s[i:]
h = after(h, 'bhow', '<button id="bgfx" class="quiet" style="flex:0 0 auto">Graphics and controls</button>'); h = after(h, 'phow', '<button id="pgfx">Graphics and controls</button>'); h = h.replace("text-transform:uppercase;letter-spacing:.2em", "text-transform:uppercase;letter-spacing:.1em")
# a computer has a wide screen, a mouse and a keyboard
def cut(s, a, z, b): i = s.index(a); j = s.index(z, i); return s[:i] + b + s[j:]
def grab(s, a, z): i = s.index(a); return s[i:s.index(z, i) + len(z)]
cont = grab(h, '<button class="go" id="bcont"', '</button>').replace(' style="width:100%;max-width:340px;margin-top:12px"', '')
home = '<p class="tag">Melt the floor. Grab the embers. Climb out before the cold gets you.</p><div class="home9"><div><h3>On this computer</h3>' + cont + '<button id="bsolo">Play solo</button><p class="dim">Add bots or a second player on this keyboard in the next screen.</p></div><div><h3>Online with friends</h3><input id="name" maxlength="14" placeholder="Your name" aria-label="Your name" autocomplete="off"><button class="go" id="bhost">Host a room</button><div class="row"><input id="code" maxlength="5" placeholder="CODE" aria-label="Room code" autocomplete="off"><button id="bjoin" style="flex:0 0 130px">Join</button></div></div></div>' + grab(h, '<p id="err"', '</p>') + '\n'
h = cut(h, '<p style="font-size:18px;margin:16px 0">', '<div class="row mid"><button class="quiet" id="bsaves"', home); h = swap(h, '<div class="row mid"><button class="quiet" id="bsaves"', '<div class="row mid low"><button class="quiet" id="bsaves"')
h = cut(h, '<h3>Phone or tablet</h3>', '<button class="go" id="howx"', '</div></div>'); h = swap(h, '<h2>How to play</h2>\n', '<h2>How to play</h2><div class="how9"><div>\n'); h = swap(h, '<div id="guide"></div>', '</div><div><div id="guide"></div>')
sv = grab(h, '<p><b>Saving:</b>', '</p>'); h = h.replace(sv, ''); i = h.index('</div><div><div id="guide">'); h = h[:i] + sv.replace('even if you close the page', 'even if you close the game').replace("the host's device", "the host's computer") + h[i:]
h = cut(h, '<p><kbd>Arrows</kbd>', '<p class="dim">Two on one', '<div class="keys9"><span><kbd>W A S D</kbd> or arrows</span><span>Move and climb</span><span><kbd>Q</kbd> <kbd>E</kbd> or <kbd>Z</kbd> <kbd>X</kbd></span><span>Melt left, melt right</span><span><kbd>Space</kbd></span><span>Use your item</span><span><kbd>R</kbd></span><span>Give up if you are stuck (costs a heart)</span><span><kbd>Esc</kbd></span><span>Menu</span></div>')
i = h.index('<h3>Keyboard</h3>'); j = h.index('</div></div><button class="go" id="howx"', i); kb = h[i:j]; h = h[:i] + h[j:]; i = h.index('<p><b>Saving:</b>'); h = h[:i] + kb + h[i:]
h = swap(h, '<h3 style="margin-top:0">Players</h3>', '<div class="lob9"><div><h3 style="margin-top:0">Players</h3>'); h = swap(h, '<div id="opts"><h3>Game</h3>', '</div><div id="opts"><h3 style="margin-top:0">Game</h3>'); h = swap(h, '<p id="wait"', '</div><p id="wait"'); h = h.replace('Share invite link', 'Copy invite link')
import sys; sys.path.insert(0, '/home/claude/godot/games-js'); import pc
h = pc.words(h) + '<style>' + me('desk.css') + '</style>'
open(O + 'page.html.txt', 'w').write(h); print('built')
