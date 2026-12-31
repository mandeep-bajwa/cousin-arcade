/* Who is who: names over armies and a mark over everybody who is not yours. Red and pointing down is an enemy, green and round is an ally. */
const LD9 = new WeakMap(), ROLE9 = ['you', 'ally', 'enemy'];
/* one name for every group that stands together: the first of a group carries it, and keeps it while the group holds */
const lead9 = (L, R) => {
  const at = new Map(L.map(q => [q.o, q])), H = [], far = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  for (const q of L) if (LD9.get(q.o) === q.o) { if (H.some(h => h.k === q.k && far(h, q) < R * .7)) LD9.delete(q.o); else H.push(q); }
  for (const q of L) { const l = LD9.get(q.o); if (l === q.o) continue; const h = l && at.get(l); if (h && LD9.get(l) === l && h.k === q.k && far(h, q) < R * 1.4) continue; const n = H.find(h => h.k === q.k && far(h, q) < R); LD9.set(q.o, n ? n.o : q.o); if (!n) H.push(q); }
  /* the name goes above the tallest of the group */ const top = new Map(H.map(h => [h.o, h.sy])); for (const q of L) { const l = LD9.get(q.o); if (q.sy < top.get(l)) top.set(l, q.sy); } for (const h of H) h.top = Math.max(top.get(h.o), h.sy - (h.up || 90)); return H;
};
/* names never cover each other: a later one moves up. Each is [x, y, words, role, colour, size] */
const tags9 = (c, L, u = 1, x0 = -1e9, x1 = 1e9) => { const B = []; for (const [x3, y0, s, r, col, z = 13] of L) { const w = (s.length * z * .56 + 26) * u; if (x3 < x0 - w || x3 > x1 + w) continue; const x = Math.max(x0 + w / 2, Math.min(x1 - w / 2, x3)), h = z * 1.6 * u; let y = y0; for (let i = 0; i < 6; i++) { const b = B.find(b => Math.abs(b[0] - x) < (b[2] + w) / 2 && Math.abs(b[1] - y) < h); if (!b) break; y = b[1] - h - u; } B.push([x, y, w]); c.tag(x, y, z * u, s, r, col); } };
/* the list of armies along the top */
const list9 = L => { L.sort((a, b) => a[1] - b[1]); const e = $('arm9'), k = JSON.stringify(L); if (e.k9 === k) return; e.k9 = k; e.innerHTML = ''; for (const [n, r, col, out] of L) { const l = document.createElement('li'), i = document.createElement('i'), b = document.createElement('b'), s = document.createElement('span'); i.style.background = col; b.textContent = n; s.textContent = out ? 'Out' : ['You', 'Ally', 'Enemy'][r]; l.className = 'r' + r + (out ? ' out' : ''); l.append(i, b); if (n !== 'You' || out) l.append(s); e.append(l); } };
