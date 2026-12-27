globalThis.faceOf = (f, w) => /VT323/i.test(f) ? 'vt323' : /Saira/i.test(f) ? 'saira' : +w >= 750 ? 'barlow800' : w === 'bold' || +w >= 600 ? 'barlow700' : 'barlow500';
