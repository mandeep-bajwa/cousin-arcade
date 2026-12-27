/* What a game's JavaScript expects from a browser, supplied by Godot. Commands for Godot collect in Q and are taken after every call. */
(() => {
  const G = globalThis, Q = []; let clock = 0, wall = 0, tid = 0; const T = new Map();
  G.window = G.self = G; G.innerWidth = 1920; G.innerHeight = 1080; G.devicePixelRatio = 1;
  G.cmd = (...a) => { Q.push(a); }; G.pull = () => { const q = Q.splice(0); return q; };
  const str = a => a.map(v => v instanceof Error ? v.message + '\n' + v.stack : typeof v === 'object' ? JSON.stringify(v) : String(v)).join(' ');
  G.console = { log: (...a) => cmd('log', str(a)), info: (...a) => cmd('log', str(a)), warn: (...a) => cmd('log', 'warn ' + str(a)), error: (...a) => cmd('err', str(a)), debug() { } };
  G.onreject = e => console.error(e);
  G.performance = { now: () => clock }; const D0 = Date; G.Date = class extends D0 { constructor(...a) { a.length ? super(...a) : super(wall); } static now() { return wall; } };
  G.setTimeout = (f, ms = 0, ...a) => { T.set(++tid, { f, a, at: clock + Math.max(0, ms) }); return tid; }; G.setInterval = (f, ms = 0, ...a) => { ms = Math.max(4, ms); T.set(++tid, { f, a, at: clock + ms, ms }); return tid; }; G.clearTimeout = G.clearInterval = i => { T.delete(i); };
  G.queueMicrotask ||= f => Promise.resolve().then(f);
  /* time moves only here, so nothing runs in between frames */
  G.advance = (now, epoch) => { clock = now; wall = epoch; if (!T.size) return; for (const [i, t] of [...T].sort((a, b) => a[1].at - b[1].at)) { if (t.at > clock || !T.has(i)) continue; if (t.ms) { t.at += t.ms; if (t.at < clock - 1000) t.at = clock + t.ms; } else T.delete(i); try { t.f(...t.a); } catch (e) { console.error(e); } } };
  let S = {}; const store = (get, save) => ({ getItem: k => { const v = get()[k]; return v === undefined ? null : v; }, setItem: (k, v) => { get()[k] = String(v); save && save(k, String(v)); }, removeItem: k => { delete get()[k]; save && save(k, null); }, clear() { } });
  const ses = {}; G.localStorage = store(() => S, (k, v) => cmd('save', k, v)); G.sessionStorage = store(() => ses); G.loadStore = o => { S = o || {}; };
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  G.btoa = s => { let r = ''; for (let i = 0; i < s.length; i += 3) { const a = s.charCodeAt(i), b = s.charCodeAt(i + 1), c = s.charCodeAt(i + 2), n = a << 16 | (b || 0) << 8 | (c || 0); r += A[n >> 18] + A[n >> 12 & 63] + (i + 1 < s.length ? A[n >> 6 & 63] : '=') + (i + 2 < s.length ? A[n & 63] : '='); } return r; };
  G.atob = s => { s = s.replace(/[=\s]/g, ''); let r = '', n = 0, b = 0; for (const c of s) { n = n << 6 | A.indexOf(c); b += 6; if (b >= 8) { b -= 8; r += String.fromCharCode(n >> b & 255); } } return r; };
  G.TextEncoder ||= class { encode(s) { const o = []; for (const ch of String(s)) { let c = ch.codePointAt(0); if (c < 128) o.push(c); else if (c < 2048) o.push(192 | c >> 6, 128 | c & 63); else if (c < 65536) o.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63); else o.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63); } return new Uint8Array(o); } };
  G.TextDecoder ||= class { decode(u) { let s = '', i = 0; u = new Uint8Array(u.buffer || u); while (i < u.length) { let c = u[i++]; if (c > 239) c = (c & 7) << 18 | (u[i++] & 63) << 12 | (u[i++] & 63) << 6 | u[i++] & 63; else if (c > 223) c = (c & 15) << 12 | (u[i++] & 63) << 6 | u[i++] & 63; else if (c > 191) c = (c & 31) << 6 | u[i++] & 63; s += String.fromCodePoint(c); } return s; } };
  G.structuredClone ||= o => JSON.parse(JSON.stringify(o));
  /* ----- online rooms: the PeerJS protocol on top of Godot's own sockets and WebRTC, so that rooms and codes work as they always did ----- */
  const socks = new Map(), pcs = new Map(); let nid = 0; const rnd = n => Array.from({ length: n }, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.random() * 36 | 0]).join('');
  class Em { constructor() { this.h = {}; } on(e, f) { (this.h[e] ||= []).push(f); return this; } once(e, f) { const g = (...a) => { this.off(e, g); f(...a); }; return this.on(e, g); } off(e, f) { if (this.h[e]) this.h[e] = f ? this.h[e].filter(x => x !== f) : []; return this; } removeAllListeners(e) { e ? delete this.h[e] : this.h = {}; return this; } emit(e, ...a) { for (const f of (this.h[e] || []).slice()) try { f(...a); } catch (x) { console.error(x); } } }
  class Conn extends Em {
    constructor(p, id, cid, o, out) { super(); Object.assign(this, { provider: p, peer: id, connectionId: cid, label: o.label || cid, metadata: o.metadata, reliable: !!o.reliable, serialization: o.serialization || 'binary', open: false, type: 'data', n: ++nid, dead: false }); this.dataChannel = { bufferedAmount: 0 }; this.peerConnection = {}; pcs.set(this.n, this); cmd('rtc', this.n, out ? 1 : 0, this.label, this.reliable ? 1 : 0, this.serialization === 'json' ? 0 : 1); }
    send(d) { if (!this.open) return this.emit('error', new Error('Connection is not open')); if (this.serialization === 'binary' || this.serialization === 'binary-utf8') { let u = bpack(d); if (u.byteLength > 16300) { const id = ++G.CH9 || (G.CH9 = 1), n = Math.ceil(u.byteLength / 16300); for (let i = 0; i < n; i++) this.bytes(bpack({ __peerData: id, n: i, data: u.slice(i * 16300, (i + 1) * 16300), total: n })); } else this.bytes(u); return; } if (this.serialization !== 'raw') d = JSON.stringify(d); else if (typeof d !== 'string') { this.dataChannel.bufferedAmount += d.byteLength; if (G.B9 !== d) { G.B9 = d; G.S9 = b64(d); } cmd('dcb', this.n, G.S9); return; } this.dataChannel.bufferedAmount += d.length; cmd('dc', this.n, d); }
    bytes(u) { this.dataChannel.bufferedAmount += u.byteLength; cmd('dcb', this.n, b64(u)); }
    got(u) { let m; try { m = bunpack(u); } catch (e) { return; } if (m && m.__peerData) { const Q = this.parts ||= {}, q = Q[m.__peerData] ||= { l: [], c: 0 }; q.l[m.n] = m.data; if (++q.c < m.total) return; delete Q[m.__peerData]; let n = 0; for (const b of q.l) n += b.byteLength; const a = new Uint8Array(n); n = 0; for (const b of q.l) { a.set(new Uint8Array(b), n); n += b.byteLength; } return this.got(a.buffer); } this.emit('data', m); }
    close() { if (this.dead) return; this.dead = true; const was = this.open; this.open = false; cmd('rtcx', this.n); pcs.delete(this.n); this.provider.C.delete(this.connectionId); if (was || this.told) this.emit('close'); else this.emit('close'); }
  }
  class Peer extends Em {
    constructor(id, o) { super(); if (id && typeof id === 'object') { o = id; id = undefined; } this.id = null; this.want = id ? String(id) : rnd(8) + '-' + rnd(12); this.open = false; this.destroyed = false; this.disconnected = false; this.C = new Map(); this.ice = new Map(); this.token = rnd(11); this.dial(); }
    get connections() { const o = {}; for (const c of this.C.values()) (o[c.peer] ||= []).push(c); return o; }
    dial() { this.ws = ++nid; socks.set(this.ws, this); cmd('ws', this.ws, `/peerjs?key=peerjs&id=${encodeURIComponent(this.want)}&token=${this.token}&version=1.5.4`); }
    out(m) { cmd('wst', this.ws, JSON.stringify(m)); }
    msg(s) {
      let m; try { m = JSON.parse(s); } catch { return; } const P = m.payload || {}, src = m.src; switch (m.type) {
        case 'OPEN': this.id = this.want; this.open = true; this.disconnected = false; clearInterval(this.hb); this.hb = setInterval(() => this.out({ type: 'HEARTBEAT' }), 5000); this.emit('open', this.id); break;
        case 'ID-TAKEN': this.fail('unavailable-id', `ID "${this.want}" is taken`); break; case 'INVALID-KEY': case 'ERROR': this.fail('server-error', P.msg || 'server'); break;
        case 'EXPIRE': this.emit('error', Object.assign(new Error('Could not connect to peer ' + src), { type: 'peer-unavailable' })); break; case 'LEAVE': for (const c of [...this.C.values()]) if (c.peer === src) c.close(); break;
        case 'OFFER': { if (this.C.has(P.connectionId) || P.type !== 'data') return; const c = new Conn(this, src, P.connectionId, P, false); this.C.set(c.connectionId, c); cmd('sdp', c.n, 'offer', P.sdp.sdp); for (const i of this.ice.get(c.connectionId) || []) cmd('ice', c.n, i.sdpMid || '0', i.sdpMLineIndex || 0, i.candidate); this.ice.delete(c.connectionId); this.emit('connection', c); break; }
        case 'ANSWER': { const c = this.C.get(P.connectionId); if (c) cmd('sdp', c.n, 'answer', P.sdp.sdp); break; }
        case 'CANDIDATE': { const c = this.C.get(P.connectionId), i = P.candidate; if (!i || !i.candidate) return; if (c) cmd('ice', c.n, i.sdpMid || '0', i.sdpMLineIndex || 0, i.candidate); else { const l = this.ice.get(P.connectionId) || []; l.push(i); this.ice.set(P.connectionId, l); } break; }
      }
    }
    fail(type, t) { const was = this.open; this.emit('error', Object.assign(new Error(t), { type })); if (!was) this.destroy(); }
    lost() { clearInterval(this.hb); if (this.destroyed) return; if (!this.open && !this.disconnected) return this.fail('network', 'Lost connection to server.'); this.open = false; if (!this.disconnected) { this.disconnected = true; this.emit('disconnected', this.id); } }
    connect(id, o = {}) { if (this.disconnected || this.destroyed) { this.emit('error', Object.assign(new Error('Cannot connect to new Peer after disconnecting from server.'), { type: 'disconnected' })); return; } const c = new Conn(this, id, 'dc_' + rnd(11), o, true); this.C.set(c.connectionId, c); return c; }
    reconnect() { if (this.disconnected && !this.destroyed) { this.disconnected = false; this.dial(); } }
    disconnect() { if (this.disconnected) return; clearInterval(this.hb); cmd('wsx', this.ws); socks.delete(this.ws); this.open = false; this.disconnected = true; this.emit('disconnected', this.id); }
    destroy() { if (this.destroyed) return; this.destroyed = true; clearInterval(this.hb); cmd('wsx', this.ws); socks.delete(this.ws); for (const c of [...this.C.values()]) c.close(); this.open = false; this.disconnected = true; this.emit('close'); }
  }
  G.Peer = Peer;
  /* news from Godot */
  G.netev = (k, n, a, b, c) => {
    if (k === 'wsm') return socks.get(n)?.msg(a); if (k === 'wsc') return socks.get(n)?.lost(); const q = pcs.get(n); if (!q) return; const P = q.provider, S = (type, payload) => P.out({ type, payload, dst: q.peer });
    if (k === 'sdp') S(a === 'offer' ? 'OFFER' : 'ANSWER', { sdp: { type: a, sdp: b }, type: 'data', connectionId: q.connectionId, ...(a === 'offer' ? { label: q.label, metadata: q.metadata, reliable: q.reliable, serialization: q.serialization } : {}), browser: 'chrome' });
    if (k === 'ice') S('CANDIDATE', { candidate: { candidate: c, sdpMid: a, sdpMLineIndex: b }, type: 'data', connectionId: q.connectionId });
    if (k === 'open') { q.open = true; q.emit('open'); } if (k === 'buf') q.dataChannel.bufferedAmount = a; if (k === 'data') { let d = a; if (q.serialization.startsWith('binary')) return; if (q.serialization !== 'raw') try { d = JSON.parse(a); } catch { return; } q.emit('data', d); } if (k === 'datab') q.serialization === 'raw' ? q.emit('data', unb64(a)) : q.got(unb64(a)); if (k === 'close') q.close();
  };
  /* ----- screens: the game describes what it wants to show, Godot draws it. Handlers stay here, under a number. ----- */
  const H = new Map(), shown = {}; const walk = (n, L) => { if (n === null || n === undefined || n === false) return null; if (typeof n === 'string' || typeof n === 'number') return { t: 'p', text: String(n) }; if (Array.isArray(n)) return n.map(x => walk(x, L)).filter(Boolean).flat(); const o = {}; for (const k in n) if (k === 'k') o.k = [].concat(walk(n.k, L) || []); else if (typeof n[k] === 'function') { L.push(n[k]); o[k] = L.length - 1; } else if (n[k] !== undefined && n[k] !== null) o[k] = n[k]; return o; };
  /* layer name, then a tree or null to take it away */
  G.show = (name, tree) => { if (!tree) { if (shown[name]) { shown[name] = ''; H.delete(name); cmd('ui', name, null); } return; } const L = [], o = walk(tree, L), s = JSON.stringify(o); H.set(name, L); if (shown[name] === s) return; shown[name] = s; cmd('ui', name, o); };
  G.uiev = (name, i, v) => { const f = H.get(name)?.[i]; if (f) f(v); };
  G.put = (id, o) => cmd('put', id, o); // change one thing on the screen without describing it all again
})();
globalThis.crypto ||= { getRandomValues(a) { const m = 2 ** (8 * a.BYTES_PER_ELEMENT); for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * m); return a; }, randomUUID() { return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)); } };
