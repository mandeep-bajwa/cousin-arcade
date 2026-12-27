// Pictures that a game paints for itself (signs, faces, noise): the browser's 2D canvas, drawn by canvas_ity. cv(op, canvas, ...)
#define CANVAS_ITY_IMPLEMENTATION
#include "canvas_ity.hpp"
#include <map>
#include <string>
#include <vector>
extern "C" {
#include "quickjs.h"
void cv_open(JSContext *c); long cv_pixels(int id, unsigned char *out, long max); void cv_close(void);
}
using namespace canvas_ity; struct Cv { canvas *c; int w, h; }; static std::map<int, Cv> &K = *new std::map<int, Cv>; static std::map<std::string, std::vector<unsigned char>> &F = *new std::map<std::string, std::vector<unsigned char>>; static int next_ = 0;
static JSValue cv(JSContext *x, JSValueConst self, int n, JSValueConst *a) {
	double d[12] = { 0 }; int op = 0, id = 0; if (n < 2) return JS_UNDEFINED; JS_ToInt32(x, &op, a[0]); JS_ToInt32(x, &id, a[1]); for (int i = 2; i < n && i < 14; i++) if (JS_IsNumber(a[i])) JS_ToFloat64(x, &d[i - 2], a[i]); float f[12]; for (int i = 0; i < 12; i++) f[i] = (float)d[i];
	if (op == 0) { int w = d[0] < 1 ? 1 : (int)d[0], h = d[1] < 1 ? 1 : (int)d[1]; K[++next_] = Cv{ new canvas(w, h), w, h }; return JS_NewInt32(x, next_); }
	auto it = K.find(id); if (it == K.end()) return JS_UNDEFINED; canvas &c = *it->second.c; brush_type b = d[0] ? stroke_style : fill_style;
	switch (op) {
		case 1: delete it->second.c; K.erase(it); break; case 2: c.save(); break; case 3: c.restore(); break; case 4: c.set_transform(f[0], f[1], f[2], f[3], f[4], f[5]); break; case 5: c.transform(f[0], f[1], f[2], f[3], f[4], f[5]); break;
		case 6: c.begin_path(); break; case 7: c.move_to(f[0], f[1]); break; case 8: c.line_to(f[0], f[1]); break; case 9: c.quadratic_curve_to(f[0], f[1], f[2], f[3]); break; case 10: c.bezier_curve_to(f[0], f[1], f[2], f[3], f[4], f[5]); break; case 11: c.arc(f[0], f[1], f[2], f[3], f[4], d[5] != 0); break; case 12: c.arc_to(f[0], f[1], f[2], f[3], f[4]); break; case 13: c.rectangle(f[0], f[1], f[2], f[3]); break; case 14: c.close_path(); break;
		case 15: c.fill(); break; case 16: c.stroke(); break; case 17: c.clip(); break; case 18: c.clear_rectangle(f[0], f[1], f[2], f[3]); break; case 19: c.fill_rectangle(f[0], f[1], f[2], f[3]); break; case 20: c.stroke_rectangle(f[0], f[1], f[2], f[3]); break;
		case 21: c.set_color(b, f[1], f[2], f[3], f[4]); break; case 22: c.set_linear_gradient(b, f[1], f[2], f[3], f[4]); break; case 23: c.set_radial_gradient(b, f[1], f[2], f[3], f[4], f[5], f[6]); break; case 24: c.add_color_stop(b, f[1], f[2], f[3], f[4], f[5]); break;
		case 25: c.set_line_width(f[0]); c.line_cap = (cap_style)(int)d[1]; c.line_join = (join_style)(int)d[2]; c.set_miter_limit(f[3] > 0 ? f[3] : 10); break; case 26: c.set_global_alpha(f[0]); break; case 27: { static const composite_operation O[] = { source_over, source_in, source_out, source_atop, destination_over, destination_in, destination_out, destination_atop, lighter, exclusive_or, source_copy }; c.global_composite_operation = O[(int)d[0] % 11]; break; }
		case 28: c.set_shadow_color(f[0], f[1], f[2], f[3]); c.set_shadow_blur(f[4]); c.shadow_offset_x = f[5]; c.shadow_offset_y = f[6]; break;
		case 29: case 30: case 31: case 32: { const char *t = JS_ToCString(x, a[2]); double r = 0; if (!t) return JS_EXCEPTION; if (op == 29) { auto q = F.find(t); if (q == F.end() && !F.empty()) q = F.begin(); if (q != F.end()) c.set_font(q->second.data(), (int)q->second.size(), f[1]); } else if (op == 32) r = c.measure_text(t); else { float w = d[3] > 0 ? f[3] : 1e30f; op == 30 ? c.fill_text(t, f[1], f[2], w) : c.stroke_text(t, f[1], f[2], w); } JS_FreeCString(x, t); return JS_NewFloat64(x, r); }
		case 33: c.text_align = (align_style)(int)d[0]; c.text_baseline = (baseline_style)(int)d[1]; break;
		case 34: { auto s = K.find((int)d[0]); if (s == K.end()) break; std::vector<unsigned char> p((size_t)s->second.w * s->second.h * 4); int sx = (int)d[1], sy = (int)d[2], sw = (int)d[3], sh = (int)d[4]; if (sw < 1 || sh < 1) break; p.resize((size_t)sw * sh * 4); s->second.c->get_image_data(p.data(), sw, sh, sw * 4, sx, sy); c.draw_image(p.data(), sw, sh, sw * 4, f[5], f[6], f[7], f[8]); break; }
		case 35: case 36: { int w = (int)d[2], h = (int)d[3]; size_t off = 0, len = 0, bp = 0, all = 0; JSValue ab = JS_GetTypedArrayBuffer(x, a[6], &off, &len, &bp); if (JS_IsException(ab)) return ab; uint8_t *p = JS_GetArrayBuffer(x, &all, ab); if (p && len >= (size_t)w * h * 4) { if (op == 35) c.get_image_data(p + off, w, h, w * 4, (int)d[0], (int)d[1]); else c.put_image_data(p + off, w, h, w * 4, (int)d[0], (int)d[1]); } JS_FreeValue(x, ab); break; }
		case 37: { auto s = K.find((int)d[1]); if (s == K.end()) break; std::vector<unsigned char> p((size_t)s->second.w * s->second.h * 4); s->second.c->get_image_data(p.data(), s->second.w, s->second.h, s->second.w * 4, 0, 0); c.set_pattern(b, p.data(), s->second.w, s->second.h, s->second.w * 4, (repetition_style)(int)d[2]); break; }
		case 38: { std::vector<float> s; for (int i = 0; i < (int)d[0]; i++) s.push_back(f[i + 2]); c.set_line_dash(s.data(), (int)s.size()); c.line_dash_offset = f[1]; break; }
	}
	return JS_UNDEFINED;
}
static JSValue font(JSContext *x, JSValueConst self, int n, JSValueConst *a) { const char *t = JS_ToCString(x, a[0]); size_t off, len, bp, all; JSValue ab = JS_GetTypedArrayBuffer(x, a[1], &off, &len, &bp); uint8_t *p = JS_IsException(ab) ? nullptr : JS_GetArrayBuffer(x, &all, ab); if (t && p) F[t] = std::vector<unsigned char>(p + off, p + off + len); JS_FreeValue(x, ab); if (t) JS_FreeCString(x, t); return JS_UNDEFINED; }
void cv_open(JSContext *c) { JSValue g = JS_GetGlobalObject(c); JS_SetPropertyStr(c, g, "cv", JS_NewCFunction(c, cv, "cv", 14)); JS_SetPropertyStr(c, g, "cvfont", JS_NewCFunction(c, font, "cvfont", 2)); JS_FreeValue(c, g); }
long cv_pixels(int id, unsigned char *out, long max) { auto i = K.find(id); if (i == K.end()) return 0; long n = (long)i->second.w * i->second.h * 4; if (!out) return n; if (n <= max) i->second.c->get_image_data(out, i->second.w, i->second.h, i->second.w * 4, 0, 0); return n; }
void cv_close(void) { for (auto &k : K) delete k.second.c; K.clear(); F.clear(); }
