class_name Gif
## Reads an animated GIF: [pictures, seconds for each]
static func read(b: PackedByteArray) -> Array:
	var out := []; var W := b.decode_u16(6); var H := b.decode_u16(8); if W * H > 700000 or W * H == 0: return [[], .1]
	var p := 13; var G := PackedInt32Array(); if b[10] & 128: var n := 2 << (b[10] & 7); G = pal(b, p, n); p += n * 3
	var cv := PackedInt32Array(); cv.resize(W * H); var tr := -1; var delay := 0; var total := 0; var disp := 0
	while p < b.size() and out.size() < 90:
		var k := b[p]; p += 1
		if k == 0x21:
			if b[p] == 0xF9: var f := b[p + 2]; tr = b[p + 5] if f & 1 else -1; delay = b.decode_u16(p + 3); disp = f >> 2 & 7
			p += 1; while b[p]: p += b[p] + 1
			p += 1
		elif k == 0x2C:
			var x0 := b.decode_u16(p); var y0 := b.decode_u16(p + 2); var w := b.decode_u16(p + 4); var h := b.decode_u16(p + 6); var f := b[p + 8]; p += 9; var C := G; if f & 128: var n := 2 << (f & 7); C = pal(b, p, n); p += n * 3
			var mn := b[p]; p += 1; var D := PackedByteArray(); while b[p]: D.append_array(b.slice(p + 1, p + 1 + b[p])); p += b[p] + 1
			p += 1; var ix := lzw(D, mn, w * h); var old := cv.duplicate() if disp == 3 else cv; var i := 0; var rows := []
			if f & 64: for q: Array in [[0, 8], [4, 8], [2, 4], [1, 2]]: for y in range(q[0], h, q[1]): rows.append(y)
			else: rows = range(h)
			for y: int in rows:
				var o := (y0 + y) * W + x0
				for x in w: if i < ix.size() and ix[i] != tr and x0 + x < W and y0 + y < H: cv[o + x] = C[ix[i]]
					i += 1
			out.append(Image.create_from_data(W, H, false, Image.FORMAT_RGBA8, cv.to_byte_array())); total += delay if delay > 1 else 10
			if disp == 2: for y in h: for x in w: if x0 + x < W and y0 + y < H: cv[(y0 + y) * W + x0 + x] = 0
			elif disp == 3: cv = old
			tr = -1; disp = 0
		else: break
	return [out, float(total) / maxi(1, out.size()) / 100.0]
static func pal(b: PackedByteArray, p: int, n: int) -> PackedInt32Array: var r := PackedInt32Array(); r.resize(256); for i in n: r[i] = b[p + i * 3] | b[p + i * 3 + 1] << 8 | b[p + i * 3 + 2] << 16 | 255 << 24
	return r
static func lzw(D: PackedByteArray, mn: int, N: int) -> PackedByteArray:
	var out := PackedByteArray(); out.resize(N); var o := 0; var pre := PackedInt32Array(); pre.resize(4097); var suf := PackedByteArray(); suf.resize(4097); var st := PackedByteArray(); st.resize(4097); var clr := 1 << mn; var nx := clr + 2; var sz := mn + 1; var old := -1; var first := 0; var acc := 0; var nb := 0; for i in clr: suf[i] = i
	for c in D:
		acc |= c << nb; nb += 8
		while nb >= sz:
			var code := acc & ((1 << sz) - 1); acc >>= sz; nb -= sz
			if code == clr: nx = clr + 2; sz = mn + 1; old = -1; continue
			if code == clr + 1: return out
			var cur := code; var n := 0; if old < 0: first = code; out[mini(o, N - 1)] = code; o += 1; old = code; continue
			if code >= nx: st[n] = first; n += 1; cur = old
			while cur >= clr and n < 4096: st[n] = suf[cur]; n += 1; cur = pre[cur]
			first = suf[cur]; st[n] = first; n += 1; if nx < 4096: pre[nx] = old; suf[nx] = first; nx += 1; if nx == 1 << sz and sz < 12: sz += 1
			old = code; while n > 0 and o < N: n -= 1; out[o] = st[n]; o += 1
			if o >= N: return out
	return out
