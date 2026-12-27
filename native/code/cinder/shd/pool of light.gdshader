shader_type spatial; render_mode unshaded, blend_add, depth_draw_never, cull_disabled, shadows_disabled, fog_disabled;
varying vec3 c; void vertex() { c = COLOR.rgb; } void fragment() { float r = length(UV * 2.0 - 1.0); ALBEDO = c * pow(max(0.0, 1.0 - r), 1.8) * .8; }
