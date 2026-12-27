shader_type spatial; render_mode unshaded, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
#include "res://shd/com.gdshaderinc"
#include "res://shd/nz.gdshaderinc"
uniform vec3 a; uniform vec3 b; uniform float n; varying vec3 v;
void vertex() { v = VERTEX; }
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
float cl(vec2 p){return ns(p)*.5+ns(p*2.2+3.)*.27+ns(p*4.9)*.14+ns(p*10.)*.07+ns(p*21.)*.035;}
void fragment(){ float tm9=clk9.x;vec3 d=normalize(v),s=sun9.xyz;float y=max(0.,d.y),k=smoothstep(.0,.62,y);vec3 c=mix(a,b,k);float sg=max(0.,dot(d,s));
if(n>.5&&y>.05){vec3 g=d*150.;vec3 gi=floor(g);float st=step(.9965,h3(gi));c+=st*smoothstep(.5,.05,length(fract(g)-.5))*vec3(1.6,1.7,2.)*h3(gi+5.)*2.*k;}
vec3 m=normalize(vec3(.72,.36,-.6));float md=dot(d,m);vec3 rx=normalize(cross(m,vec3(.35,1.,.2))),ry=cross(rx,m);vec2 q=vec2(dot(d,rx),dot(d,ry))/.215;float r=length(q);if(md>0.){float in9=smoothstep(1.,.985,r);vec3 nn=vec3(q,sqrt(max(0.,1.-r*r)));float lit=smoothstep(-.12,.65,dot(nn,normalize(vec3(-.62,.55,.4))));float bd=.5+.5*sin(q.y*17.+ns(q*3.+4.)*3.5);vec3 pc=mix(a*1.35+vec3(.1,.06,.03),mix(b,a,.5)*.9,bd*.55+ns(q*vec2(3.,14.))*.3);pc=mix(c*.96,pc,lit*.75);c=mix(c,pc,in9*.85*smoothstep(0.,.1,y));vec2 e=vec2(q.x*.94+q.y*.34,(q.y*.94-q.x*.34)*4.6);float rr=length(e);float ring=smoothstep(1.35,1.42,rr)*smoothstep(2.35,2.2,rr)*(.35+.65*ns(vec2(rr*17.,2.)))*(1.-smoothstep(1.86,1.88,rr)*smoothstep(1.95,1.93,rr));float hid=in9*step(0.,e.y);c=mix(c,a*1.5+vec3(.1,.07,.05),ring*.55*(1.-hid)*smoothstep(0.,.08,y));}
c+=sky9.rgb*(pow(sg,1400.)*14.+pow(sg,90.)*.5+pow(sg,9.)*.2);
if(d.y>.015){vec2 p=d.xz/(d.y+.14)*1.35+tm9*vec2(.009,.004);float f=cl(p),f2=cl(p+s.xz*.16);float cv=smoothstep(.44,.72,f)*smoothstep(.015,.2,d.y);float li=clamp((f-f2)*3.2+.55,0.,1.);vec3 dk=mix(a,b,.55)*.72,br=a*1.55+sky9.rgb*.34;c=mix(c,mix(dk,br,li)+sky9.rgb*pow(sg,7.)*.45*(1.-cv*.6),cv*.8);}
ALBEDO=c;}
