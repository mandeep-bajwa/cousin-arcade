shader_type spatial; 
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec3 ca; uniform vec3 cb; varying vec4 vC; varying vec3 wp; varying vec3 wn;
void vertex() { vC = vec4(COLOR.xyz, CUSTOM0.x); wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() { vec3 al = mix(ca, cb, vC.a) * vC.rgb * .72, N = normalize(wn); float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); ALBEDO = al * cs9; ROUGHNESS = .7; SPECULAR = .3; EMISSION = al * hem9(N) * cs9 * .8 + cb * pow(vC.a, 2.0) * (2.2 + sin(clk9.x * 2.0 + vC.r * 30.0)); NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); FOG = fog9(wp, CAMERA_POSITION_WORLD); }
