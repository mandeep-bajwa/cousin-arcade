import fs from 'fs';
const r=f=>fs.readFileSync(f,'utf8');
// the connection library comes from npm, or from the page built last time
const peer=fs.existsSync('node_modules/peerjs')?r('node_modules/peerjs/dist/peerjs.min.js').replace(/\/\/# sourceMappingURL.*$/m,'').replace(/<\/script/gi,'<\\/script'):r('index.html').match(/https:\/\/peerjs\.com \*\/\n([\s\S]*?)<\/script>/)[1];
const strip=s=>s.replace(/^if \(typeof module.*$/m,'');
const js=['sim','levels','campaign','audio','draw','save','main'].map(n=>strip(r(`src/${n}.js`))).join('\n');
const html=r('src/shell.html').replace('/*SCRIPTS*/',()=>`<script>/* PeerJS (MIT License), (c) 2015 Michelle Bu and Eric Zhang, https://peerjs.com */\n${peer}</script>\n<script>(()=>{'use strict';\n${js}\n})();</script>`);
fs.writeFileSync('index.html',html);console.log(html.length);
