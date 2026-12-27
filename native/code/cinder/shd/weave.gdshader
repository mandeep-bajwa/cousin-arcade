shader_type spatial; render_mode depth_draw_never, cull_disabled;
#include "res://shd/com.gdshaderinc"
uniform sampler2D tx : source_color, filter_linear_mipmap; varying vec3 wp; void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
void fragment() { vec4 c = texture(tx, vec2(UV.x, 1.0 - UV.y)); ALBEDO = c.rgb; ALPHA = c.a * .72; ROUGHNESS = .42; EMISSION = c.rgb * hem9(vec3(0.0, 1.0, 0.0)); FOG = fog9(wp, CAMERA_POSITION_WORLD); }
