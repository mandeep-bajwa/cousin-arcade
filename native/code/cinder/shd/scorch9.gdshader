shader_type spatial; render_mode unshaded, depth_draw_never, cull_disabled, shadows_disabled;
#include "res://shd/com.gdshaderinc"
uniform sampler2D t : filter_linear_mipmap; uniform float op = 1.0; varying vec3 wp; void vertex() { wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz; }
void fragment() { vec4 c = texture(t, vec2(UV.x, 1.0 - UV.y)); ALBEDO = pow(c.rgb, vec3(2.2)); ALPHA = c.a * op; FOG = fog9(wp, CAMERA_POSITION_WORLD); }
