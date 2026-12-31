const { app, BrowserWindow, ipcMain, session, shell, Menu, powerSaveBlocker, net, screen, dialog } = require('electron');
const fs = require('fs'), path = require('path'), { pathToFileURL } = require('url');
const cfg = require('./config.js'), { Store, okId } = require('./store.js');
const MAC = process.platform === 'darwin', SCHEME = 'cousinarcade';

app.setAppUserModelId('com.mandeepbajwa.cousinarcade');
app.commandLine.appendSwitch('ignore-gpu-blocklist'); app.commandLine.appendSwitch('force_high_performance_gpu');
// A game hosting friends has to keep running while another window covers it (second name).
// Lets players in the same house find each other directly instead of going out through the internet and back.
app.commandLine.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns,CalculateNativeWinOcclusion');

let ui = null, store = null, pending = null; const open = new Map(), roots = new Map(), ready = new Set();
start();

function start() {
  app.on('second-instance', (_e, argv) => { showUi(); const l = argv.find(a => a.startsWith(SCHEME + ':')); if (l) link(l); });
  app.on('open-url', (e, u) => { e.preventDefault(); if (store) { showUi(); link(u); } else pending = u; });
  app.on('window-all-closed', () => { if (!MAC) app.quit(); });
  app.on('activate', () => showUi());
  app.whenReady().then(() => {
    if (app.isPackaged) app.setAsDefaultProtocolClient(SCHEME);
    store = new Store(app.getPath('userData'), ARCADE.seed, (u, o) => net.fetch(u, o)); store.other = globalThis.fetch && ((u, o) => globalThis.fetch(u, o)); store.reset = () => session.defaultSession.closeAllConnections();
    shortcuts(); menu(); let t = 0; store.on('change', () => { clearTimeout(t); t = setTimeout(push, 30); }); showUi();
    // First start: put in every game that came with the launcher.
    (async () => { await store.art(); for (const g of store.cat.games) if (!g.archived && !g.native && !store.state.installed[g.id] && !store.state.removed[g.id] && fs.existsSync(path.join(ARCADE.seed, g.package.path))) await store.install(g.id).catch(() => { }); await store.refresh(); })();
    setInterval(() => store.refresh(), 20 * 60e3);
    const l = pending || process.argv.find(a => a.startsWith(SCHEME + ':')); if (l) link(l);
  });
}

// The launcher used to be called Cousin Arcade. Give the shortcuts that its installer made the new name and picture.
// The program itself keeps its old folder and file name, so updates, saves and invite links go on working.
function shortcuts() {
  if (process.platform !== 'win32' || !app.isPackaged) return; const icon = path.join(app.getPath('userData'), 'rajah.ico');
  try { fs.writeFileSync(icon, fs.readFileSync(path.join(__dirname, 'icon.ico'))); } catch { return; }
  for (const d of [app.getPath('desktop'), path.join(app.getPath('appData'), 'Microsoft/Windows/Start Menu/Programs')]) try {
    const old = path.join(d, 'Cousin Arcade.lnk'); if (!fs.existsSync(old) || path.basename(shell.readShortcutLink(old).target).toLowerCase() !== path.basename(process.execPath).toLowerCase()) continue;
    if (shell.writeShortcutLink(path.join(d, "Rajah's Arcade.lnk"), 'create', { target: process.execPath, cwd: path.dirname(process.execPath), icon, iconIndex: 0, appUserModelId: 'com.mandeepbajwa.cousinarcade', description: 'All the games in one place' })) fs.unlinkSync(old);
  } catch { }
}

function menu() {
  if (!MAC) return Menu.setApplicationMenu(null);
  Menu.setApplicationMenu(Menu.buildFromTemplate([{ role: 'appMenu' }, { role: 'editMenu' }, { label: 'Window', submenu: [{ role: 'minimize' }, { role: 'togglefullscreen' }, { label: 'Games', click: () => showUi() }, { type: 'separator' }, { role: 'front' }] }]));
}

/* ----- the launcher window ----- */
function showUi() {
  if (!app.isReady()) return; if (ui) { if (ui.isMinimized()) ui.restore(); ui.show(); return ui.focus(); }
  const S = store.state, area = screen.getPrimaryDisplay().workAreaSize, size = S.size || {}; ui = new BrowserWindow({ width: Math.max(900, Math.min(size.w || 1180, area.width)), height: Math.max(600, Math.min(size.h || 760, area.height)), minWidth: 900, minHeight: 600, title: "Rajah's Arcade", backgroundColor: '#0d4a50', show: false, icon: MAC ? undefined : path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), sandbox: true, contextIsolation: true, spellcheck: false, backgroundThrottling: false } });
  ui.once('ready-to-show', () => ui.show());  ui.on('closed', () => ui = null); ui.on('close', () => { if (!ui.isMaximized()) { const [w, h] = ui.getSize(); S.size = { w, h }; store.save(); } });
  // The first time a new launcher opens, say so.
  ui.webContents.once('did-finish-load', () => { if (S.ran ? ARCADE.newer(ARCADE.version, S.ran) : ARCADE.version !== ARCADE.builtIn) setTimeout(() => ui && ui.webContents.send('say', `Launcher updated to ${ARCADE.version}`), 700); if (S.ran !== ARCADE.version) { S.ran = ARCADE.version; store.save(); } });
  ui.on('focus', () => { if (store && Date.now() - store.checked > 60e3) store.refresh(); });
  ui.webContents.on('will-navigate', e => e.preventDefault()); ui.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  ui.loadFile(path.join(__dirname, 'ui', 'index.html'));
}
function view() {
  const S = store.state, c = store.cat;
  return {
    version: ARCADE.version, checking: !!store.checking, online: store.online, settings: S.settings, launcher: store.next ? { version: store.next.version, notes: (c.launcher && c.launcher.notes) || [] } : store.needsInstall ? { version: store.needsInstall, install: true } : null,
    games: c.games.map(g => { const i = S.installed[g.id], a = store.artFile(g), st = S.stats[g.id] || {}; return { id: g.id, archived: !!g.archived, heir: g.heir || null, name: g.name, tagline: g.tagline, about: g.about, players: g.players, color: g.color, ink: g.ink, version: g.version, size: store.size(g), notes: g.notes || [], room: g.room || null, art: fs.existsSync(a) ? pathToFileURL(a).href : '', installed: i ? i.version : null, updated: !!(i && i.fresh), stale: store.stale(g), busy: store.busy.has(g.id) ? store.busy.get(g.id) : null, error: store.errors[g.id] || '', running: open.has(g.id), isNew: !S.seen.includes(g.id), last: st.last || 0, minutes: Math.round((st.ms || 0) / 6e4) }; })
  };
}
const push = () => { if (ui) ui.webContents.send('view', view()); };

const on = (n, f) => ipcMain.handle(n, async (e, ...a) => { if (!ui || e.sender !== ui.webContents) throw new Error('No'); return f(...a); });
on('view', () => { ARCADE.ok(); return view(); });
on('install', async id => { await store.install(String(id)).catch(() => { }); });
on('play', id => play(String(id)));
on('join', (text, sel) => join(String(text), sel && String(sel)));
on('remove', id => { if (!open.has(id)) store.remove(String(id)); });
on('seen', id => { if (store.game(id) && !store.state.seen.includes(id)) { store.state.seen.push(id); store.save(); push(); } const i = store.state.installed[id]; if (i && i.fresh) { i.fresh = 0; store.save(); push(); } });
on('refresh', () => store.refresh(true));
const cleanName = n => String(n || '').replace(/[^\p{L}\p{N} _.'!-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14);
// A name typed in a game counts for all of them.
ipcMain.on('game-name', (e, v) => { if (![...open.values()].some(w => !w.isDestroyed() && w.webContents === e.sender)) return; const n = cleanName(v); if (n && n !== store.state.settings.name) { store.state.settings.name = n; store.save(); push(); } });
on('set', (k, v) => { if (k === 'name') { store.state.settings.name = cleanName(v); store.save(); push(); } if (k === 'fullscreen') { store.state.settings.fullscreen = !!v; store.save(); push(); } });
// Opens the report in the browser, ready to send, or puts it on the clipboard for people without a GitHub account.
on('report', (id, text, how) => {
  const g = store.cat.games.find(g => g.id === id), t = String(text || ''); if (t.trim().length < 8) return { error: 'Write a few words about what happened first.' };
  const i = g && store.state.installed[g.id], r = require('./report.js').write({ game: g && g.name, version: g && ((i && i.version) || g.version), launcher: ARCADE.version, text: t, file: g && g.native ? path.join(store.dir, g.id + '.log') : '', names: [store.state.settings.name] });
  if (how === 'copy') { require('electron').clipboard.writeText(r.title + '\n\n' + r.body); return { said: 'Copied. Paste it into a message to Mandeep.' }; } shell.openExternal(r.url); return { said: 'Your browser has the report. Press Create there to send it.' };
});
on('get-launcher', () => { if (!store.next) return shell.openExternal(cfg.downloads); if (open.size) return { error: 'Close your game first, then restart the launcher.' }; app.relaunch(); app.exit(0); });

/* ----- friends ----- */
// The launcher window does the talking (ui/friends.js). Here is what has to be kept, and what the player is doing right now.
const LET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', okPal = /^[A-HJ-NP-Z2-9]{8}$/, codes = l => [...new Set((Array.isArray(l) ? l : []).filter(c => okPal.test(c)))];
function friends() { const F = store.state.friends ||= {}; if (!okPal.test(F.id || '')) { F.id = Array.from(require('crypto').randomBytes(8), b => LET[b & 31]).join(''); store.save(); } F.list ||= []; F.sent ||= []; F.no ||= []; return F; }
on('friends', () => ({ ...friends(), doing }));
on('friends-save', o => { const F = friends(); F.list = (Array.isArray(o.list) ? o.list : []).filter(p => p && okPal.test(p.id) && /^[0-9a-f]{64}$/.test(p.key)).slice(0, 60).map(p => ({ id: p.id, name: cleanName(p.name), key: p.key })); F.sent = codes(o.sent).slice(0, 60); F.no = codes(o.no).slice(-100); F.hide = o.hide ? 1 : 0; store.save(); });
on('copy', t => { require('electron').clipboard.writeText(String(t).slice(0, 200)); });
let doing = null; setInterval(() => {
  let d = null; for (const [id, w] of open) { if (w.isDestroyed()) continue; d = { g: id }; const g = store.game(id); if (g && g.native) try { const s = JSON.parse(fs.readFileSync(path.join(store.dir, id + '.room'), 'utf8')); if (typeof s.c === 'string' && /^[A-Z0-9]{4,6}$/.test(s.c)) d = { g: id, c: s.c, n: s.n | 0, live: !!s.live }; } catch { } }
  if (JSON.stringify(d) !== JSON.stringify(doing)) { doing = d; if (ui) ui.webContents.send('doing', d); }
}, 1500);

/* ----- invites ----- */
// Accepts a room link from any of the games, a cousinarcade:// link, or a bare code for the game being looked at.
function parse(text, sel) {
  text = text.trim(); let m = text.match(/cousinarcade:\/*join\/([a-z0-9-]+)\/([A-Za-z0-9]{3,12})/); if (m) return { id: m[1], code: m[2].toUpperCase() };
  m = text.match(/https:\/\/\S+/); if (m) { if (m[0].startsWith(cfg.invites)) { const q = m[0].slice(cfg.invites.length).match(/^(?:index\.html)?#([a-z0-9][a-z0-9-]{1,39})\/([A-Za-z0-9]{3,12})/); return q ? { id: q[1], code: q[2].toUpperCase() } : null; } const g = store.cat.games.find(g => m[0].startsWith(g.base)); if (!g) return null; const c = m[0].slice(g.base.length).match(/[#=]([A-Za-z0-9]{3,12})/); return { id: g.id, code: c ? c[1].toUpperCase() : '' }; }
  const c = text.replace(/[\s-]/g, '').toUpperCase(), g = store.game(sel); return g && /^[A-Z0-9]{3,12}$/.test(c) ? { id: g.id, code: c } : null;
}
async function join(text, sel) {
  const j = parse(text, sel); if (!j || !okId.test(j.id)) return { error: 'That is not an invite. Paste the whole link, or type the room code.' };
  if (!store.game(j.id)) await store.refresh(); let g = store.game(j.id);
  // An invite from an archived game opens in the version that took its place: they share the same rooms.
  const h = g && g.archived && g.heir && j.id !== sel && store.game(g.heir); if (h && (!h.native || h.native[process.platform])) g = h; if (!g) return { error: 'That game is not in the arcade yet.' };
  if (j.code && g.room && !new RegExp(g.room.code).test(j.code)) return { error: `That does not look like a ${g.name} code. ${g.room.hint || ''}`.trim() };
  return play(g.id, j.code);
}
async function link(u) { const r = await join(u); if (r && r.error && ui) { const say = () => ui && ui.webContents.send('say', r.error); ui.webContents.isLoading() ? ui.webContents.once('did-finish-load', () => setTimeout(say, 300)) : say(); } }

/* ----- running a game ----- */
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4', mp4: 'video/mp4', webm: 'video/webm', woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', wasm: 'application/wasm', txt: 'text/plain; charset=utf-8' };
// Each game keeps its own saves and gets its files from its installed folder at its usual web address.
function gameSession(id) {
  const ses = session.fromPartition('persist:game-' + id); if (ready.has(id)) return ses; ready.add(id);
  const send = async (root, rel, more = []) => { if (more.length && !fs.existsSync(path.resolve(root, rel))) for (const d of more) if (fs.existsSync(path.resolve(d, rel))) { root = d; break; } const f = path.resolve(root, rel); if (f !== root && !f.startsWith(root + path.sep)) return new Response('Not found', { status: 404 }); try { return new Response(await fs.promises.readFile(f), { headers: { 'content-type': TYPES[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store', 'access-control-allow-origin': '*' } }); } catch { return new Response('Not found', { status: 404 }); } };
  ses.protocol.handle('https', req => {
    const r = roots.get(id), u = req.url.split(/[?#]/)[0]; if (u.startsWith(r.base)) { let rel; try { rel = decodeURIComponent(u.slice(r.base.length)); } catch { return new Response('Bad address', { status: 400 }); } return send(r.root, rel && !rel.endsWith('/') ? rel : rel + 'index.html', r.packs); }
    const v = r.vendor[u]; if (v) return send(r.root, v); return ses.fetch(req, { bypassCustomProtocolHandlers: true });
  });
  const allow = new Set(['pointerLock', 'fullscreen', 'clipboard-sanitized-write', 'keyboardLock', 'screen-wake-lock']);
  ses.setPermissionRequestHandler((_w, p, cb) => cb(allow.has(p))); ses.setPermissionCheckHandler((_w, p) => allow.has(p));
  ses.on('will-download', e => e.preventDefault());
  return ses;
}
// Hands the player's name to the game before it starts.
function nameTag(g) { const k = g.nameKey && typeof g.nameKey.key === 'string' ? g.nameKey : cfg.names[g.id]; return k ? { preload: path.join(__dirname, 'game-preload.js'), additionalArguments: ['--arcade-name=' + encodeURIComponent(JSON.stringify({ key: k.key, json: !!k.json, name: (store.state.settings.name || '').slice(0, k.max || 14).trim() }))] } : {}; }
// The first time a new version of a game opens, it gets the saves and settings that the archived one kept on this computer. The old ones stay where they are,
// and the game only takes what it does not have yet.
async function heritage(g) {
  const S = store.state, was = store.cat.games.find(o => o.archived && o.heir === g.id); S.moved ||= {}; if (!was || S.moved[g.id] || open.has(was.id)) return null;
  if (!fs.existsSync(path.join(app.getPath('userData'), 'Partitions', 'game-' + was.id))) return null; let w;
  try {
    const ses = gameSession(was.id); roots.set(was.id, { root: path.join(store.dir, 'nothing'), vendor: {}, base: was.base, packs: [] });
    w = new BrowserWindow({ show: false, width: 200, height: 200, webPreferences: { session: ses, sandbox: true } }); await Promise.race([w.loadURL(was.base + 'saves').catch(() => { }), new Promise(r => setTimeout(r, 8000))]);
    const got = await Promise.race([w.webContents.executeJavaScript('JSON.stringify(Object.fromEntries(Object.entries(localStorage)))'), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 8000))]);
    const f = path.join(store.dir, 'moved-' + g.id + '.json'); fs.writeFileSync(f, got); return f;
  } catch { return null; } finally { if (w && !w.isDestroyed()) w.destroy(); roots.delete(was.id); }
}
// A game made with its own engine: the engine is a pack shared by all such games, the game itself is a small file beside it, and its art comes from packs.
async function native(g, code, plain = (store.state.plain || {})[g.id] === g.version) {
  const old = open.get(g.id); if (old) { if (!code) return {}; old.destroy(); for (let i = 0; i < 50 && open.has(g.id); i++) await new Promise(r => setTimeout(r, 100)); } if (store.short(g).length) return { error: store.errors[g.id] || 'The download did not finish. Press Play to try again.' };
  const N = g.native[process.platform], i = store.state.installed[g.id], root = store.folder(g.id, i.sha256), exe = path.join(root, 'game' + (process.platform === 'win32' ? '.exe' : '')), from = path.join(store.packDir(store.cat.packs[N.engine]), N.exe.replace('{arch}', process.arch));
  try { if (!fs.existsSync(exe) || fs.statSync(exe).size !== fs.statSync(from).size) { fs.rmSync(exe, { force: true }); try { fs.linkSync(from, exe); } catch { fs.copyFileSync(from, exe); } if (process.platform !== 'win32') fs.chmodSync(exe, 0o755); } } catch { return { error: 'The game could not be made ready. Remove it, then get it again.' }; }
  const art = store.packs(g).map(p => store.packDir(p)).flatMap(d => fs.readdirSync(d).filter(f => f.endsWith('.zip')).map(f => path.join(d, f))), log = path.join(store.dir, g.id + '.log');
  try { fs.rmSync(path.join(store.dir, g.id + '.room'), { force: true }); } catch { }
  const came = await heritage(g), run = require('child_process').spawn(exe, [...(plain ? ['--rendering-method', 'gl_compatibility'] : []), '--log-file', log, '--', ...(came ? ['--import=' + came] : []), '--art=' + art.join('|'), '--name=' + (store.state.settings.name || ''), '--status=' + path.join(store.dir, g.id + '.room'), ...(code ? ['--room=' + code] : []), ...(process.env.ARCADE_TEST_ARGS && !app.isPackaged ? process.env.ARCADE_TEST_ARGS.split(' ') : [])], { cwd: root, stdio: 'ignore' });
  // Enough of a window for the rest of the launcher to treat it like the other games.
  const awake = powerSaveBlocker.start('prevent-display-sleep'), t0 = Date.now(), st = store.state.stats[g.id] ||= {}; st.last = t0; let gone = false; open.set(g.id, { isMinimized: () => false, focus() { }, restore() { }, isDestroyed: () => gone, destroy: () => run.kill(), webContents: null });
  const end = bad => { if (gone) return; gone = true; const early = bad && Date.now() - t0 < 25e3; powerSaveBlocker.stop(awake); st.ms = (st.ms || 0) + Date.now() - t0; open.delete(g.id); store.save(); push(); // A graphics card that cannot do the full picture stops the game at once. Then it gets the simpler one, and keeps it until the next version.
    if (early && !plain) { (store.state.plain ||= {})[g.id] = g.version; store.save(); if (ui) ui.webContents.send('say', `Starting ${g.name} again with simpler graphics.`); native(g, code, 1).catch(() => { }); return; } if (early && plain) { delete (store.state.plain || {})[g.id]; store.save(); }
    if (bad && ui) ui.webContents.send('say', `${g.name} stopped unexpectedly. It needs an up to date graphics driver. Press Play to try again.`); if (!open.size && ui) showUi(); };
  run.on('error', () => end(true)); run.on('exit', c => { if (came && c === 0) store.state.moved[g.id] = 1; end(c !== 0 && !run.killed); }); store.save(); push(); return {};
}
async function play(id, code) {
  const g = store.game(id); if (!g) return { error: 'That game is not in the arcade.' };
  const was = open.get(id); if (was && !code) { if (was.isMinimized()) was.restore(); was.focus(); return {}; }
  // Everyone in a room should have the same version, so look for an update before starting.
  if (Date.now() - store.checked > 60e3) await Promise.race([store.refresh(), new Promise(r => setTimeout(r, 5000))]);
  if (g.native && !g.native[process.platform]) return { error: `${g.name} is only for Windows so far.` };
  if (!store.state.installed[id] || store.stale(store.game(id)) || (g.native && store.short(store.game(id)).length)) try { await store.install(id); } catch { if (!store.state.installed[id]) return { error: store.errors[id] }; }
  if (store.game(id).native) return native(store.game(id), code);
  const now = store.game(id), i = store.state.installed[id], again = open.get(id); if (again) { if (!code) { again.focus(); return {}; } again.arcadeSwap = true; again.destroy(); }
  const root = store.folder(id, i.sha256); let vendor = {}; try { vendor = JSON.parse(fs.readFileSync(path.join(root, 'arcade.json'), 'utf8')).vendor || {}; } catch { }
  roots.set(id, { root, vendor, base: i.base, packs: store.packs(now).map(p => store.packDir(p)) }); const area = screen.getPrimaryDisplay().workAreaSize;
  const win = new BrowserWindow({ width: Math.min(1600, area.width - 80), height: Math.min(950, area.height - 60), minWidth: 640, minHeight: 420, title: now.name, backgroundColor: '#000', fullscreen: store.state.settings.fullscreen, fullscreenable: true, icon: MAC ? undefined : path.join(__dirname, 'icon.png'), webPreferences: { ...nameTag(now), session: gameSession(id), sandbox: true, contextIsolation: true, nodeIntegration: false, spellcheck: false, backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required', disableBlinkFeatures: 'WebShare', devTools: !app.isPackaged } });
  open.set(id, win); const awake = powerSaveBlocker.start('prevent-display-sleep'), t0 = Date.now(), st = store.state.stats[id] ||= {}; st.last = t0; store.save(); push();
  win.on('page-title-updated', e => e.preventDefault());
  win.on('closed', () => { powerSaveBlocker.stop(awake); st.ms = (st.ms || 0) + Date.now() - t0; store.save(); if (open.get(id) === win) open.delete(id); push(); if (!open.size && ui) showUi(); });
  const wc = win.webContents, web = u => /^https:\/\//.test(u) && shell.openExternal(u);
  wc.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && k.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
  wc.on('will-navigate', (e, u) => { if (!u.startsWith(i.base)) { e.preventDefault(); web(u); } }); wc.setWindowOpenHandler(({ url }) => { web(url); return { action: 'deny' }; });
  // Ask without freezing: the game, and everyone connected to it, keeps going while the question is open.
  let asking = false; wc.on('will-prevent-unload', async () => { if (asking) return; asking = true; const r = await dialog.showMessageBox(win, { type: 'question', buttons: ['Keep playing', 'Close game'], defaultId: 0, cancelId: 0, message: `Close ${now.name}?`, detail: 'You are in an online game. Closing it may end the match for everyone else.' }); asking = false; if (r.response === 1 && !win.isDestroyed()) win.destroy(); });
  wc.on('render-process-gone', (_e, d) => { if (d.reason !== 'clean-exit' && !win.isDestroyed()) { win.destroy(); if (ui) ui.webContents.send('say', `${now.name} stopped unexpectedly. Press Play to start it again.`); } });
  const room = code && now.room ? now.room.link.replace('{code}', encodeURIComponent(code)) : '';
  win.loadURL(i.base + room).catch(() => { }); return {};
}
