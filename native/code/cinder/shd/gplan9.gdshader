shader_type spatial; render_mode unshaded, shadows_disabled, fog_disabled;
#include "res://shd/nz.gdshaderinc"
uniform sampler2D tx : filter_linear_mipmap_anisotropic, repeat_enable; uniform sampler2D cl : filter_linear_mipmap, repeat_enable; uniform vec3 kl; uniform vec3 at; uniform vec3 ct; uniform vec4 pr; uniform vec4 pq; uniform float tm; varying vec3 vO; varying vec3 vN; varying vec3 vP;
void vertex() { vO = VERTEX; vN = mat3(MODEL_MATRIX) * VERTEX; vP = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
vec2 sph(vec3 d){float a=atan(d.z,d.x)/6.28318;vec2 u=vec2(a+.5,asin(clamp(d.y,-1.,1.))/3.14159+.5);float b=fract(a+1.);u.x=fwidth(u.x)<=fwidth(b)+.002?u.x:b+.5;return u;}
void fragment(){ vec3 cp=CAMERA_POSITION_WORLD; vec3 o=normalize(vO),N=normalize(vN),V=normalize(cp-vP);vec2 u=sph(o);vec4 t=texture(tx,u);vec3 c=pow(t.rgb,vec3(2.2));float e=.0016;float l0=dot(t.rgb,vec3(.4)),lx=dot(texture(tx,u+vec2(e,0.)).rgb,vec3(.4)),ly=dot(texture(tx,u+vec2(0.,e*2.)).rgb,vec3(.4));vec3 T=normalize(cross(vec3(0.,1.,.01),N)),Bt=cross(N,T);float land=1.-t.a*pr.x;vec3 Nb=normalize(N+(T*(lx-l0)+Bt*(l0-ly))*-3.2*land);float nl=dot(N,kl),d=max(0.,dot(Nb,kl)),day=smoothstep(-.12,.22,nl);
float ang=tm*.012;vec3 oc=vec3(o.x*cos(ang)-o.z*sin(ang),o.y,o.x*sin(ang)+o.z*cos(ang));vec2 cu=sph(oc);float k=texture(cl,cu).r*pr.y,ks=texture(cl,cu+vec2(.006,.006)).r*pr.y;c*=1.-ks*.55;
float ndv=max(0.,dot(N,V));vec3 lit=c*(d*2.5*smoothstep(-.05,.1,nl)+.03);vec3 H=normalize(kl+V);lit+=vec3(1.,.9,.75)*pow(max(0.,dot(N,H)),pr.x>.5?70.:18.)*t.a*pr.x*2.2*day*(1.-k);
lit=mix(lit,vec3(.95,.93,.92)*(max(0.,nl+.06)*1.15+.02),k*.8);if(pr.z>.5)lit+=mix(vec3(2.6,.42,.03),vec3(5.,1.8,.3),t.a)*t.a*(.75+.25*sin(tm+o.x*9.))*(1.-k*.7);
if(pq.x>0.){float cc=f3(o*7.+pq.y);vec3 g=o*78.;vec3 gf=fract(g)-.5;float s=step(.66,h3(floor(g)))*smoothstep(.5,.1,length(gf))*smoothstep(.70-pq.x*.05,.86-pq.x*.05,cc+f3(o*22.)*.35)*1.7*(1.-t.a*pr.x);lit+=ct*s*(1.-day)*(1.-k*.8)*2.4;}
float fr=pow(1.-ndv,2.6);lit+=at*fr*(.12+1.7*smoothstep(-.3,.6,nl));lit+=at*pow(1.-ndv,1.4)*day*.16;ALBEDO=lit;}
