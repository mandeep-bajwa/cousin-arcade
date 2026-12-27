shader_type spatial;
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D rockT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D phG : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D phGn : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D phR : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D phRn : filter_linear_mipmap_anisotropic, repeat_enable;

varying vec3 vC; varying vec4 vG; varying vec3 wp; varying vec3 wn; vec4 mix9(sampler2D t, vec2 p, float k) { return mix(texture(t, p), texture(t, vec2(p.y, -p.x) * .57 + .31), k); }
void vertex() { vC = CUSTOM0.rgb; vG = CUSTOM1; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() {
	vec2 p = wp.xz; vec4 a = texture(gndT, p * .21), b = texture(gndT, p * .83 + .31), mc = texture(gndT, p * .037 + .17); vec3 N0 = normalize(wn); vec2 rp = abs(N0.x) > abs(N0.z) ? vec2(p.y, wp.y * 1.3) : vec2(p.x, wp.y * 1.3); rp = mix(rp, p * .8, smoothstep(.42, .66, N0.y)); vec4 r = texture(rockT, rp * .42); float w = smoothstep(.3, .62, vG.x + (r.z - a.z) * .7);
	float kk = smoothstep(.42, .58, mc.b), fr = smoothstep(14.0, 60.0, length(VERTEX)) * step(.0001, air9.w); vec3 gc = lin9(mix(mix9(phG, p * ph1.w, kk).rgb, texture(phG, p * ph1.w * .21).rgb, .35 + fr * .4)), rc = lin9(mix(texture(phR, rp * ph2.w).rgb, texture(phR, rp * ph2.w * .27).rgb, .4)); vec4 gm = mix9(phGn, p * ph1.w, 0.0), rm = texture(phRn, rp * ph2.w);
	vec3 soil = mix(vC * rel9(gc, ph1.rgb, .7), gc * 1.6, .32) * (.66 + a.z * .36) * (.74 + mc.z * .55), stone = mix(vC, vec3(dot(vC, vec3(.33))), .25) * rel9(rc, ph2.rgb, .5) * (.55 + r.z * .55); vec3 al = mix(soil, stone, w); vec2 gn = (a.xy * 2.0 - 1.0) * .3 + (gm.xy * 2.0 - 1.0) * 1.25 * (1.0 - fr * .6), rn = (r.xy * 2.0 - 1.0) * .5 + (rm.xy * 2.0 - 1.0) * 1.2; gn.y = (a.y * 2.0 - 1.0) * .3 - (gm.y * 2.0 - 1.0) * 1.25 * (1.0 - fr * .6);
	vec3 off = mix(vec3(gn.x, 0.0, gn.y), abs(N0.x) > abs(N0.z) ? vec3(0.0, rn.y, rn.x) : vec3(rn.x, rn.y, 0.0), w); vec3 N = normalize(N0 + off); float wet = vG.y; al *= 1.0 - .5 * wet; N = normalize(mix(N, N0, wet * .6)); float ro = mix(mix(.94, .8, w), .16, wet * smoothstep(.75, .35, a.z * .6 + b.z * .4)); al = mix(al, vec3(.72, .8, .9) * (.75 + b.z * .3), vG.z * smoothstep(.55, .85, N0.y) * smoothstep(.62, .4, mc.z));
	float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); ALBEDO = al * cs9; ROUGHNESS = ro; SPECULAR = .3; EMISSION = al * hem9(N) * cs9 * .8; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); FOG = fog9(wp, CAMERA_POSITION_WORLD);
}
