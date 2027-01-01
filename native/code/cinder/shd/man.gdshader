shader_type spatial;
// Soldiers. Where every corner is in every moment comes out of a picture, so hundreds of them move at the price of standing still.
#include "res://shd/com.gdshaderinc"
uniform sampler2D posT : filter_nearest, repeat_disable; uniform sampler2D norT : filter_nearest, repeat_disable; uniform int rows = 3; uniform int last = 75;
uniform sampler2D alb : source_color, filter_linear_mipmap_anisotropic; uniform sampler2D orm : filter_linear_mipmap_anisotropic; uniform sampler2D nrm : filter_linear_mipmap_anisotropic;
uniform sampler2D galb : source_color, filter_linear_mipmap_anisotropic; uniform sampler2D gorm : filter_linear_mipmap_anisotropic; uniform sampler2D gnrm : filter_linear_mipmap_anisotropic; uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform vec3 team; uniform vec3 glow; uniform float dark = 0.0; uniform float still = 0.0;
varying vec4 vI; varying vec4 vC; varying vec3 wp; varying vec3 wn;
// own numbers: [-, moment, how solid, hit]; CUSTOM0: colour and what it is made of (0 soldier, 1 gun, 2 plain)
void vertex() {
	vec4 iu = INSTANCE_CUSTOM; int id = int(UV2.x + .5); float fr = clamp(iu.y, 0.0, float(last)); int a = int(fr), b = min(a + 1, last); float k = fr - float(a); ivec2 c = ivec2(id % 4096, id / 4096);
	if (still < .5) { VERTEX = mix(texelFetch(posT, c + ivec2(0, a * rows), 0).xyz, texelFetch(posT, c + ivec2(0, b * rows), 0).xyz, k); vec3 n = mix(texelFetch(norT, c + ivec2(0, a * rows), 0).xyz, texelFetch(norT, c + ivec2(0, b * rows), 0).xyz, k) * 2.0 - 1.0; NORMAL = normalize(n + vec3(0.0, 1e-4, 0.0)); }
	vI = iu; vC = CUSTOM0; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL);
}
void fragment() {
	if (vI.z < 1.0) { vec2 q = floor(mod(FRAGCOORD.xy, 4.0)); float b = mod(q.x * 2.0 + q.y * 3.0 + floor(q.x * .5) * 5.0, 8.0) / 8.0 + .06; if (b > vI.z) discard; }
	vec3 al; float r, met, ao = 1.0; vec3 em = vec3(0.0); vec2 nm = vec2(0.0); float w = vC.a;
	if (w < .5) { vec4 a = texture(alb, UV), o = texture(orm, UV); float lm = dot(a.rgb, vec3(.33)); al = mix(mix(a.rgb * 1.7 + .012, team * (lm * 3.2 + .03), .3 + dark * .3), team * (.16 + a.r * 2.3), a.a); r = max(o.g, .34); met = o.a * .4; ao = o.r; em = glow * o.b * o.b * 4.5; nm = texture(nrm, UV).xy * 2.0 - 1.0; }
	else if (w < 1.5) { vec3 a = texture(galb, UV).rgb, o = texture(gorm, UV).rgb; al = a * mix(1.0, .6, dark); r = max(.3, o.g); met = o.b * .8; ao = o.r; nm = texture(gnrm, UV).xy * 2.0 - 1.0; }
	else { al = vC.r > 1.0 ? team * .9 : vC.rgb; r = .5; met = .35; }
	vec3 N0 = normalize(wn), dpx = dFdx(wp), dpy = dFdy(wp); vec2 dux = dFdx(UV), duy = dFdy(UV); vec3 p2 = cross(dpy, N0), p1 = cross(N0, dpx), tt = p2 * dux.x + p1 * duy.x, bb = p2 * dux.y + p1 * duy.y; float iv = inversesqrt(max(1e-12, max(dot(tt, tt), dot(bb, bb)))); vec3 N = normalize(N0 + (tt * nm.x - bb * nm.y) * iv * .9 * sign(dot(cross(dpx, dpy), N0) + 1e-9));
	al *= mix(.55, 1.0, ao); al *= .86 + texture(gndT, UV * 3.0).b * .28;
	float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); vec3 gl9 = al * (1.0 - met * .6) * hem9(N) * cs9 * ao; vec3 V = normalize((INV_VIEW_MATRIX * vec4(VIEW, 0.0)).xyz); float rm = pow(1.0 - max(0.0, dot(N, V)), 3.0); gl9 += sky9.rgb * rm * sky9.w * 1.5; gl9 += em + vec3(.9, .8, .7) * vI.w * (al * 2.0 + .08);
	ALBEDO = al * cs9; METALLIC = met; ROUGHNESS = r; SPECULAR = .45; AO = ao; EMISSION = gl9; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); vec4 f = fog9(wp, CAMERA_POSITION_WORLD); FOG = f;
}
