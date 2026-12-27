// ---------- Sound: recordings and signals, played by Godot ----------
let ac = null, voice = true, spoke = 0; const lastS = {}, vol = { master: 80, fx: 85, music: 55 };
const SPACE = { bullet: 60, hero: 60, flak: 80, fire: 110, tick: 90, sel: 240, ack: 240, step: 60 }, SK9 = new Set(['bullet', 'hero', 'flak', 'snipe', 'shell', 'rocket', 'blast', 'boom', 'big', 'fire', 'tick', 'glass', 'build', 'step', 'load', 'heal', 'click', 'go', 'no', 'ready', 'rank', 'alert', 'sel', 'ack']), FAC9 = new Set(['bullet', 'hero', 'snipe', 'shell', 'rocket', 'fire', 'sel', 'ack']);
function levels() { const m = sound ? vol.master / 100 : 0; tell9('vol', m * Math.pow(vol.fx / 100, 1.5), m * Math.pow(vol.music / 100, 1.5)); }
function audio() { if (!ac) { ac = {}; levels(); } }
/*HEAR9*/
const UIS = new Set(['click', 'go', 'no', 'ready', 'rank', 'alert', 'sel', 'ack', 'load', 'step']);
function sfx(k, x, y, f) { if (!sound || (!playing && !stage && k !== 'click' && k !== 'go') || !SK9.has(k)) return; audio(); const n = performance.now(); if (n - (lastS[k] || 0) < (SPACE[k] || 45)) return; const p = x === undefined ? { v: 1, pan: 0, far: 0 } : hear3(x, y); if (p.v < .04) return; lastS[k] = n; tell9('snd', k + (f && FAC9.has(k) ? '_s' : ''), +(p.v * (UIS.has(k) ? .9 : .75)).toFixed(3), +p.pan.toFixed(2), +p.far.toFixed(2)); }
const tone = (f0, f1, d, v, type = 'triangle', at = 0) => { if (sound) setTimeout(() => tell9('beep', { sine: 0, triangle: 1, square: 2, sawtooth: 3 }[type] || 0, f0, f1, d, v), at * 1000); };
function speak(t, urgent) { if (!voice || !sound || !playing) return; const n = performance.now(); if (n - spoke < (urgent ? 2500 : 5000)) return; spoke = n; tell9('speak', t, vol.master / 90, mine().f ? .7 : .95, urgent ? 1 : 0); }
let stepT = 0, wasCd = 0, heat = 0, seqI = 0, seqT = 0, calmT = 0, hot9 = false, eng9 = '', esp = 0, song9 = '';
function ambience(dt) {
  const on = playing && !paused && sound, u = on && diving && G.ctl ? M.get(G.ctl.id) : null, foot = u && isInf(u.k), t = clock, gust = storm4() * .9 + .5 + .5 * Math.sin(t * .23) * Math.sin(t * .11 + 1); if (u && UNITS[u.k].w) { if (wasCd > 0 && u.cd <= 0 && UNITS[u.k].w.cd >= .9) sfx('load'); wasCd = u.cd; } if (foot && u.mv) { stepT -= dt; if (stepT <= 0) { stepT = .34; sfx('step'); } } else stepT = .1;
  const fly = u && flies(u), sk = u && G.p[u.o].f, big = u && (u.k === 'heavy' || u.k === 'giant' || u.k === 'mhq'); esp += ((u && u.mv ? 1 : 0) - esp) * Math.min(1, dt * 3); const go = u && !foot, k = [on ? +((.05 + gust * .07) * (diving ? 1.7 : 1)).toFixed(3) : 0, go ? (fly ? sk ? 'hum' : 'rotor' : sk ? 'crawl' : 'motor') : '', +((big ? .72 : 1) * (1 + esp * .55)).toFixed(2), go ? +(.35 + esp * .4).toFixed(2) : 0], s = k.join(); if (s !== eng9) { eng9 = s; tell9('hum', ...k); }
}
function music(dt) { heat = Math.max(0, heat - dt * .045); ambience(dt); if (!G) return; if (!playing && !G.demo) return; hot9 = playing && (hot9 ? heat > .08 : heat > .34); const s = !playing ? 'menu' : hot9 ? 'battle' : 'calm'; if (s !== song9) { song9 = s; tell9('tune', s); } }
