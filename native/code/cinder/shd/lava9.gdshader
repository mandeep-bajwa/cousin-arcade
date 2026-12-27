shader_type spatial; render_mode unshaded, depth_draw_always, cull_disabled, shadows_disabled;
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D rockT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec3 cw; uniform vec3 sk; uniform vec3 sl; varying vec3 p; varying float d; void vertex() { p = VERTEX; d = CUSTOM0.x; }
void fragment() { float tm9 = clk9.x; vec2 u = p.xz * .17; vec4 a = texture(rockT, u + vec2(tm9 * .006, tm9 * .004)), b = texture(gndT, u * 2.1 + (a.xy - .5) * .25 - vec2(tm9 * .012, 0.0)); float k = smoothstep(.40, .58, a.z * .6 + b.z * .5), e = 1.0 - smoothstep(.0, .2, d); vec3 hot = mix(vec3(.75, .05, .003), vec3(2.7, .72, .07), smoothstep(.2, 1.0, 1.0 - k + e * .35)); vec3 c = mix(hot, vec3(.035, .018, .016) * (.5 + b.z), k * (1.0 - e)); c += vec3(.5, .06, .0) * (1.0 - k); ALBEDO = c; ALPHA = smoothstep(-.01, .03, d); FOG = fog9(p, CAMERA_POSITION_WORLD); }
