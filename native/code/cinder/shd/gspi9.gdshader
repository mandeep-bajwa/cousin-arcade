shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
uniform sampler2D s : filter_linear_mipmap; uniform float lv; uniform float hd;
void fragment() { vec4 t = texture(s, UV); vec3 c = t.rgb * t.rgb * 2.4; float k = smoothstep(lv * .5, lv * .5 + .45, t.a); ALBEDO = c * k * hd; }
