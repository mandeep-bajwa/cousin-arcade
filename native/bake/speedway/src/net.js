/* Online rooms for up to eight. The host keeps the room; everyone connects straight to the host, who passes things on (PeerJS, WebRTC).
   Each computer drives its own car and tells the rest where it is; hits, pick ups and laps travel as short events. */
import { clamp, lerp } from './util.js';
const ID = 'sukhu-speedway-', A = 'ABCDEFGHJKMNPQRSTUVWXYZ', J = JSON.stringify, now = () => performance.now();
export const GIFHOST = /^https:\/\/(media\d*\.giphy\.com|i\.giphy\.com|media\d*\.tenor\.com|c\.tenor\.com|i\.imgur\.com)\/[\w\-./]+(\.gif|\.webp)(\?[\w=&.-]*)?$/i;
/* A deadline that only counts while this computer keeps up. A slow start, or a pause of any kind, is not the connection's fault. */
const after = (ms, f) => { let left = ms, t = now(); const i = setInterval(() => { const n = now(); left -= Math.min(n - t, 300); t = n; if (left <= 0) { clearInterval(i); f(); } }, 150); return () => clearInterval(i); }, nap = ms => new Promise(r => setTimeout(r, ms));
export class Net {
  constructor(h) { this.h = h; this.MAX = 8; this.reset(); }
  reset() { Object.assign(this, { on: false, host: false, slot: 0, players: [], code: '', opts: null, live: false, conn: null, peer: null, rtt: .1, pa: 0, sa: 0, seen: 0, files: {}, hs: 0, ep: 0, door: null, mid: 0, moving: 0, later: [], beat: 0 }); }
  static clean(n, d = 'Cousin', l = 14) { return String(n || '').replace(/[^\p{L}\p{N} _.'!-]/gu, '').trim().slice(0, l) || d; }
  cid() { try { let c = sessionStorage.getItem('ss-id'); if (!c) sessionStorage.setItem('ss-id', c = Math.random().toString(36).slice(2)); return c; } catch { return this._c ||= Math.random().toString(36).slice(2); } }
  lib() { return window.Peer ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/peerjs.min.js'; s.onload = ok; s.onerror = () => no(new Error('The connection library did not load. Restart the game and try again.')); document.head.append(s); }); }
  mk(id) { const o = window.PEER_OPT || {}; return id ? new Peer(id, o) : new Peer(o); }
  /* Take an address at the connection service. Answers: the open Peer, or fails with why = 'taken' or 'net'. */
  claim(id, ms = 16000) { return new Promise((ok, no) => { const p = this.mk(id); let done = false; const fail = why => { if (done) return; done = true; stop(); p.destroy(); no(Object.assign(new Error('Could not reach the connection service. Check your internet and try again.'), { why })); }, stop = after(ms, () => fail('net')); p.on('open', () => { if (done) return; done = true; stop(); ok(p); }); p.on('error', e => fail(e.type === 'unavailable-id' ? 'taken' : 'net')); }); }
  keep(p) { const mine = () => this.peer === p || this.door === p; p.on('connection', c => mine() ? this.accept(c) : c.close()); p.on('disconnected', () => { if (mine()) setTimeout(() => { if (mine() && !p.destroyed && p.disconnected) try { p.reconnect(); } catch { } }, 2000); }); }
  async open(name, look, opts, note) {
    this.leave(true); await this.lib(); const me = this.last = {}; let p, code; for (let n = 0; ; n++) { code = Array.from({ length: 5 }, () => A[Math.random() * A.length | 0]).join(''); try { p = await this.claim(ID + code); break; } catch (e) { if (n >= 3 || this.last !== me) throw e; if (e.why === 'net') { note && note('Still connecting'); await nap(700 * (n + 1)); } } } if (this.last !== me) { p.destroy(); throw new Error('Stopped.'); }
    this.keep(p); Object.assign(this, { peer: p, code, on: true, host: true, slot: 0, hs: 0, ep: 0, opts, players: [{ slot: 0, name: Net.clean(name), look, rtt: 0 }] }); this.push();
  }
  /* Connect to a room and wait for its list of players. why: 'none' no such room, 'full', 'net' no connection service, 'wall' cannot get through */
  knock(id, hello, ms = 26000) {
    return new Promise((ok, no) => {
      const had = this.spare; this.spare = null; const p = had && !had.destroyed && had.open ? had : this.mk(); let done = false, c = null; const fail = (why, t) => { if (done) return; done = true; stop(); try { c && c.close(); } catch { } p.off('error', bad); p.off('open', go); if (why === 'none' && p.open) this.spare = p; else p.destroy(); no(Object.assign(new Error(t), { why })); };
      let stop = after(18000, () => fail('net', 'Could not reach the connection service. Check your internet and try again.')); const bad = e => e.type === 'peer-unavailable' ? fail('none', 'No room with that code. Check it with the host.') : fail('net', 'Connection problem. Check your internet and try again.');
      const go = () => { stop(); stop = after(ms, () => fail('wall', 'Could not connect to the host. If it keeps failing, try a different Wi-Fi or a phone hotspot.')); c = p.connect(id, { reliable: true, serialization: 'raw' }); if (!c) return fail('net', 'Connection problem. Try again.'); c.on('open', () => c.send(J(hello))); c.on('data', d => { this.seen = now(); let m; try { m = JSON.parse(d); } catch { return; } if (!done) { if (m.m === 'full') return fail('full', 'That room is full. It holds eight players.'); if (m.m === 'lobby') { done = true; stop(); ok({ p, c, m }); } return; } if (this.conn === c) try { this.fromHost(m); } catch (e) { console.error(e); } }); c.on('close', () => { if (!done) fail('wall', 'The host closed the connection.'); else if (this.conn === c) this.lost(); }); c.on('error', () => { }); };
      p.on('error', bad); p.open ? go() : p.on('open', go);
    });
  }
  async join(code, name, look, note) {
    code = String(code).toUpperCase().replace(/[^A-Z]/g, ''); if (code.length !== 5) throw new Error('A room code has five letters.'); this.leave(true); await this.lib(); const me = this.last = [code, name], hi = { m: 'hi', name: Net.clean(name), look, cid: this.cid() };
    for (let n = 0; ; n++) try { const k = await this.knock(ID + code, hi); if (this.last !== me) { k.p.destroy(); throw new Error('Stopped.'); } return this.seat0(k, code); } catch (e) { if (!e.why || e.why === 'full' || n >= (e.why === 'none' ? 1 : 3) || this.last !== me) { if (this.spare) this.spare.destroy(); this.spare = null; throw e; } note && note(e.why === 'none' ? 'Looking for the room' : 'Still connecting'); await nap(900 * (n + 1)); }
  }
  seat0({ p, c, m }, code) { Object.assign(this, { on: true, host: false, code, peer: p, conn: c, seen: now(), off: undefined }); this.fromHost(m); }
  accept(c) {
    let p = null; c.on('data', d => {
      let m; if (typeof d !== 'string' || d.length > 40000) return; try { m = JSON.parse(d); } catch { return; } if (!m || typeof m !== 'object') return; if (p) { if (p.conn !== c) return; p.seen = now(); try { this.fromPlayer(p, m); } catch (e) { console.error(e); } return; } if (m.m !== 'hi' || !this.host) return;
      let old = this.players.find(q => q.slot !== this.slot && (q.cid ? q.cid === m.cid : m.back !== undefined && q.slot === m.back)), M = this.h.match(); if (old && m.back === undefined) { this.gone(old, true); old = null; }
      if (old) { const was = old.conn; p = old; Object.assign(p, { conn: c, cid: m.cid, seen: now() }); if (was && was !== c) try { was.close(); } catch { } }
      else { const used = s => this.players.some(q => q.slot === s); let s = Number.isInteger(m.back) && m.back >= 0 && m.back < this.MAX && !used(m.back) ? m.back : 0; while (used(s)) s++; if (s >= this.MAX) { c.send(J({ m: 'full' })); return setTimeout(() => c.close(), 500); } p = { slot: s, name: this.uniq(Net.clean(m.name)), look: this.h.look(m.look), cid: m.cid, conn: c, rtt: .1, seen: now(), in: false }; this.players.push(p); this.players.sort((a, b) => a.slot - b.slot); }
      this.push(); if (m.back !== undefined && this.live && M && m.mid === this.mid) { p.in = true; M.merge(m.y); M.give(p.slot, old ? '' : `${p.name} is back`); this.raw(p, J({ m: 'sync', y: M.sync() })); this.push(); } else if (!old) this.sys(`${p.name} joined`);
    }); c.on('close', () => { if (p && p.conn === c && this.players.includes(p)) this.gone(p); }); c.on('error', () => { });
  }
  uniq(n) { let k = 2, r = n; while (this.players.some(p => p.name.toLowerCase() === r.toLowerCase())) r = n.slice(0, 11) + ' ' + k++; return r; }
  gone(p, quiet) { this.players = this.players.filter(q => q !== p); const c = p.conn; p.conn = null; try { c && c.close(); } catch { } const M = this.h.match(); if (M && this.live) M.drop(p.slot, quiet ? '' : `${p.name} left. The computer takes over.`); this.push(); if (!quiet) this.sys(`${p.name} left`); }
  leave(quiet) { if (this.host) this.all({ m: 'over' }); const L = [this.peer, this.door, this.spare]; this.reset(); this.spare = null; for (const p of L) if (p) setTimeout(() => p.destroy(), quiet ? 0 : 400); }

  /* ----- when the host goes away ----- */
  /* The players who are left agree on who is next (whoever sits in the match first, then the lowest seat). That computer opens a new address for the same room,
     the rest go there, and meanwhile everybody keeps driving. The room code stays the same for anyone who joins later. */
  async lost(told) {
    if (!this.on || this.host || this.moving) return; const run = this.moving = Math.random(), gone = this.players.find(p => p.slot === this.hs), name = gone ? gone.name : 'The host', c0 = this.conn; this.conn = null; try { c0 && c0.close(); } catch { }
    const mid = this.mid, code = this.code, next = this.ep + 1, left = this.players.filter(p => p.slot !== this.hs).sort((a, b) => (b.in ? 1 : 0) - (a.in ? 1 : 0) || a.slot - b.slot), turn = left.findIndex(p => p.slot === this.slot), self = left[turn], here = ID + code + (this.ep ? '-' + this.ep : ''), there = ID + code + '-' + next, ok = () => this.moving === run, M = () => this.live ? this.h.match() : null;
    if (!self) { this.leave(true); return this.h.lost(); } if (this.peer && this.peer.open && !this.peer.destroyed) { this.spare = this.peer; this.spare.removeAllListeners?.('error'); } else if (this.peer) this.peer.destroy(); this.peer = null; this.h.moving(name); const hi = () => ({ m: 'hi', name: self.name, look: self.look, cid: this.cid(), back: this.slot, mid, y: M() ? M().sync() : undefined }), t0 = now(); let tries = 0, dead = told;
    const settle = k => { this.moving = 0; const q = this.later; this.later = []; this.seat0(k, code); for (const e of q) this.send({ m: 'e', e }); this.h.moved(); };
    while (ok()) {
      // still listed at the connection service: the host is slow rather than gone, so keep knocking for a while before anyone takes over
      if (!dead) try { const k = await this.knock(here, hi(), 10000); if (!ok()) return k.p.destroy(); return settle(k); } catch (e) { if (!ok()) return; if (e.why === 'none') dead = true; else if (now() - t0 < 26000) { await nap(800); continue; } else dead = true; }
      if (now() - t0 > turn * 6000 + (told ? 0 : turn * 3000)) try { const p = await this.claim(there, 9000); if (!ok()) return p.destroy(); if (this.spare) this.spare.destroy(); this.spare = null; this.moving = 0; this.later = []; this.take(p, name, next); return; } catch (e) { if (!ok()) return; }
      try { const k = await this.knock(there, hi(), 9000); if (!ok()) return k.p.destroy(); return settle(k); } catch { } if (!ok()) return; if (++tries > 14 || now() - t0 > 60000) break; await nap(500);
    }
    if (ok()) { this.leave(true); this.h.lost(); }
  }
  take(p, name, ep) {
    const old = this.hs, t = now(); this.keep(p); Object.assign(this, { peer: p, host: true, hs: this.slot, ep, conn: null }); this.players = this.players.filter(q => q.slot !== old); for (const q of this.players) Object.assign(q, { rtt: .1, seen: t + 4000, conn: q.slot === this.slot ? undefined : null });
    const M = this.live ? this.h.match() : null; if (this.live && !M) this.live = false; if (M) M.promote(old, `${name} left. The computer takes over.`); this.push(); this.sys(`${name} left. ${this.players.find(q => q.slot === this.slot).name} is the host now.`); this.h.moved(); this.answer(p);
  }
  /* people who use the plain room code from now on have to find us as well */
  async answer(own) { while (this.peer === own && this.host) { try { const d = await this.claim(ID + this.code); if (this.peer !== own) return d.destroy(); this.door = d; return this.keep(d); } catch { } await nap(6000); } }
  raw(p, s) { try { if (p.conn && p.conn.open) p.conn.send(s); } catch { } }
  send(m) { if (this.conn && this.conn.open) try { this.conn.send(typeof m === 'string' ? m : J(m)); } catch { } }
  all(m, not) { const s = typeof m === 'string' ? m : J(m); for (const p of this.players) if (p.conn && p !== not) this.raw(p, s); }
  push() { if (!this.host) return; const L = { m: 'lobby', pl: this.players.map(p => ({ slot: p.slot, name: p.name, look: p.look, in: !!p.in })), o: this.opts, live: this.live, h: this.slot, ep: this.ep, mid: this.mid }; for (const p of this.players) if (p.conn) this.raw(p, J({ ...L, you: p.slot })); this.h.lobby(); }
  sys(t) { this.h.chat({ k: 's', v: t }); this.all({ m: 'c', k: 's', v: t }); }
  me(name, look) { const p = this.players.find(p => p.slot === this.slot); if (!p) return; if (this.host) { p.look = look; p.name = Net.clean(name); this.push(); } else this.send({ m: 'me', name, look }); }

  /* ----- chat: words, emojis and moving pictures ----- */
  say(k, v) { const m = { m: 'c', k, v, s: this.slot }; if (!this.valid(m)) return false; this.h.chat(m); this.host ? this.all(m) : this.send(m); return true; }
  valid(m) { if (typeof m.v !== 'string') return false; if (m.k === 't') { m.v = m.v.replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, 200); return m.v.length > 0; } if (m.k === 'e') return m.v.length <= 16; if (m.k === 'g') return /^[a-z]{2,12}$/.test(m.v); if (m.k === 'u') return GIFHOST.test(m.v); return false; }
  /* a picture from someone's own computer, sent in pieces */
  async file(bytes, mime) { const id = Math.random().toString(36).slice(2, 10); let b = ''; for (let i = 0; i < bytes.length; i += 8192) b += String.fromCharCode(...bytes.subarray(i, i + 8192)); const s = btoa(b), P = 12000, n = Math.ceil(s.length / P); this.h.chat({ k: 'f', s: this.slot, url: URL.createObjectURL(new Blob([bytes], { type: mime })) }); for (let i = 0; i < n; i++) { const m = { m: 'gf', id, i, n, d: s.slice(i * P, i * P + P), s: this.slot }; this.host ? this.all(m) : this.send(m); if (i % 8 === 7) await new Promise(r => setTimeout(r, 40)); } }
  piece(m) { if (!(m.n > 0 && m.n < 420) || typeof m.d !== 'string' || m.d.length > 12001) return; const k = m.s + m.id, f = this.files[k] ||= { n: m.n, d: [], c: 0, t: now() }; if (f.d[m.i] === undefined) f.c++; f.d[m.i] = m.d; if (f.c === f.n) { delete this.files[k]; const b = atob(f.d.join('')), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); const t = picType(u); if (t) this.h.chat({ k: 'f', s: m.s, url: URL.createObjectURL(new Blob([u], { type: t })) }); } for (const q in this.files) if (now() - this.files[q].t > 60000) delete this.files[q]; }

  fromPlayer(p, m) {
    if (m.m === 'ping') return this.raw(p, J({ m: 'pong', k: m.k })); if (m.m === 'pong') { p.rtt = lerp(p.rtt, clamp((now() - m.k) / 1000, 0, 1), .3); return; }
    if (m.m === 'c') { m.s = p.slot; const t = now(); p.ct = (p.ct || []).filter(q => t - q < 6000); if (p.ct.length > 8 || !this.valid(m)) return; p.ct.push(t); this.h.chat(m); this.all(m, p); return; } if (m.m === 'gf') { m.s = p.slot; this.all(m, p); return this.piece(m); }
    if (m.m === 'vote') return this.h.vote(p.slot, !!m.v);
    if (m.m === 'me' && !this.live) { p.look = this.h.look(m.look); const n = Net.clean(m.name); if (n !== p.name) { p.name = ''; p.name = this.uniq(n); } return this.push(); }
    const M = this.h.match(); if (!this.live || !M) return; if (m.m === 's') { M.unpack(m.p, p.slot); p.sn = m.p; /* goes on to the others with the host's own, in one parcel */ } if (m.m === 'e' && this.fair(m.e, M, p)) { if (m.e.e === 'take') return M.apply(m.e); M.apply(m.e); this.all({ m: 'e', e: m.e }, p); }
  }
  fair(e, M, p) { if (!e || typeof e !== 'object' || !M.cars[e.v] || !['fire', 'beam', 'hit', 'boom', 'take', 'wreck', 'lap', 'fin', 'splat', 'ram', 'snd'].includes(e.e)) return false; for (const k in e) if (typeof e[k] === 'number' && !isFinite(e[k])) return false; const c = M.cars[e.v]; if (['take', 'wreck', 'lap', 'fin', 'splat', 'ram', 'snd'].includes(e.e) && c.own !== p.slot) return false; if (['fire', 'beam'].includes(e.e) && c.gun !== p.slot) return false; return true; }
  fromHost(m) {
    if (m.m === 'ping') return this.send({ m: 'pong', k: m.k }); if (m.m === 'pong') { this.rtt = lerp(this.rtt, clamp((now() - m.k) / 1000, 0, 1), .3); return; }
    if (m.m === 'lobby') { this.players = m.pl; this.slot = m.you; this.opts = m.o; this.hs = m.h || 0; this.ep = m.ep || 0; this.mid = m.mid || 0; const was = this.live; this.live = m.live; if (was && !m.live) this.h.back(); return this.h.lobby(); } if (m.m === 'over') return this.lost(true); if (m.m === 'votes') return this.h.votes(m); if (m.m === 'sync') { const M = this.h.match(); if (M && this.live) M.merge(m.y, true); return; } if (m.m === 'start') { this.live = true; this.off = this.ht = undefined; return this.h.start(m.o); } if (m.m === 'c') return m.k === 's' || this.valid(m) ? this.h.chat(m) : 0; if (m.m === 'gf') return this.piece(m);
    const M = this.h.match(); if (!M) return; if (m.m === 's') { if (m.f === undefined) { this.ht = m.p.t; this.hat = now(); const lag = m.p.t + clamp(this.rtt / 2, 0, .3) - M.t; this.off = this.off === undefined ? lag : lerp(this.off, lag, .12); if (Math.abs(this.off) > .4) { M.t += this.off; this.off = 0; } else { const k = clamp(this.off * .06, -.004, .004); M.t += k; this.off -= k; } } M.unpack(m.p, undefined); if (Array.isArray(m.o)) for (const [f, p] of m.o) if (f !== this.slot && p) M.unpack(p, f); } if (m.m === 'e') M.apply(m.e);
  }
  begin(o) { this.live = true; this.mid = Math.random() * 1e9 | 0; for (const p of this.players) p.in = true; this.push(); for (const p of this.players) if (p.conn) this.raw(p, J({ m: 'start', o })); }
  finish() { this.live = false; for (const p of this.players) p.in = false; this.push(); }
  link(e) { if (this.moving) { if (e.e !== 'take' && this.later.length < 400) this.later.push(e); return; } if (e.e === 'take') { this.host ? 0 : this.send({ m: 'e', e }); return; } this.host ? this.all({ m: 'e', e }) : this.send({ m: 'e', e }); }
  tick(dt) { if (!this.on) return; const t = now(), nap = t - this.beat; this.beat = t; if (nap > 2500) { this.seen = Math.max(this.seen, t - 6000); for (const p of this.players) if (p.seen !== undefined) p.seen = Math.max(p.seen, t - 6000); } if (this.moving) return; this.pa += dt; this.sa += dt; if (this.pa > 1) { this.pa = 0; if (this.host) { this.all({ m: 'ping', k: t }); for (const p of this.players.slice()) if (p.slot !== this.slot && t - p.seen > 22000) this.gone(p); } else { this.send({ m: 'ping', k: t }); if (t - this.seen > 22000) return this.lost(); } } const M = this.h.match(); if (this.live && M && !this.host && (this.ht === undefined || this.ht < -1)) M.t = Math.min(M.t, (this.ht ?? -4.2) + (this.ht === undefined ? 0 : Math.min(1.2, (t - this.hat) / 1000))); /* nobody starts before the host does */ if (this.live && M && !M.over && this.sa > 1 / 30) { this.sa = 0; const o = []; if (this.host) for (const p of this.players) if (p.sn) { o.push([p.slot, p.sn]); p.sn = null; } const s = J({ m: 's', p: M.pack(), o: o.length ? o : undefined }); if (this.host) { for (const p of this.players) if (p.conn) { const d = p.conn.dataChannel; if (!d || d.bufferedAmount < 60000) this.raw(p, s); } } else { const d = this.conn && this.conn.dataChannel; if (!d || d.bufferedAmount < 60000) this.send(s); } } }
}
export function picType(u) { const h = String.fromCharCode(...u.subarray(0, 12)); return /^GIF8/.test(h) ? 'image/gif' : /^RIFF....WEBP/s.test(h) ? 'image/webp' : u[0] === 0x89 && h.slice(1, 4) === 'PNG' ? 'image/png' : u[0] === 0xff && u[1] === 0xd8 ? 'image/jpeg' : ''; }
