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
static GDExtensionObjectPtr make(void *u, GDExtensionBool post) { VM *v = calloc(1, sizeof(VM)); v->rt = JS_NewRuntime(); JS_SetMaxStackSize(v->rt, 4 << 20); JS_SetGCThreshold(v->rt, 24 << 20); v->cx = JS_NewContext(v->rt); JS_SetHostPromiseRejectionTracker(v->rt, lost, NULL); JS_SetContextOpaque(v->cx, v); for (int i = 0; i < PL; i++) v->P[i] = calloc(PN[i], sizeof(Puff)); v->seed = 77; JSValue g = JS_GetGlobalObject(v->cx); JS_SetPropertyStr(v->cx, g, "puff", JS_NewCFunction(v->cx, js_puff, "puff", 16)); JS_FreeValue(v->cx, g); GDExtensionObjectPtr o = mk(&par); setin(o, &cls, v); return o; }
static void drop(void *u, GDExtensionClassInstancePtr p) { VM *v = p; JS_FreeContext(v->cx); JS_FreeRuntime(v->rt); for (int i = 0; i < PL; i++) free(v->P[i]); free(v); }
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
	size_t n, off = 0, len = 0, bpe = 0, all = 0; char *f = text(a, &n); if (f[0] == '@') { int l = f[1] - '0'; float dt = (float)atof(f + 2); free(f); if (l < 0 || l >= PL) return; int64_t m = PN[l] * 20, r; GDExtensionConstTypePtr q[1] = { &m }; fres(out, q, &r, 1); float *o = fidx(out, 0); memset(o, 0, m * 4); puffs(v, l, dt, o); return; } JSValue g = JS_GetGlobalObject(v->cx), t = JS_GetPropertyStr(v->cx, g, f); free(f); JSValue ab = JS_GetTypedArrayBuffer(v->cx, t, &off, &len, &bpe);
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
