shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled, skip_vertex_transform;
varying vec2 q; varying vec3 c;
void vertex() { q = UV; vec4 v = MODELVIEW_MATRIX * vec4(VERTEX, 1.0); float w = CUSTOM0.w; float s = clamp(w, -v.z * .0011, -v.z * .0021); c = CUSTOM0.rgb * min(1.0, w / s * 1.4); v.xy += q * s * 1.6; VERTEX = v.xyz; }
void fragment() { float r = length(q); ALBEDO = c * pow(max(0.0, 1.0 - r), 2.4) * 1.7; }
