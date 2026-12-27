shader_type spatial; render_mode unshaded, blend_premul_alpha, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled, skip_vertex_transform;
#include "res://shd/com.gdshaderinc"
uniform sampler2D t : filter_linear_mipmap; uniform sampler2D dp : hint_depth_texture, repeat_disable, filter_nearest; uniform float pp; uniform vec3 lv; uniform vec3 lc; uniform vec3 la; varying vec4 c; varying vec3 f; varying vec2 q; varying vec3 wp;
void vertex() { mat4 M = MODEL_MATRIX; float sz = M[0][0]; vec3 vel = M[1].xyz; f = M[2].xyz; c = COLOR; q = VERTEX.xy; wp = M[3].xyz; vec4 v = VIEW_MATRIX * vec4(wp, 1.0); float s = sz * .5; if (pp > .5) c.a *= smoothstep(.2, 1.3, -v.z); vec3 d = (VIEW_MATRIX * vec4(vel, 0.0)).xyz; float l = length(d.xy); if (f.z > .5 && l > .05) { vec2 a = d.xy / l; v.xy += a * q.x * (s + min(l * .035, .5)) + vec2(-a.y, a.x) * q.y * s; } else v.xy += q * s; v.z += pp > .5 ? min(s * .6, -v.z * .25) : s * .8; VERTEX = v.xyz; NORMAL = vec3(0.0, 0.0, 1.0); }
void fragment() { vec4 fg = fog9(wp, CAMERA_POSITION_WORLD); if (f.z > .5) { float r = length(q); float a = pow(max(0.0, 1.0 - r), 2.2); ALBEDO = c.rgb * a * c.a; ALPHA = 0.0; } else {
	float s = sin(f.x), k = cos(f.x); vec2 r = vec2(q.x * k - q.y * s, q.x * s + q.y * k) * .5 + .5; float id = mod(floor(abs(f.x) * 7.13), 4.0); vec2 u = (clamp(r, .01, .99) + vec2(mod(id, 2.0), floor(id * .5))) * .5; vec4 x = texture(t, u); vec2 n = x.xy * 2.0 - 1.0; vec3 N = normalize(vec3(n.x * k + n.y * s, -n.x * s + n.y * k, .55)); float df = max(0.0, dot(N, lv) * .6 + .4); vec3 li = la + lc * df * (.55 + .6 * x.z); float a = x.a * c.a; if (length(q) > 1.0) a = 0.0; 
#if CURRENT_RENDERER == RENDERER_COMPATIBILITY
	vec4 z = INV_PROJECTION_MATRIX * vec4(vec3(SCREEN_UV, texture(dp, SCREEN_UV).r) * 2.0 - 1.0, 1.0);
#else
	vec4 z = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, texture(dp, SCREEN_UV).r, 1.0);
#endif
	 a *= clamp((VERTEX.z - z.z / z.w) * 5.0 + .15, 0.0, 1.0); vec3 o = mix(c.rgb * li, c.rgb * (.5 + x.z * 1.1), f.y); o = mix(o, fg.rgb, fg.a); ALBEDO = o * a; ALPHA = a * (1.0 - f.y); } }
