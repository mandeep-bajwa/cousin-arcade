shader_type spatial;
// The Skein: shell, bone and lit flesh. team: their shell's colour; glow: the light inside them. Grain 1 shell, 2 bone, 3 flesh.
// The corners are laid out as in veh: CUSTOM0: rough, metal, light, grain; CUSTOM1: colour, a = times the army's; UV.x how much sky a corner sees; UV2 where a tread link is going.
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable; uniform vec3 team; uniform vec3 glow;
varying vec4 vI; varying vec4 mt; varying vec4 kc; varying vec3 lp; varying vec3 ln; varying vec3 wp; varying vec3 wn; varying float ao;
// own numbers: how high it is built, how burnt, how solid, hit and four times how far the treads have run
void vertex() { vec4 iu = INSTANCE_CUSTOM; float trv = floor(iu.w / 4.0); vI = vec4(iu.xyz, iu.w - trv * 4.0); VERTEX.xy += UV2 * (trv / 64.0); mt = CUSTOM0; kc = CUSTOM1; ao = UV.x; lp = VERTEX; ln = NORMAL; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() {
	if (wp.y > vI.x) discard;
	if (vI.z < 1.0) { vec2 q = floor(mod(FRAGCOORD.xy, 4.0)); float b = mod(q.x * 2.0 + q.y * 3.0 + floor(q.x * .5) * 5.0, 8.0) / 8.0 + .06; if (b > vI.z) discard; }
	float r = max(mt.r, .08), met = 0.0, lit = mt.b * 255.0 / 63.0, g = mt.a * 255.0 / 40.0, t9 = clk9.x; bool sac = g > 2.5; vec3 own = lit > .01 ? glow : team; vec3 al = kc.rgb * kc.rgb * mix(vec3(1.0), own, step(.5, kc.a)); vec3 N = normalize(wn), V9 = normalize(CAMERA_POSITION_WORLD - wp);
	vec3 a = abs(normalize(ln)); vec2 u = a.y > a.x && a.y > a.z ? lp.xz : a.x > a.z ? lp.zy : lp.xy; vec3 t = texture(gndT, u * .33 + .13).rgb, t2 = texture(gndT, u * 1.1).rgb; float near9 = smoothstep(.10, .02, fwidth(u.x + u.y)), fr = pow(1.0 - max(0.0, dot(N, V9)), 3.0); vec3 vein = vec3(0.0);
	if (g > .5 && g < 1.5) { // shell: growth rings, pits, a sheen that shifts with the angle and a faint light in the cracks
		float ring = sin(length(lp.xz) * 17.0 + t.r * 16.0 + lp.y * 9.0); al *= 1.0 + near9 * .16 * ring; float k9 = clamp(.5 + (t.r - .5) * 3.5, 0.0, 1.0), m9 = clamp(.5 + (texture(gndT, u * .12 + .4).r - .5) * 5.0, 0.0, 1.0); al *= (.55 + .75 * k9) * (.65 + .6 * m9); al += al * smoothstep(.55, .9, N.y) * .25; r = mix(r, .2 + t2.r * .45, .7); N = normalize(N + near9 * .10 * (t2 - .5)); al = mix(al, al * .5 + glow * .05 + sky9.rgb * .05, fr * .6); vein = glow * (1.0 - smoothstep(.0, .022, abs(t.b - t2.r * .25 - .30))) * near9 * (.10 + .08 * sin(t9 * 2.0 + lp.x * 2.0)) * step(.5, kc.a); }
	else if (g > 1.5 && !sac) { float ln9 = sin((lp.x + lp.y + lp.z) * 6.0 + t2.r * 9.0); al *= (.72 + t.r * .5) * (1.0 + near9 * .10 * ln9); al = mix(al, al * vec3(.5, .36, .30), smoothstep(.46, .56, t2.g) * .5); r = mix(r, .35 + t2.r * .3, .6); }
	al *= mix(.30, 1.0, ao); float bn = vI.y; al = mix(al, al * .12 + .012, smoothstep(0.0, .45, bn + (t.b - .5) * .3)); r = mix(r, .95, bn); met *= 1.0 - bn; lit *= 1.0 - min(1.0, bn * 2.0); float fc = max(0.0, dot(N, V9)); vec3 em = al * lit * (.45 + 1.1 * fc * fc) * (.86 + .14 * sin(t9 * 2.3 + lp.x * .8 + lp.z)) * (sac ? .75 + t.r * .6 : 1.0) * 1.5 + vein * (1.0 - min(1.0, bn * 2.0)); em += vec3(3.0, .8, .12) * smoothstep(.49, .58, texture(gndT, u * .34 + .4).b) * bn * step(.6, bn) * (.6 + .4 * sin(clk9.x * 3.0 + u.x * 4.0));
	float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); vec3 gl9 = al * (1.0 - met * .6) * hem9(N) * cs9 * ao; float rm = fr; gl9 += sky9.rgb * rm * sky9.w * .9 * (1.0 - bn); gl9 += em + vec3(.9, .8, .7) * vI.w * (al * 2.0 + .08); gl9 += vec3(5.0, 2.2, .6) * smoothstep(.09, 0.0, vI.x - wp.y) * step(vI.x, 60.0);
	ALBEDO = al * cs9; METALLIC = met; ROUGHNESS = clamp(r, .05, 1.0); SPECULAR = .5; AO = ao; EMISSION = gl9; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); vec4 f = fog9(wp, CAMERA_POSITION_WORLD); FOG = f;
}
