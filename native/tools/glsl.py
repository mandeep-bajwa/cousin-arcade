#!/usr/bin/env python3
"""smoothstep with its limits the wrong way round is undefined on some computers: turn those round."""
import re, sys, glob
def fix(s):
    out = ''; i = 0; n = 0
    while True:
        j = s.find('smoothstep(', i)
        if j < 0: return out + s[i:], n
        k = j + 11; d = 1; parts = ['']
        while d:
            c = s[k]; k += 1
            if c == '(': d += 1
            if c == ')': d -= 1
            if d == 0: break
            if c == ',' and d == 1: parts.append('')
            else: parts[-1] += c
        try: a, b = float(parts[0]), float(parts[1]); rev = a > b
        except ValueError: rev = False
        inner, m = fix(parts[2]) if len(parts) > 2 else ('', 0); n += m
        if rev: out += s[i:j] + '(1.0 - smoothstep(%s, %s,%s))' % (parts[1].strip(), parts[0].strip(), inner); n += 1
        else: out += s[i:j] + 'smoothstep(' + ','.join(parts[:2] + [inner]) + ')'
        i = k
for f in glob.glob('/home/claude/godot/code/*/*.gd') + glob.glob('/home/claude/godot/core/*.gd'):
    s = open(f).read(); t, n = fix(s)
    if n: open(f, 'w').write(t); print(f, n)
