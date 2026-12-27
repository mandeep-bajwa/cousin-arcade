shader_type spatial;
#include "res://shd/com.gdshaderinc"
uniform sampler2D panT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D skinT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;

varying vec4 vM; varying vec4 vI; varying vec3 vC; varying vec3 vU; varying vec3 vO; varying vec3 wp; varying vec3 wn;
void vertex() { vec4 iu = INSTANCE_CUSTOM; float trv = floor(iu.w / 4.0); vI = vec4(iu.xyz, iu.w - trv * 4.0); vM = CUSTOM1; vC = CUSTOM0.rgb; vO = VERTEX; vU = vec3(UV, 0.0); if (CUSTOM1.w > 1.5) { VERTEX.xy += UV * (trv / 64.0); vM.w = 0.0; vU.z = 1.0; } wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() {
	if (wp.y > vI.x) discard; if (vI.z < 1.0) { vec2 q = floor(mod(FRAGCOORD.xy, 4.0)); float b = mod(q.x * 2.0 + q.y * 3.0 + floor(q.x * .5) * 5.0, 8.0) / 8.0 + .06; if (b > vI.z) discard; }
	bool org = vM.x < .42 && vM.y > .28 && vM.y < .36; float pw = org ? 1.0 : clamp(vM.w, 0.0, 1.0); vec2 u = org ? vU.xy * 1.9 : vU.xy; vec4 ta = texture(skinT, u), tb = texture(panT, u); vec4 tp = org ? ta : tb;
	vec3 N0 = normalize(wn), dpx = dFdx(wp), dpy = dFdy(wp); vec2 dux = dFdx(vU.xy), duy = dFdy(vU.xy); vec3 p2 = cross(dpy, N0), p1 = cross(N0, dpx), tt = p2 * dux.x + p1 * duy.x, bb = p2 * dux.y + p1 * duy.y; float iv = inversesqrt(max(1e-12, max(dot(tt, tt), dot(bb, bb)))); vec2 nm = (tp.xy * 2.0 - 1.0) * pw * (org ? 1.1 : .9); vec3 N = normalize(N0 + (tt * nm.x + bb * nm.y) * iv * sign(dot(cross(dpx, dpy), N0) + 1e-9));
	float sh = mix(1.0, tp.z * (org ? 1.5 : 1.36), pw), dirt = texture(gndT, vU.xy * 2.3 + vO.xz * .05).b; vec3 al = vC * sh * (.8 + dirt * .42); al = mix(al, vec3(.02, .017, .016) * (.6 + dirt), vI.y); float r = clamp(mix(vM.x, vM.x * (.55 + tp.w * .95), pw), .08, 1.0); r = mix(r, .96, vI.y); float met = vM.y * (org ? .35 : 1.0) * (1.0 - vI.y), g = vM.z * (1.0 - vI.y);
	float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); vec3 gl9 = al * (1.0 - met) * hem9(N) * cs9; vec3 V = normalize((INV_VIEW_MATRIX * vec4(VIEW, 0.0)).xyz); float rm = pow(1.0 - max(0.0, dot(N, V)), 3.0); gl9 += sky9.rgb * rm * sky9.w * (org ? 1.8 : 1.0) * (1.0 - vI.y); gl9 = mix(gl9, vC * (vM.x > .9 ? 3.1 : 1.5), g); float ed = smoothstep(.09, 0.0, vI.x - wp.y) * step(vI.x, 60.0); gl9 += vec3(5.0, 2.2, .6) * ed; gl9 += vec3(.9, .8, .7) * vI.w * (al * 2.0 + .08); if (vI.y > 0.0) { float em = smoothstep(.56, .72, texture(gndT, vO.xz * .09 + vO.y * .07).b) * vI.y; gl9 += vec3(2.6, .5, .06) * em * step(.8, vI.y) * (.6 + .4 * sin(clk9.x * 5.0 + vO.x)); }
	ALBEDO = al * (1.0 - g) * cs9; METALLIC = met * (1.0 - g); ROUGHNESS = r; SPECULAR = .45 * (1.0 - g); EMISSION = gl9; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); vec4 f = fog9(wp, CAMERA_POSITION_WORLD); FOG = f;
}
