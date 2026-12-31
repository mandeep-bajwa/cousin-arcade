// The catalog, downloads and installed games.
const fs = require('fs'), fsp = fs.promises, path = require('path'), crypto = require('crypto'), { EventEmitter } = require('events');
const { unzipSync } = require('./fflate.js'), cfg = require('./config.js');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const okId = /^[a-z0-9][a-z0-9-]{1,39}$/, okRel = /^(packages|art)\/[A-Za-z0-9][A-Za-z0-9._-]*$/, okSha = /^[0-9a-f]{64}$/, okVer = /^\d+(\.\d+){1,2}$/;
const readJson = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
const writeJson = (f, o) => { fs.writeFileSync(f + '.tmp', JSON.stringify(o)); fs.renameSync(f + '.tmp', f); };

function goodGame(g) {
  return g && okId.test(g.id) && typeof g.name === 'string' && okVer.test(g.version) && g.package && okRel.test(g.package.path) && okSha.test(g.package.sha256) && g.package.size > 0 && g.package.size < 1.5e9
    && g.art && okRel.test(g.art.path) && okSha.test(g.art.sha256) && typeof g.base === 'string' && g.base.startsWith(cfg.gameHost) && g.base.endsWith('/') && !/[?#]|\.\./.test(g.base);
}
// Art packs: big downloads (pictures, models, sound) that a game uses and that stay the same from one version to the next.
const okPack = p => p && okRel.test(p.path) && okSha.test(p.sha256) && p.size > 0 && p.size < 1.5e9;
function goodCatalog(c) { if (!c || c.schema !== 1 || !Number.isInteger(c.rev) || !Array.isArray(c.games)) return null; const packs = {}; for (const [k, p] of Object.entries(c.packs || {})) if (okId.test(k) && okPack(p)) packs[k] = p; return { ...c, packs, games: c.games.filter(goodGame).map(g => ({ ...g, packs: (Array.isArray(g.packs) ? g.packs : []).filter(k => packs[k]) })) }; }

class Store extends EventEmitter {
  constructor(dir, seed, fetcher) {
    super(); Object.assign(this, { dir, seed, fetcher, busy: new Map(), jobs: new Map(), errors: {}, online: null, checked: 0, fails: 0 });
    for (const d of ['games', 'art', 'packs']) fs.mkdirSync(path.join(dir, d), { recursive: true });
    this.state = readJson(path.join(dir, 'state.json')) || {}; this.state.installed ||= {}; this.state.removed ||= {}; this.state.stats ||= {}; this.state.seen ||= null; this.state.settings = { fullscreen: false, ...this.state.settings };
    const a = goodCatalog(readJson(path.join(dir, 'catalog.json'))), b = goodCatalog(readJson(path.join(seed, 'catalog.json')));
    this.cat = !a || (b && b.rev > a.rev) ? b : a; this.cat ||= { schema: 1, rev: 0, games: [] };
    if (!this.state.seen) this.state.seen = this.cat.games.map(g => g.id);
    for (const [id, i] of Object.entries(this.state.installed)) if (!fs.existsSync(path.join(this.folder(id, i.sha256), 'index.html'))) delete this.state.installed[id];
    this.sweep(); this.save();
  }
  save() { writeJson(path.join(this.dir, 'state.json'), this.state); }
  folder(id, s) { return path.join(this.dir, 'games', id, s.slice(0, 16)); }
  game(id) { return this.cat.games.find(g => g.id === id); }
  packDir(p) { return path.join(this.dir, 'packs', p.sha256.slice(0, 16)); }
  // Some packs are only for one kind of computer.
  packs(g) { return (g && g.packs || []).map(k => this.cat.packs[k]).filter(p => !p.os || p.os === process.platform); }
  short(g) { return this.packs(g).filter(p => !fs.existsSync(this.packDir(p))); }
  size(g) { return g.package.size + this.packs(g).reduce((n, p) => n + p.size, 0); }
  // Clear out old versions left behind by updates, and half finished downloads.
  sweep() { const top = path.join(this.dir, 'games'); for (const id of fs.readdirSync(top)) for (const v of fs.readdirSync(path.join(top, id))) { const i = this.state.installed[id]; if (!i || i.sha256.slice(0, 16) !== v) try { fs.rmSync(path.join(top, id, v), { recursive: true, force: true }); } catch { } } this.sweepPacks(); }
  sweepPacks() { if (this.jobs.size) return; const top = path.join(this.dir, 'packs'), use = new Set(this.cat.games.filter(g => this.state.installed[g.id]).flatMap(g => this.packs(g).map(p => p.sha256.slice(0, 16)))); for (const d of fs.readdirSync(top)) if (!use.has(d)) try { fs.rmSync(path.join(top, d), { recursive: true, force: true }); } catch { } }

  async get(rel, onPart, limit = 1.5e9, from, by) {
    let last; for (const way of by ? [by] : [this.fetcher, this.other].filter(Boolean)) for (const base of from ? [from] : [...new Set([this.state.source, ...cfg.sources])].filter(b => cfg.sources.includes(b))) try {
      const ctl = new AbortController(); let t = setTimeout(() => ctl.abort(), 15000);
      try {
        const r = await way(base + rel, { cache: 'no-store', signal: ctl.signal }); if (!r.ok) throw new Error('HTTP ' + r.status);
        const parts = []; let n = 0; for await (const c of r.body) { clearTimeout(t); t = setTimeout(() => ctl.abort(), 20000); parts.push(Buffer.from(c)); n += c.length; if (n > limit) throw new Error('Too large'); onPart && onPart(n); }
        return Buffer.concat(parts);
      } finally { clearTimeout(t); }
    } catch (e) { last = e; }
    throw last;
  }
  // asked: somebody pressed the button, so say at once when it does not work. Otherwise it takes several failed rounds to be called offline.
  async refresh(asked) {
    if (asked) this.asked = true; if (this.checking) return this.checking;
    return this.checking = (async () => {
      this.emit('change');
      try {
        // A connection that has gone stale (sleep, a VPN switching) fails at once and works on the next try, so do not call that offline.
        let got, good; for (const [pause, by] of [[0, this.fetcher], [1200, this.fetcher], [2500, this.other || this.fetcher], [5000, this.fetcher]]) { if (pause) { await new Promise(r => setTimeout(r, pause)); if (this.reset) await this.reset().catch(() => { }); }
        got = await Promise.allSettled(cfg.sources.map(async b => { const c = goodCatalog(JSON.parse((await this.get('catalog.json?t=' + Date.now(), null, 5e6, b, by)).toString('utf8'))); if (!c) throw new Error('Bad catalog'); return [c, b]; })); good = got.filter(x => x.status === 'fulfilled').map(x => x.value).sort((a, b) => b[0].rev - a[0].rev)[0]; if (good) break; } if (!good) throw got[0].reason;
        const c = good[0]; this.online = true; this.fails = 0; if (c.rev >= this.cat.rev) { this.state.source = good[1]; this.save(); this.cat = c; writeJson(path.join(this.dir, 'catalog.json'), c); }
      } catch (e) { this.fails++; if (this.asked || this.fails > 2) this.online = false; this.why = String(e && e.message || e); clearTimeout(this.again); this.again = setTimeout(() => this.refresh(), this.fails > 2 ? 45e3 : 12e3); if (this.again.unref) this.again.unref(); }
      this.checked = Date.now(); this.checking = null; this.asked = false; this.emit('change');
      await this.launcher().catch(() => { }); await this.art(); for (const g of this.cat.games) if (this.state.installed[g.id] && (this.stale(g) || this.short(g).length)) this.install(g.id).catch(() => { });
    })();
  }
  // Fetch a newer launcher in the background. It takes over the next time the launcher starts.
  async launcher() {
    const L = this.cat.launcher, A = global.ARCADE; if (!L || !L.package || !okVer.test(L.version) || !okRel.test(L.package.path) || !okSha.test(L.package.sha256) || !A.newer(L.version, A.version) || (this.next && this.next.version === L.version) || A.isBad(L.package.sha256)) return;
    if (L.shell > A.shell) { this.needsInstall = L.version; return this.emit('change'); }
    await this.unpack(L.package, path.join(A.dir, L.package.sha256.slice(0, 16)), 'main.js');
    A.set({ version: L.version, dir: L.package.sha256.slice(0, 16), sha256: L.package.sha256 }); this.next = { version: L.version }; this.emit('change');
    for (const d of fs.readdirSync(A.dir)) if (/^[0-9a-f]{16}(\.part)?$/.test(d) && d !== L.package.sha256.slice(0, 16) && !__dirname.endsWith(d)) try { fs.rmSync(path.join(A.dir, d), { recursive: true, force: true }); } catch { }
  }
  async unpack(pkg, dest, must, onPart) {
    const files = unzipSync(new Uint8Array(await this.bytes(pkg, pkg.size + 1024, onPart))), tmp = dest + '.part'; fs.rmSync(tmp, { recursive: true, force: true });
    if (must && !files[must]) throw new Error('The package is incomplete');
    for (const [n, b] of Object.entries(files)) { if (n.endsWith('/')) continue; const f = path.resolve(tmp, n); if (!f.startsWith(tmp + path.sep) || /[\\:]/.test(n)) throw new Error('The package has a bad file name'); await fsp.mkdir(path.dirname(f), { recursive: true }); await fsp.writeFile(f, b); }
    fs.rmSync(dest, { recursive: true, force: true }); fs.renameSync(tmp, dest);
  }
  stale(g) { const i = this.state.installed[g.id]; return !!i && i.sha256 !== g.package.sha256; }
  artFile(g) { return path.join(this.dir, 'art', g.art.sha256.slice(0, 16) + path.extname(g.art.path)); }
  async art() {
    let any = false; for (const g of this.cat.games) { const f = this.artFile(g); if (fs.existsSync(f)) continue; try { const b = await this.bytes(g.art, 2e7); fs.writeFileSync(f, b); any = true; } catch { } }
    if (any) this.emit('change');
  }
  // Take a file from what came with the launcher when it is the right one, otherwise download it, and check it either way.
  async bytes(a, limit, onPart) {
    try { const b = await fsp.readFile(path.join(this.seed, a.path)); if (sha(b) === a.sha256) return b; } catch { }
    if (a.files) try { const b = await this.get(path.basename(a.path), onPart, limit, cfg.files); if (sha(b) === a.sha256) return b; } catch { }
    const b = await this.get(a.path + '?v=' + a.sha256.slice(0, 12), onPart, limit); if (sha(b) !== a.sha256) throw new Error('The download was damaged'); return b;
  }
  install(id) {
    if (this.jobs.has(id)) return this.jobs.get(id); const g = this.game(id); if (!g) return Promise.reject(new Error('That game is not in the arcade')); if (g.native && !g.native[process.platform]) { this.errors[id] = g.name + ' is only for Windows so far.'; this.emit('change'); return Promise.reject(new Error(this.errors[id])); } if (this.state.installed[id] && !this.stale(g) && !this.short(g).length) return Promise.resolve();
    const job = (async () => {
      delete this.errors[id]; this.busy.set(id, 0); this.emit('change');
      try {
        const need = this.short(g), fresh = !this.state.installed[id] || this.stale(g), all = (fresh ? g.package.size : 0) + need.reduce((n, p) => n + p.size, 0); let said = 0, done = 0; const tell = n => { const p = Math.min(1, (done + n) / all); this.busy.set(id, p); if (p - said > .01) { said = p; this.emit('change'); } };
        if (fresh) { await this.unpack(g.package, this.folder(id, g.package.sha256), 'index.html', tell); done += g.package.size;
        const had = this.state.installed[id]; this.state.installed[id] = { version: g.version, sha256: g.package.sha256, base: g.base, fresh: had && had.version !== g.version ? 1 : 0 }; delete this.state.removed[id]; this.save(); }
        // The game already runs without these, just plainer, so it stays installed even if one of them does not arrive.
        for (const p of need) { if (!fs.existsSync(this.packDir(p))) await this.unpack(p, this.packDir(p), null, tell); done += p.size; }
      } catch (e) { this.errors[id] = this.online === false ? 'Could not download it. Check your internet connection and try again.' : 'The download did not finish. Try again.'; throw e; }
      finally { this.busy.delete(id); this.jobs.delete(id); this.emit('change'); }
    })(); this.jobs.set(id, job); return job;
  }
  remove(id) { const i = this.state.installed[id]; if (!i) return; delete this.state.installed[id]; this.state.removed[id] = 1; this.save(); try { fs.rmSync(this.folder(id, i.sha256), { recursive: true, force: true }); } catch { } this.sweepPacks(); this.emit('change'); }
}
module.exports = { Store, okId };
