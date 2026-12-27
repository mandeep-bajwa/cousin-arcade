globalThis.SVG9 = true; globalThis.LOCALROOM = undefined; navigator.userAgent = 'Electron/godot'; navigator.sendBeacon = () => true;
globalThis.faceOf = (f, w) => { const b = w === 'bold' || +w >= 550; return /Condensed/i.test(f[0]) ? +w >= 700 || w === 'bold' ? 'cond800' : 'cond600' : b ? 'saira600' : 'saira400'; };
globalThis.tell9 = globalThis.cmd;
