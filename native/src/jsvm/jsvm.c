// A small JavaScript engine for Godot, so that the games' own rules run unchanged.
//   run(code) evaluates and gives the result as text; call(name, json) calls a global function with a JSON list of
//   arguments and gives JSON back; floats(name) copies a global Float32Array. Errors come back as text starting with "!".
#include <stdlib.h>
#include <string.h>
#include "quickjs.h"
#include "gdextension_interface.h"
#ifdef _WIN32
#define EXPORT __declspec(dllexport)
#else
#define EXPORT __attribute__((visibility("default")))
#endif
static GDExtensionClassLibraryPtr lib; static uint64_t cls, par, m_run, m_call, m_floats, empty_s, a1, a2;
static GDExtensionInterfaceStringNewWithUtf8CharsAndLen snew; static GDExtensionInterfaceStringToUtf8Chars sget; static GDExtensionInterfaceStringNameNewWithLatin1Chars nnew;
static GDExtensionInterfaceClassdbConstructObject2 mk; static GDExtensionInterfaceObjectSetInstance setin; static GDExtensionInterfacePackedFloat32ArrayOperatorIndex fidx;
static GDExtensionVariantFromTypeConstructorFunc v_s, v_f; static GDExtensionTypeFromVariantConstructorFunc s_v; static GDExtensionPtrDestructor sdel, fdel; static GDExtensionPtrConstructor fnew; static GDExtensionPtrBuiltInMethod fres;
// sparks and smoke: the game adds one with puff(layer, x, y, z, vx, vy, vz, r, r2, R, G, B, life, alpha, gravity, drag); floats("@layer dt") moves them and gives a MultiMesh buffer
#include <math.h>
void cv_open(JSContext *c); long cv_pixels(int id, unsigned char *out, long max); void cv_close(void);
typedef struct { float x, y, z, vx, vy, vz, r, r2, R, G, B, life, a, g, drag, t, q, w; } Puff; enum { PL = 3 }; static const int PN[PL] = { 1000, 1200, 600 };
typedef struct { JSRuntime *rt; JSContext *cx; Puff *P[PL]; int n[PL]; unsigned seed; } VM;
static float rnd(VM *v) { v->seed = v->seed * 1664525u + 1013904223u; return (v->seed >> 8) / 16777216.f; }
static JSValue js_puff(JSContext *c, JSValueConst self, int n, JSValueConst *a) {
	VM *v = JS_GetContextOpaque(c); int l = 0; JS_ToInt32(c, &l, a[0]); if (n < 16 || l < 0 || l >= PL) return JS_UNDEFINED; Puff p; memset(&p, 0, sizeof p); float *f = &p.x; for (int i = 0; i < 15; i++) { double d = 0; JS_ToFloat64(c, &d, a[i + 1]); f[i] = (float)d; }
	if (v->n[l] >= PN[l]) { int i = (int)(rnd(v) * PN[l]); v->P[l][i] = v->P[l][--v->n[l]]; } p.q = rnd(v) * 6.3f; p.w = (rnd(v) - .5f) * 2; v->P[l][v->n[l]++] = p; return JS_UNDEFINED;
}
static void lost(JSContext *c, JSValueConst p, JSValueConst why, bool handled, void *u) { if (handled) return; JSValue g = JS_GetGlobalObject(c), f = JS_GetPropertyStr(c, g, "onreject"); if (JS_IsFunction(c, f)) { JSValue r = JS_Call(c, f, g, 1, &why); if (JS_IsException(r)) JS_FreeValue(c, JS_GetException(c)); else JS_FreeValue(c, r); } JS_FreeValue(c, f); JS_FreeValue(c, g); }
static int puffs(VM *v, int l, float dt, float *o) {
	Puff *P = v->P[l]; int k = 0; for (int i = 0; i < v->n[l]; i++) { Puff p = P[i]; p.t += dt; if (p.t >= p.life || !(p.life > 0)) continue; float d = expf(-p.drag * dt), f = p.t / p.life; p.vx *= d; p.vz *= d; p.vy = p.vy * d - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; float s = p.r + (p.r2 - p.r) * sqrtf(f), e = f * 12 + .3f; float *q = o + k * 20; float A = p.q + p.w * p.t;
		q[0] = s; q[3] = p.x; q[5] = s; q[7] = p.y; q[10] = s; q[11] = p.z; q[12] = p.R; q[13] = p.G; q[14] = p.B; q[15] = p.a * (1 - f) * (e < 1 ? e : 1); q[16] = cosf(A); q[17] = sinf(A); q[18] = f; q[19] = p.q; P[k++] = p; } v->n[l] = k; return k;
}

// ----- simple shapes, many of them: bnew(id, cap, live) then for every step bbegin(id), bput(...) or bcyl(...); floats("~id k") gives the MultiMesh buffer, k of the way from the step before to this one -----
typedef struct { int cap, n, on, live; float *M, *O; } Bat; enum { BN = 24 }; static Bat bats[BN]; static float bfr[12]; static int bf; // 20 numbers each: 12 place, 4 colour, 4 own
static double num(JSContext *c, JSValueConst v) { double d = 0; if (JS_VALUE_GET_TAG(v) == JS_TAG_INT) return JS_VALUE_GET_INT(v); JS_ToFloat64(c, &d, v); return d; }
static JSValue js_bnew(JSContext *c, JSValueConst self, int n, JSValueConst *a) { int i = num(c, a[0]), k = num(c, a[1]); if (n < 3 || i < 0 || i >= BN || k < 1 || k > 200000) return JS_UNDEFINED; Bat *b = bats + i; free(b->M); free(b->O); b->cap = k; b->n = b->on = 0; b->live = num(c, a[2]) != 0; b->M = calloc(k, 80); b->O = b->live ? calloc(k, 80) : NULL; return JS_UNDEFINED; }
static JSValue js_bbegin(JSContext *c, JSValueConst self, int n, JSValueConst *a) { int i = num(c, a[0]); if (i < 0 || i >= BN) return JS_UNDEFINED; Bat *b = bats + i; if (b->live) { float *t = b->M; b->M = b->O; b->O = t; b->on = b->n; } b->n = 0; return JS_UNDEFINED; }
static JSValue js_bframe(JSContext *c, JSValueConst self, int n, JSValueConst *a) { bf = 0; if (n < 1 || !JS_IsObject(a[0])) return JS_UNDEFINED; static const int ix[12] = { 0, 4, 8, 12, 1, 5, 9, 13, 2, 6, 10, 14 }; for (int i = 0; i < 12; i++) { JSValue v = JS_GetPropertyUint32(c, a[0], ix[i]); bfr[i] = num(c, v); JS_FreeValue(c, v); } bf = 1; return JS_UNDEFINED; }
static JSValue bset(JSContext *c, Bat *b, const float *q, unsigned col, float w, float g, float mt) { // q: columns x, y, z, then the place
	if (b->n >= b->cap) return JS_UNDEFINED; float *o = b->M + 20 * b->n++; const float *e = bfr;
	if (bf) for (int r = 0; r < 3; r++) for (int k = 0; k < 4; k++) o[r * 4 + k] = e[r * 4] * q[k * 3] + e[r * 4 + 1] * q[k * 3 + 1] + e[r * 4 + 2] * q[k * 3 + 2] + (k == 3 ? e[r * 4 + 3] : 0);
	else for (int r = 0; r < 3; r++) for (int k = 0; k < 4; k++) o[r * 4 + k] = q[k * 3 + r];
	{ float e0 = o[5] * o[10] - o[6] * o[9], e1 = o[4] * o[10] - o[6] * o[8], e2 = o[4] * o[9] - o[5] * o[8]; if (o[0] * e0 - o[1] * e1 + o[2] * e2 < 0) { o[0] = -o[0]; o[4] = -o[4]; o[8] = -o[8]; } } /* never inside out */
	for (int k = 0; k < 3; k++) { float v = (col >> (16 - 8 * k) & 255) / 255.f; o[12 + k] = (v + (1 - v) * w); } o[15] = 1; o[16] = mt; o[17] = g; o[18] = w; o[19] = 0; return JS_UNDEFINED;
}
// bput(id, flash, glow, material, 3 columns, place, colour)
static JSValue js_bput(JSContext *c, JSValueConst self, int n, JSValueConst *a) { if (n < 17) return JS_UNDEFINED; int i = num(c, a[0]); if (i < 0 || i >= BN) return JS_UNDEFINED; float q[12]; for (int k = 0; k < 12; k++) q[k] = num(c, a[4 + k]); return bset(c, bats + i, q, (unsigned)num(c, a[16]), num(c, a[1]), num(c, a[2]), num(c, a[3])); }
// bcyl(id, flash, glow, material, from, to, r, r2, colour)
static JSValue js_bcyl(JSContext *c, JSValueConst self, int n, JSValueConst *a) {
	if (n < 13) return JS_UNDEFINED; int i = num(c, a[0]); if (i < 0 || i >= BN) return JS_UNDEFINED; double p[8]; for (int k = 0; k < 8; k++) p[k] = num(c, a[4 + k]); double dx = p[3] - p[0], dy = p[4] - p[1], dz = p[5] - p[2], l = sqrt(dx * dx + dy * dy + dz * dz); if (!(l > 1e-9)) l = 1e-5; double ux = dx / l, uy = dy / l, uz = dz / l, px, py, pz, r = p[6], r2 = p[7];
	if (fabs(uy) < .99) { double h = sqrt(ux * ux + uz * uz); if (h < 1e-9) h = 1; px = uz / h; py = 0; pz = -ux / h; } else { px = 1 - ux * ux; py = -uy * ux; pz = -uz * ux; double h = sqrt(px * px + py * py + pz * pz); px /= h; py /= h; pz /= h; }
	double qx = py * uz - pz * uy, qy = pz * ux - px * uz, qz = px * uy - py * ux; float q[12] = { px * r, py * r, pz * r, dx, dy, dz, qx * r2, qy * r2, qz * r2, (p[0] + p[3]) / 2, (p[1] + p[4]) / 2, (p[2] + p[5]) / 2 }; return bset(c, bats + i, q, (unsigned)num(c, a[12]), num(c, a[1]), num(c, a[2]), num(c, a[3]));
}
// bell(id, flash, glow, material, middle, 3 sizes, turn, colour)
static JSValue js_bell(JSContext *c, JSValueConst self, int n, JSValueConst *a) { if (n < 12) return JS_UNDEFINED; int i = num(c, a[0]); if (i < 0 || i >= BN) return JS_UNDEFINED; double w = num(c, a[10]), S = w ? sin(w) : 0, C = w ? cos(w) : 1, x = num(c, a[7]), y = num(c, a[8]), z = num(c, a[9]); float q[12] = { C * x, 0, -S * x, 0, y, 0, S * z, 0, C * z, num(c, a[4]), num(c, a[5]), num(c, a[6]) }; return bset(c, bats + i, q, (unsigned)num(c, a[11]), num(c, a[1]), num(c, a[2]), num(c, a[3])); }
static long bmix(int id, float k, float *out) { Bat *b = bats + id; if (!out) return b->n * 20L; for (int i = 0; i < b->n; i++) { float *m = b->M + i * 20, *p = b->O ? b->O + i * 20 : m, *o = out + i * 20, j = k; if (i >= b->on || !b->live) j = 1; else { float x = m[3] - p[3], y = m[7] - p[7], z = m[11] - p[11]; if (x * x + y * y + z * z > 7 || fabsf(m[12] - p[12]) + fabsf(m[13] - p[13]) + fabsf(m[14] - p[14]) > .5f) j = 1; } for (int q = 0; q < 12; q++) o[q] = p[q] + (m[q] - p[q]) * j; memcpy(o + 12, m + 12, 32); } return b->n * 20L; }
static JSValue js_bcount(JSContext *c, JSValueConst self, int n, JSValueConst *a) { int i = num(c, a[0]); return JS_NewInt32(c, i < 0 || i >= BN ? 0 : bats[i].n); }
// bytes to text and back, for what goes over the network
static const char B64[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
static JSValue js_b64(JSContext *c, JSValueConst self, int n, JSValueConst *a) { size_t off = 0, len = 0, bpe, all; uint8_t *p = JS_GetArrayBuffer(c, &all, a[0]); if (p) len = all; else { JS_FreeValue(c, JS_GetException(c)); JSValue ab = JS_GetTypedArrayBuffer(c, a[0], &off, &len, &bpe); if (JS_IsException(ab)) return ab; p = JS_GetArrayBuffer(c, &all, ab); JS_FreeValue(c, ab); if (!p) return JS_EXCEPTION; p += off; } char *o = malloc((len + 2) / 3 * 4 + 1), *q = o; for (size_t i = 0; i < len; i += 3) { unsigned v = p[i] << 16 | (i + 1 < len ? p[i + 1] << 8 : 0) | (i + 2 < len ? p[i + 2] : 0); *q++ = B64[v >> 18]; *q++ = B64[v >> 12 & 63]; *q++ = i + 1 < len ? B64[v >> 6 & 63] : '='; *q++ = i + 2 < len ? B64[v & 63] : '='; } JSValue r = JS_NewStringLen(c, o, q - o); free(o); return r; }
static JSValue js_unb64(JSContext *c, JSValueConst self, int n, JSValueConst *a) { size_t len; const char *s = JS_ToCStringLen(c, &len, a[0]); if (!s) return JS_EXCEPTION; static signed char T[256]; if (!T['B']) { memset(T, -1, 256); for (int i = 0; i < 64; i++) T[(int)B64[i]] = i; } uint8_t *o = malloc(len + 3); size_t k = 0; unsigned v = 0; int b = 0; for (size_t i = 0; i < len; i++) { int d = T[(unsigned char)s[i]]; if (d < 0) continue; v = v << 6 | d; b += 6; if (b >= 8) { b -= 8; o[k++] = v >> b; } } JS_FreeCString(c, s); JSValue r = JS_NewArrayBufferCopy(c, o, k); free(o); return r; }
#include <time.h>
#include "rub.c"
static JSValue js_clock9(JSContext *c, JSValueConst self, int n, JSValueConst *a) { struct timespec t; timespec_get(&t, TIME_UTC); return JS_NewFloat64(c, t.tv_sec % 100000 * 1e3 + t.tv_nsec / 1e6); }
static void natives(JSContext *c) { JSValue g = JS_GetGlobalObject(c);
#define N(f, k) JS_SetPropertyStr(c, g, #f, JS_NewCFunction(c, js_##f, #f, k))
	N(bnew, 3); N(bbegin, 1); N(bframe, 1); N(bput, 17); N(bcyl, 13); N(bcount, 1); N(bell, 12); N(b64, 1); N(clock9, 0); N(rverlet, 4); N(rshove, 3); N(rset, 7); N(rget, 2); N(rpull, 3); N(rtie, 4); N(rdraw, 13); N(rpairs, 2); N(rflow, 6); N(unb64, 1); JS_FreeValue(c, g); }
static GDExtensionObjectPtr make(void *u, GDExtensionBool post) { VM *v = calloc(1, sizeof(VM)); v->rt = JS_NewRuntime(); JS_SetMaxStackSize(v->rt, 4 << 20); JS_SetGCThreshold(v->rt, 24 << 20); v->cx = JS_NewContext(v->rt); JS_SetHostPromiseRejectionTracker(v->rt, lost, NULL); JS_SetContextOpaque(v->cx, v); for (int i = 0; i < PL; i++) v->P[i] = calloc(PN[i], sizeof(Puff)); v->seed = 77; JSValue g = JS_GetGlobalObject(v->cx); cv_open(v->cx); natives(v->cx); JS_SetPropertyStr(v->cx, g, "puff", JS_NewCFunction(v->cx, js_puff, "puff", 16)); JS_FreeValue(v->cx, g); GDExtensionObjectPtr o = mk(&par); setin(o, &cls, v); return o; }
static void drop(void *u, GDExtensionClassInstancePtr p) { VM *v = p; JS_FreeContext(v->cx); JS_FreeRuntime(v->rt); for (int i = 0; i < PL; i++) free(v->P[i]); cv_close(); free(v); }
static char *text(const void *s, size_t *n) { GDExtensionInt k = sget(s, NULL, 0); char *b = malloc(k + 1); sget(s, b, k); b[k] = 0; *n = k; return b; }
static void fail(VM *v, void *out) {
	JSValue e = JS_GetException(v->cx); const char *m = JS_ToCString(v->cx, e); JSValue st = JS_GetPropertyStr(v->cx, e, "stack"); const char *t = JS_IsUndefined(st) ? NULL : JS_ToCString(v->cx, st);
	size_t a = m ? strlen(m) : 0, b = t ? strlen(t) : 0; char *q = malloc(a + b + 3); q[0] = '!'; memcpy(q + 1, m ? m : "", a); q[a + 1] = '\n'; memcpy(q + a + 2, t ? t : "", b); snew(out, q, a + b + 2); free(q); if (m) JS_FreeCString(v->cx, m); if (t) JS_FreeCString(v->cx, t); JS_FreeValue(v->cx, st); JS_FreeValue(v->cx, e);
}
static void give(VM *v, JSValue r, int json, void *out) {
	if (JS_IsException(r)) { fail(v, out); return; } JSContext *c; while (JS_ExecutePendingJob(v->rt, &c) > 0) { }
	JSValue s = json ? JS_JSONStringify(v->cx, r, JS_UNDEFINED, JS_UNDEFINED) : JS_DupValue(v->cx, r); size_t n = 0; const char *t = JS_IsException(s) || (json && JS_IsUndefined(s)) ? NULL : JS_ToCStringLen(v->cx, &n, s);
	if (t) { snew(out, t, n); JS_FreeCString(v->cx, t); } else snew(out, "", 0); JS_FreeValue(v->cx, s); JS_FreeValue(v->cx, r);
}
static void do_run(VM *v, const void *a, void *out) { JS_UpdateStackTop(v->rt); size_t n; char *c = text(a, &n); JSValue r = JS_Eval(v->cx, c, n, "game", JS_EVAL_TYPE_GLOBAL); free(c); give(v, r, 0, out); }
static void do_call(VM *v, const void *a, const void *b, void *out) {
	JS_UpdateStackTop(v->rt); size_t n, k; char *f = text(a, &n), *j = text(b, &k); JSValue g = JS_GetGlobalObject(v->cx), fn = JS_GetPropertyStr(v->cx, g, f), l = JS_ParseJSON(v->cx, k ? j : "[]", k ? k : 2, "args"), r; free(f); free(j);
	if (JS_IsException(l)) r = JS_EXCEPTION; else { JSValue ln = JS_GetPropertyStr(v->cx, l, "length"); int32_t m = 0; JS_ToInt32(v->cx, &m, ln); JS_FreeValue(v->cx, ln); if (m > 16) m = 16; JSValue q[16]; for (int i = 0; i < m; i++) q[i] = JS_GetPropertyUint32(v->cx, l, i); r = JS_Call(v->cx, fn, g, m, q); for (int i = 0; i < m; i++) JS_FreeValue(v->cx, q[i]); }
	JS_FreeValue(v->cx, l); JS_FreeValue(v->cx, fn); JS_FreeValue(v->cx, g); give(v, r, 1, out);
}
// out is a packed array that already exists
static void do_floats(VM *v, const void *a, void *out) {
	size_t n, off = 0, len = 0, bpe = 0, all = 0; char *f = text(a, &n); if (f[0] == '#') { int id = atoi(f + 1); free(f); int64_t m = cv_pixels(id, NULL, 0) / 4, r; if (!m) return; GDExtensionConstTypePtr q[1] = { &m }; fres(out, q, &r, 1); cv_pixels(id, (unsigned char *)fidx(out, 0), m * 4); return; } if (f[0] == '~') { int id = atoi(f + 1); char *sp = strchr(f, ' '); float k = sp ? (float)atof(sp + 1) : 1; free(f); if (id < 0 || id >= BN || !bats[id].M) return; int64_t m = bmix(id, k, NULL), r; if (!m) return; GDExtensionConstTypePtr q[1] = { &m }; fres(out, q, &r, 1); bmix(id, k, fidx(out, 0)); return; } if (f[0] == '@') { int l = f[1] - '0'; float dt = (float)atof(f + 2); free(f); if (l < 0 || l >= PL) return; int64_t m = PN[l] * 20, r; GDExtensionConstTypePtr q[1] = { &m }; fres(out, q, &r, 1); float *o = fidx(out, 0); memset(o, 0, m * 4); puffs(v, l, dt, o); return; } JSValue g = JS_GetGlobalObject(v->cx), t = JS_GetPropertyStr(v->cx, g, f); free(f); JSValue ab = JS_GetTypedArrayBuffer(v->cx, t, &off, &len, &bpe);
	if (JS_IsException(ab)) { JS_FreeValue(v->cx, JS_GetException(v->cx)); } else { uint8_t *p = JS_GetArrayBuffer(v->cx, &all, ab); if (p && bpe == 4 && len) { int64_t m = len / 4, r; GDExtensionConstTypePtr q[1] = { &m }; fres(out, q, &r, 1); memcpy(fidx(out, 0), p + off, len); } }
	JS_FreeValue(v->cx, ab); JS_FreeValue(v->cx, t); JS_FreeValue(v->cx, g);
}
#define KIND ((int)(size_t)u)
static void vcall(void *u, GDExtensionClassInstancePtr p, const GDExtensionConstVariantPtr *a, GDExtensionInt n, GDExtensionVariantPtr r, GDExtensionCallError *e) {
	int want = KIND == 1 ? 2 : 1; if (n != want) { e->error = n < want ? GDEXTENSION_CALL_ERROR_TOO_FEW_ARGUMENTS : GDEXTENSION_CALL_ERROR_TOO_MANY_ARGUMENTS; e->expected = want; return; }
	uint64_t x = 0, y = 0, o[2] = { 0, 0 }; s_v(&x, (void *)a[0]); if (want == 2) s_v(&y, (void *)a[1]);
	if (KIND == 2) { fnew(o, NULL); do_floats(p, &x, o); v_f(r, o); fdel(o); } else { KIND ? do_call(p, &x, &y, o) : do_run(p, &x, o); v_s(r, o); sdel(o); } sdel(&x); if (want == 2) sdel(&y); e->error = GDEXTENSION_CALL_OK;
}
static void pcall(void *u, GDExtensionClassInstancePtr p, const GDExtensionConstTypePtr *a, GDExtensionTypePtr r) { if (KIND == 2) do_floats(p, a[0], r); else { sdel(r); KIND ? do_call(p, a[0], a[1], r) : do_run(p, a[0], r); } }
static GDExtensionInterfaceGetProcAddress G;
static void up(void *u, GDExtensionInitializationLevel l) {
	if (l != GDEXTENSION_INITIALIZATION_SCENE) return; nnew(&cls, "JSVM", 0); nnew(&par, "Node", 0); nnew(&m_run, "run", 0); nnew(&m_call, "call_js", 0); nnew(&m_floats, "floats", 0); nnew(&a1, "a", 0); nnew(&a2, "b", 0); snew(&empty_s, "", 0); static uint64_t none; nnew(&none, "", 0);
	GDExtensionClassCreationInfo4 I = { 0 }; I.is_exposed = 1; I.create_instance_func = make; I.free_instance_func = drop; ((GDExtensionInterfaceClassdbRegisterExtensionClass4)G("classdb_register_extension_class4"))(lib, &cls, &par, &I);
	GDExtensionInterfaceClassdbRegisterExtensionClassMethod reg = (GDExtensionInterfaceClassdbRegisterExtensionClassMethod)G("classdb_register_extension_class_method"); uint64_t *names[3] = { &m_run, &m_call, &m_floats };
	for (int i = 0; i < 3; i++) { GDExtensionPropertyInfo A[2], R; memset(A, 0, sizeof A); memset(&R, 0, sizeof R); for (int k = 0; k < 2; k++) { A[k].type = GDEXTENSION_VARIANT_TYPE_STRING; A[k].name = k ? &a2 : &a1; A[k].class_name = &none; A[k].hint_string = &empty_s; A[k].usage = 6; } R = A[0]; if (i == 2) R.type = GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY; GDExtensionClassMethodArgumentMetadata M[2] = { 0, 0 };
		GDExtensionClassMethodInfo m; memset(&m, 0, sizeof m); m.name = names[i]; m.method_userdata = (void *)(size_t)i; m.call_func = vcall; m.ptrcall_func = pcall; m.method_flags = GDEXTENSION_METHOD_FLAGS_DEFAULT; m.has_return_value = 1; m.return_value_info = &R; m.argument_count = i == 1 ? 2 : 1; m.arguments_info = A; m.arguments_metadata = M; reg(lib, &cls, &m); }
}
static void down(void *u, GDExtensionInitializationLevel l) { if (l == GDEXTENSION_INITIALIZATION_SCENE) ((GDExtensionInterfaceClassdbUnregisterExtensionClass)G("classdb_unregister_extension_class"))(lib, &cls); }
EXPORT GDExtensionBool jsvm_init(GDExtensionInterfaceGetProcAddress g, GDExtensionClassLibraryPtr l, GDExtensionInitialization *r) {
	G = g; lib = l; snew = (void *)g("string_new_with_utf8_chars_and_len"); sget = (void *)g("string_to_utf8_chars"); nnew = (void *)g("string_name_new_with_latin1_chars"); mk = (void *)g("classdb_construct_object2"); setin = (void *)g("object_set_instance"); fidx = (void *)g("packed_float32_array_operator_index");
	GDExtensionInterfaceGetVariantFromTypeConstructor vf = (void *)g("get_variant_from_type_constructor"); v_s = vf(GDEXTENSION_VARIANT_TYPE_STRING); v_f = vf(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY); s_v = ((GDExtensionInterfaceGetVariantToTypeConstructor)g("get_variant_to_type_constructor"))(GDEXTENSION_VARIANT_TYPE_STRING);
	GDExtensionInterfaceVariantGetPtrDestructor pd = (void *)g("variant_get_ptr_destructor"); sdel = pd(GDEXTENSION_VARIANT_TYPE_STRING); fdel = pd(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY); fnew = ((GDExtensionInterfaceVariantGetPtrConstructor)g("variant_get_ptr_constructor"))(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY, 0);
	uint64_t n; nnew(&n, "resize", 0); fres = ((GDExtensionInterfaceVariantGetPtrBuiltinMethod)g("variant_get_ptr_builtin_method"))(GDEXTENSION_VARIANT_TYPE_PACKED_FLOAT32_ARRAY, &n, 848867239); r->minimum_initialization_level = GDEXTENSION_INITIALIZATION_SCENE; r->initialize = up; r->deinitialize = down; return 1;
}
