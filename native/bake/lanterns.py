# The crew, the creatures and the finds of Thawbreakers, ten units a metre, built from rounded pieces. x right, y up, z to the front, one unit a metre.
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
F=rot('X',math.pi/2); IRN=(.055,.045,.08); BRS=(1,.60,.16); LEA=(.20,.10,.05); CRM=(.92,.85,.70); ground=False
# ---- the crew: lantern, coat, scarf, boot, mitten.  front is +z, feet on 0
m=Model(); m.box(0,0,0,3.9,.35,3.9,IRN,r=.12,metal=.5,rough=.4); m.box(0,.3,0,3.3,.25,3.3,IRN,r=.08,metal=.5,rough=.4); m.box(0,.5,0,2.75,2.55,2.75,T,r=.12,lit=.8,rough=.2)
for a in(-1,1):
    for b in(-1,1): m.rod((a*1.5,.4,b*1.5),(a*1.5,3.1,b*1.5),.17,IRN,n=10,metal=.5,rough=.4); m.ball(a*1.5,.5,b*1.5,.24,BRS,n=10,metal=.8,rough=.25); m.ball(a*1.5,3.0,b*1.5,.24,BRS,n=10,metal=.8,rough=.25)
for s2 in range(4): M=m.M; m.M=rot('Y',s2*math.pi/2); m.box(0,.5,1.42,2.9,.2,.16,IRN,r=.05,metal=.5); m.box(0,2.85,1.42,2.9,.2,.16,IRN,r=.05,metal=.5); m.M=M
m.box(0,3.05,0,4.5,.3,4.5,IRN,r=.12,metal=.5,rough=.4)
hp=[(2.15,0),(2.05,.2),(1.45,.7),(.95,1.25),(.8,1.35)]; m.turn(0,3.3,0,[(r*1.41,h) for r,h in hp],IRN,n=4,M=rot('Y',math.pi/4),smooth=.8,metal=.5,rough=.42)
m.turn(0,4.6,0,[(.85,0),(.85,.5),(1.05,.58),(1.0,.75),(.4,1.0),(0,1.05)],IRN,n=18,metal=.5,rough=.4); [m.box(.84*math.cos(a),4.75,.84*math.sin(a),.1,.26,.22,(1,.55,.15),r=.0,yaw=-a,lit=1.5) for a in [i/8*math.tau for i in range(8)]]; m.ring(0,6.05,0,.48,.09,BRS,M=F,n=20,m=8,metal=.85,rough=.2); m.ball(0,5.65,0,.2,BRS,n=10,metal=.85); m.done('lan')
m=Model() # coat with folds
def skirt(pts,n=48,fl=9,amp=.07):
    bm=bmesh.new(); R=[]
    for q,(r,h) in enumerate(pts): k=amp*(1-q/(len(pts)-1))**1.2; R.append([bm.verts.new((math.cos(a)*r*(1+k*math.cos(a*fl))*1.05,h,math.sin(a)*r*(1+k*math.cos(a*fl))*.9)) for a in [i/n*math.tau for i in range(n)]])
    for A,B in zip(R,R[1:]):
        for i in range(n): bm.faces.new((A[i],B[i],B[(i+1)%n],A[(i+1)%n]))
    bm.faces.new(R[0]); bm.faces.new(R[-1][::-1]); bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); return bm
m.put(skirt([(2.35,1.35),(2.4,1.5),(2.1,2.1),(1.78,2.8),(1.6,3.2)]),T,smooth=.3,rough=.85,grain=2); m.put(skirt([(2.42,1.3),(2.47,1.36),(2.46,1.62),(2.36,1.68)]),CRM,smooth=.3,rough=.95)
m.put(skirt([(1.62,3.1),(1.72,3.6),(1.66,4.2),(1.3,4.8),(.9,5.1)],amp=.02),T,smooth=.3,rough=.85,grain=2)
m.turn(0,2.9,0,[(1.72,0),(1.8,.06),(1.8,.42),(1.72,.48)],LEA,n=30,M=Matrix.Diagonal((1.03,1,.92,1)),rough=.5); m.box(0,2.86,1.66,.75,.56,.2,BRS,r=.06,metal=.85,rough=.2); m.box(0,2.99,1.72,.42,.3,.2,LEA,r=.03); m.box(1.25,2.55,1.15,.75,.8,.45,LEA,r=.12,yaw=.75,rough=.6); m.box(1.27,3.05,1.2,.8,.25,.5,LEA,r=.06,yaw=.75,rough=.6)
m.box(.14,3.3,1.52,.12,1.5,.12,T,r=.03,tilt=-.12); [m.ball(-.28,3.5+i*.48,1.63-i*.07,.12,BRS,n=10,metal=.85,rough=.2,sz=.5) for i in range(3)]
for g in(-1,1): m.ball(g*1.42,4.25,0,.62,T,n=16,rough=.85,grain=2); m.box(g*.5,4.35,1.15,.75,.12,.7,T,r=.04,tilt=.9,roll=g*.3,rough=.85)
m.done('coat')
m=Model(); random.seed(5)
for i in range(3): m.ring(0,.25+i*.28,0,1.35-.08*i,.27,T,n=30,m=9,M=rot('Z',(.08,-.07,.05)[i]),rough=.95,grain=2)
m.ball(.5,.2,1.25,.38,T,n=12,rough=.95); m.done('scf')
m=Model(); m.ball(0,.55,.25,.68,LEA,n=18,sy=.8,sz=1.45,rough=.45); m.rod((0,.5,-.2),(0,1.7,-.2),.52,LEA,n=16,rough=.5); m.rod((0,1.5,-.2),(0,1.85,-.2),.62,CRM,n=16,rough=.95); m.box(0,-.02,.25,1.2,.2,1.9,(.03,.02,.02),r=.08,rough=.9); m.ring(0,1.0,-.2,.54,.06,BRS,n=16,m=6,metal=.7); m.done('boot')
m=Model(); m.ball(0,0,0,.6,LEA,n=16,sy=1.15,rough=.6); m.ball(.42,.1,.3,.26,LEA,n=10,rough=.6); m.rod((0,-.9,0),(0,-.45,0),.62,CRM,n=16,rough=.95); m.done('mit')
# ---- creatures
m=Model(); # ice crawler's shell
for i in range(5): z=-2.3+i*1.05; r=(1.7,2.25,2.5,2.4,1.9)[i]; m.turn(0,2.5,z,[(r*.96,-.55),(r,-.35),(r*.98,.3),(r*.86,.6)],T,n=26,M=F@Matrix.Diagonal((1,1,.74,1)),smooth=.4,rough=.35)
m.ball(0,2.35,0,2.35,D,n=24,sy=.62,sz=1.45,rough=.5); m.ball(0,2.7,2.35,1.75,T,n=22,sy=.8,sz=.75,rough=.35); m.box(0,3.55,2.9,2.9,.35,.5,D,r=.15,tilt=.3)
for g in(-1,1): m.turn(g*.75,1.75,3.1,[(.3,0),(.26,.5),(.05,1.0)],CRM,n=10,M=rot('Z',-g*.3)@rot('X',2.0),rough=.3); [m.ball(g*1.9,2.15,-2+i*2,.42,D,n=12) for i in range(3)]
m.done('cry')
m=Model(); m.turn(0,0,0,[(.34,0),(.42,.4),(.3,1.6),(.36,2.0),(.1,2.1)],T,n=12,rough=.4); m.turn(0,2.0,0,[(.34,0),(.25,.5),(.03,1.9)],D,n=12,M=rot('Z',-2.5),rough=.35); m.done('leg')
m=Model() # mushroom cap and stem
m.turn(0,0,0,[(.1,.0),(3.6,-.05),(3.95,.1),(4.0,.35),(3.75,1.15),(3.1,2.2),(2.1,3.0),(.9,3.42),(0,3.5)],T,n=40,smooth=.25,rough=.3); m.turn(0,-.25,0,[(1.2,-.3),(3.55,.15),(3.6,.25),(1.2,.25)],(.95,.72,.80),n=40,smooth=.3,rough=.9)
for i in range(28): a=i/28*math.tau; m.box(2.35*math.cos(a),-.42,2.35*math.sin(a),2.3,.35,.07,(.80,.50,.62),r=0,yaw=-a,rough=.95)
random.seed(11)
for a,h,r in((.5,.55,.62),(1.5,.75,.5),(2.4,.5,.7),(3.4,.8,.45),(4.2,.5,.6),(5.3,.68,.55),(.1,1.05,.5),(1.9,1.15,.42),(3.9,1.18,.48)): q=3.95*math.cos(h*1.25); y=3.5*math.sin(h*1.25); m.ball(q*math.sin(a),y*.98,q*math.cos(a),r,(1,.86,.55),n=14,sy=.45,rough=.5,lit=.35)
m.done('cap')
m=Model(); m.turn(0,0,0,[(1.5,0),(2.0,.35),(2.05,1.1),(1.7,2.4),(1.45,3.6),(1.5,4.3)],(.93,.84,.66),n=26,smooth=.3,rough=.7); m.turn(0,3.1,0,[(1.5,0),(2.3,-.4),(2.35,-.3),(1.5,.25)],(.98,.92,.80),n=26,smooth=.3,rough=.9); [m.ball(g*.55,1.45,1.95,.2,(1,.5,.45),n=8,sz=.4) for g in(-1.6,1.6)]; m.rod((-.35,1.55,1.98),(.35,1.55,1.98),.07,(.12,.03,.05),n=6); m.done('stm')
m=Model() # clockwork beetle
for g in(-1,1):
    bm=bmesh.new(); bmesh.ops.create_uvsphere(bm,u_segments=28,v_segments=14,radius=1); bmesh.ops.delete(bm,geom=[v for v in bm.verts if v.co.z<-.02 or v.co.x*g<-.01],context='VERTS'); bmesh.ops.transform(bm,matrix=tr(g*.1,1.9,-.35)@Matrix.Diagonal((3.05,3.5,3.7,1))@rot('X',-math.pi/2),verts=bm.verts); bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    for f in bm.faces:
        if f.normal.dot(f.calc_center_median()-Vector((0,1.5,-.35)))<0: f.normal_flip()
    m.put(bm,T,smooth=.2,metal=.75,rough=.28)
m.turn(0,1.35,-.35,[(3.0,0),(3.3,.12),(3.3,.5),(3.0,.62)],D,n=36,M=Matrix.Diagonal((1,1,1.2,1)),metal=.7,rough=.35); [m.ball(3.28*math.cos(a),1.65,-.35+3.94*math.sin(a),.17,CRM,n=8,metal=.8,rough=.25) for a in [i/18*math.tau for i in range(18)]]
q=[(1.9+3.55*math.sin(t),-.35+3.75*math.cos(t)) for t in [i/12*math.pi for i in range(13)]]; [m.rod((0,y0,z0),(0,y1,z1),.13,D,e=.001,n=6,metal=.7) for (y0,z0),(y1,z1) in zip(q,q[1:])]
m.ball(0,2.3,3.5,1.45,D,n=22,sy=.9,sz=.8,metal=.65,rough=.35); m.box(0,1.35,4.1,1.6,.35,.7,T,r=.12,metal=.7,rough=.3); [m.box(-.55+i*.37,1.6,4.42,.24,.3,.12,CRM,r=.03,metal=.5) for i in range(4)]
for g in(-1,1): m.rod((g*.5,3.3,3.7),(g*1.0,4.5,4.3),.07,IRN,n=6); m.ball(g*1.0,4.5,4.3,.18,(1,.3,.1),n=10,lit=1.5); [m.ball(g*2.5,1.5,-2.1+i*1.95,.5,IRN,n=12,metal=.6) for i in range(3)]
m.turn(0,5.3,-1.3,[(.5,0),(.5,.15),(.25,.25),(.22,.9)],IRN,n=14,metal=.7); m.done('beet')
m=Model(); m.rod((0,-.2,0),(0,1.3,0),.2,MT,n=12,metal=.85,rough=.2); [m.ring(g*.72,1.9,0,.62,.2,MT,M=F,n=24,m=8,metal=.85,rough=.2) for g in(-1,1)]; m.ball(0,1.7,0,.32,MT,n=12,metal=.85,rough=.2); m.done('wky')
m=Model() # star owl
m.put(skirt([(2.7,.2),(2.8,.4),(2.4,1.8),(2.0,3.0),(1.75,3.9)],fl=10,amp=.09),T,smooth=.3,rough=.8,grain=2); m.ball(0,4.5,0,2.0,T,n=26,sy=.95,rough=.8); [m.ball(g*.78,4.6,1.35,.88,(.80,.74,.95),n=18,sz=.45,rough=.9) for g in(-1,1)]; m.turn(0,4.15,1.75,[(.3,0),(.22,.35),(0,.75)],BRS,n=10,M=rot('X',1.9),rough=.3); [m.box(-.7+i*.7,2.5-abs(i-1)*.0,1.85,.5,.5,.14,(.65,.58,.9),r=.1,rough=.9) for i in range(3)]; [m.box(-.35+i*.7,1.9,2.02,.5,.5,.14,(.65,.58,.9),r=.1,rough=.9) for i in range(2)]
m.turn(0,5.75,-.1,[(2.6,0),(2.7,.1),(2.3,.22),(1.55,.3),(1.2,1.6),(.75,2.7)],D,n=28,smooth=.35,rough=.8,grain=2); m.turn(.12,8.3,-.15,[(.78,0),(.5,.9),(.12,1.9),(0,2.0)],D,n=18,M=rot('Z',-.45)@rot('X',-.2),rough=.8,grain=2); m.turn(0,6.0,-.1,[(1.58,0),(1.64,.1),(1.58,.5),(1.5,.55)],BRS,n=28,metal=.7,rough=.3); m.ball(.98,9.95,-.5,.34,(1,.8,.3),n=12,lit=2.)
def star(x,y,z,r,M=None): p=[]; [p.append(((r if i%2==0 else r*.45)*math.sin(i*math.pi/5),(r if i%2==0 else r*.45)*math.cos(i*math.pi/5))) for i in range(10)]; m.plate(p[::-1],-.05,.05,(1,.78,.28),M=tr(x,y,z)@(M or Matrix.Identity(4)),lit=1.6)
star(0,7.1,1.12,.5,rot('X',-.2)); [star(2.55*math.sin(a),1.1,2.3*math.cos(a),.36,rot('Y',a)@rot('X',-.2)) for a in(-1.1,-.4,.4,1.1,2,3,4)]; m.done('owl')
m=Model(); m.turn(0,0,0,[(.9,0),(.8,.6),(.5,2.0),(.12,3.0),(0,3.05)],T,n=14,M=Matrix.Diagonal((1,1,.4,1)),rough=.8); [m.turn(-.5+i*.5,1.9-i*.1,.1,[(.28,0),(.2,.8),(0,1.3)],D,n=8,M=Matrix.Diagonal((1,1,.4,1)),rough=.8) for i in range(3)]; m.done('wng')
# ---- finds, about two units across; the game turns and shrinks them
K=5
def item(n,f): global m; m=Model(); m.M=Matrix.Scale(K,4); f(m); m.done(n)
def dyn(m): [(m.post(x,-.75,z,.27,1.45,(.85,.07,.05),n=18,b=.05,rough=.5),m.post(x,.68,z,.2,.06,CRM,n=14)) for x,z in((-.27,-.15),(.27,-.15),(0,.3))]; [m.turn(0,y,0,[(.6,0),(.63,.03),(.63,.15),(.6,.18)],IRN,n=24,M=Matrix.Diagonal((1.02,1,1,1))) for y in(-.45,.25)]; m.box(0,-.35,.55,.5,.5,.1,CRM,r=.03); m.pipe([(0,.7,.3),(.05,.95,.3),(.25,1.1,.25)],.045,(.5,.4,.25),n=6)
def bel(m): m.turn(0,-.55,0,[(.95,0),(1.0,.05),(.9,.18),(.72,.45),(.62,.9),(.5,1.2),(.2,1.35),(0,1.37)],BRS,n=34,smooth=.3,metal=.85,rough=.2); m.ball(0,-.6,0,.22,LEA,n=12); m.ring(0,.98,0,.2,.06,BRS,M=F,n=18,m=8,metal=.85); [m.ring(0,y,0,r,.03,BRS,n=34,m=6,metal=.85) for y,r in((-.33,.88),(.3,.64))]
def bts(m):
    for g in(-1,1): m.post(g*.36,-.55,-.15,.28,1.2,(.72,.22,.08),n=18,rough=.5); m.ball(g*.36,-.5,.2,.3,(.72,.22,.08),n=16,sy=.85,sz=1.7,rough=.5); m.post(g*.36,.5,-.15,.36,.3,CRM,n=18,b=.1,rough=.95); m.box(g*.36,-.8,.1,.56,.12,1.05,(.04,.03,.03),r=.05); m.plate([(-.1,-.1),(-.75,.15),(-.6,.3),(-.75,.5),(-.1,.35)],-.03,.03,CRM,M=tr(g*.68,-.1,-.3)@rot('Y',-math.pi/2+math.pi)); [m.ring(g*.36,-.2+i*.22,-.1,.29,.025,CRM,n=16,m=5) for i in range(3)]
def glb(m): m.turn(0,-.95,0,[(1.0,0),(1.02,.1),(.9,.2),(.86,.4),(.75,.45)],WD,n=32,grain=1,rough=.5); m.turn(0,-.55,0,[(.8,0),(.84,.03),(.84,.1),(.78,.13)],BRS,n=32,metal=.85,rough=.2); m.ball(0,-.5,0,.72,CRM,n=20,lo=0,sy=.25,rough=.95); [m.turn(x,-.42,z,[(r,0),(r*.55,h*.5),(r*.7,h*.5),(0,h)],(.10,.35,.16),n=10) for x,z,r,h in((-.25,-.1,.2,.65),(.25,-.2,.17,.5))]; m.box(.1,-.38,.2,.28,.22,.24,(.6,.15,.1),r=.02); m.ball(0,.8,0,.12,BRS,n=10,metal=.85)
def mag(m):
    pts=[(.55*math.cos(a),.1+.55*math.sin(a),0) for a in [i/12*math.pi for i in range(13)]]; m.pipe([(.55,-.45,0)]+pts+[(-.55,-.45,0)],.24,(.85,.07,.05),n=16,rough=.3); [(m.rod((g*.55,-.9,0),(g*.55,-.42,0),.245,(.75,.77,.8),n=18,metal=.9,rough=.2)) for g in(-1,1)]; [m.rod((g*.55,-1.02,0),(g*.55,-1.16,0),.05,(.5,.85,1),n=6,lit=2) for g in(-1,1)]
def dec(m): m.post(0,-1.1,0,.09,.75,WD,n=10,grain=1); m.box(0,-.38,0,1.05,.14,1.05,IRN,r=.04,metal=.5); m.box(0,-.25,0,.78,.85,.78,(1,.62,.2),r=.04,lit=1.9); [m.rod((a*.44,-.3,b*.44),(a*.44,.62,b*.44),.05,IRN,n=8,metal=.5) for a in(-1,1) for b in(-1,1)]; m.box(0,.58,0,1.15,.1,1.15,IRN,r=.04,metal=.5); m.turn(0,.66,0,[(.78,0),(.4,.3),(.2,.42),(0,.46)],IRN,n=4,M=rot('Y',math.pi/4),smooth=.8,metal=.5); m.ring(0,1.2,0,.14,.035,BRS,M=F,n=14,m=6,metal=.85)
def trp(m): m.turn(0,-.62,0,[(.9,0),(.92,.05),(.85,.14),(.3,.16),(.28,.24),(0,.26)],MT,n=32,metal=.75,rough=.35); [m.turn(.78*math.cos(a),-.5,.78*math.sin(a),[(.13,0),(.1,.35),(0,.75)],MT,n=6,M=rot('Y',-a)@rot('Z',.25),metal=.8,rough=.25) for a in [i/12*math.tau for i in range(12)]]; [m.ring(g*1.0,-.52,0,.13,.05,IRN,n=12,m=6,metal=.6) for g in(-1,1)]
def kee(m): m.ring(-.55,0,0,.4,.12,BRS,M=F,n=26,m=10,metal=.9,rough=.18); [m.ball(-.55+.4*math.cos(a),.4*math.sin(a),0,.17,BRS,n=10,metal=.9,rough=.18) for a in(1.57,3.14,4.71)]; m.rod((-.15,0,0),(1.0,0,0),.11,BRS,n=14,metal=.9,rough=.18); [m.ring(x,0,0,.13,.05,BRS,M=rot('Z',math.pi/2),n=14,m=6,metal=.9) for x in(-.05,.1,1.0)]; m.box(.62,-.42,0,.16,.4,.13,BRS,r=.02,metal=.9); m.box(.88,-.34,0,.16,.32,.13,BRS,r=.02,metal=.9); m.ball(-.55,0,0,.16,(1,.15,.12),n=12,rough=.1,lit=.6)
for n,f in(('dyn',dyn),('bel',bel),('bts',bts),('glb',glb),('mag',mag),('dec',dec),('trp',trp),('kee',kee)): item(n,f)
json.dump(OUT,open(sys.argv[-1],'w'))
