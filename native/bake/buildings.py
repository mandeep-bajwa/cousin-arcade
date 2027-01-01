# The buildings and guns of Cinderwake's Compact, built from rounded pieces. x right, y up, z to the front, one unit a metre.
# Each corner: place, normal, colour (a=1: times the army's colour), what it is made of (rough, metal, light, grain) and how much sky it sees.
import bpy, bmesh, math, json, random, sys, numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
T='T'; D='D'; CR=(1,.89,.68); ST=(.26,.29,.38); INK=(.045,.03,.07); CON=(.60,.55,.48); WD=(.62,.34,.15); WL=(.80,.52,.26); YL=(1,.55,.035); GL=(.10,.36,.46); LIT=(1,.72,.28); RD=(.75,.05,.03); BR=(.42,.15,.08); MT=(.55,.57,.62); RUB=(.055,.05,.06)
rot=lambda ax,a: Matrix.Rotation(a,4,ax); tr=lambda x,y,z: Matrix.Translation((x,y,z))
class Model:
    def __init__(s): s.L=[]; s.M=Matrix.Identity(4); s.go={}
    def put(s,bm,col,rough=.55,metal=0.,lit=0.,grain=0.,smooth=.62):
        bmesh.ops.transform(bm,matrix=s.M,verts=bm.verts); 
        if s.M.to_3x3().determinant()<0: bmesh.ops.reverse_faces(bm,faces=bm.faces)
        for _ in range(4):
            E=[e for e in bm.edges if e.calc_length()>SUB]
            if not E: break
            bmesh.ops.subdivide_edges(bm,edges=E,cuts=1,use_grid_fill=True)
        bm.normal_update(); bm.verts.index_update(); ar={f:f.calc_area() for f in bm.faces}; P=[];N=[];F=[]; key={}
        for f in bm.faces:
            r=[]
            for l in f.loops:
                n=Vector((0,0,0))
                for g in l.vert.link_faces:
                    if g.normal.dot(f.normal)>smooth: n+=g.normal*ar[g]
                n=(n if n.length>1e-9 else f.normal).normalized(); k=(l.vert.index,round(n.x,2),round(n.y,2),round(n.z,2))
                if k not in key: key[k]=len(P); P.append(l.vert.co[:]); N.append(n[:])
                r.append(key[k])
            for i in range(1,len(r)-1): F.append((r[0],r[i],r[i+1]))
        c=(1,1,1,1) if col==T else (.5,.46,.5,1) if col==D else (*col,0); s.L.append((P,N,F,c,(rough,metal,lit,grain))); bm.free()
    # x,y,z: middle of the bottom face
    def box(s,x,y,z,w,h,d,col,r=.07,yaw=0,tilt=0,roll=0,taper=1,**k):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); 
        if taper!=1:
            for v in bm.verts:
                if v.co.y>0: v.co.x*=taper; v.co.z*=taper
        bmesh.ops.transform(bm,matrix=Matrix.Diagonal((w,h,d,1)),verts=bm.verts); r=min(r,.3*min(w,h,d))
        if r>.004: bmesh.ops.bevel(bm,geom=list(bm.edges),offset=r,segments=2,profile=.5,affect='EDGES')
        bmesh.ops.transform(bm,matrix=tr(x,y+h/2,z)@rot('Y',yaw)@rot('X',tilt)@rot('Z',roll),verts=bm.verts); s.put(bm,col,**k)
    # a turned shape: list of (radius, height), from a to b or standing at x,y,z
    def turn(s,x,y,z,prof,col,n=24,M=None,smooth=.5,flute=0,**k):
        bm=bmesh.new(); R=[]
        for r,h in prof:
            if r<1e-4: R.append([bm.verts.new((0,h,0))]); continue
            R.append([bm.verts.new((math.cos(a)*r*(1+flute*abs(math.cos(a*flN/2))),h,-math.sin(a)*r*(1+flute*abs(math.cos(a*flN/2))))) for flN in [12] for a in [i/n*math.tau for i in range(n)]])
        for A,B in zip(R,R[1:]):
            for i in range(n):
                j=(i+1)%n; q=[A[i%len(A)],A[j%len(A)],B[j%len(B)],B[i%len(B)]]; u=[]
                for v in q:
                    if v not in u: u.append(v)
                if len(u)>2: bm.faces.new(u)
        for q,up in((R[0],0),(R[-1],1)):
            if len(q)>2: bm.faces.new(q if up else q[::-1])
        bmesh.ops.transform(bm,matrix=tr(x,y,z)@(M or Matrix.Identity(4)),verts=bm.verts); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); s.put(bm,col,smooth=smooth,**k)
    def post(s,x,y,z,r,h,col,r2=None,b=.05,n=20,**k): r2=r if r2 is None else r2; b=min(b,r*.4,h*.3); s.turn(x,y,z,[(r-b,0),(r,b),(r2,h-b),(r2-b,h)],col,n=n,**k)
    def rod(s,a,b,r,col,r2=None,e=.03,n=14,**k):
        a=Vector(a);b=Vector(b);d=b-a;h=d.length; q=Vector((0,1,0)).rotation_difference(d.normalized()).to_matrix().to_4x4(); r2=r if r2 is None else r2; e=min(e,r*.4,h*.3); s.turn(*a,[(r-e,0),(r,e),(r2,h-e),(max(.001,r2-e),h)],col,n=n,M=q,**k)
    def ball(s,x,y,z,r,col,sy=1,sz=1,n=18,lo=-1.,**k):
        m=n//2; P=[(math.cos(t)*r,math.sin(t)*r*sy) for t in [math.asin(max(-1,lo))+(math.pi/2-math.asin(max(-1,lo)))*i/m for i in range(m+1)]]; P[-1]=(0,P[-1][1])
        if lo<=-1: P[0]=(0,P[0][1])
        s.turn(x,y,z,P,col,n=n,M=Matrix.Diagonal((1,1,sz,1)),smooth=.2,**k)
    def ring(s,x,y,z,R,r,col,M=None,n=24,m=8,**k):
        bm=bmesh.new(); V=[[bm.verts.new(((R+math.cos(b)*r)*math.cos(a),math.sin(b)*r,-(R+math.cos(b)*r)*math.sin(a))) for b in [j/m*math.tau for j in range(m)]] for a in [i/n*math.tau for i in range(n)]]
        for i in range(n):
            for j in range(m): bm.faces.new((V[i][j],V[(i+1)%n][j],V[(i+1)%n][(j+1)%m],V[i][(j+1)%m]))
        bmesh.ops.transform(bm,matrix=tr(x,y,z)@(M or Matrix.Identity(4)),verts=bm.verts); s.put(bm,col,smooth=.3,**k)
    def pipe(s,pts,r,col,**k):
        pts=[Vector(p) for p in pts]
        for a,b in zip(pts,pts[1:]): s.rod(a,b,r,col,e=.001,**k)
        k.pop('n',0)
        for p in pts[1:-1]: s.ball(*p,r*1.12,col,n=12,**k)
    def plate(s,outline,z0,z1,col,M=None,**k): # a flat shape in x,y pulled along z
        bm=bmesh.new(); A=[bm.verts.new((x,y,z1)) for x,y in outline]; B=[bm.verts.new((x,y,z0)) for x,y in outline]; bm.faces.new(A); bm.faces.new(B[::-1]); n=len(A)
        for i in range(n): bm.faces.new((A[i],B[i],B[(i+1)%n],A[(i+1)%n]))
        if M: bmesh.ops.transform(bm,matrix=M,verts=bm.verts)
        s.put(bm,col,**k)
    # wavy sheet over a list of (y,z) points, waves run along them; x from a to b
    def sheet(s,a,b,path,col,wave=.045,step=.2,**k):
        n=max(4,int((b-a)/step*4)); bm=bmesh.new(); V=[]
        for q,(y,z) in enumerate(path):
            p0=Vector(path[max(0,q-1)]);p1=Vector(path[min(len(path)-1,q+1)]); d=(p1-p0).normalized(); nn=Vector((-d.y,d.x)); nn=-nn if nn.x<0 and False else nn
            V.append([bm.verts.new((a+(b-a)*i/n,y+nn.x*math.sin(i/2*math.pi)*wave,z+nn.y*math.sin(i/2*math.pi)*wave)) for i in range(n+1)])
        for A,B in zip(V,V[1:]):
            for i in range(n): bm.faces.new((A[i],A[i+1],B[i+1],B[i]))
        bm.normal_update(); g=bmesh.ops.solidify(bm,geom=list(bm.faces),thickness=.07); s.put(bm,col,smooth=.2,**k)
    def window(s,x,y,z,w,h,col=CR,lit=.9,side=0,bars=1):
        M=s.M; s.M=M@tr(x,y,z)@rot('Y',side); s.box(0,0,0,w,h,.10,LIT,r=.01,lit=lit,rough=.25); 
        for g in(-1,1): s.box(g*(w/2+.02),-.05,.03,.12,h+.1,.16,col,r=.03)
        s.box(0,h,.03,w+.22,.13,.18,col,r=.03); s.box(0,-.12,.07,w+.3,.12,.28,col,r=.03)
        for i in range(bars): s.box((i+1)/(bars+1)*w-w/2,0,.05,.06,h,.07,col,r=.01)
        s.box(0,h*.5,.05,w,.06,.07,col,r=.01); s.M=M
    def rivets(s,pts,r=.055,col=MT):
        for p in pts: s.ball(*p,r,col,n=6,metal=.6,rough=.4)
    def crate(s,x,y,z,w,yaw=0,h=None):
        M=s.M; h=h or w; s.M=M@tr(x,y,z)@rot('Y',yaw); s.box(0,0,0,w*.94,h*.94,w*.94,WD,r=.02,grain=1,rough=.8)
        for a in(-1,1):
            for b in(-1,1): s.box(a*w*.46,0,b*w*.46,w*.13,h,w*.13,WL,r=.015,grain=1,rough=.8)
            for y2 in(0,h*.88): s.box(a*w*.47,y2,0,w*.09,h*.12,w*.9,WL,r=.01,grain=1,rough=.8); s.box(0,y2,a*w*.47,w*.9,h*.12,w*.09,WL,r=.01,grain=1,rough=.8)
        s.M=M
    def drum(s,x,y,z,col,r=.34,h=.9):
        s.post(x,y,z,r,h,col,b=.03,metal=.3,rough=.4)
        for q in(.02,.33,.66,.95): s.ring(x,y+h*q,z,r,.03,col,n=18,m=6,metal=.3,rough=.4)
    def tyre(s,x,y,z,R,r,M=None,hub=YL):
        M=M or Matrix.Identity(4); s.ring(x,y,z,R-r,r,RUB,M=M,n=26,m=10,rough=.85); old=s.M; s.M=old@tr(x,y,z)@M; s.turn(0,0,0,[(0,-r*.55),(R-r*1.5,-r*.55),(R-r*1.3,-r*.3),(R-r*1.3,r*.3),(R-r*1.5,r*.55),(0,r*.55)],hub,n=18,metal=.3,rough=.35)
        for i in range(22): a=i/22*math.tau; s.box(math.cos(a)*(R-.0),-r*.4,math.sin(a)*(R-.0),.07,r*.8,.07,RUB,r=.0,yaw=-a,rough=.9)
        for g in(-1,1): s.ball(0,g*r*.55,0,(R-r)*.3,MT,n=10,metal=.7,rough=.3,sy=.5)
        s.M=old
    def steps(s,x,y,z,w,n=3,h=.3,d=.3):
        for i in range(n): s.box(x,y,z+(n-i)*d/2,w,h/n*(n-i) if False else h*(i+1)/n,d*(n-i),CON,r=.02,grain=2,rough=.9)
    def base(s,w,d,h=.3): 
        s.box(0,0,0,w,h*.62,d,CON,r=.06,grain=2,rough=.9); s.box(0,h*.55,0,w*.95,h*.45,d*.95,(.68,.63,.55),r=.04,grain=2,rough=.9)
        for i in range(int(w/1.1)):
            for g in(-1,1): s.box((i+.5)/int(w/1.1)*w*.96-w*.48,.02,g*(d/2-.02),.06,h*.5,.06,(.38,.34,.3),r=.01)
    def light(s,x,y,z,r=.1,col=(1,.18,.08),on=2.5): s.post(x,y,z,r*1.15,r*.7,INK,b=.01,n=10); s.ball(x,y+r*.7,z,r,col,n=10,lit=on,lo=0.)
    def done(s,name,rays=40):
        P=[];N=[];F=[];C=[];Q=[]; TAN=[]
        for p,n,f,c,q in s.L:
            TAN+=[s.go.get(id(p),(0,0))]*len(p); o=len(P); P+=p; N+=n; F+=[tuple(a+o for a in t) for t in f]; C+=[c]*len(p); Q+=[q]*len(p)
        tree=BVHTree.FromPolygons(P,F); random.seed(3); dirs=[]
        for i in range(rays): y=(i+.5)/rays; a=i*2.399963; r=math.sqrt(1-y*y); dirs.append(Vector((r*math.cos(a),y,r*math.sin(a))))
        ao=[]; 
        for p,n in zip(P,N):
            n=Vector(n); q=Vector((0,1,0)).rotation_difference(n); hit=w=back=0
            for d in dirs:
                v=q@d; c=d.y+.15; w+=c; _,hn,_,h=tree.ray_cast(Vector(p)+n*.03,v,AOD)
                if h is not None and hn.dot(v)>0: back+=1
                if h is not None: hit+=c*(1-h/AOD)**.7
                elif p[1]>-9 and v.y<-.05 and p[1]/-v.y<1.6 and ground: hit+=c*(1-p[1]/-v.y/1.6)*.7
            ao.append(-1 if back>rays*.3 else round(1-hit/w,3))
        for _ in range(6): # corners that sit inside another piece take over from their neighbours
            su={}
            for a,b,c in F:
                for i,j in((a,b),(b,c),(c,a),(b,a),(c,b),(a,c)):
                    if ao[i]<0 and ao[j]>=0: q=su.setdefault(i,[0,0]); q[0]+=ao[j]; q[1]+=1
            for i,(a,b) in su.items(): ao[i]=round(a/b,3)
        ao=[.72 if a<0 else a for a in ao]
        OUT[name]=dict(go=[a for t in TAN for a in t] if TAN else [],v=[round(a,4) for p in P for a in p],n=[round(a,3) for p in N for a in p],c=[round(a,3) for c in C for a in c],q=[a for i,c in enumerate(Q) for a in(*[round(x,3) for x in c[:3]],round(c[3],2))],ao=ao,ix=[a for t in F for a in(t[0],t[2],t[1])]); print(name,len(P),len(F)); s.L=[]
OUT={}; ground=True; SUB=3.2; AOD=4.5
def arc(x0,y0,R,a0,a1,n): return [(x0+R*math.cos(a0+(a1-a0)*i/n),y0+R*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
F=rot('X',math.pi/2); W=(.66,.60,.52); W2=(.42,.38,.34); GUN=(.12,.12,.14); SCR=(.35,.85,.95); YEL=(.95,.50,.05); SAND=(.50,.40,.26); RED=(1,.10,.05)
def prof(m,pts,w0,col,w1=None,b=.05,x=0,**k): # a side outline (z,y), w0 wide below and w1 above
    w1=w0 if w1 is None else w1; bm=bmesh.new(); ys=[p[1] for p in pts]; lo,hi=min(ys),max(ys); wd=lambda y:(w0+(w1-w0)*(y-lo)/max(1e-6,hi-lo))/2
    A=[bm.verts.new((x+wd(y),y,z)) for z,y in pts]; B=[bm.verts.new((x-wd(y),y,z)) for z,y in pts]; bm.faces.new(A); bm.faces.new(B[::-1]); n=len(A)
    for i in range(n): bm.faces.new((A[i],B[i],B[(i+1)%n],A[(i+1)%n]))
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if b: bmesh.ops.bevel(bm,geom=list(bm.edges),offset=b,segments=2,profile=.5,affect='EDGES')
    k.setdefault('grain',3); m.put(bm,col,**k)
def gunb(m,x,y,z,L,r,brake=1,col=GUN): m.turn(x,y,z,[(r*1.5,0),(r*1.55,L*.04),(r*1.25,L*.16),(r,L*.2),(r*.9,L*.78)],col,n=18,M=F,metal=.5,rough=.4); m.turn(x,y,z+L*.34,[(r*1.05,0),(r*1.4,.03),(r*1.4,L*.13),(r*1.05,L*.15)],col,n=18,M=F,metal=.5,rough=.4); (brake and m.turn(x,y,z+L*.78,[(r*.95,0),(r*1.55,.04),(r*1.55,L*.07),(r*1.1,L*.09),(r*1.1,L*.12),(r*1.55,L*.14),(r*1.55,L*.21),(r*1.2,L*.22),(r*.8,L*.22),(r*.75,L*.1)],GUN,n=18,M=F,metal=.5,rough=.4)) or (not brake and m.turn(x,y,z+L*.78,[(r*.9,0),(r*.85,L*.22),(r*.55,L*.22),(r*.5,L*.1)],GUN,n=14,M=F,metal=.5))

PI=math.pi; CO=(.50,.46,.42); CO2=(.36,.33,.31); ROOF=(.20,.19,.20); STEEL=(.58,.57,.58); DGL=(.10,.22,.28)
def at(m,x,y,z,a=0): m.M=m.M@tr(x,y,z)@rot('Y',a)
def pad(m,w,d):
    m.box(0,-.25,0,w,.55,d,CO,r=.12,grain=2,rough=.9); nx=max(2,round(w/4)); nz=max(2,round(d/4)); [[m.box((i+.5)/nx*(w-1.3)-(w-1.3)/2,.25,(j+.5)/nz*(d-1.3)-(d-1.3)/2,(w-1.3)/nx-.12,.1,(d-1.3)/nz-.12,CO if (i+j)%2 else (.46,.42,.39),r=.03,grain=2,rough=.9) for i in range(nx)] for j in range(nz)]
    for g in(-1,1):
        n=int((w-1)/.9); [m.box(-w/2+.5+(i+.5)*(w-1)/n,.29,g*(d/2-.33),(w-1)/n*.96,.05,.28,YEL if i%2 else GUN,r=0) for i in range(n)]; n=int((d-1)/.9); [m.box(g*(w/2-.33),.29,-d/2+.5+(i+.5)*(d-1)/n,.28,.05,(d-1)/n*.96,YEL if i%2 else GUN,r=0) for i in range(n)]
    for a in(-1,1):
        for b in(-1,1): m.post(a*(w/2-.33),.3,b*(d/2-.33),.17,.55,GUN,n=10); m.ball(a*(w/2-.33),.9,b*(d/2-.33),.15,LIT,n=8,lit=2.2)
def block(m,x,y,z,w,h,d,col=W,taper=.94,r=.16,trim=T,base=1): # walls with corner posts, a plinth, and a roof with a raised edge
    m.box(x,y,z,w,h,d,col,r=r,taper=taper,grain=3)
    if base: m.box(x,y,z,w+.35,.7,d+.35,W2,r=.1,grain=3)
    for a in(-1,1):
        for b in(-1,1): m.rod((x+a*(w/2-.12),y+.2,z+b*(d/2-.12)),(x+a*(w/2*taper-.1),y+h-.1,z+b*(d/2*taper-.1)),.26,W2,n=8,grain=3)
    w2,d2=w*taper,d*taper; m.box(x,y+h-.1,z,w2-.3,.16,d2-.3,ROOF,r=0,rough=.95,grain=2)
    for g in(-1,1): m.box(x+g*(w2/2-.16),y+h-.25,z,.42,.72,d2+.14,trim,r=.08,grain=3); m.box(x,y+h-.25,z+g*(d2/2-.16),w2+.14,.72,.42,trim,r=.08,grain=3)
def win(m,x,y,z,w,h,a=0,col=LIT,lit=1.15,bars=1):
    M=m.M; at(m,x,y,z,a); m.box(0,-.1,0,w+.3,h+.28,.16,W2,r=.04,grain=3); m.box(0,0,.06,w,h,.07,col,r=0,lit=lit,rough=.2); [m.box((i+1)/(bars+1)*w-w/2,0,.10,.09,h,.07,GUN,r=0) for i in range(bars)]; m.box(0,h+.10,.14,w+.5,.10,.35,W2,r=.02); m.M=M
def vent(m,x,y,z,s=1,a=0):
    M=m.M; at(m,x,y,z,a); m.M=m.M@Matrix.Scale(s,4); m.box(0,0,0,1.6,.9,1.6,STEEL,r=.08,metal=.3,grain=3); m.ring(0,.93,0,.58,.07,GUN,n=20,m=6); m.turn(0,.86,0,[(.55,0),(.55,.05)],GUN,n=18); [m.box(0,.93,0,1.05,.05,.13,STEEL,r=0,yaw=i*PI/3) for i in range(3)]; [m.box(.81,.15+i*.16,0,.05,.08,1.2,GUN,r=0) for i in range(4)]; m.M=M
def rail9(m,pts,y,h=.8): # a guard rail
    for (x0,z0),(x1,z1) in zip(pts,pts[1:]):
        L=math.hypot(x1-x0,z1-z0); n=max(1,round(L/1.3)); [m.rod((x0+(x1-x0)*i/n,y,z0+(z1-z0)*i/n),(x0+(x1-x0)*i/n,y+h,z0+(z1-z0)*i/n),.05,YEL,n=5,e=.001) for i in range(n+1)]; [m.rod((x0,y+k,z0),(x1,y+k,z1),.045,YEL,n=5,e=.001) for k in(h*.5,h)]
def mast(m,x,y,z,h,col=STEEL):
    for a in range(3): q=a*2.094; m.rod((x+.35*math.cos(q),y,z+.35*math.sin(q)),(x+.08*math.cos(q),y+h,z+.08*math.sin(q)),.045,col,n=5,metal=.4,e=.001)
    n=int(h/.8); [m.ring(x,y+(i+.5)*h/n,z,.33-.25*(i+.5)/n,.03,col,n=6,m=4,metal=.4) for i in range(n)]; m.ball(x,y+h+.1,z,.15,RED,n=8,lit=2.4)
def bolts9(m,x,y,z,R,n,r=.09): [m.ball(x+R*math.cos(i/n*math.tau),y,z+R*math.sin(i/n*math.tau),r,MT,n=6,metal=.6) for i in range(n)]
def tank9(m,x,z,r,h,y=.35):
    m.turn(x,y,z,[(r+.18,0),(r+.18,.35),(r,.42),(r,h),(r*.92,h+r*.22),(r*.6,h+r*.42),(0,h+r*.5)],STEEL,n=30,smooth=.35,metal=.45,rough=.35,grain=3); [m.turn(x,y+h*q,z,[(r,0),(r+.07,.04),(r+.07,.34),(r,.38)],T,n=30,grain=3) for q in(.3,.66)]; m.ring(x,y+h+.02,z,r*.97,.07,MT,n=30,m=6,metal=.6)
    a=Vector((x+(r+.16),y,z+r*.3)); [m.rod((a.x,y+.1,a.z+g*.2),(a.x,y+h+.5,a.z+g*.2),.04,YEL,n=5) for g in(-1,1)]; [m.rod((a.x,y+.4+i*.45,a.z-.2),(a.x,y+.4+i*.45,a.z+.2),.03,YEL,n=5,e=.001) for i in range(int(h/.45))]; m.post(x,y+h+r*.45,z,.28,.35,GUN,n=12)
def door(m,x,y,z,w,h,a=0,col=(1,.82,.5)):
    M=m.M; at(m,x,y,z,a); m.box(0,0,0,w+.7,h+.45,.5,W2,r=.1,grain=3); m.box(0,0,.2,w,h,.12,GUN,r=.03); [m.box(g*w*.25,.08,.27,w*.44,h*.92,.08,STEEL,r=.03,metal=.4) for g in(-1,1)]; [m.box(g*w*.25,h*.52,.32,w*.28,h*.26,.03,col,r=0,lit=1.5) for g in(-1,1)]; m.box(0,h+.3,.45,w+1.1,.18,1.3,T,r=.05,grain=3); m.box(0,-.02,.95,w+.6,.14,1.4,CO2,r=.03,grain=2); m.ball(0,h+.22,.7,.13,LIT,n=8,lit=2.5); m.M=M
def crates(m,x,y,z,seed=1):
    random.seed(seed); [m.box(x+random.uniform(-.3,.3)+(i%2)*1.05,y+(i//3)*.85,z+((i//2)%2)*1.1,.9,.8,.9,random.choice([SAND,(.25,.27,.17),T]),r=.05,yaw=random.uniform(-.2,.2),grain=3) for i in range(5)]
def start(): global m; m=Model()
# ---- headquarters
start(); pad(m,22,20); block(m,0,.3,0,16.6,4.6,12.8,taper=.92); block(m,-1,4.9,0,10.8,3.6,8.8,taper=.9,base=0); block(m,-2.5,8.5,0,6.4,2.9,5.8,taper=.94,base=0,trim=W2)
m.box(-2.5,11.45,0,6.6,.35,6.0,T,r=.12,grain=3); m.box(-2.5,9.5,0,6.55,1.0,5.95,SCR,r=.04,lit=.9,rough=.12); [m.box(-2.5+g*3.05,9.4,h*2.75,.35,1.2,.35,W2,r=.04) for g in(-1,1) for h in(-1,1)]; [[m.box(-2.5+k*1.3,9.45,h*2.99,.14,1.1,.1,W2,r=.01) for k in(-1.5,-.5,.5,1.5)] for h in(-1,1)]; [m.box(.79,9.45,k*1.1,.1,1.1,.14,W2,r=.01) for k in(-2,-1,0,1,2)]
for s in(-1,1): # corner towers
    block(m,6.5,.3,s*5.7,3.6,6.4,3.6,taper=.9); m.box(6.5,6.55,s*5.7,2.6,.9,2.6,SCR,r=.05,lit=.8,rough=.15); m.box(6.5,7.4,s*5.7,3.3,.3,3.3,T,r=.1,grain=3); mast(m,6.5,7.7,s*5.7,2.3); win(m,8.25,2.4,s*5.7,1.3,1.2,PI/2,SCR); win(m,6.5,2.4,s*7.45,1.3,1.2,0 if s>0 else PI,SCR)
    [win(m,-6.4+i*2.1,2.1,s*6.28,1.25,.95,0 if s>0 else PI) for i in range(5)]; [win(m,-4.4+i*2.1,6.3,s*4.22,1.3,.95,0 if s>0 else PI,SCR) for i in range(4)]; mast(m,-7.0,4.95,s*4.9,6.3); vent(m,5.9,4.95,s*2.6,.9); vent(m,2.6,8.5,s*2.7,.7)
    [m.box(-8.35,.6,s*(1.4+i*1.9),.5,3.4,.5,W2,r=.08,grain=3) for i in range(3)]
door(m,8.3,.3,0,3.2,2.6,PI/2); m.box(8.0,3.75,0,.5,1.5,4.6,T,r=.1,grain=3); m.turn(8.3,4.5,0,[(.62,0),(.62,.12)],W,n=5,M=rot('Z',-PI/2)@rot('Y',.3),lit=.4); rail9(m,[(7.2,-3.6),(7.2,3.6)],4.95); rail9(m,[(3.4,-3.2),(3.4,3.2)],8.55); m.post(-2.5,11.7,0,.55,1.5,W2,n=18,grain=3); m.post(-2.5,13.0,0,.75,.2,GUN,n=18); m.pipe([(-7.6,4.9,2),(-7.6,5.6,2),(-7.6,5.6,-2),(-7.6,4.9,-2)],.22,YEL); [m.box(10.1,.3,g*3.2,.5,.9,2.4,CO,r=.15,grain=2) for g in(-1,1)]; m.done('hq_b')
# ---- power plant
start(); pad(m,17,15)
for z in(-3.4,3.6):
    m.turn(-4,.3,z,[(3.1,0),(3.1,.35),(2.85,.5),(2.45,1.8),(2.08,4.0),(1.95,5.6),(2.0,7.0),(2.22,8.2),(2.12,8.3),(1.9,7.0),(1.8,5.6),(1.9,4.2)],(.70,.66,.60),n=36,smooth=.3,grain=2,rough=.85); [m.turn(-4,y,z,[(r0,0),(r0+.1,.05),(r1+.1,.75),(r1,.8)],T,n=36,grain=3) for y,r0,r1 in((6.5,1.95,2.06),)]; [m.ring(-4,y,z,r0,.07,CO2,n=36,m=6) for y,r0 in((2.1,2.47),(3.3,2.2),(4.5,2.03),(8.45,2.16))]; [m.rod((-4+3.0*math.cos(a),.35,z+3.0*math.sin(a)),(-4+2.55*math.cos(a+.22),1.75,z+2.55*math.sin(a+.22)),.13,CO2,n=6) for a in [i/14*math.tau for i in range(14)]]; m.turn(-4,6.6,z,[(1.8,0),(0,.05)],(.9,.95,1),n=24,lit=.25)
block(m,3.6,.3,0,6.8,4.3,10.8,taper=.93); 
for i in range(4): z=-3.9+i*2.6; m.turn(1.0,5.1,z,[(.6,0),(.85,.25),(.85,4.9),(.6,5.15)],STEEL,n=20,M=rot('Z',-PI/2),metal=.5,rough=.35,grain=3); [m.turn(1.0+k,5.1,z,[(.86,0),(.95,.05),(.95,.3),(.86,.35)],T,n=20,M=rot('Z',-PI/2)) for k in(.9,3.9)]; m.turn(1.0,5.1,z,[(.5,-.06),(.5,.02)],LIT,n=16,M=rot('Z',-PI/2),lit=1.6); m.box(3.6,4.5,z,3.6,.35,1.2,GUN,r=.04)
[win(m,6.98,1.9,-4+i*2,1.2,1.3,PI/2) for i in range(5)]; [win(m,1.8+i*1.9,2.0,g*5.38,1.1,1.0,0 if g>0 else PI) for i in range(3) for g in(-1,1)]
for z in(-3.4,3.6): m.pipe([(-1.5,1.3,z),(-.3,1.3,z),(-.3,3.0,z),(.5,3.0,z)],.36,YEL,n=14); [m.ring(x,1.3,z,.38,.08,GUN,M=rot('Z',PI/2),n=16,m=6) for x in(-1.35,-.55)]
for z in(-2.0,.1,2.2): m.box(-.7,.35,z*.55,.9,.8,.9,W2,r=.07,grain=3); m.post(-.7,1.15,z*.55,.2,1.0,(.42,.20,.12),n=12); [m.ring(-.7,1.3+i*.22,z*.55,.2,.07,(.55,.28,.18),n=14,m=6) for i in range(4)]; m.ball(-.7,2.35,z*.55,.24,SCR,n=12,lit=2.2)
crates(m,6.0,.35,-6.4,3) if 0 else None; m.done('power_b')
# ---- refinery
start(); pad(m,21,16); block(m,-4.6,.3,-1.4,8.8,4.8,8.8,taper=.92); tank9(m,4.2,-4.4,1.7,6.0); tank9(m,7.9,-4.4,1.6,4.8)
m.turn(-7.4,.3,-4.6,[(1.0,0),(1.0,1.0),(.72,1.3),(.55,9.6),(.68,9.8),(.68,10.3),(.5,10.35),(.45,9.5)],STEEL,n=22,metal=.3,grain=3); [m.turn(-7.4,y,-4.6,[(.6,0),(.68,.03),(.68,.75),(.6,.8)],c,n=22) for y,c in((7.4,T),(8.5,W),(9.1,T))]; m.ball(-7.4,10.75,-4.6,.1,RED,n=8,lit=2.5)
m.pipe([(-.6,3.6,-4.4),(1.2,3.6,-4.4),(1.2,5.0,-4.4),(2.6,5.0,-4.4)],.34,YEL,n=14); m.pipe([(-.6,1.6,-3.3),(1.6,1.6,-3.3),(1.6,1.2,-2.2),(7.9,1.2,-2.2),(7.9,1.2,-2.9)],.26,YEL,n=12); m.pipe([(5.8,6.0,-4.4),(6.9,6.0,-4.4),(6.9,4.6,-4.4)],.2,MT,metal=.6); [m.box(x,.35,-2.2,.3,.75,.5,GUN,r=.03) for x in(3,5.5)]; [(m.ring(x,1.55,-2.2,.3,.05,RED,n=16,m=6),m.rod((x,1.2,-2.2),(x,1.55,-2.2),.05,GUN,n=6)) for x in(4.2,6.6)]
m.box(5.1,.35,2.4,8.4,.35,5.6,GUN,r=.05,metal=.3); [m.box(5.1,.68,.1+i*.52,8.0,.07,.3,STEEL,r=.01,metal=.5) for i in range(10)]; [(m.box(5.1,.35,2.4+g*3.05,8.6,1.35,.55,W2,r=.1,grain=3),[m.box(1.4+i*.95,1.68,2.4+g*3.05,.8,.08,.5,YEL if i%2 else GUN,r=0) for i in range(9)]) for g in(-1,1)]; [m.light(9.1,1.7,2.4+g*3.05,.2,(1,.55,.08),3.) for g in(-1,1)]
prof(m,[(-2.5,.3),(2.5,.3),(2.5,4.1),(1.6,5.0),(-1.6,5.0),(-2.5,4.1)],3.0,W,2.8,b=.1,x=.9) ; M=m.M; at(m,2.42,0,0,PI/2); m.box(-0,1.6,.1,3.9,1.6,.1,SCR,r=.02,lit=1.0) if 0 else None; m.M=M
[win(m,-7.7+i*2.05,2.5,3.0,1.25,1.05,0) for i in range(4)]; [win(m,-9.0,2.5,-4.3+i*2,1.2,1.0,-PI/2) for i in range(3)]; [(m.turn(x,5.1,.6,[(1.25,0),(1.25,.9),(1.1,1.0),(.95,.98),(.95,.5)],W2,n=26,grain=3),m.turn(x,5.5,.6,[(.95,0),(.95,.05)],GUN,n=22)) for x in(-3,-5.9)]; rail9(m,[(-8.3,-4.9),(-1.2,-4.9)],5.1); crates(m,-3.5,.35,5.6,5); m.done('ref_b')
# ---- barracks: two arched halls and a gatehouse
start(); pad(m,16,14)
for z in(-2.75,2.75):
    n=14; o=[(-6.1,.3)]+[(0,0)]*0; A=[(2.25*math.cos(t),.3+1.5+2.35*math.sin(t)) for t in [i/n*PI for i in range(n+1)]]; pts=[(2.25,.3)]+A+[(-2.25,.3)]; M=m.M; at(m,0,0,z,PI/2); m.plate(pts,-6.1,6.1,W,grain=3,smooth=.55)
    for k in range(7): q=-5.7+k*1.9; [m.rod((a[0]*1.03,a[1]+.02,q),(b[0]*1.03,b[1]+.02,q),.14,T if k%2==0 else W2,e=.001,n=6) for a,b in zip(A,A[1:])]
    m.box(0,.3,0,4.9,.6,12.5,W2,r=.08,grain=3); m.M=M; [win(m,-4.75+i*1.9,1.35,z+(2.22 if z>0 else -2.22),.95,.8,0 if z>0 else PI) for i in range(4)]; vent(m,-3.2,4.0,z,.75); vent(m,.6,4.0,z,.75); win(m,-6.12,1.8,z,1.6,1.2,-PI/2)
block(m,4.7,.3,0,4.2,4.9,3.8,taper=.94); door(m,6.75,.3,0,1.7,2.1,PI/2); m.box(6.72,3.3,0,.2,1.0,2.6,T,r=.05,grain=3); [m.box(6.84,3.55,-.8+i*.8,.06,.5,.5,W,r=.02,lit=.5) for i in range(3)]
m.rod((3.2,5.2,1),(3.2,10.4,1),.08,STEEL,n=8,metal=.5); m.ball(3.2,10.45,1,.14,YEL,metal=.7,n=10); [m.box(3.55+i*.42,9.0+.10*math.sin(i*1.2),1+.14*math.sin(i*1.3),.46,1.15,.06,T,r=0,yaw=.3*math.cos(i*1.3)) for i in range(5)]
random.seed(6); [[m.box(7.05,.35+j*.3,3.0+i*.72+(j%2)*.36,.55,.3,.72,(.52,.42,.27),r=.13,yaw=random.uniform(-.1,.1),rough=.95,grain=2) for i in range(5-j)] for j in range(3)]; [[m.box(7.05,.35+j*.3,-3.0-i*.72-(j%2)*.36,.55,.3,.72,(.52,.42,.27),r=.13,rough=.95,grain=2) for i in range(5-j)] for j in range(3)]; m.done('bar_b')
# ---- vehicle factory
start(); pad(m,25,17); m.box(-2.4,.3,0,16.8,5.4,13.8,W,r=.2,grain=3); m.box(-2.4,.3,0,17.2,1.0,14.2,T,r=.12,grain=3); m.box(-2.4,5.3,0,17.1,.5,14.1,W2,r=.1,grain=3); [[m.box(-10.2+i*3.1,1.2,g*6.98,.5,4.2,.4,W2,r=.08,grain=3) for i in range(6)] for g in(-1,1)]
for i in range(4): x=-10.5+i*4.1; M=m.M; at(m,x,5.7,0,PI/2); m.M=m.M@tr(0,0,0); m.M=M; A=[(x,5.7),(x+3.95,5.7),(x+3.95,8.2)]; m.plate([(a,b) for a,b in A],-6.7,6.7,W if i%2==0 else W2,grain=3,smooth=.9); [m.box(x+3.98,6.05,-5.2+j*2.6,.12,1.75,2.2,DGL,r=.02,lit=1.3,rough=.1) for j in range(5)]; [m.box(x+4.02,5.9,-6.5+j*2.6,.16,2.2,.2,GUN,r=.02) for j in range(6)]; m.box(x+3.95,8.1,0,.35,.25,13.6,T,r=.05)
m.box(6.1,.3,0,.7,4.5,8.3,GUN,r=.06); [m.box(6.5,.4+i*.42,0,.14,.36,7.7,STEEL,r=.06,metal=.45) for i in range(10)]; [m.box(6.6,.45,-3.4+i*.85,.04,.5,.55,YEL if i%2 else GUN,r=0) for i in range(9)]
for g in(-1,1): m.box(6.6,.3,g*4.75,1.6,5.9,1.5,YEL,r=.15,grain=3); [m.box(7.42,.9+i*.9,g*4.75,.05,.45,1.3,GUN,r=0) for i in range(5)]; m.light(6.9,6.2,g*4.75,.26,(1,.5,.06),3.); m.box(9.3,.35,g*3.7,5.0,.35,.35,YEL,r=.05)
m.box(6.75,5.2,0,1.7,1.15,10.9,T,r=.16,grain=3); [m.box(7.63,5.5,-2.0+i*1.0,.05,.55,.65,W,r=.02,lit=.5) for i in range(5)]; [m.box(8+i*1.1,.36,0,.5,.05,5.6,YEL,r=0) for i in range(4)]
for x,h in((-8.7,10.9),(-6.8,10.0)): m.turn(x,5.3,-5.6,[(.85,0),(.8,.6),(.6,.9),(.55,h-5.9),(.7,h-5.7),(.7,h-5.3),(.5,h-5.3),(.48,h-6)],STEEL,n=20,metal=.3,grain=3); m.turn(x,h-1.4,-5.6,[(.57,0),(.64,.03),(.64,.6),(.57,.63)],T,n=20)
[win(m,-9.0+i*3.1,2.6,7.0,2.0,1.3,0,bars=2) for i in range(5)]; [win(m,-9.0+i*3.1,2.6,-7.0,2.0,1.3,PI,bars=2) for i in range(5)]; m.rod((-4,7.0,-7.6),(-4,7.0,7.6),.2,YEL,n=10) if 0 else None; crates(m,9.5,.35,5.6,9); [m.tyre(10.8,.55+.35*i,-6.6,.75,.24,hub=W2) for i in range(3)]; m.done('fac_b')
# ---- airfield
start(); pad(m,16,16); m.turn(1,.3,0,[(6.9,0),(6.9,.35),(6.6,.55),(0,.55)],CO2,n=44,grain=2,rough=.9); m.turn(1,.84,0,[(6.0,0),(6.0,.06),(5.5,.06),(5.5,0)],YEL,n=44); m.turn(1,.84,0,[(3.1,0),(3.1,.05),(2.85,.05),(2.85,0)],W,n=36); [m.box(1,.86,g*1.15,3.2,.06,.6,W,r=0) for g in(-1,1)]; m.box(1,.86,0,.6,.06,1.8,W,r=0)
for i in range(12): a=i/12*math.tau; m.post(1+6.35*math.cos(a),.83,6.35*math.sin(a),.2,.15,GUN,n=10); m.ball(1+6.35*math.cos(a),.98,6.35*math.sin(a),.15,RED if i%2 else SCR,n=8,lit=2.6,lo=0.)
block(m,-6,.3,-5.6,3.3,6.0,3.3,taper=.86,trim=W2); m.turn(-6,6.1,-5.6,[(1.5,0),(2.2,1.5)],SCR,n=8,M=rot('Y',PI/8),smooth=.9,lit=.9,rough=.1); [m.rod((-6+1.52*math.cos(a),6.1,-5.6+1.52*math.sin(a)),(-6+2.22*math.cos(a),7.62,-5.6+2.22*math.sin(a)),.09,W2,n=6) for a in [PI/8+i*PI/4 for i in range(8)]]; m.turn(-6,7.6,-5.6,[(2.35,0),(2.5,.1),(2.5,.4),(2.2,.55),(0,.6)],T,n=8,M=rot('Y',PI/8),smooth=.9,grain=3); mast(m,-6,8.2,-5.6,2.6); m.box(-5.0,8.2,-5.0,.7,.5,.7,STEEL,r=.06,metal=.3); [win(m,-4.5,1.6+i*1.7,-5.6,1.1,.8,PI/2,SCR) for i in range(2)]; rail9(m,[(-4.2,-7.2),(-4.2,-4.0)],6.05,.7) if 0 else None
for z in(2.4,5.3): m.turn(-7.5,1.65,z,[(.5,0),(1.05,.25),(1.15,.5),(1.15,2.9),(1.05,3.15),(.5,3.4)],T,n=24,M=rot('Z',-PI/2),grain=3,rough=.35); [m.turn(-7.5+k,1.65,z,[(1.16,0),(1.23,.03),(1.23,.2),(1.16,.23)],W2,n=24,M=rot('Z',-PI/2)) for k in(.7,2.5)]; [m.box(-7.5+k,.35,z,.35,.8,1.7,GUN,r=.04) for k in(.8,2.6)]; m.post(-5.8,2.7,z,.2,.35,GUN,n=10)
m.pipe([(-4.1,1.6,2.4),(-3.6,1.6,2.4),(-3.6,.6,2.4),(-3.6,.6,5.3),(-3.6,1.6,5.3),(-4.1,1.6,5.3)],.12,YEL,n=8); m.rod((-6.9,.3,-1.6),(-6.9,3.6,-1.6),.06,STEEL,n=6); m.turn(-6.9,3.5,-1.6,[(.34,0),(.2,1.5)],(1,.35,.05),n=12,M=rot('Z',-PI/2+.25)); m.box(-6.6,.35,-1.0,1.6,1.0,1.1,(.9,.45,.05),r=.1,grain=3); m.done('pad_b')
# ---- research lab
start(); pad(m,16,16); block(m,0,.3,0,11.8,3.9,11.8,taper=.92); m.turn(-.6,4.1,0,[(4.9,0),(4.9,.5),(4.6,.65)],T,n=40,grain=3); m.turn(-.6,4.6,0,[(4.5*math.cos(t),4.1*math.sin(t)) for t in [i/10*1.38 for i in range(11)]]+[(.85,4.05)],(.60,.64,.68),n=40,smooth=.3,metal=.35,rough=.22)
for i in range(10):
    a=i/10*math.tau; q=[(4.56*math.cos(t),4.6+4.15*math.sin(t)) for t in [j/8*1.38 for j in range(9)]]; [m.rod((-.6+r0*math.cos(a),y0,r0*math.sin(a)),(-.6+r1*math.cos(a),y1,r1*math.sin(a)),.13,W2 if i%2 else T,e=.001,n=6) for (r0,y0),(r1,y1) in zip(q,q[1:])]; b=a+PI/10; M=m.M; at(m,-.6+4.25*math.cos(b),5.0,4.25*math.sin(b),PI/2-b); m.box(0,0,0,1.5,1.2,.25,SCR,r=.1,tilt=-.28,lit=1.0,rough=.1); m.M=M
m.turn(-.6,8.5,0,[(1.0,0),(1.05,.15),(.8,.3),(.7,.6)],W2,n=20); m.ball(-.6,9.35,0,.75,SCR,n=18,lit=1.9); [m.ring(-.6,9.35,0,1.05,.06,MT,M=rot('X',a),n=26,m=6,metal=.7) for a in(.4,1.4,-.7)]
block(m,5.2,.3,5.2,3.2,5.6,3.2,taper=.94); [win(m,5.95,1.9,-4.3+i*2.1,1.3,1.3,PI/2,SCR) for i in range(4)]; [win(m,-4.6+i*2.1,1.9,5.95,1.3,1.3,0,SCR) for i in range(4)]; [win(m,-5.95,1.9,-3+i*2.1,1.3,1.3,-PI/2,SCR) for i in range(4)]; door(m,6.85,.3,5.2,1.5,2.1,PI/2); vent(m,-4.6,4.1,4.6,.8); vent(m,4.3,4.1,-4.5,.8); [m.turn(-4.9+i*1.0,4.15,-4.9,[(.4,0),(.4,1.4),(.2,1.65),(0,1.7)],SCR if i==1 else STEEL,n=14,lit=.8 if i==1 else 0,metal=.3) for i in range(3)]; m.done('tech_b')
# ---- orbital laser
start(); pad(m,16,16); m.turn(0,.3,0,[(6.7,0),(6.6,.5),(6.2,1.6),(4.9,2.3),(4.7,2.6),(0,2.6)],W,n=8,M=rot('Y',PI/8),smooth=.9,grain=3); m.turn(0,2.7,0,[(5.0,0),(5.1,.1),(5.1,.5),(4.9,.6),(4.2,.6),(4.1,.4),(0,.4)],T,n=32,grain=3); [m.box(5.85*math.cos(a),.9,5.85*math.sin(a),.8,.9,2.2,W2,r=.1,yaw=-a,grain=3) for a in [i*PI/4 for i in range(8)]]; [m.box(6.1*math.cos(a),1.15,6.1*math.sin(a),.5,.4,1.3,SCR,r=.03,yaw=-a,lit=1.6) for a in [i*PI/4 for i in range(8)]]
for i in range(4):
    a=i/4*math.tau+PI/4; C,S=math.cos(a),math.sin(a); P=[(4.3,2.9),(3.5,5.2),(2.4,7.4),(2.0,9.0),(2.3,11.0),(3.2,13.2)]; R=[.75,.68,.58,.5,.38,.14]
    for (p,y),(q,y2),r0,r1 in zip(P,P[1:],R,R[1:]): m.rod((C*p,y,S*p),(C*q,y2,S*q),r0,W if y<8.5 else T,r2=r1,e=.02,n=10,grain=3); m.ball(C*q,y2,S*q,r1*1.15,W2,n=12)
    m.box(C*4.4,2.8,S*4.4,1.9,.9,1.9,W2,r=.15,yaw=-a,grain=3); m.pipe([(C*3.9,3.2,S*3.9),(C*2.9,5.0,S*2.9),(C*1.3,5.2,S*1.3)],.16,YEL,n=8); m.ball(C*3.22,13.3,S*3.22,.22,SCR,n=10,lit=2.5)
m.turn(0,2.9,0,[(1.9,0),(1.9,.6),(1.4,.9),(1.25,6.0),(1.5,6.4),(1.5,6.9),(1.0,7.1)],STEEL,n=26,metal=.45,rough=.3,grain=3); [(m.ring(0,4.2+i*1.35,0,1.55-i*.06,.2,SCR,n=30,m=8,lit=1.8),m.ring(0,4.55+i*1.35,0,1.5-i*.06,.12,GUN,n=26,m=6,metal=.5)) for i in range(4)]; m.ball(0,10.7,0,1.15,(.75,.97,1),n=22,lit=2.4); m.ring(0,10.7,0,1.6,.1,MT,n=30,m=6,metal=.7); [m.rod((2.1*math.cos(a),9.2,2.1*math.sin(a)),(1.55*math.cos(a),10.6,1.55*math.sin(a)),.1,MT,n=6,metal=.6) for a in [PI/4+i*PI/2 for i in range(4)]]; m.done('sup_b')
# ---- repair depot
start(); pad(m,16,16); m.box(1.2,.35,0,9.2,.35,9.2,GUN,r=.06,metal=.3); [m.box(-2.9+i*.68,.66,0,.38,.07,8.6,STEEL,r=.01,metal=.5) for i in range(13)]; [m.box(1.2,.68,g*4.4,9.2,.12,.5,YEL,r=.02) for g in(-1,1)]; [m.box(1.2,.7,g*1.9,8.6,.16,.9,W2,r=.04,grain=3) for g in(-1,1)]
block(m,-5.8,.3,0,3.3,4.0,10.8,taper=.93); [win(m,-4.12,1.5,-3.9+i*2.6,1.7,1.3,PI/2) for i in range(4)]
for g in(-1,1):
    m.post(-4.5,4.2,g*3.5,.75,.6,GUN,n=18,metal=.4); m.rod((-4.5,4.7,g*3.5),(-1.3,7.6,g*3.0),.45,YEL,r2=.36,n=12,grain=3); m.rod((-4.1,4.6,g*3.5),(-2.0,6.3,g*3.1),.14,MT,metal=.8,n=10); m.ball(-1.3,7.6,g*3.0,.55,GUN,n=16,metal=.4); m.rod((-1.3,7.6,g*3.0),(1.5,5.1,g*2.0),.32,YEL,r2=.24,n=12,grain=3); m.ball(1.5,5.1,g*2.0,.36,GUN,n=14); m.rod((1.5,5.1,g*2.0),(1.7,4.1,g*1.9),.14,MT,metal=.7,n=8); m.ball(1.72,3.95,g*1.9,.2,(1,.75,.35),n=10,lit=3.)
    m.rod((6.6,.3,g*6.3),(6.6,4.0,g*6.3),.09,STEEL,n=8); m.box(6.35,3.9,g*6.3,.9,.3,.6,GUN,r=.05); m.box(6.2,3.84,g*6.3,.6,.07,.45,LIT,r=0,lit=2.6)
[m.drum(6.4,.35,-4.6+i*1.1,c,r=.45,h=1.2) for i,c in enumerate((T,YEL,RED))]; m.box(6.3,.35,1.6,1.1,1.1,2.2,RED,r=.08,grain=3); [m.box(5.72,.5+i*.3,1.6,.05,.22,2.0,STEEL,r=.02,metal=.5) for i in range(3)]; crates(m,5.9,.35,4.0,12); [m.tyre(-2.6+i*.0,.55+i*.4,6.6,.8,.26,hub=W2) for i in range(3)]; vent(m,-5.8,4.3,2.6,.8); vent(m,-5.8,4.3,-2.6,.8); m.done('depot_b')
# ---- refining annex
start(); pad(m,16,16); [tank9(m,x,z,1.85,h) for x,z,h in((-3.6,-3.6,7.4),(1.6,-3.6,9.4),(-3.6,2.0,5.8))]; block(m,3.6,.3,3.6,5.9,4.2,5.9,taper=.92); [win(m,6.5,1.8,1.9+i*1.7,1.0,1.1,PI/2) for i in range(3)]; [win(m,1.9+i*1.7,1.8,6.5,1.0,1.1,0) for i in range(3)]
m.pipe([(-1.8,5,-3.6),(-.3,5,-3.6)],.38,YEL,n=14); m.pipe([(-3.6,4,.2),(-3.6,4,-1.9)],.38,YEL,n=14); m.pipe([(1.6,3.2,-1.8),(1.6,3.2,.8)],.38,YEL,n=14); m.pipe([(3.4,8.4,-3.6),(5.2,8.4,-3.6),(5.2,1.0,-3.6),(5.2,1.0,.8)],.26,MT,n=12,metal=.55); [m.ring(x,y,z,.42,.09,GUN,M=Q,n=16,m=6) for x,y,z,Q in((-1.1,5,-3.6,rot('Z',PI/2)),(-3.6,4,-.8,F),(1.6,3.2,-.5,F))]; m.box(-1.0,6.4,-3.6,3.0,.14,1.2,GUN,r=.02); rail9(m,[(-2.4,-3.05),(.4,-3.05)],6.5,.75); rail9(m,[(-2.4,-4.15),(.4,-4.15)],6.5,.75); m.turn(5.6,.35,-5.8,[(1.0,0),(1.0,1.4),(.6,1.8),(0,1.9)],T,n=20,grain=3); m.drum(3.4,.35,-6.3,RED); m.drum(4.1,.35,-6.6,YEL); m.turn(1.6,10.6,-3.4,[(1.1,0),(1.25,.1),(1.25,.45),(1.05,.5),(.95,.3)],W2,n=24) ; m.done('annex_b')
# ---- gun bases and wells
def foot(m,w=5.6):
    m.box(0,-.2,0,w,.9,w,CO,r=.3,grain=2,rough=.9); m.box(0,.55,0,w*.86,.22,w*.86,CO2,r=.06,grain=2,rough=.9); [m.box(a*w*.40,.5,b*w*.40,.7,.5,.7,W2,r=.1,grain=3) for a in(-1,1) for b in(-1,1)]; [m.ball(a*w*.40,1.05,b*w*.40,.13,LIT,n=8,lit=2.) for a in(-1,1) for b in(-1,1)]
SUB=1.6; AOD=2.6
start(); foot(m); m.turn(0,.7,0,[(2.3,0),(2.3,.35),(1.95,.7),(1.55,2.3),(1.75,2.5),(0,2.5)],W,n=8,M=rot('Y',PI/8),smooth=.9,grain=3); m.turn(0,3.15,0,[(1.85,0),(1.95,.08),(1.95,.42),(1.8,.5),(0,.5)],T,n=32,grain=3); bolts9(m,0,3.68,0,1.72,14); [m.box(1.7*math.cos(a),1.2,1.7*math.sin(a),.25,1.3,.9,T,r=.05,yaw=-a,taper=.85,grain=3) for a in(0,PI/2,PI,-PI/2)]; m.box(-1.95,.8,1.3,.7,1.0,.7,W2,r=.07,grain=3); m.done('tur_b')
start(); foot(m); m.box(0,.7,0,3.7,1.7,3.7,W,r=.25,taper=.88,grain=3); m.turn(0,2.35,0,[(1.9,0),(1.9,.3),(1.5,.75),(0,.8)],T,n=30,grain=3); [win(m,1.78*math.cos(a),1.1,1.78*math.sin(a),1.3,.5,PI/2-a,SCR,bars=2) for a in(0,PI/2,PI,-PI/2)]; bolts9(m,0,2.7,0,1.85,12); m.done('aat_b')
start(); foot(m,5.8); m.turn(0,.7,0,[(2.6,0),(2.6,.9),(2.35,1.3),(1.85,2.6),(0,2.6)],W,n=6,smooth=.9,grain=3); [(m.box(2.15*math.cos(a),.6,2.15*math.sin(a),.9,2.5,1.0,T,r=.12,yaw=-a,taper=.75,grain=3),m.box(2.58*math.cos(a),1.0,2.58*math.sin(a),.08,1.2,.35,SCR,r=.02,yaw=-a,lit=1.7)) for a in [i/3*math.tau+.5 for i in range(3)]]; m.turn(0,3.2,0,[(1.7,0),(1.75,.06),(1.75,.35),(0,.4)],GUN,n=30,metal=.4); [m.pipe([(2.0*math.cos(a),.9,2.0*math.sin(a)),(1.9*math.cos(a),2.2,1.9*math.sin(a)),(1.3*math.cos(a),3.0,1.3*math.sin(a))],.13,YEL,n=8) for a in(1.6,3.7,5.8)]; m.done('rail_b')
start(); m.turn(0,-.1,0,[(2.9,0),(2.9,.35),(2.6,.75),(2.3,.8),(0,.8)],CO,n=10,smooth=.9,grain=2,rough=.9); m.turn(0,.6,0,[(1.5,0),(1.5,.5),(1.2,.7),(1.1,2.9),(1.35,3.1),(1.75,3.35),(1.75,3.75),(1.5,3.9),(1.3,3.85),(1.3,3.5)],STEEL,n=28,metal=.4,rough=.4,grain=3); m.turn(0,4.1,0,[(1.3,0),(0,.1)],SCR,n=24,lit=1.8); [(m.rod((2.35*math.cos(a),.6,2.35*math.sin(a)),(1.35*math.cos(a),3.9,1.35*math.sin(a)),.17,YEL,n=8,grain=3),m.box(2.35*math.cos(a),.55,2.35*math.sin(a),.7,.35,.7,GUN,r=.06,yaw=-a)) for a in [i/4*math.tau for i in range(4)]]; m.pipe([(0,1.4,1.1),(0,1.4,2.2),(0,.7,2.2)],.2,MT,n=10,metal=.5); m.ring(.0,2.1,1.5,.4,.06,RED,M=F,n=18,m=6); m.rod((0,2.1,1.0),(0,2.1,1.5),.07,GUN,n=6); bolts9(m,0,3.1,0,1.3,10,.07); m.done('well_b')
# ---- the guns themselves; the barrels point along x
def gst(): global m,ground; m=Model(); m.M=rot('Y',PI/2); ground=False
gst(); m.turn(0,-.05,0,[(1.5,0),(1.5,.14)],GUN,n=28); prof(m,[(-1.6,.05),(1.35,.05),(2.0,.6),(1.1,1.65),(-1.3,1.65)],2.6,W,2.1,b=.1); prof(m,[(-1.25,1.63),(.7,1.63),(.6,1.78),(-1.2,1.78)],1.9,T,b=.04); [prof(m,[(-1.3,.3),(1.0,.3),(.7,1.35),(-1.2,1.35)],.14,T,b=.03,x=g*1.28) for g in(-1,1)]; m.box(0,.35,1.55,1.7,.85,.7,W2,r=.12,grain=3)
[gunb(m,g*.45,.75,1.7,3.3,.17) for g in(-1,1)]; hat9=m.turn(.5,1.75,-.4,[(.42,0),(.44,.05),(.36,.14),(0,.18)],W2,n=18); m.box(-.5,1.75,.3,.4,.3,.5,GUN,r=.05); m.box(-.5,1.82,.57,.3,.18,.04,SCR,r=0,lit=1.8); m.box(0,.3,-1.75,1.7,.9,.4,GUN,r=.05); [m.box(-.55+i*.37,.45,-1.98,.2,.6,.05,STEEL,r=.01) for i in range(4)]; m.rod((-.8,1.7,-1.0),(-.8,3.2,-1.2),.025,GUN,n=5); m.done('tur_g')
gst(); m.box(0,-.1,0,1.5,1.5,1.5,W,r=.15,grain=3); m.turn(0,-.1,0,[(1.1,0),(1.1,.15)],GUN,n=24); m.box(0,1.38,0,1.1,.3,1.1,T,r=.06,grain=3)
for g in(-1,1):
    M=m.M; m.M=M@tr(g*1.3,1.25,.1)@rot('X',-.5); m.box(0,-.7,0,1.25,1.4,2.9,W,r=.09,grain=3); m.box(0,-.73,-.5,1.32,1.46,.5,T,r=.04); m.box(0,-.62,1.44,1.1,1.24,.06,GUN,r=.01)
    for i in range(2):
        for j in range(3): x=-.28+i*.56; y=-.42+j*.42; m.ring(x,y,1.48,.16,.025,STEEL,M=F,n=14,m=5,metal=.5); m.turn(x,y,1.25,[(.13,0),(.13,.2),(.08,.4),(0,.5)],RED if (i+j)%2 else W,n=12,M=F)
    m.M=M; m.rod((g*.6,1.1,0),(g*.9,1.2,0),.25,GUN,n=12)
M=m.M; m.M=M@tr(0,1.7,-.3)@rot('X',-.5); m.turn(0,.25,0,[(.05,0),(.3,.05),(.6,.22),(.66,.3),(.58,.26),(.25,.1),(0,.06)],STEEL,n=22,metal=.3); m.rod((0,-.1,0),(0,.75,0),.05,GUN,n=6); m.ball(0,.78,0,.08,RED,n=8,lit=2.5); m.M=M; m.done('aat_g')
gst(); m.turn(0,-.05,0,[(1.5,0),(1.5,.14)],GUN,n=28); prof(m,[(-2.4,.1),(1.3,.1),(1.9,.7),(1.2,1.5),(-1.9,1.9),(-2.4,1.4)],2.1,W,1.8,b=.11); prof(m,[(-1.7,1.84),(.4,1.60),(.3,1.75),(-1.65,2.0)],1.5,T,b=.03); [prof(m,[(-2.0,.4),(.8,.4),(.6,1.2),(-1.8,1.5)],.14,T,b=.03,x=g*1.02) for g in(-1,1)]
for g in(-1,1): m.box(g*.46,.65,3.5,.34,.62,6.2,STEEL,r=.06,metal=.5,rough=.3,grain=3); m.box(g*.68,.72,3.3,.1,.42,5.4,GUN,r=.02); [m.box(g*.5,.55,1.6+i*1.15,.5,.82,.3,W2,r=.05,grain=3) for i in range(5)]
[m.box(0,.72,2.15+i*1.15,.62,.5,.5,SCR,r=.05,lit=1.9) for i in range(4)]; m.box(0,.5,6.5,1.35,.95,.35,T,r=.06,grain=3); m.pipe([(.8,1.2,-1.2),(.9,1.3,.8),(.75,1.15,1.6)],.11,YEL,n=8); m.pipe([(-.8,1.2,-1.2),(-.9,1.3,.8),(-.75,1.15,1.6)],.11,YEL,n=8); m.box(.45,1.75,-.9,.4,.35,.6,GUN,r=.05); m.box(.45,1.83,-.57,.3,.2,.04,SCR,r=0,lit=1.8); m.box(0,.4,-2.5,1.5,.8,.25,GUN,r=.04); m.done('rail_g')
# ---- what turns on the roofs
m=Model(); ground=False; m.post(0,0,0,.42,.35,GUN,n=16); m.rod((0,.3,0),(0,1.3,0),.22,W2,n=12); m.box(0,1.15,0,.6,.6,.7,W2,r=.08,grain=3); M=m.M; m.M=M@tr(.15,1.6,0)@rot('Z',-.7); m.turn(0,0,0,[(.1,0),(.9,.1),(1.8,.5),(2.45,1.15),(2.55,1.25),(2.4,1.22),(1.75,.64),(.85,.22),(0,.14)],W,n=36,smooth=.3,grain=3,rough=.4); m.ring(0,1.22,0,2.5,.07,T,n=36,m=6); [m.rod((2.2*math.cos(a),1.05,2.2*math.sin(a)),(0,2.3,0),.045,GUN,n=5,e=.001) for a in(0,2.09,4.19)]; m.turn(0,2.15,0,[(.16,0),(.2,.1),(.12,.35),(0,.4)],RED,n=12,lit=1.5); [m.rod((0,.05,0),(1.9*math.cos(a),.45,1.9*math.sin(a)),.06,W2,n=5) for a in [i/8*math.tau for i in range(8)]]; m.M=M; m.done('dish_spin')
m=Model(); [m.box(.52*math.cos(i*1.0472),.02,-.52*math.sin(i*1.0472),.95,.05,.3,STEEL,r=.01,yaw=i*1.0472,roll=0,tilt=.35,metal=.5) for i in range(6)]; m.post(0,-.05,0,.2,.25,GUN,n=14); m.done('fan_spin')
json.dump(OUT,open(sys.argv[-1],'w'))
