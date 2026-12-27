shader_type spatial;
#include "res://shd/com.gdshaderinc"
uniform sampler2D gndT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D rockT : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D phR : filter_linear_mipmap_anisotropic, repeat_enable;
uniform sampler2D phRn : filter_linear_mipmap_anisotropic, repeat_enable;
uniform float zz = 1.0;
varying vec4 vC; varying float vY; varying vec3 wp; varying vec3 wn;
void vertex() { vC = COLOR; vY = VERTEX.y; wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; wn = normalize(mat3(MODEL_MATRIX) * NORMAL); }
void fragment() {
	vec3 N0 = normalize(wn), an = abs(N0); vec2 q = an.y > .72 ? wp.xz : an.x > an.z ? wp.zy : wp.xy; vec4 r = texture(rockT, q * .62 * zz + vC.w), r2 = texture(rockT, q * 2.1 * zz); vec3 bw = pow(an, vec3(5.0)); bw /= bw.x + bw.y + bw.z; vec3 pp = wp * ph2.w * 1.5 * zz + vC.w; vec3 rc = lin9(texture(phR, pp.zy).rgb * bw.x + texture(phR, pp.xz).rgb * bw.y + texture(phR, pp.xy).rgb * bw.z); vec2 q1 = texture(phRn, pp.zy).xy * 2.0 - 1.0, q2 = texture(phRn, pp.xz).xy * 2.0 - 1.0, q3 = texture(phRn, pp.xy).xy * 2.0 - 1.0; vec3 N = normalize(N0 + (vec3(0.0, q1.y, q1.x) * bw.x + vec3(q2.x, 0.0, -q2.y) * bw.y + vec3(q3.x, q3.y, 0.0) * bw.z) * 1.15);
	vec3 al = mix(vC.rgb * rel9(rc, ph2.rgb, .7), rc * 1.5, .3) * (.62 + r.z * .4) * (.6 + .5 * smoothstep(-.6, .6, vY)); float du = smoothstep(.35, .8, N.y + (r.z - .5) * .5); al = mix(al, dst9.rgb * (.6 + r2.z * .6), du * dst9.w);
	float cs9 = 1.0 - sun9.w * smoothstep(.40, .62, texture(gndT, wp.xz * .017 + clk9.yz).b); ALBEDO = al * cs9; ROUGHNESS = .86; SPECULAR = .3; EMISSION = al * hem9(N) * cs9 * .8; NORMAL = normalize((VIEW_MATRIX * vec4(N, 0.0)).xyz); FOG = fog9(wp, CAMERA_POSITION_WORLD);
}
