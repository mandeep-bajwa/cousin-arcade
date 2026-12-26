// One name for every game: put the launcher's in before the game reads it, and tell the launcher when the player types another one.
const { ipcRenderer } = require('electron');
try {
  const T = JSON.parse(decodeURIComponent(process.argv.find(a => a.startsWith('--arcade-name=')).slice(14)));
  const get = () => { try { const v = localStorage.getItem(T.key), s = v && T.json ? JSON.parse(v) : v; return typeof s === 'string' ? s.trim() : ''; } catch { return ''; } };
  if (T.name && get() !== T.name) localStorage.setItem(T.key, T.json ? JSON.stringify(T.name) : T.name);
  let last = T.name; const look = () => { const n = get(); if (n && n !== last) { last = n; ipcRenderer.send('game-name', n); } };
  look(); setInterval(look, 2000); addEventListener('pagehide', look);
} catch { }
