shader_type spatial; render_mode unshaded, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
#include "res://shd/nz.gdshaderinc"
uniform sampler2D n : filter_linear_mipmap, repeat_enable; uniform float tm; varying vec3 v;
void vertex() { v = VERTEX; }
vec3 sl(vec3 d,float tz,float k,float th){vec3 g=d*k,i=floor(g),f=fract(g)-.5;float a=h3(i);if(a<th)return vec3(0.);vec3 o=(vec3(h3(i+3.),h3(i+7.),h3(i+11.))-.5)*.6;float r=length(f-o);float b=(a-th)/(1.-th);vec3 c=mix(vec3(1.,.72,.5),vec3(.65,.78,1.),h3(i+21.));return c*smoothstep(.13*(.35+b),0.,r)*(.4+b*b*3.)*(.85+.15*sin(tz*2.+a*900.));}void fragment(){ vec3 d=normalize(v);vec2 u=vec2(atan(d.z,d.x)/6.28318+.5,asin(d.y)/3.14159+.5);vec3 c=textureLod(n,u,0.).rgb;c*=c*.62;float dm=.4+c.b*2.;c+=sl(d,tm,60.,.975)*1.1+sl(d,tm,120.,.965)*.7+sl(d,tm,230.,.95)*dm*.5;ALBEDO=c;}
