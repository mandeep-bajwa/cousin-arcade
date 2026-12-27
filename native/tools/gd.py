# Unfolds the compact way these scripts are written into the plain form Godot wants: gd.py in.gd out.gd
import sys,re
OP='([{'; CL=')]}'
def skip(t,i):
    "i stands on a quote: returns the place after the string"
    q=t[i]
    if t[i:i+3]==q*3: return t.index(q*3,i+3)+3
    i+=1
    while t[i]!=q: i+=2 if t[i]=='\\' else 1
    return i+1
def lines(src):
    out=[]; i=0; n=len(src); cur=''; d=0
    while i<n:
        c=src[i]
        if c in '"\'': j=skip(src,i); cur+=src[i:j]; i=j; continue
        if c=='#':
            while i<n and src[i]!='\n': i+=1
            continue
        if c in OP: d+=1
        if c in CL: d-=1
        if c=='\n' and d==0:
            if cur.strip(): out.append(cur.rstrip())
            cur=''; i+=1; continue
        cur+=c; i+=1
    if cur.strip(): out.append(cur.rstrip())
    return [(len(l)-len(l.lstrip('\t')),l.strip()) for l in out]
KW=re.compile(r'(if|elif|else|for|while|match|func|static func|class)\b(?!_)')
def colon(t,i,isfor=False):
    d=0
    while i<len(t):
        c=t[i]
        if c in '"\'': i=skip(t,i); continue
        if c in OP: d+=1
        elif c in CL:
            d-=1
            if d<0: return -1
        elif isfor and d==0 and t[i:i+4]==' in ': isfor=False
        elif c==':' and d==0 and not isfor and t[i+1:i+2]!='=': return i
        i+=1
    return -1
def endst(t,i):
    "end of a simple statement: ; or line end or the bracket that closes a lambda"
    d=0
    while i<len(t):
        c=t[i]
        if c in '"\'': i=skip(t,i); continue
        if c in OP: d+=1
        elif c in CL: d-=1
        elif d==0 and c in ';\n': return i
        i+=1
    return i
class C:
    def __init__(s,h): s.h=h; s.b=[]
def isif(s): return isinstance(s,C) and re.match(r'(if|elif)\b',s.h)
def put(L,s):
    "else goes with the nearest if above it, everything else is simply added"
    if isinstance(s,C) and re.match(r'(else|elif)\b',s.h):
        best=None; q=L
        while q:
            if isif(q[-1]): best=q
            q=q[-1].b if isinstance(q[-1],C) else None
        (best if best is not None else L).append(s)
    else: L.append(s)
def inline(t,pat=False):
    L=[]; i=0; n=len(t)
    while i<n:
        while i<n and t[i] in ' \t;\n': i+=1
        if i>=n: break
        m=KW.match(t,i); k=-1
        if pat: k=colon(t,i); pat=False
        elif m: k=colon(t,i,m.group(1)=='for')
        else:
            e=endst(t,i); f=lam0(t,i,e)
            if f>=0: k=colon(t,f+4)
        if k>=0:
            c=C(t[i:k].strip()); rest=t[k+1:]; nl=split0(rest); c.b=inline(nl[0]); orp=[]
            while c.b and isinstance(c.b[-1],C) and re.match(r'(else|elif)\b',c.b[-1].h) and not (len(c.b)>1 and isif(c.b[-2])): orp.insert(0,c.b.pop())
            put(L,c)
            for o in orp: put(L,o)
            for r in nl[1:]:
                for s in inline(r): (put(L,s) if re.match(r'(else|elif)\b',getattr(s,'h','')) else first(L).b.append(s))
            return L
        e=endst(t,i); L.append(t[i:e].strip()); i=e+1
    return L
def first(L): return [s for s in L if isinstance(s,C)][-1]
def split0(t):
    r=[]; i=0; a=0; d=0
    while i<len(t):
        c=t[i]
        if c in '"\'': i=skip(t,i); continue
        if c in OP: d+=1
        elif c in CL: d-=1
        elif c=='\n' and d==0: r.append(t[a:i]); a=i+1
        i+=1
    return r+[t[a:]]
def lam0(t,i,e):
    d=0
    while i<e:
        c=t[i]
        if c in '"\'': i=skip(t,i); continue
        if c in OP: d+=1
        elif c in CL: d-=1
        elif d==0 and t[i:i+4]=='func' and t[i+4:i+5] in '( ' and not (t[i-1:i].isalnum() or t[i-1:i]=='_'): return i
        i+=1
    return -1
def exp(t,ind):
    "unfold lambdas between brackets"
    out=''; i=0; d=0
    while i<len(t):
        c=t[i]
        if c in '"\'': j=skip(t,i); out+=t[i:j]; i=j; continue
        if c in OP: d+=1
        elif c in CL: d-=1
        elif t[i:i+5]=='func(' and not (t[i-1:i].isalnum() or t[i-1:i]=='_'):
            k=colon(t,i+4); j=k+1; q=0
            if k<0: out+='func'; i+=4; continue
            while j<len(t):
                c=t[j]
                if c in '"\'': j=skip(t,j); continue
                if c in OP: q+=1
                elif c in CL:
                    if q==0: break
                    q-=1
                elif c==',' and q==0: break
                j+=1
            b=inline(t[k+1:j]); out+=t[i:k+1]
            if len(b)==1 and isinstance(b[0],str):
                x=exp(b[0],ind+1); out+='\n'+'\t'*(ind+1)+x+'\n'+'\t'*ind if '\n' in x else ' '+x
            else: out+='\n'+show(b,ind+1)+'\n'+'\t'*ind
            i=j; continue
        out+=c; i+=1
    return out
def show(L,ind):
    r=[]
    for s in L:
        if isinstance(s,str): r.append('\t'*ind+exp(s,ind))
        else: r.append('\t'*ind+exp(s.h,ind)+':'); r.append(show(s.b,ind+1) if s.b else '\t'*(ind+1)+'pass')
    return '\n'.join(r)
def tree(ls,i,ind,pat=False):
    L=[]
    while i<len(ls) and ls[i][0]>=ind:
        t=ls[i][1]; q=inline(t,pat); i+=1
        if i<len(ls) and ls[i][0]>ind:
            # the innermost open head takes the lines below when nothing followed it, otherwise the first head of the line does
            z=q; last=None
            while z and isinstance(z[-1],C): last=z[-1]; z=last.b
            kids,i=tree(ls,i,ls[i][0],bool(last and not last.b and re.match(r'match\b',last.h)))
            if last is not None and not last.b: last.b=kids
            else:
                h=first(q)
                for s in kids:
                    if isinstance(s,C) and re.match(r'(else|elif)\b',s.h): put(q,s)
                    else: h.b.append(s)
        for s in q: put1(L,s)
    return L,i
def put1(L,s):
    if isinstance(s,C) and re.match(r'(else|elif)\b',s.h) and not (L and isif(L[-1])): put(L,s)
    else: L.append(s)
def conv(src): return show(tree(lines(src),0,0)[0],0)+'\n'
if __name__=='__main__':
    for a,b in zip(sys.argv[1::2],sys.argv[2::2]): open(b,'w').write(conv(open(a).read()))
