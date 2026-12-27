let retro=store.get('retro')||false,quiet=store.get('quiet')||false,fxs=[],shake=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let tunes=store.get('tunes')!==false;
setInterval(()=>{const off=quiet||retro;cmd('tune',off||!tunes?'':mode==='demo'||!S?'menu':'match');cmd('around',off||mode==='demo'?'':'wind')},400);
const WAVES={sine:0,triangle:1,square:2,sawtooth:3};
function tone(a,b,d,type='triangle',v=.16){if(quiet||mode==='demo')return;if(retro){type='square';v*=.4}cmd('beep',WAVES[type],a,b,d,v)}
function noise(d,f,v){if(quiet||mode==='demo')return;cmd('beep',4,f,90,d,v)}
const heard9=(k,v,rate=1)=>{if(quiet||retro||mode==='demo')return false;cmd('snd',k,v,rate);return true};
