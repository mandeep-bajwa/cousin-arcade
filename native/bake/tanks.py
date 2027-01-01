# The tanks of Cousin Crossfire, built from rounded pieces. x right, y up, z to the front, one unit a metre.
# Each corner: place, normal, colour (a=1: times the army's colour), what it is made of (rough, metal, light, grain) and how much sky it sees.
import bpy, bmesh, math, json, random, sys, numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
T='T'; D='D'; CR=(1,.89,.68); ST=(.26,.29,.38); INK=(.045,.03,.07); CON=(.60,.55,.48); WD=(.62,.34,.15); WL=(.80,.52,.26); YL=(1,.55,.035); GL=(.10,.36,.46); LIT=(1,.72,.28); RD=(.75,.05,.03); BR=(.42,.15,.08); MT=(.55,.57,.62); RUB=(.055,.05,.06)
rot=lambda ax,a: Matrix.Rotation(a,4,ax); tr=lambda x,y,z: Matrix.Translation((x,y,z))
class Model:
    def __init__(s): s.L=[]; s.M=Matrix.Identity(4)
    def put(s,bm,col,rough=.55,metal=0.,lit=0.,grain=0.,smooth=.62):
        bmesh.ops.transform(bm,matrix=s.M,verts=bm.verts); 
        if s.M.to_3x3().determinant()<0: bmesh.ops.reverse_faces(bm,faces=bm.faces)
        for _ in range(4):
            E=[e for e in bm.edges if e.calc_length()>1.1]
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
        P=[];N=[];F=[];C=[];Q=[]
        for p,n,f,c,q in s.L: o=len(P); P+=p; N+=n; F+=[tuple(a+o for a in t) for t in f]; C+=[c]*len(p); Q+=[q]*len(p)
        tree=BVHTree.FromPolygons(P,F); random.seed(3); dirs=[]
        for i in range(rays): y=(i+.5)/rays; a=i*2.399963; r=math.sqrt(1-y*y); dirs.append(Vector((r*math.cos(a),y,r*math.sin(a))))
        ao=[]; 
        for p,n in zip(P,N):
            n=Vector(n); q=Vector((0,1,0)).rotation_difference(n); hit=w=back=0
            for d in dirs:
                v=q@d; c=d.y+.15; w+=c; _,hn,_,h=tree.ray_cast(Vector(p)+n*.03,v,2.2)
                if h is not None and hn.dot(v)>0: back+=1
                if h is not None: hit+=c*(1-h/2.2)**.7
                elif p[1]>-9 and v.y<-.05 and p[1]/-v.y<1.6 and ground: hit+=c*(1-p[1]/-v.y/1.6)*.7
            ao.append(-1 if back>rays*.3 else round(1-hit/w,3))
        for _ in range(6): # corners that sit inside another piece take over from their neighbours
            su={}
            for a,b,c in F:
                for i,j in((a,b),(b,c),(c,a),(b,a),(c,b),(a,c)):
                    if ao[i]<0 and ao[j]>=0: q=su.setdefault(i,[0,0]); q[0]+=ao[j]; q[1]+=1
            for i,(a,b) in su.items(): ao[i]=round(a/b,3)
        ao=[.72 if a<0 else a for a in ao]
        OUT[name]=dict(v=[round(a,4) for p in P for a in p],n=[round(a,3) for p in N for a in p],c=[round(a,3) for c in C for a in c],q=[a for i,c in enumerate(Q) for a in(*[round(x,3) for x in c[:3]],round(c[3],2))],ao=ao,ix=[a for t in F for a in(t[0],t[2],t[1])]); print(name,len(P),len(F)); s.L=[]
OUT={}; ground=True
def arc(x0,y0,R,a0,a1,n): return [(x0+R*math.cos(a0+(a1-a0)*i/n),y0+R*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
F=rot('X',math.pi/2); OL=(.20,.20,.13); CAN=(.42,.36,.20); STL=(.30,.31,.27)
def bolts(m,pts,r=.018,col=T): [m.ball(*p,r,col,n=6) for p in pts]
def bedroll(m,y,z,w=.72,col=CAN):
    m.rod((-w/2,y,z),(w/2,y,z),.1,col,n=14,rough=.95); [m.ring(x,y,z,.104,.014,INK,M=rot('Z',math.pi/2),n=14,m=5) for x in(-w*.3,w*.3)]; [m.turn(g*w/2,y,z,[(.075,0),(.05,.012),(.02,.014)],CAN,n=12,M=rot('Z',-g*math.pi/2),rough=.95) for g in(-1,1)]
def hatch(m,x,y,z,r=.2):
    m.turn(x,y,z,[(r*1.12,0),(r*1.15,.03),(r*1.05,.07),(r,.075)],T,n=22,grain=4); m.turn(x,y+.07,z,[(r*.86,0),(r*.86,.03),(r*.75,.05),(0,.06)],T,n=22,grain=4); m.rod((x-r*.35,y+.14,z),(x+r*.35,y+.14,z),.016,STL,n=6)
    for i in range(7): a=i/7*math.tau; m.box(x+r*1.02*math.cos(a),y+.02,z+r*1.02*math.sin(a),.07,.055,.035,GL,r=.008,yaw=-a+math.pi/2,rough=.1)
def scope(m,x,y,z): m.box(x,y,z,.16,.13,.2,OL,r=.02); m.box(x,y+.03,z+.1,.12,.075,.015,GL,r=.0,rough=.05,lit=.5)
def pots(m,x,y,z):
    for g in(-1,1):
        m.box(g*x,y-.04,z+.12,.05,.06,.42,OL,r=.01)
        for i in range(3): m.rod((g*x,y-.03,z+i*.13),(g*(x+.1),y+.12,z+i*.13+.05),.045,STL,n=10,metal=.4); m.rod((g*(x+.1),y+.115,z+i*.13+.05),(g*(x+.106),y+.125,z+i*.13+.052),.032,INK,n=8)
ground=False
# ---- hull: front is +z, feet of the tracks on 0
m=Model(); hl=[(1.20,.55),(1.72,.58),(1.78,.66),(1.20,1.0)]
m.box(0,.3,-.1,1.16,.5,2.75,D,r=.05,grain=4)
def slab(pts,w,col,**k): m.plate([(z,y) for z,y in pts],-w/2,w/2,col,M=rot('Y',-math.pi/2),**k)
slab([(-1.72,.72),(-1.66,.42),(1.28,.30),(1.82,.58),(1.16,1.01),(-1.60,1.01)],1.2,T,grain=4); slab([(-1.50,.995),(-1.44,1.035),(1.10,1.035),(1.15,.995)],1.16,T,grain=4)
for g in(-1,1): # fenders with lips, mud flaps, boxes
    m.box(g*.885,.735,-.04,.62,.045,3.36,T,r=.015,grain=4); m.box(g*1.19,.64,-.04,.03,.12,3.36,T,r=.01,grain=4); m.box(g*.885,.66,1.68,.6,.05,.32,T,r=.015,tilt=.55); m.box(g*.885,.52,-1.72,.58,.24,.035,INK,r=.008,tilt=-.12)
    bolts(m,[(g*1.21,.70,-1.55+i*.24) for i in range(14)]); m.box(g*.95,.775,.55,.38,.2,.62,T,r=.03,grain=4); m.box(g*.95,.965,.55,.4,.03,.64,T,r=.01,grain=4); [m.box(g*1.15,.87,.55+k*.18,.02,.09,.05,STL,r=.004,metal=.5) for k in(-1,1)]
    m.box(g*.93,.775,-.42,.34,.16,.55,OL,r=.03); m.box(g*.93,.775,-1.05,.36,.21,.45,WD,r=.012,grain=1); [m.box(g*.93,.78,-1.05+k*.15,.38,.22,.03,STL,r=.004,metal=.4) for k in(-1,1)]
    m.pipe([(g*.42,.86,-1.66),(g*.42,.9,-1.86),(g*.42,1.08,-1.95)],.085,(.19,.12,.08),metal=.5,rough=.6); m.ring(g*.42,1.08,-1.95,.085,.014,INK,M=rot('X',-.5),n=12,m=5); m.turn(g*.5,.85,1.50,[(.1,0),(.115,.04),(.1,.13)],OL,n=14,M=F); [m.rod((g*.5+a*.1,.75,1.66),(g*.5+a*.1,.96,1.56),.012,STL,n=5) for a in(-1,0,1)]
    m.ring(g*.36,.5,1.70,.065,.02,STL,M=rot('Z',math.pi/2),n=12,m=6,metal=.6)
m.rod((-.5,.80,-1.90),(.5,.80,-1.90),.15,OL,n=18,grain=4); [m.ring(x,.80,-1.90,.155,.014,STL,M=rot('Z',math.pi/2),n=18,m=5) for x in(-.3,.3)]; [m.turn(g*.5,.8,-1.9,[(.12,0),(.06,.014)],OL,n=16,M=rot('Z',-g*math.pi/2)) for g in(-1,1)]
m.box(0,1.03,-1.12,.96,.03,.78,OL,r=.01); [m.box(-.4+i*.1,1.055,-1.12,.055,.03,.7,INK,r=.005) for i in range(9)]; m.turn(0,1.03,-1.12,[(.25,0),(.25,.035),(.2,.05)],STL,n=20,metal=.4)
m.rod((-.58,1.06,-.2),(-.58,1.06,.9),.022,WD,n=6); m.box(-.58,1.045,1.0,.15,.02,.2,STL,r=.005,metal=.6); m.rod((.58,1.055,-.6),(.58,1.055,.95),.03,(.25,.22,.18),n=8,rough=.9); m.ring(.58,1.055,1.02,.06,.02,(.25,.22,.18),n=12,m=6)
M=m.M; m.M=tr(.27,.93,1.12)@rot('X',.58); m.turn(0,0,0,[(.17,0),(.17,.03),(.13,.05),(0,.055)],T,n=18,grain=4); m.box(0,.03,.1,.2,.06,.05,GL,r=.01,rough=.1); m.M=tr(-.25,.83,1.36)@rot('X',.58); m.ball(0,0,0,.1,T,n=14); m.rod((0,0,0),(0,.02,.34),.025,INK,n=8); m.M=tr(0,.72,1.56)@rot('X',.58); m.box(0,.0,0,.44,.03,.16,STL,r=.01,metal=.3); m.M=M
bolts(m,[(g*.56,.94-i*.1,1.26+i*.155) for g in(-1,1) for i in range(4)]); m.done('hul')
# ---- turrets
def rim(m,r=.68): m.turn(0,1.0,-.06,[(r,0),(r,.06),(r-.04,.075)],INK,n=36)
m=Model(); rim(m) # wedge
def tslab(pts,w0,w1,**k): # a side outline (z,y), wide w0 at the bottom and w1 at the top
    bm=bmesh.new(); ys=[p[1] for p in pts]; lo,hi=min(ys),max(ys); W_=lambda y:(w0+(w1-w0)*(y-lo)/(hi-lo))/2; A=[bm.verts.new((W_(y),y,z)) for z,y in pts]; B=[bm.verts.new((-W_(y),y,z)) for z,y in pts]; bm.faces.new(A); bm.faces.new(B[::-1]); n=len(A)
    for i in range(n): bm.faces.new((A[i],B[i],B[(i+1)%n],A[(i+1)%n]))
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=list(bm.edges),offset=.035,segments=2,profile=.5,affect='EDGES'); m.put(bm,T,grain=4,**k)
tslab([(-1.02,1.1),(-.98,1.5),(-.55,1.68),(.30,1.68),(1.02,1.22),(.95,1.06)],1.3,1.1); hatch(m,.24,1.68,-.33); scope(m,-.3,1.68,.3); pots(m,.66,1.44,.25); bolts(m,[(g*.56,1.62,-.5+i*.18) for g in(-1,1) for i in range(4)])
m.box(0,1.12,-1.16,1.0,.32,.24,WD,r=.03,grain=2,rough=.95); bedroll(m,1.5,-1.14,.9); [m.rod((g*.5,1.1,-1.0),(g*.5,1.1,-1.32),.014,STL,n=5) for g in(-1,0,1)]; m.rod((-.52,1.12,-1.31),(.52,1.12,-1.31),.014,STL,n=5); m.rod((-.52,1.3,-1.31),(.52,1.3,-1.31),.014,STL,n=5); m.rod((.24,1.86,-.15),(.24,1.9,.35),.024,INK,n=8); m.box(.24,1.8,-.2,.07,.1,.22,STL,r=.01); m.done('tur0')
m=Model(); rim(m,.72); m.turn(0,1.06,-.05,[(.76,0),(.8,.06),(.78,.2),(.68,.42),(.5,.58),(.28,.66),(0,.68)],T,n=40,smooth=.3,grain=4,M=Matrix.Diagonal((.86,1,1.18,1))); hatch(m,.2,1.66,-.2,.19); scope(m,-.26,1.62,.22); pots(m,.66,1.34,.15); m.box(0,1.08,-.98,.8,.3,.34,T,r=.1,grain=4); bedroll(m,1.46,-.98,.7); [m.ring(g*.5,1.5,.28,.05,.014,STL,M=rot('Z',g*.7),n=10,m=5) for g in(-1,1)]; m.box(-.55,1.12,-.42,.3,.24,.4,OL,r=.03); m.done('tur1')
m=Model(); rim(m); tslab([(-1.08,1.08),(-1.08,1.66),(-1.0,1.7),(.70,1.7),(.86,1.52),(.86,1.1)],1.34,1.3); [(m.box(g*.72,1.12,-.1,.08,.5,1.35,T,r=.02,grain=4),[m.box(g*.77,1.16+.0*i,-.68+i*.29,.02,.42,.03,INK,r=.0) for i in(0,4)],bolts(m,[(g*.77,1.17+.4*(i%2),-.7+(i//2)*.4) for i in range(8)],.02)) for g in(-1,1)]; hatch(m,.25,1.7,-.3,.21); scope(m,-.32,1.7,.3); pots(m,.78,1.46,.2); m.box(-.3,1.7,-.5,.42,.1,.5,OL,r=.03); m.box(0,1.14,-1.22,1.1,.3,.26,OL,r=.02); [m.drum(g*.34,1.14,-1.22,OL if g else STL,r=.1,h=.36) for g in(-1,0,1)]; m.rod((.25,1.9,-.1),(.25,1.94,.5),.028,INK,n=8); m.box(.25,1.82,-.2,.09,.12,.3,STL,r=.01); m.done('tur2')
m=Model(); rim(m,.74); tslab([(-1.34,1.12),(-1.06,1.40),(-.9,1.45),(.34,1.45),(1.2,1.16),(1.15,1.07)],1.36,1.0); hatch(m,.26,1.45,-.33,.2); scope(m,-.3,1.45,.3); pots(m,.66,1.28,.2); [m.box(g*.45,1.455,-.75,.26,.05,.4,OL,r=.015) for g in(-1,1)]; m.box(0,1.45,-.7,.3,.03,.5,INK,r=.01); bolts(m,[(g*.49,1.43,.1+i*.0) for g in(-1,1) for i in range(1)]); bolts(m,[(g*(.53+.0*i),1.3-i*.04,.72+i*.13) for g in(-1,1) for i in range(3)]); m.done('tur3')
# ---- gun: shield in the army's colour, and the barrel, along +z from where it turns
m=Model(); m.ball(0,0,.1,.38,T,n=22,sy=.95,sz=1.05,grain=4); m.box(0,-.3,.18,.62,.6,.3,T,r=.1,grain=4); bolts(m,[(g*.24,h*.22,.335) for g in(-1,1) for h in(-1,1)],.025); m.rod((.2,.02,.3),(.2,.02,.5),.03,INK,n=8); m.done('shi')
m=Model(); m.turn(0,0,.25,[(.25,0),(.27,.05),(.25,.35),(.2,.42),(.19,.9),(.185,1.0)],T,n=24,M=F,metal=.35,rough=.4); m.turn(0,0,1.15,[(.18,0),(.235,.03),(.24,.1),(.24,.3),(.235,.38),(.18,.42)],D,n=24,M=F,metal=.35,rough=.45); m.turn(0,0,1.5,[(.18,0),(.165,.75)],T,n=24,M=F,metal=.35,rough=.4)
m.turn(0,0,2.14,[(.17,0),(.25,.05),(.265,.12),(.265,.22),(.2,.25),(.2,.33),(.265,.36),(.265,.5),(.2,.53),(.2,.6),(.265,.63),(.265,.73),(.24,.76),(.17,.76),(.165,.5)],D,n=24,M=F,metal=.4,rough=.4); m.done('bar')
# ---- running gear: one link, one wheel, one cog
m=Model(); m.box(0,-.05,0,.62,.075,.2,T,r=.015,metal=.4,rough=.6); m.box(0,-.085,0,.56,.05,.05,T,r=.01,metal=.5,rough=.5); [m.box(g*.2,.02,0,.05,.07,.09,T,r=.01,metal=.4) for g in(-1,1)]; [m.rod((g*.31,-.01,.09),(g*.2,-.01,.09),.03,INK,n=6) for g in(-1,1)]; m.done('lnk')
m=Model(); m.M=rot('Z',math.pi/2); [m.turn(0,g*.14,0,[(.2,-.09),(.25,-.08),(.25,.08),(.2,.09)],RUB,n=24,rough=.9) for g in(-1,1)]; [m.turn(0,g*.235,0,[(.2,-.02*g if g>0 else 0),(.2,0),(.12,-.03) if g>0 else (.12,.03)][::1],STL,n=20) for g in()]
for g in(-1,1): m.turn(0,0,0,[(0,.20),(.08,.20),(.19,.235),(.205,.235),(.205,.1)][::-1],T,n=22,M=Matrix.Diagonal((1,g,1,1)),metal=.3); m.turn(0,0,0,[(.075,.15),(.075,.255),(.05,.275),(0,.28)],D,n=14,M=Matrix.Diagonal((1,g,1,1)),metal=.5); [m.ball(.135*math.cos(a),g*.225,.135*math.sin(a),.018,MT,n=6,metal=.7) for a in [i/6*math.tau for i in range(6)]]
m.done('whe')
m=Model(); m.M=rot('Z',math.pi/2); m.turn(0,0,0,[(0,-.2),(.28,-.2),(.3,-.17),(.3,-.12),(.2,-.1),(.2,.1),(.3,.12),(.3,.17),(.28,.2),(0,.2)],T,n=26,smooth=.5,metal=.4,rough=.5); [m.box(.31*math.cos(a),y,.31*math.sin(a),.07,.05,.07,T,r=.01,yaw=-a,metal=.5) for y in(-.17,.12) for a in [i/13*math.tau for i in range(13)]]; [m.turn(0,0,0,[(.11,.15),(.11,.25),(.07,.28),(0,.29)],D,n=14,M=Matrix.Diagonal((1,g,1,1)),metal=.5) for g in(-1,1)]; m.done('cog')
json.dump(OUT,open(sys.argv[-1],'w'))
