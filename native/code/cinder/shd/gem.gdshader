shader_type spatial;
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec3 ca; uniform vec3 cb; varying float vY; varying vec3 vO; varying vec3 wp; varying vec3 wn;
void vertex() { vY = VERTEX.y; vO = VERTEX; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() { float gy = clamp(vY / 1.5, 0.0, 1.0); vec3 V = normalize((INV_VIEW_MATRIX * vec4(VIEW, 0.0)).xyz), N = normalize(wn); float fr = pow(1.0 - max(0.0, dot(N, V)), 2.2), vein = smoothstep(.5, .62, texture(gndT, vO.xy * .35 + vO.z * .2).b); float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); ALBEDO = ca * (.12 + gy * .85) * cs9; METALLIC = .05; ROUGHNESS = .07; SPECULAR = .7; EMISSION = cb * (.25 + gy * gy * 1.1 + fr * 1.6 + vein * .9) * cs9; FOG = fog9(wp, CAMERA_POSITION_WORLD); }
