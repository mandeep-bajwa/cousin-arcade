shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
uniform float tm; varying vec2 u; varying vec4 c; varying vec4 k;
void vertex() { u = UV; c = COLOR; k = INSTANCE_CUSTOM; }
void fragment() {float y=abs(u.y*2.-1.),x=u.x*k.x;float core=exp(-y*y*60.),gl=exp(-y*3.2)*.16;float e=smoothstep(0.,.9,x)*smoothstep(0.,.9,k.x-x);float a;if(k.y>1.5){float ch=fract((x+y*.55)*1.5-tm*1.5);a=(smoothstep(.0,.12,ch)*smoothstep(.55,.42,ch)*smoothstep(.62,.5,y))*1.5+gl*1.2;}else if(k.y>.5){float pl=pow(.5+.5*sin(x*2.4-tm*3.),8.)+pow(.5+.5*sin(x*2.4+tm*3.+2.),8.);a=core*(.55+pl*1.6)+gl*1.5;}else{float ds=smoothstep(.3,.36,abs(fract(x*2.)-.5));a=core*ds*.5+gl*.35;}ALBEDO=c.rgb*a*e*c.a;}
