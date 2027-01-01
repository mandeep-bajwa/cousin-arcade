shader_type spatial;
// Vehicles with real shapes. CUSTOM0: rough, metal, light, grain; CUSTOM1: colour, a = times the army's; UV.x how much sky a corner sees; UV2 where a tread link is going.
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable; uniform vec3 team;
varying vec4 vI; varying vec4 mt; varying vec4 kc; varying vec3 lp; varying vec3 ln; varying vec3 wp; varying vec3 wn; varying float ao;
// own numbers: how high it is built, how burnt, how solid, hit and four times how far the treads have run
void vertex() { vec4 iu = INSTANCE_CUSTOM; float trv = floor(iu.w / 4.0); vI = vec4(iu.xyz, iu.w - trv * 4.0); VERTEX.xy += UV2 * (trv / 64.0); mt = CUSTOM0; kc = CUSTOM1; ao = UV.x; lp = VERTEX; ln = NORMAL; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() {
	if (wp.y > vI.x) discard;
	if (vI.z < 1.0) { vec2 q = floor(mod(FRAGCOORD.xy, 4.0)); float b = mod(q.x * 2.0 + q.y * 3.0 + floor(q.x * .5) * 5.0, 8.0) / 8.0 + .06; if (b > vI.z) discard; }
	vec3 al = kc.rgb * kc.rgb * mix(vec3(1.12), team * 1.45 + .01, step(.5, kc.a)); float r = max(mt.r, .12), met = mt.g * .7, lit = mt.b * 255.0 / 63.0, g = mt.a * 255.0 / 40.0;
	vec3 a = abs(normalize(ln)); vec2 u = a.y > a.x && a.y > a.z ? lp.xz : a.x > a.z ? lp.zy : lp.xy; vec3 t = texture(gndT, u * .21 + .13).rgb, t2 = texture(gndT, u * .9).rgb; vec3 N = normalize(wn);
	if (g > 2.5) { vec2 e = abs(fract(u * vec2(.72, .9) + .31) - .5); float w = fwidth(u.x + u.y) * .8 + .008, seam = smoothstep(.5 - w, .5 - w * .3, max(e.x, e.y)); al *= 1.0 - seam * .38 * smoothstep(.12, .02, w); r = mix(r, .42 + t.b * .25, .6); }
	al *= .82 + t.r * .36; float worn = smoothstep(.47, .55, t.g * .55 + t2.b * .45) * (g > 2.5 ? .55 : .2); al = mix(al, vec3(.16, .14, .13), worn * .5); r += worn * .15;
	float low = (1.0 - smoothstep(.2, 1.9, lp.y)) * step(-.4, lp.y); al = mix(al, al * .45 + vec3(.11, .06, .035), low * (.30 + t2.r * .35)); al *= mix(.42, 1.0, ao);
	float bn = vI.y; al = mix(al, al * .12 + .012, smoothstep(0.0, .45, bn + (t.b - .5) * .3)); r = mix(r, .95, bn); met *= 1.0 - bn; lit *= 1.0 - min(1.0, bn * 2.0); vec3 em = kc.rgb * kc.rgb * lit * 1.5; em += vec3(3.0, .8, .12) * smoothstep(.49, .58, texture(gndT, u * .34 + .4).b) * bn * step(.6, bn) * (.6 + .4 * sin(clk9.x * 3.0 + u.x * 4.0));
	float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); vec3 gl9 = al * (1.0 - met * .6) * hem9(N) * cs9 * ao; vec3 V = normalize((INV_VIEW_MATRIX * vec4(VIEW, 0.0)).xyz); float rm = pow(1.0 - max(0.0, dot(N, V)), 3.0); gl9 += sky9.rgb * rm * sky9.w * .9 * (1.0 - bn); gl9 += em + vec3(.9, .8, .7) * vI.w * (al * 2.0 + .08); gl9 += vec3(5.0, 2.2, .6) * smoothstep(.09, 0.0, vI.x - wp.y) * step(vI.x, 60.0);
	ALBEDO = al * cs9; METALLIC = met; ROUGHNESS = clamp(r, .05, 1.0); SPECULAR = .5; AO = ao; EMISSION = gl9; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); vec4 f = fog9(wp, CAMERA_POSITION_WORLD); FOG = f;
}
