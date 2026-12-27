
global uniform vec4 air9; global uniform vec4 sun9; global uniform vec4 sky9; global uniform vec4 clk9; global uniform vec4 dst9; global uniform vec4 ph1; global uniform vec4 ph2; global uniform vec4 hemS; global uniform vec4 hemG;
// air between you and what you see, warmer towards the sun, thicker near the ground
vec4 fog9(vec3 p, vec3 e) { if (air9.w <= 0.0) return vec4(0.0); vec3 d = p - e; float l = max(length(d), 1e-4); float f = 1.0 - exp(-pow(max(0.0, l - 7.0) * air9.w, 1.5)); f *= mix(1.0, .35, clamp((p.y - .5) * .16, 0.0, 1.0)); return vec4(mix(air9.rgb, sky9.rgb, pow(max(0.0, dot(d / l, sun9.xyz)), 5.0) * .7), f); }
vec3 hem9(vec3 n) { return mix(hemG.rgb, hemS.rgb, n.y * .5 + .5); }
vec3 lin9(vec3 c) { return pow(c, vec3(2.2)); }
vec3 rel9(vec3 c, vec3 m, float h) { vec3 r = c / m; return mix(vec3(dot(c, vec3(.3, .59, .11)) / dot(m, vec3(.3, .59, .11))), r, h); }
