const $ = i => document.getElementById(i); let V = null, sel = null, starting = null, tt = 0;
const mk = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const ok = c => /^#[0-9a-f]{6}$/i.test(c) ? c : null, mb = n => (n / 1e6 < 1 ? '<1' : Math.round(n / 1e6)) + ' MB';
const say = t => { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(tt); tt = setTimeout(() => $('toast').hidden = true, 6000); };
const cur = () => V.games.find(g => g.id === sel) || V.games[0];
// The first versions of the games are kept in an archive at the end of the shelf, closed until somebody opens it.
let old = false; const listed = () => [...V.games.filter(g => !g.archived), ...(old ? V.games.filter(g => g.archived) : [])];

function shelf() {
  const n = $('shelf'), foc = document.activeElement && document.activeElement.dataset && document.activeElement.dataset.id, n0 = $('dog'), top = n0.scrollTop; n.textContent = '';
  const arch = V.games.filter(g => g.archived); if (arch.some(g => g.id === sel)) old = true; let split = false;
  const door = () => { if (split || !arch.length) return; split = true; const d = mk('button', 'door', `Archive (${arch.length})`); d.id = 'door'; d.setAttribute('aria-expanded', old); d.onclick = () => { old = !old; if (!old && cur().archived) sel = cur().heir && V.games.some(g => g.id === cur().heir) ? cur().heir : V.games.find(g => !g.archived).id; draw(); if (old) $('shelf').lastChild.scrollIntoView({ block: 'nearest' }); $('door').focus({ preventScroll: true }); }; n.append(d); };
  for (const g of listed()) {
    if (g.archived) door();
    const b = mk('button', 'sp' + (g.installed ? '' : ' out') + (g.archived ? ' old' : '')); b.dataset.id = g.id; b.style.setProperty('--g', ok(g.color) || '#ffa41c'); b.style.setProperty('--gi', ok(g.ink) || '#2c1206');
    b.append(mk('b', '', g.name)); const s = g.busy != null ? Math.round(g.busy * 100) + '%' : g.running ? 'Playing' : g.isNew ? 'New' : g.updated ? 'Updated' : !g.installed ? 'Get' : ''; if (s) { b.append(mk('small', '', s)); b.classList.add('tag'); }
    b.setAttribute('aria-current', g.id === sel); b.onclick = () => { sel = g.id; draw(); arcade.seen(g.id); }; b.ondblclick = () => go(); n.append(b); if (g.id === foc) b.focus();
  } door(); n0.scrollTop = top; n0.classList.toggle('busy', V.checking || V.games.some(g => g.busy != null)); n0.classList.toggle('asleep', V.online === false && !V.checking);
}
function draw() {
  if (!V.games.length) { $('name').textContent = 'No games yet'; $('tag').textContent = 'Connect to the internet and press Check for updates.'; $('play').hidden = true; return shelfFoot(); }
  if (!V.games.some(g => g.id === sel)) { const g = [...V.games].sort((a, b) => b.last - a.last)[0]; sel = (g.archived && V.games.find(h => h.id === g.heir) || g).id; }
  const g = cur(); shelf(); $('stage').style.setProperty('--c', ok(g.color) || '#ffa41c'); $('stage').style.setProperty('--ink', ok(g.ink) || '#2c1206');
  $('art').style.backgroundImage = g.art ? `url("${g.art}")` : ''; $('name').textContent = g.name; $('tag').textContent = g.tagline || '';
  const p = $('play'), busy = g.busy != null; p.hidden = false; p.disabled = busy || starting === g.id;
  p.textContent = busy ? (g.installed ? 'Updating' : 'Getting it') : starting === g.id ? 'Starting' : g.running ? 'Back to game' : g.installed ? 'Play' : 'Get'; if (busy) { const i = mk('i'); i.style.width = g.busy * 100 + '%'; p.append(i); }
  $('state').textContent = g.error || (busy ? '' : g.stale ? 'An update will install when you press Play.' : g.players || '');
  $('about').textContent = g.about || ''; const N = $('notes'); N.textContent = ''; g.notes.slice(0, 4).forEach((k, i) => { if (!k || !Array.isArray(k.items)) return; N.append(mk('h3', '', (i ? 'Version ' : 'New in ') + k.version)); const u = mk('ul'); k.items.forEach(x => u.append(mk('li', '', x))); N.append(u); });
  const M = $('meta'); M.textContent = ''; M.append(mk('span', '', 'Version ' + (g.installed || g.version)), mk('span', '', mb(g.size))); if (g.minutes) M.append(mk('span', '', 'Played ' + (g.minutes < 60 ? g.minutes + ' min' : (g.minutes / 60).toFixed(1) + ' hours')));
  if (g.installed && !g.running && !busy) { const r = mk('button', '', 'Remove'); r.onclick = () => { if (r.dataset.sure) arcade.remove(g.id); else { r.dataset.sure = 1; r.textContent = 'Remove it? Saves stay on this computer'; } }; M.append(r); }
  $('code').placeholder = `Link, or ${g.name} code`; shelfFoot();
}
function shelfFoot() {
  $('lv').textContent = 'Launcher ' + V.version;
  $('check').textContent = V.checking ? 'Checking for updates' : V.online === false ? 'Offline. Check again' : 'Check for updates'; $('full').checked = V.settings.fullscreen; if (document.activeElement !== $('me')) $('me').value = V.settings.name || '';
  $('launcherUp').hidden = !V.launcher; if (V.launcher) $('launcherUp').textContent = V.launcher.install ? `Launcher ${V.launcher.version} is out. Download it` : `Restart for launcher ${V.launcher.version}`;
}
async function go() { const g = cur(); if (!g || g.busy != null || starting) return; if (!g.installed) return arcade.install(g.id); starting = g.id; draw(); try { const r = await arcade.play(g.id); if (r && r.error) say(r.error); } finally { starting = null; draw(); } }
$('play').onclick = go; $('check').onclick = () => arcade.refresh(); $('full').onchange = e => arcade.set('fullscreen', e.target.checked); $('launcherUp').onclick = async () => { const r = await arcade.getLauncher(); if (r && r.error) say(r.error); };
$('me').onchange = e => arcade.set('name', e.target.value); $('me').onkeydown = e => { if (e.key === 'Enter') $('me').blur(); };
$('join').onsubmit = async e => { e.preventDefault(); const t = $('code').value; if (!t.trim()) return say('Paste an invite link, or pick a game and type its room code.'); const r = await arcade.join(t, sel); if (r && r.error) say(r.error); else $('code').value = ''; };
/* problem reports */
$('repB').onclick = () => { const s = $('repG'); s.textContent = ''; for (const g of V.games) { const o = mk('option', '', g.name); o.value = g.id; o.selected = g.id === sel; s.append(o); } const o = mk('option', '', 'The launcher'); o.value = ''; s.append(o); $('repE').textContent = ''; $('rep').showModal(); $('repT').focus(); };
const report = async how => { const r = await arcade.report($('repG').value, $('repT').value, how); $('repE').textContent = r.error || ''; if (r.error) { return $('repT').focus(); } $('repT').value = ''; $('rep').close(); say(r.said); };
$('repS').onclick = () => report('send'); $('repC').onclick = () => report('copy'); $('repX').onclick = () => $('rep').close();
/* arrow keys walk the shelf, Enter plays */
$('shelf').onkeydown = e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (!d && e.key !== 'Enter') return; e.preventDefault(); if (!d) return go(); const L = listed(), i = L.findIndex(g => g.id === sel), g = L[(i + d + L.length) % L.length]; sel = g.id; draw(); [...$('shelf').children].find(b => b.dataset.id === sel).focus(); arcade.seen(sel); };
const compare = (a, b) => { if (!a) return; for (const g of b.games) { const o = a.games.find(x => x.id === g.id); if (o && o.installed && g.installed && o.installed !== g.installed) say(`${g.name} updated to ${g.version}`); } };
arcade.onSay(say); arcade.onView(v => { compare(V, v); V = v; draw(); if (typeof Pals !== 'undefined') Pals.view(); }); arcade.view().then(v => { V = v; draw(); if (typeof Pals !== 'undefined') Pals.draw(); });

/* Rajah watches the pointer, and likes being petted */
const look = document.querySelector('.r-look'); addEventListener('mousemove', e => { const r = $('dogF').getBoundingClientRect(), x = e.clientX - r.x - r.width / 2, y = e.clientY - r.y - 70, d = Math.hypot(x, y) || 1, k = Math.min(3.4, d / 40); look.style.translate = `${x / d * k}px ${y / d * k * .8}px`; });
let bt = 0; $('dogF').onclick = () => { $('dog').classList.add('boop'); clearTimeout(bt); bt = setTimeout(() => $('dog').classList.remove('boop'), 1100); };
