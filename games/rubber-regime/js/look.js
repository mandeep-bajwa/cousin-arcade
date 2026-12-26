/* How it looks: sky, water, haze, surface detail, glow, and frames drawn in between the 60 steps a second the game runs at. */
const HOST = /Electron\//.test(navigator.userAgent); // running from the arcade launcher
const LOOK = { sun: new THREE.Vector3(.47, .78, .42).normalize(), u: { uSun: { value: null }, uHz: { value: new THREE.Color() }, uZe: { value: new THREE.Color() }, uSc: { value: new THREE.Color() }, uN: { value: 200 }, uF: { value: 1000 }, uT: { value: 0 }, uK: { value: new THREE.Vector4() }, uM: { value: new THREE.Color() }, skyT: { value: null }, skyO: { value: 0 }, uPh: { value: 0 } }, level: 0 };
LOOK.u.uSun.value = LOOK.sun;
/* on the Fastest setting, or once a slow computer has stepped down: no grass, clouds or ripples, and simpler shapes */
const lite = () => SET.gfx === 2 || LOOK.level >= 4;
const NOISE = `float h9(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);}
float n9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h9(i),h9(i+vec2(1,0)),f.x),mix(h9(i+vec2(0,1)),h9(i+vec2(1,1)),f.x),f.y);}
float o9(vec2 p){return n9(p)*.5+n9(p*2.1+3.7)*.27+n9(p*4.3+9.1)*.15+n9(p*8.7)*.08;}`;
const HAZE = `uniform vec3 uSun,uHz,uSc;uniform float uN,uF;
vec3 haze9(vec3 c,vec3 p){vec3 d=p-cameraPosition;float l=length(d);d/=l;float f=smoothstep(uN,uF,l);f=f*(2.-f);return mix(c,mix(uHz,uSc,pow(max(0.,dot(d,uSun)),8.)*.55),f);}`;
/* adds a soft edge light, haze that matches the sky, and optional ground detail to an ordinary material */
const pretty = (m, o = {}) => {
  if (o.grain && lite()) o = { ...o, grain: '' };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, LOOK.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\n{vec4 w9=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nw9=instanceMatrix*w9;\n#endif\nvWp=(modelMatrix*w9).xyz;}');
    const grain = { ground: 'float a9=o9(p9*.045),b9=n9(p9*.9)*.6+n9(p9*2.3)*.4,k9=clamp(1.3-fwidth(p9.x)*2.2-fwidth(p9.y)*2.2,0.,1.),c9=n9(p9*vec2(9.,7.));diffuseColor.rgb*=.8+a9*.44;diffuseColor.rgb*=1.+((b9-.5)*.17+(c9-.5)*.2*k9)*clamp(1.6-fwidth(p9.x),0.,1.);', road: 'float k9=clamp(1.2-(fwidth(p9.x)+fwidth(p9.y))*5.,0.,1.);diffuseColor.rgb*=.9+o9(p9*.11)*.2;diffuseColor.rgb*=1.+(h9(floor(p9*26.))-.5)*.2*k9;diffuseColor.rgb*=1.-.16*smoothstep(.62,.8,n9(p9*vec2(.5,.35)))*k9;', rock: 'vec2 q9=vec2(vWp.x+vWp.z,vWp.y*2.2);diffuseColor.rgb*=.72+o9(q9*.5)*.55;' }[o.grain] || '';
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;\n' + NOISE + HAZE).replace('#include <color_fragment>', '#include <color_fragment>\n{vec2 p9=vWp.xz;' + grain + '}')
      .replace('#include <envmap_fragment>', o.flat ? '' : `{float r9=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);outgoingLight+=mix(uHz,uSc,.35)*r9*${(o.rim === undefined ? .3 : o.rim).toFixed(2)}*(.35+diffuseColor.rgb);}`)
      .replace('#include <fog_fragment>', 'gl_FragColor.rgb=haze9(gl_FragColor.rgb,vWp);');
  };
  m.customProgramCacheKey = () => 'p9' + (o.grain || '') + (o.rim === undefined ? '' : o.rim) + (o.flat ? 'f' : ''); m.fog = false; return m;
};
const water = (y, deep, size = 5200) => {
  const D = new THREE.Color(deep), calmSea = lite(), m = new THREE.ShaderMaterial({ uniforms: { ...LOOK.u, uD: { value: D } }, vertexShader: 'varying vec3 vWp;void main(){vec4 w=modelMatrix*vec4(position,1.);vWp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: 'varying vec3 vWp;uniform vec3 uD,uZe;uniform float uT;' + SKYPIC + NOISE + HAZE + `
` + (calmSea ? 'void main(){vec3 V=normalize(cameraPosition-vWp);float f=pow(1.-max(0.,V.y),4.);gl_FragColor=vec4(haze9(mix(uD,uHz,.08+f*.6),vWp),1.);}' : `void main(){vec2 p=vWp.xz;vec3 V=normalize(cameraPosition-vWp);float l=length(cameraPosition-vWp),k=1./(1.+l*.012);float e=.25;vec2 q=p*.22+uT*vec2(.21,.13),r=p*.61-uT*vec2(.17,.31);
float a=o9(q)+n9(r)*.35;vec2 g=vec2(o9(q+vec2(e,0.))+n9(r+vec2(e,0.))*.35-a,o9(q+vec2(0.,e))+n9(r+vec2(0.,e))*.35-a);vec3 N=normalize(vec3(-g.x*2.6*k,1.,-g.y*2.6*k));
float f=pow(1.-max(0.,dot(N,V)),4.);vec3 R=reflect(-V,N);vec3 sk=mix(uHz,uZe,smoothstep(0.,.6,R.y));if(uPh>.5)sk=mix(uHz,skyPic(normalize(vec3(R.x,abs(R.y)+.02,R.z))),smoothstep(0.,.1,R.y));vec3 c=uD*(.84+a*.26);c=mix(c,sk,clamp(.08+f*.72,0.,.8));
float s=max(0.,dot(R,uSun));c+=uSc*(pow(s,240.)*2.2+pow(s,24.)*.22);c+=smoothstep(.86,1.,a)*.08*k;gl_FragColor=vec4(haze9(c,vWp),1.);}`) });
  const g = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); g.rotation.x = -Math.PI / 2; g.position.y = y; g.frustumCulled = false; g.water = 1; return g;
};
const Sky = {
  init() {
    const m = this.m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: LOOK.u, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);}', fragmentShader: 'varying vec3 v;uniform vec3 uSun,uHz,uZe,uSc,uM;uniform float uT;uniform vec4 uK;' + SKYPIC + NOISE + `
/* uK: clouds, hills height, stars, city */
void main(){vec3 d=normalize(v);float y=d.y,s=max(0.,dot(d,uSun));vec3 c=mix(uHz,uZe,smoothstep(0.,.55,y));vec3 sh=mix(uHz,uSc,pow(s,8.)*.55);c=mix(sh,c,smoothstep(0.,.2,y));c+=uSc*(pow(s,900.)*3.+pow(s,60.)*.35+pow(s,8.)*.12)*step(0.,y+.02);
if(uPh>.5){c=mix(uHz,skyPic(d),smoothstep(-.01,.09,y));c+=uSc*(pow(s,1400.)*2.+pow(s,60.)*.1)*step(0.,y+.02);}
if(uK.z>0.&&y>.02){vec2 q=vec2(atan(d.x,d.z)*60.,y*90.);vec2 i=floor(q);float t=h9(i);c+=step(.985,t)*smoothstep(.45,.05,length(fract(q)-.5))*uK.z*(.5+.5*sin(uT*2.+t*90.))*smoothstep(.02,.3,y);}
if(uPh<.5&&uK.x>0.&&y>.01){vec2 p=d.xz/(y+.16)*1.5+uT*vec2(.006,.003);float f=o9(p),g=o9(p+uSun.xz*.14),k=smoothstep(.62-uK.x*.24,.86-uK.x*.2,f)*smoothstep(.01,.16,y);c=mix(c,mix(mix(uZe,uHz,.55),uHz*.55+uSc*.62,clamp((f-g)*3.2+.55,0.,1.)),k*.85);}
if(uPh<.5&&uK.y>0.){float a=atan(d.x,d.z)*3.;for(float j=0.;j<3.;j++){vec2 q=vec2(a*(2.2+j*1.1)+j*13.,j*7.);float h=uK.w>0.?floor(n9(floor(q*vec2(6.,1.)))*9.)/9.*1.1:o9(q*1.3)*1.25;h=(h-.22)*uK.y*(1.-j*.27);float k=smoothstep(h+.0016,h,y)*step(-.2,y);vec3 m=mix(uHz,uM,.32+j*.24);if(uK.w>0.){vec2 w=vec2(q.x*42.,y*420.);m+=step(.8,h9(floor(w)+j))*step(.3,fract(w.x))*step(.35,fract(w.y))*vec3(1.,.62,.85)*.5*(.3+j*.35);}c=mix(c,m,k);}}
gl_FragColor=vec4(c,1.);}` });
    this.o = new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), m); this.o.frustumCulled = false; this.o.renderOrder = -10; G.scene.add(this.o);
  }
};
/* o: zen, sunC, sun [x,y,z], clouds, hills, stars, city, hillC */
G.air = (sky, near, far, o = {}) => {
  const u = LOOK.u, h = u.uHz.value.set(sky), z = u.uZe.value; if (o.zen === undefined) z.copy(h).multiplyScalar(.62).lerp(new THREE.Color(0x2f6fc0), .35); else z.set(o.zen); u.uSc.value.set(o.sunC === undefined ? 0xfff0d0 : o.sunC); LOOK.sun.set(...(o.sun || [.47, .78, .42])).normalize(); u.uN.value = near; u.uF.value = far; u.uK.value.set(lite() ? 0 : o.clouds === undefined ? .8 : o.clouds, lite() ? 0 : o.hills || 0, o.stars || 0, o.city || 0); u.uM.value.set(o.hillC || 0x6a7f9a); G.scene.background = null; G.scene.fog = null; G.r.setClearColor(sky); G.span = 0; Art.sky(o.pic);
};
/* glow and a gentle colour finish, for computers with a graphics card */
const Post = {
  on: false, q: [],
  init() {
    const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)); this.cam = new THREE.Camera(); this.sc = new THREE.Scene(); this.me = new THREE.Mesh(tri); this.me.frustumCulled = false; this.sc.add(this.me);
    const vs = 'varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', mk = (f, u, b) => new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: 'varying vec2 v;uniform sampler2D a;uniform vec2 px;' + f, uniforms: { a: { value: null }, px: { value: new THREE.Vector2() }, ...u }, depthTest: false, depthWrite: false, ...(b ? { blending: THREE.AdditiveBlending, transparent: true } : {}) });
    this.dn = mk('uniform float th;void main(){vec3 c=texture2D(a,v).rgb*4.+texture2D(a,v+px*vec2(1,1)).rgb+texture2D(a,v+px*vec2(-1,1)).rgb+texture2D(a,v+px*vec2(1,-1)).rgb+texture2D(a,v-px).rgb;c/=8.;if(th>0.){float l=max(c.r,max(c.g,c.b));c*=max(0.,l-th)/max(l,.001);c=min(c,vec3(3.));}gl_FragColor=vec4(c,1.);}', { th: { value: 0 } });
    this.up = mk('void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){float s=i<2?1.:-1.,t=(i==0||i==2)?1.:-1.;c+=texture2D(a,v+px*vec2(s,t)).rgb*2.;}c+=texture2D(a,v+px*vec2(2,0)).rgb+texture2D(a,v-px*vec2(2,0)).rgb+texture2D(a,v+px*vec2(0,2)).rgb+texture2D(a,v-px*vec2(0,2)).rgb;gl_FragColor=vec4(c/12.*.8,1.);}', {}, true);
    this.fin = mk('uniform sampler2D b;uniform float asp;' + NOISE + 'void main(){vec3 c=texture2D(a,v).rgb+texture2D(b,v).rgb*.62;c=mix(c,.82+.18*(1.-exp(-(c-.82)/.18)),step(.82,c));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.1);c=c*(.94+.12*smoothstep(0.,.9,l));vec2 q=(v-.5)*vec2(mix(1.,asp/1.78,.35),1.);c*=1.-dot(q,q)*.3;c+=(h9(gl_FragCoord.xy)-.5)/255.;gl_FragColor=vec4(c,1.);}', { b: { value: null }, asp: { value: 1 } });
  },
  size(w, h) {
    if (this.rt) { this.rt.dispose(); this.q.forEach(t => t.dispose()); this.rt = null; this.q = []; } if (!this.on) return; const o = { format: THREE.RGBAFormat, type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, stencilBuffer: false };
    this.rt = new THREE.WebGLMultisampleRenderTarget(w, h, o); this.rt.samples = 4; for (let i = 0; i < 5; i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); this.q.push(new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: false })); }
  },
  pass(m, a, t) { m.uniforms.a.value = a; const i = a.image; m.uniforms.px.value.set(1 / i.width, 1 / i.height); this.me.material = m; G.r.setRenderTarget(t); G.r.render(this.sc, this.cam); },
  draw() {
    const r = G.r; if (!this.on || !this.rt) return r.render(G.scene, G.cam); r.setRenderTarget(this.rt); r.render(G.scene, G.cam); const Q = this.q, ac = r.autoClear, sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; this.dn.uniforms.th.value = .96; this.pass(this.dn, this.rt.texture, Q[0]); this.dn.uniforms.th.value = 0; for (let i = 1; i < 5; i++) this.pass(this.dn, Q[i - 1].texture, Q[i]);
    r.autoClear = false; for (let i = 4; i; i--) this.pass(this.up, Q[i].texture, Q[i - 1]); r.autoClear = ac; this.fin.uniforms.b.value = Q[0].texture; this.fin.uniforms.asp.value = G.W / G.Hh; this.pass(this.fin, this.rt.texture, null); r.shadowMap.autoUpdate = sh;
  }
};
/* the camera is worked out once per game step, then eased between steps so a fast screen gets a new picture every time */
const Eye = {
  a: { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 42 }, b: { p: new THREE.Vector3(), q: new THREE.Quaternion(), f: 42 }, cut: true, still: new THREE.PerspectiveCamera(42, 1, .3, 3000),
  save() { const { a, b } = this, c = G.cam; [this.a, this.b] = [b, a]; a.p.copy(c.position); a.q.copy(c.quaternion); a.f = c.fov; if (this.cut || a.p.distanceToSquared(b.p) > 900) { b.p.copy(a.p); b.q.copy(a.q); b.f = a.f; this.cut = false; } },
  mix(k) { const { a, b } = this, c = G.cam; c.position.lerpVectors(a.p, b.p, k); c.quaternion.slerpQuaternions(a.q, b.q, k); G.fov(lerp(a.f, b.f, k)); c.updateMatrixWorld(); },
  /* labels are placed for the step they were worked out in */
  hold() { const s = this.still, b = this.b; s.position.copy(b.p); s.quaternion.copy(b.q); s.fov = b.f; s.aspect = G.cam.aspect; s.near = G.cam.near; s.far = G.cam.far; s.updateProjectionMatrix(); s.updateMatrixWorld(); G.pc = s; }
};
G.fov = f => { if (Math.abs(G.cam.fov - f) > .001) { G.cam.fov = f; G.cam.updateProjectionMatrix(); } };
/* SET.fov is for an ordinary widescreen; an extra wide one already shows more at the sides, so it is held back a little to avoid stretching */
G.wide = (add = 0) => { const a = G.cam.aspect, t = Math.tan((SET.fov + add) * Math.PI / 360); return clamp(Math.atan(t * Math.min(1, (16 / 9 / a) ** .35) * (a < 1.2 ? 1.25 : 1)) * 360 / Math.PI, 30, 100); };
/* F3 shows how fast the game is running */
const Meter = {
  l: [], t: 0, cpu: 0, el: null, hz: 60,
  add(dt, cpu) { this.l.push(dt); if (this.l.length > 400) this.l.shift(); this.cpu += (cpu - this.cpu) * .05; if (!this.el || this.el.hidden || (this.t += dt) < .4) return; this.t = 0; const s = this.l.slice(-240).sort((a, b) => a - b), n = s.length, av = s.reduce((a, b) => a + b, 0) / n; this.el.textContent = `${Math.round(1 / av)} frames a second\nslowest ${(s[n - 1] * 1000).toFixed(1)} ms, 1 in 100 over ${(s[n * .99 | 0] * 1000).toFixed(1)} ms\ngame work ${this.cpu.toFixed(1)} ms\n${G.r.domElement.width} x ${G.r.domElement.height}, detail step ${LOOK.level}`; },
  flip() { if (!this.el) { const e = this.el = document.createElement('pre'); e.id = 'fps'; e.hidden = true; document.body.append(e); } this.el.hidden = !this.el.hidden; this.t = 9; }
};
/* detail steps: 0 everything, then sharpness, then glow, then finer shadows, then all shadows */
const STEPS = [{ r: 2, post: 1, sh: 4096 }, { r: 1.5, post: 1, sh: 4096 }, { r: 1.15, post: 1, sh: 2048 }, { r: 1, post: 0, sh: 2048 }, { r: .85, post: 0, sh: 1024 }, { r: .75, post: 0, sh: 0 }];
const Pace = {
  l: [], bad: 0, good: 0,
  tick(dt) {
    if (SET.gfx || document.hidden || dt > .4) { this.l.length = 0; return; } this.l.push(dt); let t = 0; for (const v of this.l) t += v; if (t < 1.2) return; const s = this.l.slice().sort((a, b) => a - b), fps = s.length / t, hz = 1 / s[s.length * .1 | 0]; this.l.length = 0;
    if (fps < Math.max(47, Math.min(72, hz * .8))) { if (++this.bad >= 2 && LOOK.level < STEPS.length - 1) { this.bad = 0; G.detail(LOOK.level + (fps < 24 ? 2 : 1)); try { localStorage.setItem('rr-step', LOOK.level); } catch (e) { } } } else this.bad = 0;
  }
};
G.detail = n => {
  n = LOOK.level = clamp(n, 0, STEPS.length - 1); const q = STEPS[n], r = G.r, s = G.sun.shadow, on = q.sh > 0; Post.on = !!q.post && r.capabilities.isWebGL2; r.setPixelRatio(Math.min(devicePixelRatio, q.r)); if (on && s.mapSize.x !== q.sh) { s.mapSize.set(q.sh, q.sh); if (s.map) { s.map.dispose(); s.map = null; } G.span = 0; } if (r.shadowMap.enabled !== on) { r.shadowMap.enabled = on; G.scene.traverse(o => { if (o.material) [].concat(o.material).forEach(m => m.needsUpdate = true); }); } G.size();
};
