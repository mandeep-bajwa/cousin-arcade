/* ---------- the battlefield as solid things. One metre is 20 of the game's own steps ---------- */
const PX={on:false,I:{}},relief=()=>null,U=.05,X3=x=>(x-500)*U,Y3=y=>(H-y)*U,hx=s=>parseInt(s.slice(1,7),16),rnd=()=>Math.random()-.5;
const d=new Shapes(5000,true,2500),ice=new Shapes(400,true,300),st=new Shapes(3000,false,900),gd=new Shapes(700,true,300);
const GR=globalThis.ground9=new Float32Array(501*4),LT=globalThis.lights9=new Float32Array(24*7);
let nl=0,amt=1,groundK='',stK='',sv=0,flashes=[],debris=[],spin=0,oldS='';
const lin=v=>{v/=255;return v<.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)},LC=new Map(),rgb3=c=>{let q=LC.get(c);if(!q)LC.set(c,q=[lin(c>>16&255),lin(c>>8&255),lin(c&255)]);return q};
const cloud=(l,x,y,z,vx,vy,vz,r,r2,c,life,a,g=0,drag=1)=>{if(amt<1&&Math.random()>amt)return;const q=rgb3(c);puff(l,x,y,z,vx,vy,vz,r,r2,q[0],q[1],q[2],life,a,g,drag)};
const smoke=(...a)=>cloud(0,...a),spark=(...a)=>cloud(1,...a);
const light=(x,y,z,r,c,e)=>{if(nl>=24)return;const o=nl++*7;LT[o]=x;LT[o+1]=y;LT[o+2]=z;LT[o+3]=r;LT[o+4]=(c>>16&255)/255;LT[o+5]=(c>>8&255)/255+2*(c&255);LT[o+6]=e};
// the ground is handed over only when it was dug up, scorched or is still glowing
function ground(T,dt){const k=S.seed+'_'+S.round+'_'+S.map;if(k!==groundK){groundK=k;for(let i=0;i<=500;i++){GR[i*4]=GR[i*4+1]=T[i];GR[i*4+2]=GR[i*4+3]=0}cmd('ground',S.map,S.seed%997);return}
 let any=false;const cool=Math.exp(-dt*.9);for(let i=0;i<=500;i++){const o=i*4;if(GR[o]!==Math.fround(T[i])){GR[o]=T[i];any=true}if(GR[o+3]>0){GR[o+3]=GR[o+3]<.01?0:GR[o+3]*cool;any=true}}if(any||GR.hot){GR.hot=false;cmd('ground',S.map,S.seed%997)}}
const singe=(x,r,h)=>{for(let i=Math.max(0,(x-r*1.3)/2|0);i<=Math.min(500,(x+r*1.3)/2);i++){const q=1-Math.abs(i*2-x)/(r*1.3);GR[i*4+2]=Math.min(1,GR[i*4+2]+Math.max(0,q)*1.4);GR[i*4+3]=Math.max(GR[i*4+3],Math.min(1,q*1.8)*h)}GR.hot=true};
const soilC=()=>hx(M(S).soil[0]),dirtC=()=>hx(M(S).soil[1]);
const JOKES=['Tank down.','Somewhere, Nabi is laughing.','Sukhu saw that.','Jugi is never letting this go.','Bubo wants a replay.','Shamsher salutes the wreck.','Mandeep says walk it off.','Scratch one tank.','That will not buff out.','Crew is walking home.','Mark it on the map. Then cross it off.'];
const chunks=(x,y,n,sp,cs,z0=1)=>{for(let i=0;i<n&&debris.length<160;i++){const a=Math.random()*6.3,s=(.3+Math.random()*.7)*sp;debris.push({x,y,z:rnd()*z0,vx:Math.cos(a)*s*.8,vy:Math.abs(Math.sin(a))*s+sp*.25,vz:rnd()*s*1.1,r:.06+Math.random()*Math.random()*.32,a:Math.random()*6,w:rnd()*14,c:cs[i%cs.length],t:0,l:1.6+Math.random()*2.2})}};
function fx(k,x,y,v){const px=X3(x),py=Y3(y);
 if(k==='shoot'){if(!heard9('shoot',.88)){tone(150,45,.22,'square',.09);noise(.35,2600,.35)}const a=S.players[S.turn].ang*Math.PI/180,mx=px+Math.cos(a)*2.05,my=py+.7+Math.sin(a)*2.05;
  for(let i=0;i<7;i++){const b=a+rnd()*.35,s=4+Math.random()*13;spark(mx,my,0,Math.cos(b)*s,Math.sin(b)*s,rnd()*2,.16,.5+Math.random()*.5,i%2?0xffc25a:0xff8a2a,.1+Math.random()*.16,1,0,5)}
  for(let i=0;i<14;i++){const b=a+rnd()*.7,s=2+Math.random()*9;smoke(mx,my,rnd()*.3,Math.cos(b)*s,Math.sin(b)*s,rnd()*2,.18,.7+Math.random()*.8,0xb5aea0,.7+Math.random()*1.1,.45,-.5,3)}
  for(let i=0;i<16;i++)smoke(px+rnd()*1.4,py+.05,rnd()*2,(i%2?1:-1)*(1+Math.random()*4),.3+Math.random()*.8,rnd()*4,.2,.9+Math.random()*.6,soilC(),.8+Math.random()*.7,.35,-.1,2.4);
  flashes.push({x:mx,y:my,z:1,r:9,e:7,c:0xffb45a,t:0,l:.16});if(!calm.matches)shake=Math.max(shake,3)}
 if(k==='pop'){heard9('pop',.8)||tone(500,900,.1);for(let i=0;i<16;i++)spark(px,py,0,rnd()*9,rnd()*9,rnd()*6,.1,.03,0xffd98a,.3+Math.random()*.4,1,6,1.5);for(let i=0;i<5;i++)smoke(px,py,0,rnd()*3,rnd()*3,rnd()*2,.2,.7,0xcfc8b8,.7,.5);flashes.push({x:px,y:py,z:.6,r:5,e:3,c:0xffd98a,t:0,l:.15})}
 if(k==='boom'||k==='splat'){const r=v*U,big=v>62,mud=k==='splat',sc=soilC(),dc=dirtC();
  if(mud)heard9('splat',1.12)||tone(200,80,.3,'sine');else if(!heard9(big?'bigboom':'boom',Math.min(.72,.32+v/170),v<26?1.25:1)){noise(.4+v/90,900+v*8,.4);tone(130+900/v,38,.45,'sawtooth',.2)}
  if(!mud){singe(x,v,1);spark(px,py,.4,0,0,0,r*.9,r*1.9,0xfff0c8,.14,1);for(let i=0,n=8+v*.22;i<n;i++){const a=Math.random()*6.3,s=Math.random()*r*2.6;spark(px+Math.cos(a)*r*.3,py+Math.sin(a)*r*.3,rnd()*r*.8,Math.cos(a)*s,Math.sin(a)*s+r*.7,rnd()*s,r*.22,r*(.45+Math.random()*.4),[0xff7a1f,0xffb03a,0xff5a14][i%3],.22+Math.random()*.4,.95,-1,2.6)}
   for(let i=0,n=10+v*.22;i<n;i++){const a=Math.random()*6.3,s=Math.random()*r*1.3;smoke(px+Math.cos(a)*r*.4,py+Math.sin(a)*r*.35,rnd()*r,Math.cos(a)*s,Math.abs(Math.sin(a))*s+r*.9,rnd()*s*.7,r*.28,r*(.7+Math.random()*.7),i%3?0x2e2824:0x57493e,1.5+Math.random()*2.4,.62,-.25,1.3)}
   for(let i=0,n=6+v*.16;i<n;i++)spark(px+rnd()*r*.9,py+Math.random()*r*.5,rnd()*r*.6,rnd()*.7,.8+Math.random()*1.8,rnd()*.5,.055,.012,i%3?0xff8a2a:0xffc65a,1.6+Math.random()*2.2,1,-.35,.5);
   for(let i=0,n=3+v*.07;i<n;i++)smoke(px+rnd()*r*.5,py+r*.2,rnd()*r*.4,rnd()*.4,1+Math.random()*1.3,rnd()*.3,r*.3,r*(1.1+Math.random()*.8),0x4a423c,3+Math.random()*2.4,.34,-.12,.35);
   if(v>18)flashes.push({x:px,y:py+.2,z:.7,r:r*2.2,e:1.8,c:0xff6a22,t:0,l:2.4});
   for(let i=0,n=20+v*.6;i<n;i++){const a=Math.random()*3.14,s=(4+Math.random()*9)*(.6+r*.28);spark(px,py+.1,rnd()*.4,Math.cos(a)*s,Math.sin(a)*s,rnd()*s*.6,.05+Math.random()*.05,.015,i%3?0xff9a3a:0xffe0a0,.6+Math.random()*1.1,1,9.8,.5)}
   flashes.push({x:px,y:py+.3,z:1.2,r:6+r*4.5,e:9+r*2,c:0xffa04a,t:0,l:.4});fxs.push({k:'ring',x,y,r:v,t:0,l:.32});if(!calm.matches)shake=Math.min(14,Math.max(shake,v/5))}
  for(let i=0,n=(mud?26:14)+v*.3;i<n;i++){const a=.35+Math.random()*2.44,s=(3+Math.random()*7)*(.55+r*.3);smoke(px+rnd()*r*.8,py,rnd()*r*.8,Math.cos(a)*s,Math.sin(a)*s,rnd()*s*.8,r*.09+.05,r*.4+.2,i%2?sc:dc,.7+Math.random()*.7,.85,8,.8)}
  for(let i=0;i<10;i++)smoke(px+rnd()*r*2.4,py-r*.1,rnd()*2.5,(i%2?1:-1)*(1+Math.random()*r*2),.4+Math.random(),rnd()*2,r*.25,r*.8+.4,sc,1.4+Math.random()*1.2,.32,-.1,1.6);
  chunks(px,py+.15,(6+v*.3)*amt|0,3.5+r*1.9,[sc,dc,dc,hx(M(S).soil[2])],r)}
 if(k==='beam'){heard9('beam',.8)||tone(1400,300,.4,'sawtooth',.1);fxs.push({k:'beam',x,y,to:v,t:0,l:.5});const tx=X3(v.x),ty=Y3(v.y);for(let i=0;i<30;i++)spark(tx,ty,.2,rnd()*12,rnd()*12,rnd()*6,.08,.02,i%2?0x9fe8ff:0xffffff,.3+Math.random()*.5,1,8,1);for(let i=0;i<14;i++){const q=Math.random();smoke(px+(tx-px)*q,py+(ty-py)*q,0,rnd()*.5,rnd()*.5+.3,0,.1,.5,0xcfeaf5,.9,.3)}flashes.push({x:tx,y:ty,z:.8,r:9,e:7,c:0x9fe8ff,t:0,l:.3})}
 if(k==='zap'){heard9('zap',.64)||tone(700,350,.08,'square',.05);for(let i=0;i<14;i++)spark(px,py,0,rnd()*8,rnd()*8,rnd()*8,.09,.02,0xbff3ff,.3+Math.random()*.3,1);flashes.push({x:px,y:py,z:.6,r:6,e:4,c:0xbff3ff,t:0,l:.2})}
 if(k==='boost'){heard9('boost',.45)||tone(400,820,.3,'sine');for(let i=0;i<34;i++){const a=i/34*6.28;spark(px+Math.cos(a)*1.3,py-.4,Math.sin(a)*1,rnd()*.4,2.5+Math.random()*3,rnd()*.4,.09,.02,i%3?0xf0bf35:0xffffff,.6+Math.random()*.6,1,0,.8)}flashes.push({x:px,y:py+.4,z:1,r:6,e:4,c:0xf0d070,t:0,l:.5})}
 if(k==='got'){heard9('got',.8)||tone(520,1040,.22,'sine',.12);fxs.push({k:'txt',x,y,s:v,t:0,l:1.8})}
 if(k==='note')fxs.push({k:'txt',x,y,s:v,t:0,l:2.2});
 if(k==='hurt')fxs.push({k:'txt',x,y,s:typeof v==='number'?'-'+v:v,t:0,l:1.3});
 if(k==='crack'){if(mode!=='demo')say(JOKES[Math.random()*JOKES.length|0]);heard9('crack',1.28)||tone(1500,240,.35,'square',.08);const cc=hx(v);chunks(px,py+.4,22,9,[cc,0x2a2a26,0x4a4a42,cc],.6);for(let i=0;i<16;i++)spark(px,py+.3,rnd(),rnd()*7,2+Math.random()*7,rnd()*5,.4,1.3,i%2?0xff8a2a:0xffc65a,.3+Math.random()*.4,.9,0,2);for(let i=0;i<14;i++)smoke(px+rnd(),py+.4,rnd(),rnd()*2,2+Math.random()*3.4,rnd()*2,.5,2+Math.random(),0x1d1a18,1.8+Math.random()*1.8,.75,-.3,.9);flashes.push({x:px,y:py+.6,z:1.3,r:14,e:12,c:0xff9a3a,t:0,l:.5});if(!calm.matches)shake=Math.max(shake,12)}}
// ----- a tank, in the game's own steps with up as up -----
const BAR=[[0x77775f,0x5a5b48],[0x34352e,0x24251f],[0xd2a548,0x9a7228],[0xe6e0c4,0xb9b394]],DK=0x1a1c16;
function tank3(d,X,Y,Z,p,tilt,dead,o={}){
 const k=skinOf(p),body=dead?0x2f2b25:hx(PAINT[k[0]]),f=o.f||(p.ang<=90?1:-1),a=p.ang*Math.PI/180,q=(o.k||1.18)*U,hurt=dead?3:p.hp===undefined?0:p.hp<=25?3:p.hp<=50?2:p.hp<=75?1:0,yaw=o.yaw||0,HY=o.yaw===undefined?.2:0,skin=dead?1:k[1]?10+k[1]:9.6,sd=f>0?1:-1;
 d.flash=o.flash||0;d.at(X,Y,Z,yaw+(f>0?-HY:Math.PI-HY),q,0,f>0?-tilt:tilt);
 const roll=(p.x||0)*sd/1.18,LP=66+6.283*4.1;
 for(const s of[-1,1]){const z=s*10.6;d.mt=0;for(const e of[-16.5,16.5])d.rod(e,3.9,z-3.3,e,3.9,z+3.3,4,DK);d.box(0,.35,z,33,1.3,6.6,DK);d.box(0,7.4,z,33,1.3,6.6,DK);d.box(0,4,z-s*1.5,33,6,3,0x24251f);
  d.mt=3;for(let i=0;i<24;i++){let t=((i/24*LP+roll)%LP+LP)%LP,x,y,tx,ty;if(t<33){x=16.5-t;y=-.1;tx=1;ty=0}else if(t<33+12.88){const b=-1.5708-(t-33)/4.1;x=-16.5+Math.cos(b)*4.2;y=3.9+Math.sin(b)*4.2;tx=-Math.sin(b);ty=Math.cos(b)}else if(t<78.88){x=-16.5+t-45.88;y=8.1;tx=1;ty=0}else{const b=1.5708-(t-78.88)/4.1;x=16.5+Math.cos(b)*4.2;y=3.9+Math.sin(b)*4.2;tx=-Math.sin(b);ty=Math.cos(b)}d.bar(x-tx*1.1,y-ty*1.1,z,x+tx*1.1,y+ty*1.1,z,7.2,dead?0x2a2822:0x55564a,.9)}
  for(let i=0;i<5;i++){if(hurt>2&&i===3&&s>0)continue;const x=-13.2+i*6.6;d.mt=3;d.rod(x,3.4,z-2.6,x,3.4,z+s*3.4,2.9,dead?0x2e2c27:0x8a8970);d.mt=0;d.rod(x,3.4,z+s*3.3,x,3.4,z+s*3.9,1.1,DK);for(let j=0;j<3;j++){const b=j*2.094-roll/2.9;d.ball(x+Math.cos(b)*1.9,3.4+Math.sin(b)*1.9,z+s*3.4,.36,DK)}}
  d.mt=skin;d.box(-.5,8.7,z,40,1.5,7.4,body);d.box(-1,7.3,z+s*3.5,31,2.2,.7,body);d.box(20.3,7.8,z,2.2,1.3,7.2,body);d.mt=0}
 d.mt=skin;d.box(-2.5,9.4,0,35,5.4,14.6,body);d.bar(14.2,10.9,0,22.6,6.6,0,14.4,body,2.4);d.bar(21.5,6.8,0,15,3.4,0,14.4,body,2);d.box(-19.6,9,0,2.4,4,13,body);
 d.mt=3;for(let i=0;i<4;i++)d.box(-17+i*2.1,12.35,0,1.1,.7,11,DK);for(const s of[-1,1]){d.rod(-20,11,s*5.2,-24,12.4,s*5.2,1.25,dead?0x2a2622:0x5a4a3c);d.box(-6,10.4,s*7.9,8,1.6,1.1,dead?0x33302a:0x6d6a4c);d.rod(23,5.4,s*4.4,23.8,5.4,s*4.4,1,0x3a3a34)}
 d.mt=0;if(!dead){d.glow=hurt>1?1.3:3.4;for(const s of[-1,1])d.ball(21.4,8.9,s*5.2,1.05,0xffecb8);d.glow=1}d.rod(-22.6,9.4,-5.6,-22.6,9.4,5.6,1.9,dead?0x2e2c25:0x6d6a4c);
 // turret, straight along the line of fire
 const ht=[20.4,20.6,20.8,17.6][k[2]],sink=dead?-1.6:0;d.at(X,Y,Z,yaw+(f>0?0:Math.PI),q,dead?.12:0,f>0?-tilt:tilt);d.mt=skin;
 if(k[2]===0){d.box(-2.5,15.6+sink,0,18,8.2,14.5,body);d.bar(4,17.6+sink,0,11.6,13.4+sink,0,13.4,body,3.4);d.box(6.5,13.6+sink,0,7,4,13,body);d.bar(-10,18.6+sink,0,-13.6,13+sink,0,13,body,2)}
 else if(k[2]===1){d.ell(d.H,-.5,11.6+sink,0,12.6,9.2,9.6,0,body);d.rod(-.5,11.2+sink,0,-.5,12.6+sink,0,9.8,body);d.ball(-9,14.4+sink,0,4.4,body,3.2,6)}
 else if(k[2]===2){d.box(-1.5,16+sink,0,23,9,16,body);d.box(10.6,14.6+sink,0,2.6,5.6,12,body);for(const s of[-1,1])d.box(-1,16+sink,s*8.6,17,6,1.2,body)}
 else{d.box(-3,14.5+sink,0,22,5.6,16,body);d.bar(5,16.2+sink,0,14.4,12.7+sink,0,15,body,2.4);d.bar(-12,16.6+sink,0,-16.6,12.8+sink,0,14,body,2)}
 d.mt=0;d.rod(-1,11+sink,0,-1,12.2+sink,0,8.4,DK);
 if(!dead){d.mt=9.6;d.rod(-4,ht-.4,-2.8,-4,ht+1,-2.8,3.3,body);d.mt=3;d.rod(-4,ht+1,-2.8,-4,ht+1.5,-2.8,2.7,0x4a4b3f);d.box(4.5,ht-.4,3.4,2.6,1.6,2.2,DK);d.mt=0;d.glow=1.6;d.box(5.9,ht-.3,3.4,.3,1,1.6,0x9fe0ff);d.glow=1;
  if(k[4])for(const s of[-1,1]){d.mt=20+k[4];d.box(-2.4,15.2-(k[2]===3?.9:0),s*([7.5,8.3,9.4,8.2][k[2]]),7.4,k[2]===3?5.4:7.4,.5,body)}d.mt=0;
  if(k[2]!==3){d.mt=2;d.box(-13.6,14.2,0,3.4,4.2,10,0x7d6a45);d.mt=0;d.rod(-13.6,17,-4,-13.6,17,4,1.4,0x9a8f6a)}
  // smoke pots, then the antenna and what sits on it
  for(const s of[-1,1])for(let i=0;i<3;i++)d.rod(5+i*1.7,ht-3,s*7.6,5.8+i*1.7,ht-.8,s*9,.62,DK);
  const bent=hurt>1,tx=bent?-19:-13,ty=bent?27:33,sw=Math.sin(lt/420+(p.x||0))*.5;d.rod(-11,ht-2,4,tx+(bent?6:0),bent?25:ty,4+sw,.32,DK);if(bent)d.rod(-13,25,4,tx,29,4,.3,DK);if(hurt<3)top3(d,k[5],tx,bent?29:33,4+sw)}
 // the gun
 const g=dead?[0x35352e,0x282822]:BAR[k[3]],pv=14.6+sink;d.at(X+Math.sin(tilt)*pv*q,Y+Math.cos(tilt)*pv*q,Z,yaw,q,0,dead?(f>0?-.25:Math.PI+.25):a);d.mt=dead?1:9.6;d.ball(1.5,0,0,4.6,body,4.4,5);d.mt=3;const kk=-(p.kick||0)*6;d.rod(3,0,0,9,0,0,3.1,g[1]);d.rod(4+kk,0,0,31+kk,0,0,2.1,g[0]);d.rod(17+kk,0,0,21+kk,0,0,2.75,g[1]);d.rod(26+kk,0,0,34.5+kk,0,0,3.3,g[1]);d.rod(28.4+kk,0,0,29.8+kk,0,0,3.7,g[0]);d.rod(31.6+kk,0,0,33+kk,0,0,3.7,g[0]);d.mt=0;d.rod(34.4+kk,0,0,34.7+kk,0,0,2,0x050504);
 if(k[3]===3&&!dead)for(let x=9;x<26;x+=5)d.rod(x+kk,0,0,x+2.4+kk,0,0,2.3,0xc23b26);
 if(hurt&&!dead){d.at(X,Y,Z,yaw+(f>0?-HY:Math.PI-HY),q,0,f>0?-tilt:tilt);const b=(x,y,z,r)=>d.ball(x,y,z,r,0x0e0b09,r*.7,.8);b(-10,9,8,3);b(-10,9,-8,3);if(hurt>1){b(8,9.4,8,3.6);b(6,9.4,-8,3.6);b(-3,15.5,8.2,2.6)}if(hurt>2){b(-1,9,8.1,4);b(3,16,8,3);d.mt=3;d.bar(-8,12.5,6.5,-3,14.4,8.6,2.4,0x55524a,.4);d.mt=0}}
 d.f=null;d.flash=0;d.mt=0}
function top3(d,k,x,y,z){
 if(k===1){for(let i=0;i<6;i++){const a=i*2.3,b=a+2.3,w=q=>Math.sin(lt/130-q*.45)*q*.09;d.bar(x-a,y-2.4+w(a)*.4,z+w(a),x-b,y-2.4+w(b)*.4,z+w(b),.35,0xd9432b,5.6*(1-i/6.6))}}
 else if(k===2){d.ball(x-1,y,z,5.4,0xf5c832,3.7,4.2);d.ball(x+3.2,y+4.4,z,3.1,0xf5c832);d.cone(x+6.6,y+3.2,z,1.5,1.4,0xe8772c);d.ball(x+6.6,y+3.7,z,2,0xe8772c,.7,1.5);for(const s of[-1,1])d.ball(x+4.6,y+5.4,z+s*2.3,.65,0x14160f);d.ball(x-6,y+2,z,1.7,0xf5c832,1.7,1.4)}
 else if(k===3){const w=Math.sin(lt/700)*2;d.rod(x,y,z,x+w-3,y+11,z,.28,0xddd5b4);d.ball(x+w-3,y+17,z,5.2,0xe2503f,6.3);d.cone(x+w-3,y+10.2,z,1,1.4,0xe2503f);d.glow=1.6;d.ball(x+w-1.4,y+19.6,z+3.6,1,0xffc9c0);d.glow=1}
 else if(k===4){d.mt=3;d.ball(x,y+3,z,5,0xe4eef4);d.mt=0;const t=lt/260|0;for(let i=0;i<26;i++){const a=i*2.4+lt/1500,h=1-i/12.5,r=Math.sqrt(1-Math.min(1,h*h));d.glow=2.6;d.ball(x+Math.cos(a)*r*5,y+3+h*5,z+Math.sin(a)*r*5,.62,[0xffffff,0x7fd0e6,0xf08ac0,0xf3d35a,0x7f8c96][(i*2+t)%5])}d.glow=1}
 else if(k===5){d.box(x,y,z,12,1.4,12,0xe8662a);d.cone(x,y,z,4.6,12,0xe8662a);d.rod(x,y+4.6,z,x,y+7,z,3.05,0xffffff,d.C,2.1)}
 else if(k===6){for(let i=0;i<7;i++){const u=i/6;d.ball(x-1+Math.cos(u*1.9)*4-2.6,y+8-u*11,z,3-u*2.2,0xd42c22,2.4)}d.rod(x+.4,y+9,z,x+2.8,y+13,z,.8,0x5c9a35)}}
const tiltOf=p=>Math.max(-.42,Math.min(.42,Math.atan2(surf(S.terr,p.x+15)-surf(S.terr,p.x-15),30)));
function chute3(x,y,w,c,c2){d.dome(x,y,0,w,w*.72,c);for(let i=0;i<8;i++){const a=i*.785;d.rod(x+Math.cos(a)*w*.96,y+.03,Math.sin(a)*w*.96,x,y-w*1.55,0,.018,0xe8e2cc);d.rod(x+Math.cos(a)*w*.99,y+.02,Math.sin(a)*w*.99,x+Math.cos(a)*w*.55,y+w*.6,Math.sin(a)*w*.55,.035,c2)}}
function pot3(p,on){const y=p.y??surf(S.terr,p.x),f=p.ang<=90?1:-1,dead=p.hp<=0,X=X3(p.x),Y=Y3(y);if(p.kick>0)p.kick=Math.max(0,p.kick-kickT);tank3(d,X,Y,0,p,tiltOf(p),dead);const r=Math.random,live9=kickT>0;
 if(dead){if(r()<.5)smoke(X+rnd()*.5,Y+.8,rnd()*.5,.25+breeze*.012,1.1+r(),0,.2,1.1,0x1c1917,2.2+r()*1.4,.5,-.1,.4);if(r()<.6)spark(X-.1+rnd()*.7,Y+.75,.2+rnd()*.5,rnd()*.3,1.2+r(),0,.17,.05,r()<.4?0xffd25a:0xff7a1f,.45,.9);light(X,Y+1.2,.9,4,0xff8a2b,1.1+Math.sin(lt/70)*.35);return}
 if(p.hp<=50){const bad=p.hp<=25;if(r()<(bad?.45:.22))smoke(X-f*.3+rnd()*.2,Y+1.1,rnd()*.4,-f*.2+breeze*.01,1+r()*.8,0,.12,.7,bad?0x24201c:0x9a968a,1.4+r(),bad?.5:.3,-.1,.4);if(bad){if(r()<.5)spark(X-f*.3+rnd()*.5,Y+1.05,rnd()*.5,0,1+r(),0,.13,.04,r()<.4?0xffd25a:0xff7a1f,.4,.9);light(X,Y+1.3,.9,3,0xff8a2b,.8+Math.sin(lt/60+X)*.3)}}
 d.at(X,Y,0,0,1.18*U);
 if(p.fresh&&S.fair&&S.phase==='play')for(const q of[-1,1])for(const[x,z,h]of[[26,-8,2],[26,0,2],[26,8,2],[33,-4,2],[33,5,2],[29,-5,5.6],[29,4,5.6]])d.ball(q*x,h+2-(surf(S.terr,p.x+q*x*1.18)-y)/1.18,z,4.2,(x+h)%2?0xb9a574:0xa89564,2.3,4.8);
 d.f=null;
 if(p.rep>0)for(let i=0;i<3;i++){d.glow=2.4-i*.5;d.hoop(X,Y+.77,0,(32+i*9+Math.sin(lt/250)*2)*1.18*U,.03,0xbff3ff,18,.38,2.78);d.glow=1}
 if(p.open)chute3(X,Y+4.2,1.75,0xddd5b4,hx(paint(p)));
 if(p.shield>0){d.mt=3;for(let i=0;i<5;i++){const a=.35+i*.61;d.at(X+Math.cos(a)*1.72,Y+.3+Math.sin(a)*1.5,.3,0,1,0,a);d.box(0,0,0,.1,.62,.8,0xddd5b4)}d.mt=0;d.f=null}
 if(S.tm&&TEAM[p.team]){const c=hx(TEAM[p.team].c);d.rod(X-f*.75,Y+1.1,-.35,X-f*.75,Y+2.35,-.35,.025,0xddd5b4);for(let i=0;i<4;i++){const a=i*.2,w=Math.sin(lt/160-i)*.04*i;d.bar(X-f*(.75+a),Y+2.12,-.35+w,X-f*(.96+a),Y+2.12,-.35+w,.025,c,.44)}}}
function crate3(b){const g=surf(S.terr,b.x),u=b.n===S.n&&!anim?Math.min(1,(lt-since)/1600):1,y=-60+(g+60)*u,X=X3(b.x),Y=Y3(y);if(u<1)chute3(X,Y+2.6,1.15,0xddd5b4,0xb23a1a);d.at(X,Y+.02,0,.35+(u<1?Math.sin(lt/400)*.3:0),1);d.mt=2;d.box(0,.46,0,.98,.86,.98,0xa8824a);for(const e of[-.43,.43])for(const z of[-.43,.43])d.box(e,.46,z,.14,.92,.14,0x7a5a30);for(const h of[.08,.84]){d.box(0,h,.47,1,.13,.08,0x7a5a30);d.box(0,h,-.47,1,.13,.08,0x7a5a30);d.box(.47,h,0,.08,.13,1,0x7a5a30);d.box(-.47,h,0,.08,.13,1,0x7a5a30)}d.mt=0;d.box(0,.46,0,.24,.9,1.02,0xe9b93a);d.box(0,.46,0,1.02,.9,.24,0xe9b93a);d.f=null;light(X,Y+1.1,.8,2.6,0xffd070,.7)}
function drone3(p,i,x,y){const X=X3(x),Y=Y3(y),c=hx(paint(p));d.at(X,Y,1.2,Math.sin(lt/1700+i)*.6,1.35,Math.sin(lt/900+i)*.08,Math.sin(lt/1200+i)*.1);d.ball(0,0,0,.42,c,.2,.34);d.dome(0,.08,0,.24,.2,0x24261e);for(const a of[-1,1])for(const b of[-1,1]){d.rod(a*.2,.02,b*.15,a*.66,.1,b*.5,.035,0x1c1e18);d.rod(a*.66,.04,b*.5,a*.66,.2,b*.5,.05,0x3a3c34);const t=lt/23+a*b;d.box(a*.66,.21,b*.5,.62,.012,.05,0xcfd4c8,t);d.box(a*.66,.21,b*.5,.62,.012,.05,0xcfd4c8,t+1.57)}d.glow=3;d.ball(0,-.18,.12,.09,0xffe08a);d.glow=1;d.f=null;light(X,Y-.6,1.6,3.5,0xffe08a,.7)}
const PH={};for(const k in PC)PH[k]=hx(PC[k]);
function shell3(p){const X=X3(p.x),Y=Y3(p.y),r=Math.random;
 if(p.k==='well'){for(let i=0;i<4;i++){const q=(lt/500+i/4)%1;d.glow=2.4;for(let j=0;j<22;j++){const a=j/22*6.283+lt/600,b=a+.286,R=(1-q)*5.5+.3;d.rod(X+Math.cos(a)*R,Y+Math.sin(a)*R*.18,Math.sin(a)*R*.5,X+Math.cos(b)*R,Y+Math.sin(b)*R*.18,Math.sin(b)*R*.5,.03*(1+q),i%2?0xa99bff:0xd8d0ff)}d.glow=1}d.ball(X,Y,0,.56,0x07060c);ice.glow=2;ice.ball(X,Y,0,.8,0x8a70ff);ice.glow=1;light(X,Y+.5,1.5,11,0x9a80ff,4);if(r()<.8){const a=r()*6.3,R=3+r()*2;spark(X+Math.cos(a)*R,Y+Math.sin(a)*R,rnd()*2,-Math.cos(a)*R*2,-Math.sin(a)*R*2,0,.1,.02,0xb9a8ff,.45,1)}return}
 if(p.k==='lava'){const z=.2+Math.sin(p.t*30+p.x)*.06;d.glow=3.4;d.ball(X,Y+.1,0,z,0xff7a1f,z*1.3);d.glow=5;d.ball(X,Y+.12,.1,z*.5,0xffe08a);d.glow=1;if(r()<.5)spark(X,Y+.15,rnd()*.3,rnd()*.4,1.2+r()*1.4,0,.22,.05,r()<.3?0xffd35a:0xff6a1a,.4,.9);if(r()<.12)smoke(X,Y+.5,0,0,1.6,0,.15,.6,0x2a2420,1.1,.35);light(X,Y+.4,.7,2.8,0xff7a1f,1);return}
 const c=PH[p.k]||0xcfc4b2,kind=p.b||p.k,round=['roll','rock','jelly'].includes(kind)||p.k==='rock';d.at(X,Y,0,0,1,0,round?-p.t*7:Math.atan2(-p.vy,p.vx));
 if(round){const R=(p.k==='rock'?12:p.k==='s1'?15:6.5)*U*1.15;if(p.k==='rock'){d.mt=1;d.ball(0,0,0,R,c,R*.86,R*.92);d.ball(R*.4,R*.3,0,R*.6,c);d.ball(-R*.45,-R*.2,R*.2,R*.62,c);d.mt=0;if(r()<.7)spark(X,Y+.3,rnd()*.4,rnd(),2,0,.28,.06,0xff7a2a,.4,.8)}else if(kind==='jelly'){ice.at(X,Y,0,0,1,0,-p.t*7);ice.glow=1.4;ice.ball(0,0,0,R*1.15,c);ice.glow=1;ice.f=null;d.ball(0,0,0,R*.4,0x24261e)}else{d.mt=3;d.rod(0,0,-R*1.1,0,0,R*1.1,R,c);d.mt=0;for(const z of[-.8,0,.8])d.rod(0,0,R*z-.03,0,0,R*z+.03,R*1.06,0x2a2622);d.box(0,0,R*1.12,R*.3,R*1.3,.03,0xe9b93a)}}
 else{const z=(p.k==='trifle'?1.9:p.kid?.65:1.05)*U*1.2;d.mt=3;d.rod(-7*z,0,0,2*z,0,0,3.4*z,c);d.spike(2*z,0,0,11*z,0,0,3.4*z,c);d.mt=0;d.rod(-3.6*z,0,0,-1.8*z,0,0,3.6*z,0xe9b93a);for(let i=0;i<4;i++){const a=i*1.571+.4+p.t*4;d.bar(-7*z,Math.sin(a)*3.4*z,Math.cos(a)*3.4*z,-10*z,Math.sin(a)*6*z,Math.cos(a)*6*z,.03,0x24261e,1.6*z)}if(kind==='spoon'){d.mt=3;for(let i=0;i<5;i++){const a=i*1.257+p.t*20;d.rod((3+i*1.5)*z,Math.sin(a)*(3.6-i*.6)*z,Math.cos(a)*(3.6-i*.6)*z,(4+i*1.5)*z,Math.sin(a+.8)*(3.4-i*.6)*z,Math.cos(a+.8)*(3.4-i*.6)*z,.7*z,0xe8edf0)}d.mt=0}d.glow=3;d.ball(-9.5*z,0,0,2*z,kind==='hound'?0xff5a8a:0xffa040);d.glow=1;
  const l=Math.hypot(p.vx,p.vy)||1,tx=X-p.vx/l*.5,ty=Y+p.vy/l*.5;if(!p.in){smoke(tx,ty,0,rnd()*.3,rnd()*.3,rnd()*.3,.07*(z/.06),.34*(z/.06),kind==='flask'?0x4a3024:0xd9d4c8,.9+r()*.6,.42,-.05,1);spark(tx,ty,0,0,0,0,.16*(z/.06),.04,kind==='hound'?0xff5a8a:0xff9a3a,.16,.9)}light(X,Y+.2,1,3.6,0xffb060,1.1)}
 d.f=null}
// ----- what the armies left standing about; painted once for each map -----
function posts3(){const k=S.map+(S.seed%97);if(k===stK)return;stK=k;sv++;st.clear();cmd('nobeams');const m=M(S),c=0x3a3a33,l=hx(m.dust);let q=S.seed%97;const r=()=>{q=(q*73+41)%997;return q/997};
 for(let i=0;i<9;i++){const x=-44+i*11+r()*5,z=-9.5-r()*6,g=field3y(x,z),t=(i+(S.seed%4))%4;st.at(x,g-.2,z,r()*.8-.4,1.35);
  if(t===0){st.mt=3;for(const a of[-.7,.7])for(const b of[-.5,.5])st.rod(a,0,b,a*.55,2.7,b*.55,.06,c);for(const h of[.7,1.6])for(const b of[-.45,.45]){st.rod(-.65+h*.1,h,b,.5-h*.1,h+.8,b,.035,c);st.rod(.65-h*.1,h,b,-.5+h*.1,h+.8,b,.035,c)}st.box(0,2.75,0,1.5,.12,1.2,c);st.mt=2;for(const a of[-.7,.7])st.box(a,3.05,0,.06,.5,1.2,0x6a5230);st.box(0,3.05,.58,1.4,.5,.06,0x6a5230);st.box(0,4,0,1.7,.12,1.4,0x5a4428);st.mt=0;st.glow=3;st.ball(0,3.45,.3,.2,0xffe9a8);st.glow=1;cmd('beam',x,g+4.4,z+.4,l,r()*6)}
  else if(t===1){st.mt=3;for(const a of[-1.7,0,1.7]){st.bar(a-.7,-.05,-.3,a+.7,1.3,.3,.16,0x5a4a3e);st.bar(a+.7,-.05,-.3,a-.7,1.3,.3,.16,0x5a4a3e);st.bar(a,0,.8,a,1.2,-.7,.16,0x5a4a3e)}st.mt=0}
  else if(t===2){st.mt=1;st.box(0,.55,0,4.2,1.3,2.4,0x7a766a);st.box(0,1.35,0,3.6,.5,2.8,0x6e6a5e);st.mt=0;st.box(-.2,.8,1.3,1.9,.24,.3,0x0b0b09);st.glow=2;st.box(-.2,.8,1.36,1.4,.1,.2,0xffb45a);st.glow=1;for(let j=0;j<9;j++)st.ball(-2.4+j*.6,.16,1.8,.36,j%2?0xa89564:0x9a8a5c,.2,.24)}
  else{st.mt=3;for(let j=0;j<8;j++){const h=j*.75,w=.42*(1-j/9),w2=.42*(1-(j+1)/9);for(const a of[-1,1])for(const b of[-1,1])st.rod(a*w,h,b*w,a*w2,h+.75,b*w2,.035,c);st.rod(-w,h,w,w2,h+.75,w2,.02,c);st.rod(w,h,w,w,h,-w,.02,c);st.rod(-w,h,w,w,h,w,.02,c)}st.mt=1;st.dome(.35,4.2,.3,.6,.25,0xb9b4a4);st.mt=0;st.glow=4;st.ball(0,6.15,0,.12,0xff4a24);st.glow=1}}
 st.f=null;st.mt=0}
// the line of the land behind the field, the same sum as in the shader's neighbour, kept here so things stand on it
const field3y=(x,z)=>{const s=(24-(67+-z)*(24-ys3(x,z))/67);return s},ys3=(x,z)=>{const t=Math.min(1,Math.max(0,(-z-8)/150));return 3.2+t*7+Math.sin(x*.11+1)*1.1*(1-t)+Math.sin(x*.043-z*.05)*1.6*t};globalThis.field9=(x,z)=>field3y(x,z);
function scene3(dt){
 d.clear();ice.clear();nl=0;spin+=dt;const T=S.terr;ground(T,dt);posts3();for(const b of S.box||[])crate3(b);S.players.forEach((q,i)=>pot3(q,i===S.turn&&!anim&&S.phase==='play'));if(anim)anim.sim.ps.forEach(p=>shell3(mid(p)));
 flashes=flashes.filter(f=>{f.t+=dt;if(f.t>=f.l)return false;const k=1-f.t/f.l;light(f.x,f.y,f.z,f.r,f.c,f.e*k*k);return true});
 debris=debris.filter(b=>{b.t+=dt;if(b.t>b.l)return false;b.vy-=9.8*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;const g=Y3(surf(T,b.x/U+500))+b.r*.4;if(b.y<g&&b.z>-6&&b.z<1.6){b.y=g;b.vy=Math.abs(b.vy)*.32;b.vx*=.6;b.vz*=.6;b.w*=.5}b.a+=b.w*dt;const k=Math.min(1,(b.l-b.t)*2.5);d.mt=1;d.at(b.x,b.y,b.z,b.a,k,b.a*1.3,b.a*.7);d.box(0,0,0,b.r,b.r*.7,b.r*.9,b.c);d.f=null;d.mt=0;return true});
 for(const f of fxs){const k=1-f.t/f.l;if(f.k==='beam'){const a=[X3(f.x),Y3(f.y)],b=[X3(f.to.x),Y3(f.to.y)];d.glow=5;d.rod(a[0],a[1],0,b[0],b[1],0,.05+.16*k,0x7fd0e0);d.glow=9;d.rod(a[0],a[1],0,b[0],b[1],0,.02+.07*k,0xffffff);d.glow=1;for(let i=0;i<4;i++)light(a[0]+(b[0]-a[0])*i/3,a[1]+(b[1]-a[1])*i/3,1,7,0x8fe0f0,4*k)}
  else if(f.k==='ring'){const R=f.r*U*(1.5-k*1.1);d.glow=1+k*3;d.hoop(X3(f.x),Y3(f.y),.3,R,.05*k+.01,0xffd9a0,30);d.glow=1}}
 if(S.walls&&S.walls!=='open')for(const x of[0,W]){const c=S.walls==='bounce'?0xbff3ff:0xf0bf35,X=X3(x),Y=Y3(surf(T,x));d.mt=3;for(const z of[1.2,-3.4]){d.box(X,Y+.5,z,.5,1.1,.5,0x3a3c34);d.mt=0;d.glow=3;d.ball(X,Y+1.2,z,.2,c);d.glow=1;d.mt=3}d.mt=0;ice.glow=1.2+Math.sin(lt/400)*.2;ice.box(X,Y+30,-1.1,.05,60,4.6,c);ice.glow=1;d.glow=2.4;if(S.walls==='bounce')d.rod(X,Y+1,0,X,Y+60,0,.035,c);else for(let i=0;i<26;i++){const h=(i+(lt/900)%1)*1.6;d.rod(X,Y+h+.4,0,X,Y+h+1.1,0,.04,c)}d.glow=1}}
globalThis.amount=v=>{amt=v};let pose9=[0,15,30,0];
globalThis.frame9=()=>[...pose9,nl,sv,retro?1:0,breeze,S?(S.liq||M(S).acid||0):0,$('garage').hidden?0:1,S&&!!S.liq&&!M(S).acid?1:0];
