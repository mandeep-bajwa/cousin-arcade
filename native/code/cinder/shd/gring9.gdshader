shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
uniform float tm; varying vec2 u; varying vec4 c; varying vec4 k;
void vertex() { u = UV * 2.0 - 1.0; c = COLOR; k = INSTANCE_CUSTOM; }
void fragment() {float r=length(u),a=atan(u.y,u.x)/6.28318+.5,o=0.;if(k.x<.5){o=smoothstep(.035,.0,abs(r-.9))+exp(-abs(r-.9)*16.)*.28;}else if(k.x<1.5){float t=fract(a*4.+tm*.12);o=smoothstep(.028,.008,abs(r-.88))*smoothstep(.22,.26,t)*smoothstep(.78,.74,t)+smoothstep(.012,.0,abs(r-.97))*.4+exp(-abs(r-.88)*18.)*.14;}else if(k.x<2.5){float w=fract(tm*.7);o=smoothstep(.07,0.,abs(r-w))*(1.-w)*1.6+smoothstep(.03,0.,abs(r-.62))*.9;}else{float t=fract(a*30.);o=smoothstep(.018,.0,abs(r-.94))*step(.4,t)*.5;}ALBEDO=c.rgb*o*c.a;}
