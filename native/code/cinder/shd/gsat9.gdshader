shader_type spatial; render_mode unshaded, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
#include "res://shd/nz.gdshaderinc"
uniform vec3 kl; uniform vec3 ce; uniform vec3 cc; uniform float rr; uniform float sd; varying vec2 u; varying vec3 p;
void vertex() { u = UV * 2.0 - 1.0; p = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
void fragment() {float r=length(u);float x=(r-.56)/.42;if(x<0.||x>1.)discard;float b=pn(vec2(x*26.+sd,1.),512.)*.6+pn(vec2(x*90.,sd+3.),512.)*.4;float a=smoothstep(.0,.05,x)*smoothstep(1.,.86,x)*(.08+b*b*1.5)*(1.-smoothstep(.55,.57,x)*smoothstep(.63,.61,x)*.85);vec3 d=p-ce;float s=dot(d,kl);float pd=length(d-kl*s);float sh=s<0.?smoothstep(rr*.93,rr*1.04,pd):1.;ALBEDO=mix(cc,vec3(1.,.92,.82),b*.6)*(.05+.62*sh); ALPHA=a*.72;}
