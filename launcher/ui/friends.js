/* Friends: who is around, what they play, and one click into their room.
   Launchers talk straight to each other, and find each other through the same public connection service as the games. There is no account and no server of ours.
   Two friends share a secret made when the second one said yes. Each proves that it knows the secret before it is told anything, so nobody can pose as a friend. */
const Pals = (() => {
  const PRE = 'rajah-arcade-pal-', J = JSON.stringify, now = () => Date.now(), okCode = /^[A-HJ-NP-Z2-9]{8}$/, enc = new TextEncoder(), hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  let F = null, peer = null, mine = null, turn = 0, adding = false, note = '', sure = ''; const on = new Map(), links = new Set(), asks = new Map(); // on: code -> { c, s, at }
  const nameOf = n => String(n || '').replace(/[^\p{L}\p{N} _.'!-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 14) || 'A cousin';
  const pal = id => F.list.find(p => p.id === id), save = () => arcade.friendsSave({ list: F.list, sent: F.sent, no: F.no, hide: F.hide }), pretty = c => c.slice(0, 4) + '-' + c.slice(4), tidy = t => String(t).toUpperCase().replace(/[^A-Z0-9]/g, '');
  const rnd = n => hex(crypto.getRandomValues(new Uint8Array(n)));
  const seal = async (key, text) => hex(await crypto.subtle.sign('HMAC', await crypto.subtle.importKey('raw', enc.encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']), enc.encode(text)));
  const send = (c, m) => { try { if (c.open) c.send(J(m)); } catch { } }, name = () => nameOf(V && V.settings.name || 'A cousin');

  function meet() {
    if (F.hide || peer) return; const p = peer = new Peer(PRE + F.id, window.PAL_OPT || {}); let up = false;
    p.on('open', () => { up = true; dialAll(); }); p.on('connection', c => peer === p ? talk(c, c.peer.startsWith(PRE) ? c.peer.slice(PRE.length) : '', false) : c.close());
    p.on('disconnected', () => { if (peer === p && !p.destroyed) setTimeout(() => { if (peer === p && !p.destroyed && p.disconnected) try { p.reconnect(); } catch { } }, 3000); });
    // Nobody there is no trouble: they are offline. Anything else: start over in a while.
    p.on('error', e => { if (e.type === 'peer-unavailable') { for (const c of [...links]) if (String(e.message).endsWith(c.peer) && !c.open) drop(c); return; } if (!up || p.destroyed || e.type === 'unavailable-id') { if (peer === p) { peer = null; p.destroy(); setTimeout(meet, 15000); } } });
  }
  function part() { const p = peer; peer = null; if (p) p.destroy(); on.clear(); links.clear(); asks.clear(); draw(); }
  function dial(id) { if (!peer || !peer.open || on.has(id) || [...links].some(c => c.pal === id)) return; const c = peer.connect(PRE + id, { reliable: true, serialization: 'raw' }); if (c) { talk(c, id, true); setTimeout(() => { if (!c.open) drop(c); }, 25000); } }
  const dialAll = () => { if (F.hide) return; for (const p of F.list) dial(p.id); for (const id of F.sent) dial(id); };
  function drop(c) { links.delete(c); try { c.close(); } catch { } if (c.pal && on.get(c.pal) && on.get(c.pal).c === c) { on.delete(c.pal); draw(); } if (asks.get(c.pal) && asks.get(c.pal).c === c) { asks.delete(c.pal); draw(); } }
  function talk(c, id, out) {
    if (!okCode.test(id) || id === F.id || links.size > 120) return c.close(); c.pal = id; c.mine = out; c.n = rnd(12); c.count = 0; c.seen = now(); links.add(c);
    const hi = () => send(c, { v: 1, n: c.n, name: name(), ask: F.sent.includes(id) && !pal(id) ? 1 : 0 }); c.open ? hi() : c.on('open', hi);
    c.on('data', d => { if (typeof d !== 'string' || d.length > 2000 || ++c.count > 4000) return; let m; try { m = JSON.parse(d); } catch { return; } if (m && typeof m === 'object') { c.seen = now(); hear(c, id, m).catch(() => { }); } }); c.on('close', () => drop(c)); c.on('error', () => drop(c));
  }
  async function hear(c, id, m) {
    if (m.v === 1 && !c.met) {
      c.met = 1; if (typeof m.n !== 'string' || m.n.length > 60) return drop(c); c.their = m.n; c.name = nameOf(m.name); const p = pal(id);
      if (p && !m.ask) return send(c, { seal: await seal(p.key, m.n + id) }); // a friend who asks again no longer has us on their list, so that is a new request
      if (F.sent.includes(id) && m.ask) { if (F.id < id) yes(c, id); return; } // both asked: one of the two makes the secret
      if (m.ask && !F.no.includes(id)) { asks.set(id, { c, name: c.name }); draw(); say(`${c.name} wants to be friends.`); } return;
    }
    if (typeof m.yes === 'string' && F.sent.includes(id) && !pal(id) && /^[0-9a-f]{64}$/.test(m.yes)) { F.sent = F.sent.filter(x => x !== id); F.list.push({ id, name: nameOf(m.name || c.name), key: m.yes }); save(); say(`${nameOf(m.name || c.name)} is your friend now.`); send(c, { seal: await seal(m.yes, c.their + id) }); draw(); return; }
    const p = pal(id); if (!p) return;
    if (typeof m.seal === 'string') { if (c.sure) return; if (m.seal !== await seal(p.key, c.n + F.id)) return drop(c); c.sure = 1; const was = on.get(id); if (was && was.c !== c && was.c.open) { if (c.mine === (F.id < id)) { drop(was.c); } else return drop(c); } if (c.name && c.name !== p.name) { p.name = c.name; save(); } on.set(id, { c, s: null }); send(c, { s: mine }); draw(); return; }
    if (!c.sure) return; if ('s' in m) { const o = on.get(id), s = m.s; if (!o || o.c !== c) return; o.s = s && typeof s === 'object' && V.games.some(g => g.id === s.g) ? { g: s.g, c: /^[A-Z0-9]{4,6}$/.test(s.c || '') ? s.c : '', n: Math.max(0, Math.min(8, s.n | 0)), live: !!s.live } : null; draw(); }
    if (m.name) { p.name = nameOf(m.name); save(); draw(); } if (m.bye) { F.list = F.list.filter(q => q.id !== id); save(); drop(c); draw(); }
  }
  async function yes(c, id) { const key = rnd(32); F.sent = F.sent.filter(x => x !== id); F.list = F.list.filter(p => p.id !== id); F.list.push({ id, name: c.name, key }); save(); asks.delete(id); send(c, { yes: key, name: name() }); send(c, { seal: await seal(key, c.their + id) }); draw(); }
  function add(t) {
    const id = tidy(t); if (!okCode.test(id)) return note = 'A friend code has eight letters and numbers.'; if (id === F.id) return note = 'That is your own code.'; if (pal(id)) return note = 'You are friends already.'; if (F.list.length + F.sent.length > 49) return note = 'That is a lot of friends. Remove one first.';
    const a = asks.get(id); if (a) { yes(a.c, id); adding = false; return note = ''; } F.no = F.no.filter(x => x !== id); if (!F.sent.includes(id)) F.sent.push(id); save(); for (const c of [...links]) if (c.pal === id) drop(c); dial(id); adding = false; note = ''; say('Request sent. They see it as soon as you both have the launcher open.');
  }

  addEventListener('pagehide', () => { for (const c of links) try { c.close(); } catch { } });

  /* ----- the panel ----- */
  const btn = (t, c, f) => { const b = mk('button', c, t); b.onclick = f; return b; };
  function draw() {
    if (!F || !V) return; const P = $('palL'), foc = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : ''; P.textContent = ''; const key = (e, k) => { e.dataset.k = k; return e; };
    for (const [id, a] of asks) { const r = mk('div', 'pal ask'); r.append(mk('b', '', `${a.name} wants to be friends`)); const g = mk('div', 'two'); g.append(key(btn('Accept', 'yes', () => yes(a.c, id)), 'y' + id), key(btn('No', '', () => { F.no = [...F.no, id].slice(-100); save(); drop(a.c); asks.delete(id); draw(); }), 'n' + id)); r.append(g); P.append(r); }
    const L = [...F.list].sort((a, b) => (on.has(b.id) ? 1 : 0) - (on.has(a.id) ? 1 : 0) || a.name.localeCompare(b.name));
    for (const p of L) {
      const o = on.get(p.id), s = o && o.s, here = !!(s && s.c && mine && mine.c === s.c && mine.g === s.g), g = s && V.games.find(g => g.id === s.g), r = mk('div', 'pal' + (o ? ' on' : '')), w = mk('div', 'w'); w.append(mk('b', '', p.name), mk('small', '', !o ? 'Offline' : !g ? 'In the launcher' : here ? `In your ${g.name} room` : s.c ? `${g.name}, ${s.n > 1 ? s.n + ' in the room' : 'waiting for you'}${s.live ? ', playing' : ''}` : 'Playing ' + g.name)); r.append(w);
      if (s && g && s.c && !here) { const full = s.n >= 8; const b = key(btn(full ? 'Full' : 'Join', 'yes', async () => { b.disabled = true; b.textContent = 'Joining'; const q = await arcade.join(`cousinarcade://join/${s.g}/${s.c}`); if (q && q.error) say(q.error); draw(); }), 'j' + p.id); b.disabled = full; r.append(b); }
      else if (!o) r.append(key(btn(sure === p.id ? 'Sure?' : 'Remove', 'out', () => { if (sure !== p.id) { sure = p.id; setTimeout(() => { if (sure === p.id) { sure = ''; draw(); } }, 4000); return draw(); } sure = ''; remove(p.id); }), 'r' + p.id)); else r.append(key(btn(sure === p.id ? 'Sure?' : 'Remove', 'out late', () => { if (sure !== p.id) { sure = p.id; return draw(); } sure = ''; remove(p.id); }), 'r' + p.id));
      P.append(r);
    }
    for (const id of F.sent) { const r = mk('div', 'pal'), w = mk('div', 'w'); w.append(mk('b', '', pretty(id)), mk('small', '', 'Waiting for them to accept')); r.append(w, key(btn('Cancel', 'out', () => { F.sent = F.sent.filter(x => x !== id); save(); for (const c of [...links]) if (c.pal === id) drop(c); draw(); }), 'c' + id)); P.append(r); }
    if (!L.length && !asks.size && !F.sent.length) P.append(mk('p', '', 'Add your cousins to see when they play and join them with one click.'));
    $('palN').textContent = F.hide ? 'You appear offline' : L.length ? `${on.size} of ${L.length} online` : ''; $('palF').hidden = !adding; $('palA').textContent = adding ? 'Close' : 'Add a friend'; $('palA').setAttribute('aria-expanded', adding); $('palMe').textContent = pretty(F.id); $('palE').textContent = note; $('palH').checked = !!F.hide;
    if (foc) { const e = [...P.querySelectorAll('button')].find(b => b.dataset.k === foc); if (e) e.focus(); }
  }
  function remove(id) { const o = on.get(id); if (o) send(o.c, { bye: 1 }); F.list = F.list.filter(p => p.id !== id); F.no = [...F.no.filter(x => x !== id), id].slice(-100); save(); setTimeout(() => { for (const c of [...links]) if (c.pal === id) drop(c); }, 400); draw(); }
  $('palA').onclick = () => { adding = !adding; note = ''; draw(); if (adding) $('palC').focus(); }; $('palF').onsubmit = e => { e.preventDefault(); add($('palC').value); if (!note) $('palC').value = ''; draw(); };
  $('palY').onclick = async () => { await arcade.copy(pretty(F.id)); $('palY').textContent = 'Copied'; setTimeout(() => $('palY').textContent = 'Copy', 1600); };
  $('palH').onchange = e => { F.hide = e.target.checked ? 1 : 0; save(); F.hide ? part() : meet(); draw(); };
  const tell = s => { const t = J(s); if (t === J(mine)) return; mine = s; for (const o of on.values()) send(o.c, { s: mine }); draw(); }; let called = '';
  arcade.onDoing(tell); arcade.friends().then(f => { F = f; mine = f.doing || null; delete F.doing; F.no ||= []; called = name(); draw(); meet(); setInterval(() => { if (F.hide) return; if (!peer) return meet(); if (++turn % 3 === 0) dialAll(); for (const c of [...links]) { if (c.open) send(c, { p: 1 }); if (now() - c.seen > 50000) drop(c); } }, 20000); });
  return { draw, view() { if (F && called && name() !== called) { called = name(); for (const o of on.values()) send(o.c, { name: called }); } draw(); }, test: () => ({ on: [...on.keys()], links: links.size, asks: [...asks.keys()], up: !!(peer && peer.open), F }) };
})();
