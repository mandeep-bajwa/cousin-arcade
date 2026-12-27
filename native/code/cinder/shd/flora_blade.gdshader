shader_type spatial; render_mode cull_disabled;
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec3 ca; uniform vec3 cb; varying vec4 vC; varying vec3 wp; varying vec3 wn;
void vertex() { vC = vec4(COLOR.xyz, CUSTOM0.x); VERTEX.xz += vec2(sin(clk9.x * 1.7 + COLOR.w * 6.3 + VERTEX.x * 4.0), cos(clk9.x * 1.3 + COLOR.w * 9.0)) * CUSTOM0.x * CUSTOM0.x * .028; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() { vec3 al = mix(ca, cb, vC.a) * vC.rgb * .72, N = normalize(wn); float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); ALBEDO = al * cs9; ROUGHNESS = .7; SPECULAR = .3; EMISSION = al * hem9(N) * cs9 * .8; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); FOG = fog9(wp, CAMERA_POSITION_WORLD); }
