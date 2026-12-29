// A problem report: what the player wrote, plus the facts needed to look into it. Reports are public, so nothing that points to a person goes in.
const fs = require('fs'), os = require('os');
const NEW = 'https://github.com/mandeep-bajwa/rajahs-arcade/issues/new';
function clean(t, names = []) {
  let user = ''; try { user = os.userInfo().username; } catch { }
  t = String(t).split(os.homedir()).join('~').split(os.homedir().replace(/\\/g, '/')).join('~').replace(/([A-Za-z]:[\\/]Users[\\/]|\/Users\/|\/home\/)[^\\/\s"']+/g, '$1me').replace(/--(name|room|import)=("[^"]*"|\S+)/g, '--$1=...').replace(/\b(room|code)\b(["':= ]+)[A-Z0-9]{4,6}\b/gi, '$1$2...').replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, '...').replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '...');
  for (const n of [user, os.hostname(), ...names]) if (n && n.length > 2) t = t.split(n).join('...'); return t;
}
// Errors from the game's last run, each once, and which graphics card it used.
function log(file, names) {
  let t; try { const n = fs.statSync(file).size, f = fs.openSync(file, 'r'), b = Buffer.alloc(Math.min(n, 400000)), c = Buffer.alloc(Math.min(n, 4000)); fs.readSync(f, b, 0, b.length, n - b.length); fs.readSync(f, c, 0, c.length, 0); fs.closeSync(f); t = c + '\n' + b; } catch { return { card: '', errors: '' }; }
  const card = (t.match(/Using Device #\d+: ([^\r\n]+)/) || [])[1] || '', L = t.split(/\r?\n/), seen = new Set(), keep = [];
  L.forEach((l, i) => { if (!/ERROR|not defined|cannot read|Exception|crash/i.test(l) || /still in use at exit/.test(l)) return; const k = l.replace(/\d+/g, '#'); if (seen.has(k)) return; seen.add(k); keep.push([l, ...L.slice(i + 1, i + 4).filter(x => /^\s+at/.test(x))].map(x => x.slice(0, 220)).join('\n')); });
  return { card: clean(card, names), errors: clean(keep.slice(-8).join('\n'), names).slice(-1800) };
}
function write({ game, version, launcher, text, file, names }) {
  const g = file ? log(file, names) : { card: '', errors: '' }, about = game ? `${game} ${version}` : 'The launcher', T = clean(String(text).trim().slice(0, 2500), names), first = T.split(/\n|(?<=[.!?]) /)[0].slice(0, 70);
  const title = `${about.replace(/ [\d.]+$/, '')}: ${first}`, body = [T, '', '---', `Game: ${about}`, `Launcher: ${launcher}`, `Computer: ${{ win32: 'Windows', darwin: 'Mac', linux: 'Linux' }[process.platform] || process.platform} ${os.release()}, ${process.arch}, ${Math.round(os.totalmem() / 2 ** 30)} GB memory`, `Processor: ${((os.cpus()[0] || {}).model || '').trim()}`, ...(g.card ? [`Graphics: ${g.card}`] : []), ...(g.errors ? ['', 'Errors from the last run:', '```', g.errors.replace(/```/g, ''), '```'] : [])].join('\n');
  // A web address can only be so long; the player's own words matter more than the errors.
  const url = b => `${NEW}?template=bug.md&title=${encodeURIComponent(title)}&body=${encodeURIComponent(b)}`; let u = url(body); if (u.length > 7600) { let b = body; while (u.length > 7600 && b.length > 300) { b = b.slice(0, b.length - 200); u = url(b + (g.errors && b.includes('```') ? '\n```' : '')); } }
  return { title, body, url: u };
}
module.exports = { write, clean, log };
