# Buildings and vehicles of Rubber Regime, built from rounded pieces. x right, y up, z to the front, one unit a metre.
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
        bmesh.ops.transform(bm,matrix=tr(x,y,z)@(M or Matrix.Identity(4)),verts=bm.verts); s.put(bm,col,smooth=smooth,**k)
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
# ---------------- HQ
m=Model(); m.base(7.4,7.4)
m.box(0,.3,0,6.3,2.7,6.3,T,r=.16,grain=3); m.box(0,.3,0,6.6,.45,6.6,D,r=.08,grain=2)
for g in(-1,1):
    for h in(-1,1): m.box(g*3.05,.3,h*3.05,.85,2.75,.85,CR,r=.1,grain=2); m.box(g*3.05,.3,h*3.05,1.05,.5,1.05,CON,r=.07,grain=2)
m.box(0,2.95,0,7.1,.22,7.1,CR,r=.07); m.box(0,3.13,0,7.4,.3,7.4,CR,r=.1)
for i in range(17):
    for g in(-1,1): m.box(-3.3+i*.4125,2.78,g*3.28,.2,.2,.2,CR,r=.02); m.box(g*3.28,2.78,-3.3+i*.4125,.2,.2,.2,CR,r=.02)
for side in range(4):
    M=m.M; m.M=rot('Y',side*math.pi/2)
    for g in(-1.9,1.9): m.window(g,1.15,3.17,.85,1.05)
    if side: m.window(0,1.15,3.17,1.0,1.05,bars=2)
    for i in range(7): m.box(-3.1+i*1.033,3.43,3.45,.16,.42,.16,CR,r=.03)
    m.box(0,3.82,3.45,6.9,.12,.2,CR,r=.03); m.M=M
# door with a canopy, steps and two lamps
m.box(0,.3,3.2,1.9,2.05,.25,CR,r=.06)
for g in(-.42,.42): m.box(g,.32,3.33,.78,1.8,.12,WD,r=.03,grain=1); m.box(g,1.3,3.38,.5,.55,.06,LIT,r=.01,lit=.9); m.ball(g*.25,1.05,3.43,.06,YL,metal=.7,n=8)
m.steps(0,0,3.35,2.3,n=3,h=.3,d=.24); m.box(0,2.38,3.65,2.6,.16,1.1,D,r=.05,tilt=.12)
for g in(-1.15,1.15): m.rod((g,2.9,3.2),(g,2.42,4.1),.035,INK,n=6); m.post(g*1.05,.3,3.95,.07,1.3,INK,n=8); m.ball(g*1.05,1.72,3.95,.16,LIT,lit=1.6,n=12)
# the drum and the ribbed dome
m.turn(0,3.4,0,[(2.75,0),(2.75,.3),(2.5,.36),(2.5,1.5),(2.72,1.56),(2.72,1.8),(2.5,1.86)],D,n=32,grain=3)
for i in range(12):
    a=i/12*math.tau; M=m.M; m.M=rot('Y',a); m.box(0,3.78,2.46,.5,.9,.14,CR,r=.04); m.box(0,3.88,2.54,.34,.68,.06,LIT,r=.02,lit=.9); m.M=M; m.M=rot('Y',a+math.pi/12); m.box(0,3.7,2.45,.16,1.25,.2,CR,r=.04); m.M=M
m.turn(0,5.24,0,[(2.48,0)]+[(2.44*math.cos(t),2.05*math.sin(t)) for t in [i/12*math.pi/2 for i in range(12)]]+[(0,2.05)],CR,n=36,smooth=.3,rough=.35)
for i in range(12):
    a=i/12*math.tau+math.pi/12; q=[(2.47*math.cos(t),5.24+2.09*math.sin(t)) for t in [j/9*1.42 for j in range(10)]]
    for (r0,y0),(r1,y1) in zip(q,q[1:]): m.rod((r0*math.sin(a),y0,r0*math.cos(a)),(r1*math.sin(a),y1,r1*math.cos(a)),.06,T,e=.001,n=6)
m.turn(0,7.2,0,[(.5,0),(.55,.1),(.42,.18),(.36,.55),(.5,.62),(.45,.75),(.1,.95)],T,n=16); m.rod((0,8.0,0),(0,9.55,0),.05,INK,n=8); m.ball(0,9.6,0,.1,YL,metal=.7,n=10)
# loudspeakers, a dish, boxes on the roof
for g in(-1,1):
    m.post(g*2.95,3.43,2.95,.07,1.1,INK,n=8)
    for a in(.4,-1.1,2): q=rot('Y',a*g)@rot('X',math.pi/2); m.turn(g*2.95,4.45,2.95,[(.06,0),(.08,.15),(.14,.3),(.3,.52),(.31,.55),(.1,.3)],CR,n=14,M=q)
m.box(-2.7,3.43,-2.7,.9,.6,.9,MT,metal=.5,rough=.4); m.ring(-2.7,4.05,-2.7,.28,.05,INK,n=16,m=6); m.post(2.7,3.43,-2.7,.08,.5,INK,n=8); m.turn(2.7,3.95,-2.7,[(.05,0),(.35,.08),(.62,.3),(.66,.36),(.6,.33),(.3,.13),(0,.08)],MT,n=20,M=rot('Y',2.4)@rot('X',.8),metal=.5); m.done('hq')
# ---------------- boiler
m=Model(); m.base(5,4.6) if False else m.base(4.6,4); X=-.7
for a in range(4): q=a*math.pi/2+.78; m.box(X+math.cos(q)*1.3,.3,math.sin(q)*1.3,.4,.45,.4,INK,yaw=-q)
m.turn(X,.55,0,[(1.1,0),(1.42,.15),(1.5,.35),(1.5,2.35),(1.5,2.4)],T,n=32,smooth=.3,metal=.25,rough=.38,grain=3); m.turn(X,2.95,0,[(1.5,0)]+[(1.48*math.cos(t),.85*math.sin(t)) for t in [i/8*math.pi/2 for i in range(8)]]+[(0,.85)],D,n=32,smooth=.2,metal=.3,rough=.35)
for y in(.95,1.95,2.93): m.turn(X,y-.09,0,[(1.5,0),(1.57,.03),(1.57,.15),(1.5,.18)],MT,n=32,metal=.7,rough=.35); m.rivets([(X+1.58*math.cos(a),y,1.58*math.sin(a)) for a in [i/24*math.tau for i in range(24)]])
# fire door, gauge, hand wheel
m.box(X,.75,1.42,1.05,.95,.25,INK,r=.06,metal=.5); m.box(X,.85,1.52,.75,.68,.12,(1,.28,.03),r=.03,lit=2.2)
for i in range(4): m.box(X-.27+i*.18,.83,1.58,.07,.72,.08,INK,r=.01,metal=.5)
F=rot('X',math.pi/2); m.turn(X,2.42,1.4,[(.42,0),(.46,.1),(.46,.2),(.36,.24)],MT,n=24,M=F,metal=.7,rough=.3); m.turn(X,2.42,1.6,[(.37,0),(.37,.05)],CR,n=24,M=F,lit=.25); m.box(X+.08,2.45,1.67,.04,.28,.02,RD,r=0,roll=-.6)
m.ring(X-1.15,2.45,1.2,.26,.045,RD,M=rot('Y',-.75)@F,n=18,m=6); [m.rod((X-1.15-.2*math.cos(a)*.73,2.45+.25*math.sin(a),1.2-.2*math.cos(a)*.68),(X-1.15+.2*math.cos(a)*.73,2.45-.25*math.sin(a),1.2+.2*math.cos(a)*.68),.025,RD,n=6) for a in(0,1.05,2.1)]
# chimney with bands and a cap, pipes to it
m.turn(1.5,.3,-.9,[(.72,0),(.72,.5),(.58,.6),(.5,3.6),(.46,4.1),(.6,4.2),(.62,4.5),(.52,4.62),(.4,4.6),(.38,4.2)],BR,n=20,grain=2,rough=.85)
for y in(1.4,2.5,3.6): m.ring(1.5,y,-.9,.555-.02*y*.5,.05,MT,n=20,m=6,metal=.6)
m.turn(1.5,4.45,-.9,[(.6,0),(.68,.06),(.68,.3),(.58,.36)],T,n=20); m.pipe([(X+.5,3.55,-.4),(X+.5,4.15,-.4),(1.5,4.15,-.9)],.2,MT,metal=.65,rough=.35); m.pipe([(X+1.3,1.1,.7),(1.35,1.1,.7),(1.35,.35,.7)],.13,MT,metal=.65,rough=.35)
for p in((X+.5,3.75,-.4),): m.ring(*p,.2,.06,T,n=14,m=6)
# ladder, coal box
for g in(-.2,.2): m.rod((X-1.1+g*.7,.4,-1.15-g*.7),(X-1.1+g*.7,3.3,-1.15-g*.7),.035,YL,n=6)
for i in range(8): m.rod((X-1.24,.7+i*.33,-1.01),(X-.96,.7+i*.33,-1.29),.028,YL,n=6)
m.box(1.4,.3,1.15,1.5,.75,1.2,WD,r=.03,grain=1,rough=.8); [m.box(1.4+a*.72,.3,1.15+b*.57,.14,.85,.14,WL,r=.02,grain=1) for a in(-1,1) for b in(-1,1)]; random.seed(4)
for i in range(26): m.box(1.4+random.uniform(-.55,.55),.9+random.uniform(0,.2),1.15+random.uniform(-.42,.42),.26,.2,.24,(.03,.028,.035),r=.05,yaw=random.random()*3,tilt=random.random(),rough=.5)
m.done('boi')
# ---------------- scrap depot
m=Model(); m.base(6,5)
m.box(0,.3,-1.75,5.3,2.1,.35,T,r=.06,grain=3); [m.box(g*2.6,.3,-.95,.3,2.1,1.7,T,r=.06,grain=3) for g in(-1,1)]
for g in(-1,1): m.box(g*2.6,.3,1.75,.22,2.45,.22,ST,r=.03,metal=.5); m.box(g*2.6,.3,1.75,.45,.16,.45,MT,metal=.5); m.rod((g*2.6,2.1,1.7),(g*2.0,2.7,1.7),.06,ST,n=6,metal=.5); m.box(g*2.6,2.55,0,.18,.22,3.9,ST,r=.03,metal=.5)
m.box(0,2.58,1.75,5.5,.2,.2,ST,r=.03,metal=.5)
m.sheet(-2.95,2.95,[(3.35,-2.25),(3.2,-1.2),(3.02,0),(2.84,1.2),(2.7,2.25)],CR,wave=.06,step=.28,metal=.35,rough=.45); m.box(0,2.6,2.28,6,.34,.1,T,r=.03)
for i in range(6): m.box(-2.5+i,2.62,2.34,.5,.3,.04,CR,r=.01,roll=.0)
for y in(1.0,1.75): m.box(0,y,-1.35,4.6,.08,.6,WL,r=.01,grain=1)
random.seed(8)
for y in(1.08,1.83):
    for i in range(7): w=random.uniform(.28,.46); c=random.choice([RD,YL,MT,ST,GL,T]); (m.box if i%2 else m.post)(*((-2.0+i*.66,y,-1.35,w,w*.9,w,c) if i%2 else (-2.0+i*.66,y,-1.35,w*.5,w,c)))
m.crate(-1.5,.3,.6,1.0,.15); m.crate(-.3,.3,.95,.85,-.3); m.crate(-1.2,1.3,.65,.7,.5); m.crate(.55,.3,.1,.75,.9); m.drum(1.55,.3,.5,RD); m.drum(2.05,.3,-.15,T); m.drum(1.3,.3,-.3,YL)
m.tyre(2.0,.62,1.25,.45,.16,M=rot('Z',.25)); m.tyre(2.0,.36,1.2,.5,.17) if False else None
m.box(-2.2,.3,1.9,.9,.12,.7,MT,metal=.6,rough=.35); m.post(-2.2,.4,1.65,.05,.9,INK,n=8); m.turn(-2.2,1.35,1.62,[(.28,0),(.3,.08),(.24,.12)],CR,n=18,M=F); m.done('dep')
# ---------------- gym
m=Model(); m.base(6.8,5.8)
m.box(0,.3,0,6.0,2.3,5.0,T,r=.12,grain=3); m.box(0,.3,0,6.2,.4,5.2,D,r=.07,grain=2); roof=[(2.45+1.5*math.sin(t),-2.7*math.cos(t)) for t in [i/16*math.pi for i in range(17)]]
m.sheet(-3.1,3.1,roof,D,wave=.05,step=.3,metal=.3,rough=.45)
for g in(-1,1):
    o=[(2.62*math.cos(t),2.5+1.42*math.sin(t)) for t in [i/16*math.pi for i in range(17)]]; m.plate(o if g>0 else o,-.06,.06,T,M=tr(g*2.95,0,0)@rot('Y',math.pi/2)); 
    M=m.M; m.M=tr(g*3.02,0,0)@rot('Y',g*math.pi/2); m.turn(0,3.0,0,[(.5,0),(.5,.1)],CR,n=20,M=F); m.turn(0,3.0,.1,[(.38,0),(.38,.04)],LIT,n=20,M=F,lit=.9); m.window(-1.3,1.2,0,.9,.8); m.window(1.3,1.2,0,.9,.8); m.M=M
    for s2 in(-1,1): m.box(g*2.9,.3,s2*2.45,.4,2.3,.4,CR,r=.06,grain=2)
m.box(0,2.5,2.62,6.3,.2,.35,CR,r=.05); m.box(0,2.5,-2.62,6.3,.2,.35,CR,r=.05)
m.box(0,.3,2.5,2.3,1.95,.25,CR,r=.05); [(m.box(g*.52,.32,2.62,.95,1.7,.12,INK,r=.03),m.box(g*.52,1.1,2.67,.6,.7,.06,GL,r=.01,rough=.15),m.box(g*.15,.9,2.72,.06,.4,.06,YL,r=.01,metal=.7)) for g in(-1,1)]; m.steps(0,0,2.75,2.5,n=2,h=.3,d=.24)
[m.window(g,1.2,2.53,.95,.75) for g in(-2.15,2.15)]
# the sign: a dumb-bell on two feet
for g in(-.8,.8): m.box(g,3.75,.9,.2,.75,.3,INK,r=.03); 
m.rod((-1.5,4.75,.9),(1.5,4.75,.9),.11,MT,metal=.8,rough=.25)
for g in(-1,1):
    for x,r in((1.02,.62),(1.28,.72),(1.52,.5)): m.turn(g*x,4.75,.9,[(r-.07,-.12),(r,-.06),(r,.06),(r-.07,.12)],INK,n=26,M=rot('Z',-g*math.pi/2),rough=.4,metal=.2)
    m.turn(g*1.64,4.75,.9,[(.3,0),(.3,.03)],YL,n=20,M=rot('Z',-g*math.pi/2))
# outside: punching bag, tyres, weights
m.post(2.9,.3,2.75,.07,2.2,INK,n=8) if False else None; m.post(-2.55,.3,2.72,.3,.14,INK,n=18); m.ring(-2.55,.52,2.72,.26,.1,RUB,n=18,m=8); m.turn(2.65,.3,2.72,[(.3,0),(.36,.1),(.34,.9),(.25,1.1),(.1,1.15)],RD,n=16,rough=.4); m.done('gym')
# ---------------- garage
m=Model(); m.base(7,7)
m.box(0,.3,-.4,6.0,3.05,5.5,T,r=.12,grain=3); m.box(0,.3,-.4,6.2,.45,5.7,D,r=.07,grain=2); [m.box(g*2.85,.3,2.3,.5,3.05,.5,CR,r=.07,grain=2) for g in(-1,1)]
m.box(0,3.3,-.4,6.5,.25,6.0,CR,r=.07); [(m.box(g*3.1,3.5,-.4,.25,.4,5.9,CR,r=.05),m.box(0,3.5,-.4+g*2.85,6.4,.4,.25,CR,r=.05)) for g in(-1,1)]; m.box(0,3.5,-.4,6.0,.06,5.4,(.3,.29,.3),r=0,rough=.95)
m.box(0,.3,2.33,4.5,2.55,.2,CR,r=.04)
for i in range(11): m.box(0,.33+i*.215,2.42,4.05,.19,.1,ST,r=.045,metal=.55,rough=.35)
m.box(0,2.66,2.5,4.3,.3,.32,ST,r=.1,metal=.5); [m.box(-1.75+i*.5,.33,2.49,.3,.22,.03,YL if i%2 else INK,r=0) for i in range(8)]; m.box(0,1.0,2.5,.5,.08,.1,YL,r=.01,metal=.6)
[m.window(2.98,1.5,z,1.0,.8,side=math.pi/2) for z in(-1.9,.6)]; [m.window(-2.98,1.5,z,1.0,.8,side=-math.pi/2) for z in(-1.9,.6)]
M=m.M; m.M=tr(0,4.95,1.9); m.box(-.5,-1.35,0,.14,.9,.2,INK,r=.02); m.box(.5,-1.35,0,.14,.9,.2,INK,r=.02); m.tyre(0,.0,0,1.15,.34,M=F); m.M=M
[m.light(g*2.5,3.0,2.5,.11,LIT,2.) for g in(-1,1)]; m.box(1.9,3.56,-1.9,1.3,.75,1.1,MT,metal=.5,rough=.4); m.ring(1.9,4.33,-1.9,.36,.05,INK,n=18,m=6); [m.box(1.9,4.31,-1.9,.7,.04,.07,INK,r=0,yaw=a) for a in(0,1.05,2.1)]
m.pipe([(-2,3.5,-2),(-2,4.5,-2),(-2,4.7,-1.6)],.17,MT,metal=.6,rough=.35); m.pipe([(-1.3,3.5,-2.2),(-1.3,4.1,-2.2)],.12,MT,metal=.6); m.turn(-1.3,4.1,-2.2,[(.12,0),(.25,.08),(.04,.25)],MT,n=12,metal=.6)
m.drum(3.0,.3,2.95,RD,r=.28,h=.75); m.drum(2.4,.3,3.1,T,r=.28,h=.75); m.ring(-3.0,.5,3.0,.3,.14,RUB,n=18,m=8,rough=.85); m.ring(-3.0,.76,3.02,.3,.14,RUB,n=18,m=8,rough=.85); m.done('gar')
# ---------------- slap tower: foot, head, glove
m=Model(); m.base(3.2,3.2); m.box(0,.3,0,2.3,.6,2.3,D,r=.1,grain=3); random.seed(2)
for i in range(18): a=i/18*math.tau; m.box(1.42*math.cos(a),.3+(i%2)*.02,1.42*math.sin(a),.28,.24,.5,(.55,.44,.28),r=.1,yaw=-a,rough=.95,grain=2)
for i in range(15): a=(i+.5)/15*math.tau; m.box(1.3*math.cos(a),.52,1.3*math.sin(a),.28,.24,.5,(.60,.49,.32),r=.1,yaw=-a,rough=.95,grain=2)
for a in(-1,1):
    for b in(-1,1): m.rod((a*.75,.85,b*.75),(a*.42,3.75,b*.42),.085,CR,n=8)
for i in range(4):
    y0=.95+i*.7;y1=y0+.7;k0=.75-.33*(y0-.85)/2.9;k1=.75-.33*(y1-.85)/2.9
    for q in range(4): c=[(1,1),(-1,1),(-1,-1),(1,-1)]; A=c[q];B=c[(q+1)%4]; m.rod((A[0]*k0,y0,A[1]*k0),(B[0]*k1,y1,B[1]*k1),.045,T,n=6); m.rod((A[0]*k1,y1,A[1]*k1),(B[0]*k1,y1,B[1]*k1),.05,CR,n=6)
m.post(0,3.7,0,.75,.16,MT,metal=.6,n=24); m.box(.0,.9,0,.8,.7,.8,ST,metal=.4); m.light(.25,1.6,.25,.08,(.2,1,.3)); m.done('tow'); ground=False
m.box(0,-.05,-.1,1.5,1.05,1.45,T,r=.16); m.box(0,.95,-.1,1.7,.14,1.65,CR,r=.05); m.box(0,-.1,-.1,1.6,.15,1.55,D,r=.05); [m.window(g*.76,.35,-.15,.7,.4,side=g*math.pi/2,bars=0) for g in(-1,1)]; m.turn(0,.42,.6,[(.5,0),(.52,.12),(.42,.22),(.38,.2)],MT,n=22,M=F,metal=.7,rough=.3); [m.rivets([(.5*math.cos(a),.42+.5*math.sin(a),.72) for a in [i/8*math.tau for i in range(8)]],.045)]
m.rod((.45,1.05,-.5),(.45,2.0,-.5),.03,INK,n=6); m.light(-.35,1.08,-.35,.13,(1,.5,.05),3.); m.box(-.0,.1,-.95,.9,.6,.3,ST,r=.04,metal=.4); m.done('towH')
def glove(m,c=T):
    m.ball(0,0,.05,.74,c,n=24,sy=.92,rough=.28); m.ball(0,.12,.42,.52,c,n=20,sy=.95,rough=.28); m.M=m.M@rot('Z',-.3); m.ball(.56,.05,.12,.30,c,n=16,sy=1.0,sz=1.5,rough=.28); m.M=m.M@rot('Z',.3); m.turn(0,0,-.95,[(.44,0),(.52,.08),(.48,.38)],CR,n=22,M=F,rough=.5); m.ring(0,0,-.62,.5,.06,D,M=F,n=22,m=8); [m.box(0,.44,-.9+i*.13,.3,.05,.06,INK,r=.01) for i in range(3)]; m.ring(0,.1,.2,.70,.018,D,M=rot('X',.25),n=26,m=5)
glove(m); m.done('glv')
# ---------------- fist silo: ground works, and the fist on its rocket
ground=True; m=Model(); m.turn(0,0,0,[(3.1,0),(3.15,.1),(3.05,.3),(2.9,.34)],CON,n=40,grain=2,rough=.9); m.turn(0,.3,0,[(2.55,0),(2.6,.1),(2.6,1.9),(2.75,2.0),(2.75,2.35),(2.65,2.45),(1.75,2.45),(1.7,2.35),(1.7,.4),(0,.4)],D,n=40,smooth=.5,grain=3)
for i in range(20): a=i/20*math.tau; M=m.M; m.M=rot('Y',a); m.box(0,2.32,2.72,.44,.34,.1,YL if i%2 else INK,r=.01); m.M=M
for i in range(10): a=i/10*math.tau; M=m.M; m.M=rot('Y',a); m.box(0,.4,2.62,.25,1.85,.22,CR,r=.04,grain=2); m.M=M
for i in range(6): a=(i+.5)/6*math.tau; M=m.M; m.M=rot('Y',a); m.box(0,2.72,2.25,1.35,.14,1.15,MT,r=.05,tilt=-.95,metal=.55,rough=.35,taper=1); m.M=M
for g in(-1,1):
    for h in(-1,1):
        for a in(-.14,.14):
            for b in(-.14,.14): m.rod((g*2.4+a,.3,h*2.4+b),(g*2.4+a*.7,4.3,h*2.4+b*.7),.04,YL,n=6)
        for i in range(7): y=.5+i*.54; m.rod((g*2.4-.13,y,h*2.4-.13),(g*2.4+.13,y+.5,h*2.4-.13),.025,YL,n=5); m.rod((g*2.4+.13,y,h*2.4+.13),(g*2.4-.13,y+.5,h*2.4+.13),.025,YL,n=5); m.rod((g*2.4+.13,y,h*2.4-.13),(g*2.4+.13,y+.5,h*2.4+.13),.025,YL,n=5)
        m.box(g*2.4,4.28,h*2.4,.42,.1,.42,INK,r=.02); m.light(g*2.4,4.38,h*2.4,.12)
m.box(2.3,.3,0,.9,1.0,.9,ST,r=.06,metal=.4); m.box(2.78,.95,0,.06,.22,.6,(.1,1,.5),r=.01,lit=1.6); m.done('sil'); ground=False
m.turn(0,-1.9,0,[(.55,0),(.8,.1),(1.02,.35),(1.02,2.3),(1.1,2.36),(1.1,2.62),(.95,2.7)],CR,n=30,smooth=.4,rough=.4); [m.ring(0,y,0,1.03,.04,D,n=30,m=6) for y in(-1.2,-.4)]
for i in range(4): M=m.M; m.M=rot('Y',i*math.pi/2+.78); m.plate([(1.0,-1.9),(1.55,-2.0),(1.5,-1.2),(1.0,-.6)],-.06,.06,T); m.M=M
m.box(0,.55,0,1.9,1.5,1.5,T,r=.42,rough=.35); m.box(0,1.0,.15,2.0,1.1,1.5,T,r=.4,rough=.35)
for i in range(4): x=-.78+i*.52; m.ball(x,1.9,.45,.34,T,n=16,sz=1.15,rough=.35); m.box(x,.95,.78,.5,1.0,.55,T,r=.2,rough=.35); m.ball(x,1.05,.98,.27,T,n=14,rough=.35)
m.rod((1.05,.75,.35),(.15,.98,1.28),.27,T,e=.1,n=14,rough=.35); m.ball(.12,.98,1.28,.29,T,n=14,rough=.35); m.done('fist')
# ---------------- vehicles: two tracks, hulls, turrets, guns
def tracks(m,x,L=3.1,H=.84,w=.62,wheels=5):
    for g in(-1,1):
        R=H/2; c=L/2-R; path=[]; n=46; per=2*math.pi*R+4*c
        for i in range(n):
            s=i/n*per
            if s<2*c: path.append((-c+s,0,0))
            elif s<2*c+math.pi*R: a=(s-2*c)/R; path.append((c+R*math.sin(a),R-R*math.cos(a),a))
            elif s<4*c+math.pi*R: path.append((c-(s-2*c-math.pi*R),2*R,math.pi))
            else: a=(s-4*c-math.pi*R)/R; path.append((-c-R*math.sin(a),R+R*math.cos(a),math.pi+a))
        for z,y,a in path:
            M=m.M; m.M=M@tr(g*x,y+.05,z)@rot('X',-a); m.box(0,-.045,0,w,.09,per/n*.82,RUB,r=.015,rough=.75); m.box(0,-.1,0,w*.9,.06,.05,RUB,r=.0); m.M=M
        for i in range(wheels):
            z=-c+2*c*i/(wheels-1); q=rot('Z',math.pi/2); r=R*.72 if 0<i<wheels-1 else R*.86; m.turn(g*(x-w*.42*0),.05+ (r+.07 if 0<i<wheels-1 else R),z,[(r*.9,-w*.42),(r,-w*.36),(r,w*.36),(r*.9,w*.42)],ST,n=18,M=q,metal=.4,rough=.5); [m.turn(g*x+k*w*.43,.05+(r+.07 if 0<i<wheels-1 else R),z,[(r*.5,-.03),(r*.42,.05),(0,.07)],T,n=14,M=rot('Z',-k*math.pi/2)) for k in(-1,1)]
        m.box(g*x,H*.35,0,w*.5,H*.35,2*c,INK,r=.03)
ground=True; m=Model(); tracks(m,1.05)
m.box(0,.42,0,1.55,.62,2.9,D,r=.12,grain=4); m.box(0,.9,-.05,1.75,.38,2.7,T,r=.14,taper=.86,grain=4); [m.box(g*1.06,.98,-.02,.74,.07,3.25,T,r=.03,grain=4) for g in(-1,1)]; [m.box(g*1.06,.72,z,.74,.32,.06,T,r=.02,tilt=-.3*z/abs(z)) for g in(-1,1) for z in(1.62,-1.62)]
m.box(0,.55,1.45,1.5,.5,.12,T,r=.04,tilt=-.5,grain=4); [(m.turn(g*.6,.98,1.42,[(.13,0),(.16,.05),(.15,.14)],INK,n=14,M=F),m.turn(g*.6,.98,1.54,[(.12,0),(.1,.04)],LIT,n=14,M=F,lit=2.)) for g in(-1,1)]
m.box(0,1.2,-1.0,1.1,.16,.8,ST,r=.03,metal=.4); [m.box(-.4+i*.2,1.34,-1.0,.1,.05,.7,INK,r=.01) for i in range(5)]; [m.pipe([(g*.68,1.1,-1.2),(g*.68,1.1,-1.65),(g*.68,1.45,-1.75)],.09,MT,metal=.7,rough=.35) for g in(-1,1)]; m.box(1.06,1.05,-.9,.5,.3,.8,WD,r=.03,grain=1); m.rod((-1.25,1.1,-.9),(-1.25,1.1,.7),.05,MT,metal=.6,n=8); m.done('tnk')
ground=False # the pudding: fluted cream mould, sauce, a cherry
m.post(0,-.1,0,1.08,.16,MT,n=30,metal=.6); m.turn(0,0,0,[(1.0,0),(1.06,.1),(.98,.45),(.84,.8),(.62,1.0),(.3,1.06),(0,1.07)],CR,n=60,flute=.09,smooth=.3,rough=.3); m.turn(0,.80,0,[(.90,-.05),(.86,.07),(.66,.22),(.3,.29),(0,.3)],(.28,.075,.02),n=40,smooth=.2,rough=.12)
for i in range(9): a=i/9*math.tau+.2; l=[.35,.2,.45,.28][i%4]; m.ball(.9*math.sin(a),.8-l*.4,.9*math.cos(a),.12,(.28,.075,.02),n=10,sy=1.1+l*2.4,rough=.12)
m.ball(0,1.22,-.05,.2,RD,n=16,rough=.1); m.rod((0,1.38,-.05),(.12,1.7,-.1),.02,(.05,.18,.03),n=5); m.box(0,.28,.92,.62,.5,.3,T,r=.1,grain=4); m.turn(.55,.72,-.45,[(.24,0),(.26,.06),(.2,.14),(0,.17)],ST,n=18,metal=.5); m.done('tnkT')
m.turn(0,0,0,[(.24,0),(.26,.1),(.22,.2),(.19,.3),(.18,1.35),(.25,1.4),(.29,1.45),(.3,1.75),(.27,1.82),(.19,1.84),(.17,1.6)],T,n=22,M=F,grain=4,rough=.4); m.ring(0,0,1.5,.3,.03,CR,M=F,n=20,m=6); m.ring(0,0,1.7,.3,.03,CR,M=F,n=20,m=6); m.done('tnkG')
# dozer
ground=True; m=Model(); tracks(m,1.1,L=3.0,H=.95,w=.66); m.box(0,.55,-.1,1.55,.75,2.6,D,r=.1,grain=4); m.box(0,1.2,.55,1.3,.62,1.35,T,r=.14,grain=4); [m.box(0,1.28+i*.12,1.23,1.0,.06,.06,INK,r=.01) for i in range(4)]; [m.box(g*.66,1.35,.55,.05,.3,.9,INK,r=.01) for g in(-1,1)]
m.box(0,1.2,-.85,1.5,.5,1.3,T,r=.08,grain=4); [m.box(a*.68,1.6,-.85+b*.56,.11,1.15,.11,INK,r=.02) for a in(-1,1) for b in(-1,1)]; m.box(0,1.68,-.85,1.3,1.0,1.06,GL,r=.03,rough=.08,lit=.12); m.box(0,2.7,-.85,1.8,.17,1.6,T,r=.07); m.box(0,2.85,-.85,1.2,.1,1.0,CR,r=.04); m.light(.45,2.93,-.6,.14,(1,.45,.03),3.); [m.turn(g*.55,2.62,.02,[(.09,0),(.13,.1)],LIT,n=12,M=F,lit=2.) for g in(-1,1)]
m.pipe([(.42,1.75,.75),(.42,2.55,.75),(.42,2.68,.65)],.09,MT,metal=.7,rough=.35); m.box(0,.9,-1.55,1.2,.7,.35,YL,r=.06); [m.rod((g*.95,.65,-.2),(g*.95,.65,.9),.12,YL,n=10) for g in(-1,1)]; m.done('dzr'); ground=False
q=[(.0,.42),(-.08,.1),(.02,-.2),(.22,-.5)] # blade: bent plate, x across
for (z0,y0),(z1,y1) in zip(q,q[1:]): c=((z0+z1)/2,(y0+y1)/2); m.box(0,c[1]-math.hypot(z1-z0,y1-y0)/2-.02,c[0],3.5,math.hypot(z1-z0,y1-y0)+.06,.14,YL,r=.03,tilt=math.atan2(z0-z1,y0-y1),rough=.4)
m.box(0,-.62,.24,3.6,.14,.2,MT,r=.03,metal=.75,rough=.3); [m.box(-1.5+i*.5,-.7,.33,.22,.1,.24,MT,r=.02,metal=.75,rough=.3) for i in range(7)]; [m.box(g*1.72,-.5,.1,.1,.98,.45,YL,r=.03) for g in(-1,1)]; [m.box(g*.9,-.35,-.25,.16,.6,.4,INK,r=.03) for g in(-1,1)]; [m.box(-1.4+i*.4,.3,-.01,.2,.14,.17,INK if i%2 else YL,r=0) for i in range(8)]; m.done('dzrB')
# catapult
ground=True; m=Model()
for g in(-.7,.7): m.box(g,.5,0,.26,.34,3.1,WD,r=.04,grain=1,rough=.8)
for z in(-1.4,-.5,.5,1.4): m.box(0,.55,z,1.7,.24,.26,WL,r=.03,grain=1,rough=.8)
[m.box(-.5+i*.25,.8,0,.23,.07,1.9,WL,r=.015,grain=1,rough=.8) for i in range(5)]
for g in(-1,1):
    for z in(-1,1):
        M=m.M; m.M=tr(g*1.03,.53,z)@rot('Z',math.pi/2); m.ring(0,0,0,.43,.085,WD,n=24,m=8,grain=1); m.ring(0,0,0,.51,.03,MT,n=24,m=6,metal=.7,rough=.35)
        for i in range(8): a=i/8*math.tau; m.rod((.1*math.cos(a),0,.1*math.sin(a)),(.42*math.cos(a),0,.42*math.sin(a)),.04,WL,n=6)
        m.post(0,-.15,0,.13,.3,T,n=14); m.M=M
    m.rod((-1.0,.53,g),(1.0,.53,g),.07,MT,metal=.6,n=10)
m.rod((0,.65,1.5),(0,.45,2.3),.07,WD,n=8,grain=1); m.ring(0,.43,2.42,.13,.04,MT,n=14,m=6,metal=.7); [m.ball(x,1.0+.0*i,-1.25,.3,(.20,.13,.09),n=12,rough=.9,grain=2) for i,x in enumerate((-.45,.12))]; m.done('cat'); ground=False
m.post(0,-.02,0,.85,.14,MT,n=26,metal=.6); m.box(0,.1,0,1.5,.24,1.5,T,r=.07,grain=3); [(m.rod((g*.62,.25,-.55),(g*.62,1.45,.25),.11,WD,n=8,grain=1),m.rod((g*.62,.25,.6),(g*.62,1.45,.3),.11,WD,n=8,grain=1),m.ring(g*.62,1.42,.28,.16,.05,MT,M=rot('Z',math.pi/2),n=14,m=6,metal=.7),m.box(g*.62,.7,.0,.12,.12,.9,WL,r=.02,grain=1)) for g in(-1,1)]; m.rod((-.85,1.42,.28),(.85,1.42,.28),.13,CR,n=14); m.rod((-.9,.55,.1),(.9,.55,.1),.11,(.62,.5,.3),n=14,rough=.95); [m.ring(x,.55,.1,.13,.025,WL,M=rot('Z',math.pi/2),n=12,m=5) for x in(-.3,-.15,0,.15,.3)]; m.done('catT')
m.rod((0,-.3,0),(0,2.2,0),.13,WL,r2=.1,n=10,grain=1); [m.ring(0,y,0,.14,.03,MT,n=14,m=6,metal=.7) for y in(.1,.9,1.7)]; m.turn(0,2.15,.02,[(.1,0),(.38,.1),(.56,.32),(.58,.42),(.5,.42),(.34,.2),(0,.14)],CR,n=24,smooth=.3,rough=.4); m.done('catA')
# blimp
n=32; prof=[(0,-2.75),(.32,-2.66),(.78,-2.25),(1.12,-1.55),(1.32,-.6),(1.36,.2),(1.25,1.1),(1.0,1.85),(.62,2.45),(.24,2.72),(0,2.78)]; Z=F; M=m.M; m.M=tr(0,1.6,0); m.turn(0,0,0,prof,T,n=n,M=Z,smooth=.2,rough=.32)
for i in range(8):
    a=i/8*math.tau
    for (r0,z0),(r1,z1) in zip(prof,prof[1:]): m.rod((r0*1.005*math.cos(a),r0*1.005*math.sin(a),z0),(r1*1.005*math.cos(a),r1*1.005*math.sin(a),z1),.028,CR,e=.001,n=5)
for z,r in((-1.55,1.13),(.2,1.365),(1.85,1.01)): m.ring(0,0,z,r,.045,CR,M=Z,n=n,m=6)
m.turn(0,0,2.66,[(.3,0),(.26,.1),(.12,.2),(0,.24)],YL,n=18,M=Z,metal=.5)
for i in range(4): m.M=tr(0,1.6,0)@rot('Z',i*math.pi/2); m.plate([(.45,-2.75),(1.5,-3.0),(1.55,-2.3),(.85,-1.55)],-.05,.05,D,M=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)))); m.plate([(1.25,-3.02),(1.56,-3.06),(1.6,-2.3),(1.3,-2.2)],-.065,.065,CR,M=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1))))
m.M=M; m.box(0,-.38,.1,.92,.62,1.7,WD,r=.14,grain=1,rough=.6); m.box(0,-.05,.1,.98,.26,1.6,GL,r=.05,lit=.5,rough=.1); [m.box(g*.49,-.08,.1+k*.38,.05,.32,.07,CR,r=.01) for g in(-1,1) for k in(-2,-1,0,1,2)]; m.box(0,.2,.1,1.05,.1,1.8,CR,r=.04)
[m.rod((g*.42,.25,z),(g*.6,.55,z*1.15),.025,INK,n=5) for g in(-1,1) for z in(-.6,.1,.8)]; [(m.turn(g*.8,-.1,-.35,[(.08,0),(.2,.1),(.2,.5),(.1,.65)],MT,n=14,M=Z,metal=.6),m.rod((g*.45,-.05,-.1),(g*.8,-.08,-.05),.05,INK,n=6)) for g in(-1,1)]; m.rod((0,1.6,-2.7),(0,1.6,-2.95),.1,INK,n=10); m.done('blp')
# motor bike and its wheel
ground=True; m=Model(); m.box(0,.36,.02,.3,.36,.5,ST,r=.05,metal=.6,rough=.35); [m.box(0,.44+i*.06,.05,.42,.025,.42,MT,r=.005,metal=.8,rough=.3) for i in range(5)]; m.rod((0,.62,.12),(0,.86,.06),.13,MT,n=14,metal=.7); [m.ring(0,.66+i*.05,.1-i*.01,.15,.015,MT,n=14,m=5,metal=.8) for i in range(4)]; [m.turn(g*.15,.5,-.06,[(.15,0),(.15,.04),(.1,.08)],MT,n=18,M=rot('Z',-g*math.pi/2),metal=.8,rough=.25) for g in(-1,1)]
m.pipe([(0,1.0,.42),(0,.92,-.1),(0,.72,-.45)],.045,INK,n=8); m.pipe([(0,.95,.45),(0,.4,.35),(0,.32,-.2),(0,.72,-.45)],.04,INK,n=8); [m.rod((g*.13,.4,-.72),(g*.1,.45,-.1),.035,MT,metal=.6,n=8) for g in(-1,1)]; [m.rod((g*.14,.42,-.66),(g*.13,.86,-.5),.04,YL,n=8) for g in(-1,1)]
m.turn(0,.84,.2,[(0,-.4),(.13,-.36),(.2,-.2),(.22,0),(.2,.2),(.12,.34),(0,.38)],T,n=22,M=F,rough=.18); m.post(0,1.04,.25,.05,.05,MT,n=12,metal=.8); m.box(0,.93,.2,.05,.13,.6,CR,r=.02,rough=.2); m.box(0,.84,-.38,.3,.12,.55,INK,r=.05,rough=.6); m.box(0,.9,-.72,.26,.1,.35,INK,r=.05,tilt=.25); 
for a in range(7): q=.25+a*.28; m.box(0,.4+.47*math.sin(q)-.02,-.72-.47*math.cos(q),.24,.035,.16,T,r=.01,tilt=q-math.pi/2,rough=.2)
for a in range(5): q=.75+a*.3; m.box(0,.4+.46*math.sin(q)-.02,.72+.46*math.cos(q),.2,.03,.16,T,r=.01,tilt=math.pi/2-q,rough=.2)
for g in(-1,1): m.rod((g*.13,.4,.72),(g*.12,1.08,.45),.04,MT,metal=.85,rough=.2,n=10); m.rod((g*.13,.4,.72),(g*.125,.7,.6),.06,INK,n=10); m.pipe([(g*.1,1.1,.44),(g*.25,1.2,.4),(g*.46,1.16,.28)],.025,MT,metal=.8,n=8); m.rod((g*.33,1.18,.35),(g*.48,1.155,.27),.04,INK,n=10); m.rod((g*.3,1.2,.38),(g*.34,1.36,.36),.012,INK,n=5); m.ball(g*.35,1.4,.36,.06,MT,n=10,metal=.9,rough=.1,sz=.3); m.pipe([(g*.14,.72,.2),(g*.24,.5,.28),(g*.24,.34,.05),(g*.22,.38,-.5)],.04,MT,metal=.9,rough=.15,n=8); m.rod((g*.22,.37,-.35),(g*.24,.46,-1.02),.065,MT,r2=.08,metal=.9,rough=.15,n=12)
m.turn(0,1.0,.58,[(.05,0),(.14,.07),(.155,.15),(.14,.17)],MT,n=18,M=F,metal=.8,rough=.2); m.turn(0,1.0,.75,[(.13,0),(.1,.03)],LIT,n=18,M=F,lit=2.5); m.box(0,.82,-1.12,.16,.08,.06,(1,.06,.03),r=.02,lit=2.); m.box(0,.62,-1.14,.2,.13,.03,YL,r=.01); m.done('bik')
ground=False; m.M=rot('Z',math.pi/2); m.ring(0,0,0,.33,.085,RUB,n=30,m=10,rough=.85); m.ring(0,0,0,.25,.025,MT,n=26,m=6,metal=.85,rough=.25); m.turn(0,0,0,[(.06,-.12),(.07,-.1),(.07,.1),(.06,.12)],MT,n=14,metal=.8); [m.turn(0,g*.07,0,[(.15,-.008),(.15,.008)],MT,n=20,metal=.9,rough=.3) for g in(-1,1)]
for i in range(12): a=i/12*math.tau; m.rod((.05*math.cos(a+.25),.05*(-1)**i,.05*math.sin(a+.25)),(.25*math.cos(a),0,.25*math.sin(a)),.009,MT,n=5,metal=.9)
for i in range(30): a=i/30*math.tau; m.box(.405*math.cos(a),-.06,.405*math.sin(a),.035,.12,.045,RUB,r=0,yaw=-a,rough=.9)
m.done('whl')
json.dump(OUT,open(sys.argv[-1],'w'))
