# The vehicles of Cinderwake, built from rounded pieces. x right, y up, z to the front, one unit a metre.
# Each corner: place, normal, colour (a=1: times the army's colour), what it is made of (rough, metal, light, grain) and how much sky it sees.
import bpy, bmesh, math, json, random, sys, numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
T='T'; D='D'; CR=(1,.89,.68); ST=(.26,.29,.38); INK=(.045,.03,.07); CON=(.60,.55,.48); WD=(.62,.34,.15); WL=(.80,.52,.26); YL=(1,.55,.035); GL=(.10,.36,.46); LIT=(1,.72,.28); RD=(.75,.05,.03); BR=(.42,.15,.08); MT=(.55,.57,.62); RUB=(.055,.05,.06)
rot=lambda ax,a: Matrix.Rotation(a,4,ax); tr=lambda x,y,z: Matrix.Translation((x,y,z))
class Model:
    def __init__(s): s.L=[]; s.M=rot('Y',math.pi/2); s.go={}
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
        P=[];N=[];F=[];C=[];Q=[]; TAN=[]
        for p,n,f,c,q in s.L:
            TAN+=[s.go.get(id(p),(0,0))]*len(p); o=len(P); P+=p; N+=n; F+=[tuple(a+o for a in t) for t in f]; C+=[c]*len(p); Q+=[q]*len(p)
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
        OUT[name]=dict(go=[a for t in TAN for a in t] if TAN else [],v=[round(a,4) for p in P for a in p],n=[round(a,3) for p in N for a in p],c=[round(a,3) for c in C for a in c],q=[a for i,c in enumerate(Q) for a in(*[round(x,3) for x in c[:3]],round(c[3],2))],ao=ao,ix=[a for t in F for a in(t[0],t[2],t[1])]); print(name,len(P),len(F)); s.L=[]
OUT={}; ground=True
def arc(x0,y0,R,a0,a1,n): return [(x0+R*math.cos(a0+(a1-a0)*i/n),y0+R*math.sin(a0+(a1-a0)*i/n)) for i in range(n+1)]
F=rot('X',math.pi/2); W=(.66,.60,.52); W2=(.42,.38,.34); GUN=(.12,.12,.14); SCR=(.35,.85,.95); YEL=(.95,.50,.05); SAND=(.50,.40,.26); RED=(1,.10,.05)
def prof(m,pts,w0,col,w1=None,b=.05,x=0,**k): # a side outline (z,y), w0 wide below and w1 above
    w1=w0 if w1 is None else w1; bm=bmesh.new(); ys=[p[1] for p in pts]; lo,hi=min(ys),max(ys); wd=lambda y:(w0+(w1-w0)*(y-lo)/max(1e-6,hi-lo))/2
    A=[bm.verts.new((x+wd(y),y,z)) for z,y in pts]; B=[bm.verts.new((x-wd(y),y,z)) for z,y in pts]; bm.faces.new(A); bm.faces.new(B[::-1]); n=len(A)
    for i in range(n): bm.faces.new((A[i],B[i],B[(i+1)%n],A[(i+1)%n]))
    bm.normal_update(); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if b: bmesh.ops.bevel(bm,geom=list(bm.edges),offset=b,segments=2,profile=.5,affect='EDGES')
    k.setdefault('grain',3); m.put(bm,col,**k)
def trk(m,x,L,H,w,wheels=5):
    for g in(-1,1):
        R=H/2; c=L/2-R; per=2*math.pi*R+4*c; n=round(per/.42); st=per/n; r=R*.62
        for i in range(n):
            s=i/n*per
            if s<2*c: z,y,a=-c+s,0,0
            elif s<2*c+math.pi*R: t=(s-2*c)/R; z,y,a=c+R*math.sin(t),R-R*math.cos(t),t
            elif s<4*c+math.pi*R: z,y,a=c-(s-2*c-math.pi*R),2*R,math.pi
            else: t=(s-4*c-math.pi*R)/R; z,y,a=-c-R*math.sin(t),R+R*math.cos(t),math.pi+t
            M=m.M; m.M=M@tr(g*x,y+.05,z)@rot('X',-a); q=len(m.L); m.box(0,-.05,0,w,.09,st*.8,RUB,r=.0,rough=.7,metal=.3); m.box(0,-.10,0,w*.92,.06,.06,RUB,r=0,rough=.7,metal=.3); m.M=M
            for e in m.L[q:]: m.go[id(e[0])]=(st*math.cos(a),st*math.sin(a))
        for i in range(wheels):
            end=i in(0,wheels-1); z=-c+2*c*i/(wheels-1); rr=R*.8 if end else r; yy=.05+(R if end else r+.06); m.turn(g*x,yy,z,[(rr*.92,-w*.44),(rr,-w*.38),(rr,w*.38),(rr*.92,w*.44)],GUN,n=16,M=rot('Z',math.pi/2),metal=.4,rough=.5); m.turn(g*(x+w*.44),yy,z,[(rr*.62,-.02),(rr*.55,.05),(0,.08)],W2,n=12,M=rot('Z',-g*math.pi/2),metal=.3)
        m.box(g*x,R*.8,0,w*.5,R*.5,2*c,GUN,r=.02)
def whl(m,x,zs,r,w,hub=W2):
    for g in(-1,1):
        for z in zs:
            M=m.M; m.M=M@tr(g*x,r,z)@rot('Z',math.pi/2); m.turn(0,0,0,[(r*.55,-w*.46),(r*.86,-w*.5),(r*.97,-w*.4),(r,-w*.25),(r,w*.25),(r*.97,w*.4),(r*.86,w*.5),(r*.55,w*.46)],RUB,n=24,rough=.9); [m.box(r*.99*math.cos(a),-w*.45+(i%2)*w*.45,r*.99*math.sin(a),.09,w*.45,r*.17,RUB,r=0,yaw=-a,rough=.95) for i,a in enumerate([i/18*math.tau for i in range(18)])]
            m.turn(0,0,0,[(0,-w*.42),(r*.5,-w*.42),(r*.58,-w*.48),(r*.58,w*.48),(r*.5,w*.42),(0,w*.42)],hub,n=16,metal=.4,rough=.45); [m.turn(0,k*w*.42,0,[(r*.2,-.01),(r*.17,.09),(0,.1)],GUN,n=10,M=Matrix.Diagonal((1,k,1,1)),metal=.5) for k in(-1,1)]; [m.ball(r*.37*math.cos(a),-g*w*.43,r*.37*math.sin(a),.045,GUN,n=6) for a in [i/6*math.tau for i in range(6)]]; m.M=M
def lamps(m,z,y,x,b,r=.13):
    for g in(-1,1): m.turn(g*x,y,z-.06,[(r*1.1,0),(r*1.25,.08),(r*1.15,.14)],GUN,n=14,M=F); m.turn(g*x,y,z+.05,[(r,0),(r*.8,.04)],LIT,n=14,M=F,lit=2.4); m.box(g*x,y,b,.3,.12,.08,RED,r=.02,lit=1.8)
def gunb(m,x,y,z,L,r,brake=1,col=GUN): m.turn(x,y,z,[(r*1.5,0),(r*1.55,L*.04),(r*1.25,L*.16),(r,L*.2),(r*.9,L*.78)],col,n=18,M=F,metal=.5,rough=.4); m.turn(x,y,z+L*.34,[(r*1.05,0),(r*1.4,.03),(r*1.4,L*.13),(r*1.05,L*.15)],col,n=18,M=F,metal=.5,rough=.4); (brake and m.turn(x,y,z+L*.78,[(r*.95,0),(r*1.55,.04),(r*1.55,L*.07),(r*1.1,L*.09),(r*1.1,L*.12),(r*1.55,L*.14),(r*1.55,L*.21),(r*1.2,L*.22),(r*.8,L*.22),(r*.75,L*.1)],GUN,n=18,M=F,metal=.5,rough=.4)) or (not brake and m.turn(x,y,z+L*.78,[(r*.9,0),(r*.85,L*.22),(r*.55,L*.22),(r*.5,L*.1)],GUN,n=14,M=F,metal=.5))
def hat(m,x,y,z,r=.26): m.turn(x,y,z,[(r*1.12,0),(r*1.15,.04),(r,.1),(0,.13)],W2,n=18,grain=3); m.rod((x-r*.4,y+.16,z),(x+r*.4,y+.16,z),.025,GUN,n=6); m.box(x,y+.02,z+r*1.05,.2,.11,.08,SCR,r=.01,lit=.5)
def ant(m,x,y,z,h=1.8): m.rod((x,y,z),(x,y+.15,z),.05,GUN,n=8); m.rod((x,y+.15,z),(x,y+h,z-.12),.018,GUN,n=5); m.ball(x,y+h,z-.12,.035,RED,n=6,lit=1.5)
def grille(m,x,y,z,w,d,n=7): m.box(x,y,z,w,.06,d,GUN,r=.01); [m.box(x,y+.05,z-d/2+(i+.5)*d/n,w*.92,.05,d/n*.45,W2,r=.01,metal=.3) for i in range(n)]
def exh(m,x,y,z): m.pipe([(x,y,z+.3),(x,y,z-.1),(x,y+.25,z-.25)],.09,(.16,.11,.09),metal=.5,rough=.6)
def skirt(m,x,z0,z1,y0,y1,n,col=T,w=.09):
    for g in(-1,1):
        for i in range(n): a=z0+(z1-z0)*i/n; b=z0+(z1-z0)*(i+1)/n; prof(m,[(a+.03,y0+(.12 if i in(0,) else 0)),(b-.03,y0+(.12 if i==n-1 else 0)),(b-.03,y1),(a+.03,y1)],w,col if i%2==0 or col!=T else col,b=.02,x=g*x); [m.ball(g*(x+w*.5),y1-.1,a+(b-a)*t,.035,GUN,n=6) for t in(.2,.8)]
def hull(m,L,w,y,h,col=W): prof(m,[(-L*.48,y+.1),(-L*.44,y-.1),(L*.33,y-.15),(L*.5,y+h*.45),(L*.3,y+h),(-L*.48,y+h)],w,col,w*.94,b=.07); m.box(0,y-.05,0,w*.8,.3,L*.7,GUN,r=.03); [m.box(g*w*.3,y+h*.52,L*.455,.22,.18,.12,GUN,r=.03,metal=.5) for g in(-1,1)]; m.box(0,y+h*.70,L*.405,w*.5,.05,.28,W2,r=.01,tilt=.95)
def turret(m,L,w,h):
    m.turn(0,-.08,0,[(w*.42,0),(w*.42,.1)],GUN,n=28); prof(m,[(-L*.50,.10),(-L*.44,0),(L*.36,0),(L*.56,h*.36),(L*.28,h),(-L*.42,h)],w,W,w*.78,b=.07); prof(m,[(-L*.44,h-.02),(L*.02,h-.02),(L*.02,h+.07),(-L*.42,h+.07)],w*.74,T,b=.025); [prof(m,[(-L*.36,h*.18),(L*.2,h*.18),(L*.12,h*.8),(-L*.34,h*.8)],.1,T,b=.03,x=g*w*.465) for g in(-1,1)]
    hat(m,w*.2,h+.05,-L*.14,w*.13+.05); m.box(-w*.2,h,L*.12,.3,.2,.34,GUN,r=.03); m.box(-w*.2,h+.05,L*.12+.17,.22,.12,.03,SCR,r=0,lit=.9); ant(m,-w*.32,h,-L*.4,1.7); [[m.rod((g*w*.5,h*.5,L*.16+i*.17),(g*(w*.5+.16),h*.5+.2,L*.16+i*.17+.1),.065,GUN,n=8) for i in range(3)] for g in(-1,1)]
    m.ball(0,h*.45,L*.44,h*.4,W2,n=16,sz=.8,grain=3)
def start(): global m,ground; m=Model(); ground=True
def top(): global m,ground; m=Model(); ground=False
# ---- tank
start(); trk(m,1.24,5.0,1.15,.8); hull(m,4.9,1.9,.75,.9); [prof(m,[(-2.45,1.2),(2.2,1.2),(2.5,1.05),(2.35,1.38),(-2.4,1.42)],.88,W,b=.03,x=g*1.24) for g in(-1,1)]; [m.box(g*1.24,1.40,-.9,.86,.07,1.7,T,r=.02) for g in(-1,1)]; [(m.box(g*1.24,1.38,.75,.6,.26,.9,W2,r=.05,grain=3),m.box(g*1.24,1.40,1.65,.5,.1,.45,GUN,r=.03)) for g in(-1,1)]; skirt(m,1.68,-1.9,1.9,.62,1.28,4); lamps(m,2.38,1.12,.68,-2.38); grille(m,0,1.62,-1.65,1.4,1.1); exh(m,.75,1.3,-2.3); exh(m,-.75,1.3,-2.3); m.rod((-.55,1.72,-2.3),(.55,1.72,-2.3),.15,SAND,n=14); hat(m,.45,1.62,1.1,.22); m.done('tank_h')
top(); turret(m,2.4,1.9,.86); gunb(m,0,.42,1.0,2.9,.13); m.box(0,.15,-1.45,1.5,.5,.5,SAND,r=.08,grain=2,rough=.95); m.rod((-.7,.72,-1.45),(.7,.72,-1.45),.13,(.3,.33,.2),n=12,rough=.95); m.done('tank_t')
# ---- heavy
start(); trk(m,1.7,6.1,1.4,1.0,6); hull(m,6.1,2.6,.85,1.15); [prof(m,[(-3.0,1.48),(2.8,1.48),(3.1,1.3),(2.9,1.72),(-2.95,1.76)],1.12,W,b=.04,x=g*1.7) for g in(-1,1)]; [m.box(g*1.7,1.74,-1.5,1.1,.08,2.2,T,r=.02) for g in(-1,1)]; skirt(m,2.28,-2.5,2.5,.55,1.55,5,w=.16); lamps(m,2.96,1.4,.95,-2.98,.16); grille(m,0,1.98,-2.15,1.9,1.4,8); [exh(m,x,1.6,-2.9) for x in(-.95,.95)]; [(m.box(g*1.7,1.74,.9,.8,.34,1.2,W2,r=.06,grain=3),m.drum(g*1.05,2.0,-1.2,T,r=.0001,h=.01) if 0 else 0) for g in(-1,1)]; hat(m,.7,2.0,1.45,.26); [m.box(x,1.55,2.55,.5,.14,.5,GUN,r=.03,tilt=.9) for x in(-.9,0,.9)]; m.done('heavy_h')
top(); turret(m,3.2,2.7,1.15); m.box(0,.25,1.45,1.9,.75,.5,W2,r=.12,grain=3); [gunb(m,x,.6,1.4,3.3,.17) for x in(-.5,.5)]; m.box(0,.2,-1.95,2.2,.7,.7,SAND,r=.1,grain=2,rough=.95); m.box(-.7,1.2,-.5,.7,.35,.8,W2,r=.08,grain=3); gunb(m,-.7,1.55,-.2,1.1,.06,0); m.done('heavy_t')
# ---- giant: four tracks
start()
for z in(-2.6,2.6): M=m.M; m.M=M@tr(0,0,z); trk(m,2.7,4.3,1.65,1.25,4); [prof(m,[(-2.1,1.72),(2.1,1.72),(1.7,2.15),(-1.7,2.15)],1.4,W,b=.05,x=g*2.7) for g in(-1,1)]; [m.box(g*2.7,2.13,0,1.0,.1,2.4,T,r=.03) for g in(-1,1)]; [m.box(g*3.42,1.15,0,.14,.8,2.6,T,r=.04,grain=3) for g in(-1,1)]; m.rod((-2.5,.95,0),(2.5,.95,0),.35,GUN,n=14,metal=.5); m.M=M
prof(m,[(-4.7,1.5),(-4.3,1.1),(3.9,1.1),(5.1,2.1),(3.4,3.0),(-4.6,3.0)],4.3,W,3.8,b=.12); m.box(0,2.1,-.4,5.5,.3,8.4,W2,r=.08,grain=3); [prof(m,[(-3.9,2.35),(3.0,2.35),(2.7,2.85),(-3.9,2.85)],.24,T,b=.05,x=g*2.25) for g in(-1,1)]; lamps(m,4.95,2.05,1.5,-4.75,.22); m.box(0,3.0,-3.6,3.0,1.3,1.7,W,r=.15,grain=3); m.box(0,4.28,-3.6,2.7,.1,1.5,T,r=.03); [m.box(x,3.5,-2.72,.7,.4,.08,SCR,r=.02,lit=1.3) for x in(-.9,0,.9)]; [exh(m,x,3.1,-4.6) for x in(-1.2,1.2)]; grille(m,0,2.98,-1.9,2.4,1.0); ant(m,1.2,4.35,-4.0,2.2); [m.box(x,2.2,4.35,.9,.2,.9,GUN,r=.04,tilt=.95) for x in(-1.3,0,1.3)]; [m.rod((g*1.7,3.0,2.4),(g*1.7,3.35,2.4),.3,W2,n=14) for g in(-1,1)]; m.done('giant_h')
top(); turret(m,4.6,3.8,1.7); m.box(0,.35,2.1,3.2,1.1,.7,W2,r=.16,grain=3); [gunb(m,x,.9,2.0,4.5,.27) for x in(-.9,.9)]; m.box(-1,1.7,-.6,1.2,.8,1.5,W2,r=.1,grain=3); [gunb(m,-1+x,2.1,.1,1.4,.08,0) for x in(-.2,.2)]; m.box(.0,.4,-2.7,3.0,1.0,.7,W2,r=.12,grain=3); [m.drum(x,1.7,-1.7,SAND,r=.28,h=.6) for x in(.5,1.1)]; m.done('giant_t')
# ---- scout car
start(); whl(m,1.15,[-1.35,1.35],.66,.56); prof(m,[(-2.15,.85),(-1.9,.62),(1.5,.55),(2.3,.95),(2.2,1.12),(.95,1.38),(-2.1,1.45)],1.7,W,1.6,b=.06); prof(m,[(-1.5,1.4),(.95,1.36),(.35,1.95),(-1.25,1.98)],1.5,W,1.2,b=.05); prof(m,[(.97,1.42),(.42,1.90),(.38,1.88),(.9,1.40)],1.1,SCR,1.0,b=0,lit=.8,grain=0); [prof(m,[(-.5,1.48),(.55,1.46),(.25,1.83),(-.5,1.83)],.05,SCR,b=0,x=g*.68,lit=.5,grain=0) for g in(-1,1)]; m.box(0,1.96,-.75,1.1,.06,.9,T,r=.02)
for g in(-1,1):
    for z in(-1.35,1.35): [m.box(g*1.15,.66+.86*math.sin(a)-.03,z+.86*math.cos(a),.66,.06,.36,T,r=.02,tilt=-(a-math.pi/2) if 0 else math.pi/2-a) for a in(.45,1.0,1.57,2.14,2.7)]
    m.box(g*.95,1.0,0,.3,.14,1.0,W2,r=.03); m.box(g*.85,1.44,-1.75,.3,.3,.5,SAND,r=.05)
lamps(m,2.2,1.0,.55,-2.15); m.pipe([(-.95,.65,2.25),(-.95,1.05,2.45),(.95,1.05,2.45),(.95,.65,2.25)],.06,GUN,n=8); M=m.M; m.M=M@tr(0,1.25,-2.25); m.tyre(0,0,0,.5,.17,M=F,hub=W2); m.M=M; ant(m,-.6,1.45,-1.9,2.2); m.done('scout_h')
top(); m.post(0,-.05,0,.45,.2,GUN,n=20,metal=.4); m.box(0,.12,0,.34,.3,.4,W2,r=.05); m.box(0,.3,.2,.95,.55,.08,W,r=.02,tilt=-.2,grain=3); [gunb(m,x,.5,-.15,1.6,.055,0) for x in(-.13,.13)]; m.box(.32,.3,-.1,.25,.3,.4,(.25,.27,.17),r=.03); m.done('scout_t')
# ---- flak track
start(); trk(m,1.15,4.6,1.1,.74); hull(m,4.5,1.8,.7,.85); [prof(m,[(-2.2,1.15),(2.05,1.15),(2.25,1.0),(2.1,1.32),(-2.2,1.35)],.82,W,b=.03,x=g*1.15) for g in(-1,1)]; prof(m,[(.35,1.45),(1.95,1.45),(1.8,1.75),(1.45,2.2),(.35,2.2)],2.0,T,1.8,b=.07); prof(m,[(1.86,1.76),(1.56,2.14),(1.50,2.12),(1.78,1.74)],1.6,SCR,1.5,b=0,lit=.8,grain=0); [m.box(g*.97,1.72,1.0,.05,.3,.6,SCR,r=.01,lit=.5) for g in(-1,1)]; lamps(m,2.16,1.08,.66,-2.24); [m.box(g*1.15,1.33,-1.4,.66,.34,1.2,SAND,r=.05,grain=3) for g in(-1,1)]; skirt(m,1.56,-1.7,1.7,.6,1.2,4); exh(m,.7,1.2,-2.2); m.done('flak_h')
top(); m.post(0,-.08,0,.75,.2,GUN,n=26,metal=.4); m.box(0,.1,-.1,1.25,.95,1.3,W,r=.12,grain=3,taper=.85); m.box(0,1.04,-.15,1.0,.07,.9,T,r=.02); [(m.box(g*.95,.2,.0,.5,.85,.9,W2,r=.07,grain=3),[gunb(m,g*.95,y,.2,2.4,.07,0) for y in(.42,.85)],m.box(g*.95,1.02,-.15,.34,.22,.5,(.25,.27,.17),r=.03)) for g in(-1,1)]; M=m.M; m.M=M@tr(0,1.1,-.55)@rot('X',-.9); m.turn(0,.3,0,[(.05,0),(.35,.06),(.68,.24),(.74,.32),(.66,.28),(.3,.12),(0,.08)],W2,n=24,metal=.3); m.rod((0,.3,0),(0,.75,0),.03,GUN,n=6); m.rod((0,-.1,0),(0,.3,0),.08,GUN,n=8); m.M=M; m.done('flak_t')
# ---- rocket artillery
start(); trk(m,1.2,5.2,1.15,.78); hull(m,5.1,1.9,.7,.85); [prof(m,[(-2.5,1.2),(2.3,1.2),(2.5,1.05),(2.35,1.37),(-2.5,1.4)],.86,W,b=.03,x=g*1.2) for g in(-1,1)]; prof(m,[(1.05,1.45),(2.5,1.45),(2.35,1.85),(1.95,2.35),(1.05,2.35)],2.1,W,1.85,b=.07); m.box(0,2.34,1.45,1.8,.07,.8,T,r=.02); prof(m,[(2.43,1.86),(2.06,2.28),(2.0,2.26),(2.35,1.84)],1.65,SCR,1.55,b=0,lit=.8,grain=0); [m.box(g*1.01,1.8,1.6,.05,.32,.6,SCR,r=.01,lit=.5) for g in(-1,1)]; lamps(m,2.48,1.08,.7,-2.55); skirt(m,1.63,-2.0,2.0,.62,1.25,4); [m.rod((g*.8,.9,-2.3),(g*1.3,.15,-2.9),.1,YEL,n=8) for g in(-1,1)]; exh(m,-.9,1.3,1.0); m.done('arty_h')
top(); m.post(0,-.08,0,.8,.3,GUN,n=26,metal=.4); [m.box(g*.85,.1,-.3,.16,.9,.7,W2,r=.03,grain=3) for g in(-1,1)]; M=m.M; m.M=M@tr(0,1.1,.2)@rot('X',-.35); m.box(0,-.66,0,2.2,1.32,3.3,W,r=.08,grain=3); [m.box(0,-.69,z,2.28,1.38,.3,T,r=.03) for z in(-1.15,.6)]; m.box(0,-.62,1.66,2.04,1.24,.05,GUN,r=.01)
for i in range(4):
    for j in range(2): x=-.76+i*.507; y=-.3+j*.6; m.ring(x,y,1.7,.215,.03,W2,M=F,n=18,m=6,metal=.5); m.turn(x,y,1.45,[(.17,0),(.17,.2),(.1,.34),(0,.4)],RED if (i+j)%2 else YEL,n=14,M=F); m.turn(x,y,-1.68,[(.2,0),(.2,.05),(.12,.06)],GUN,n=14,M=F)
m.M=M; m.done('arty_t')
# ---- howitzer
start(); trk(m,1.4,6.2,1.3,.9,6); hull(m,6.1,2.3,.75,.9); [prof(m,[(-3.0,1.36),(2.8,1.36),(3.05,1.2),(2.85,1.55),(-3.0,1.6)],1.0,W,b=.04,x=g*1.4) for g in(-1,1)]; [(m.rod((g*1.0,1.2,-2.7),(g*1.5,.25,-3.9),.15,YEL,n=10),m.box(g*1.5,.0,-4.05,.7,.5,.16,GUN,r=.03,tilt=.3),m.box(g*1.4,1.58,-1.4,.7,.3,1.4,SAND,r=.05,grain=3)) for g in(-1,1)]; lamps(m,2.96,1.12,.78,-3.02,.15); skirt(m,1.9,-2.4,2.4,.6,1.42,5); hat(m,.6,1.62,1.7,.24); [m.box(g*1.4,1.58,.8,1.0,.08,1.8,T,r=.02) for g in(-1,1)]; m.done('howi_h')
top(); m.turn(0,-.08,0,[(1.0,0),(1.0,.12)],GUN,n=28); prof(m,[(-2.0,.0),(1.0,.0),(1.35,.5),(1.2,1.6),(-.2,1.9),(-1.8,1.9)],2.4,W,2.0,b=.09); prof(m,[(-1.75,1.88),(-.25,1.88),(-.25,1.97),(-1.7,1.97)],1.9,T,b=.03); [prof(m,[(-1.5,.35),(.7,.35),(.6,1.4),(-1.45,1.55)],.12,T,b=.03,x=g*1.13) for g in(-1,1)]; hat(m,.5,1.93,-.9,.28); M=m.M; m.M=M@tr(0,1.0,.8)@rot('X',-.34); m.box(0,-.45,.2,.95,.9,.9,W2,r=.14,grain=3); gunb(m,0,0,.5,5.2,.25); [m.rod((g*.3,.32,.3),(g*.3,.32,1.9),.09,GUN,n=10,metal=.6) for g in(-1,1)]; m.M=M; m.box(0,.3,-2.05,1.6,1.0,.14,GUN,r=.03); ant(m,-.9,1.9,-1.5,1.8); m.done('howi_t')
# ---- harvester
start(); whl(m,1.5,[-2,-.2,1.6],.82,.72); m.box(0,.85,0,2.3,.7,5.4,GUN,r=.08); prof(m,[(-3.2,2.3),(-2.7,1.35),(.85,1.35),(.95,3.1),(.8,3.3),(-2.6,3.3)],2.7,W,2.9,b=.09); [[m.box(g*1.44,1.6,-2.3+i*.72,.14,1.6,.16,T,r=.03) for i in range(5)] for g in(-1,1)]; m.box(0,3.27,-.95,3.0,.16,3.5,W2,r=.04,grain=3); m.box(0,3.30,-.95,2.4,.2,2.9,(.08,.07,.08),r=.02); random.seed(3)
for i in range(22): a=random.uniform(-1.05,1.05); b=random.uniform(-2.2,.35); m.turn(a,3.25,b,[(.2,0),(.26,.3),(.14,.75),(0,1.0)],(.10,.62,.70),n=5,M=rot('Y',i)@rot('X',random.uniform(-.7,.7))@Matrix.Scale(random.uniform(.6,1.1),4),smooth=.95,rough=.08,lit=.55)
prof(m,[(1.1,1.35),(3.0,1.35),(3.0,2.1),(2.75,2.4),(2.1,3.45),(1.1,3.45)],2.3,YEL,2.05,b=.09); prof(m,[(2.80,2.42),(2.2,3.36),(2.14,3.32),(2.72,2.40)],1.85,SCR,1.75,b=0,lit=.8,grain=0); [m.box(g*1.11,2.4,1.75,.05,.65,.8,SCR,r=.01,lit=.5) for g in(-1,1)]; m.light(.6,3.45,1.4,.13,(1,.5,.05),3.); lamps(m,2.98,1.75,.8,-3.1,.15); [m.rod((g*1.45,1.0,2.2),(g*1.45,.8,3.7),.14,YEL,n=10) for g in(-1,1)]; exh(m,-.9,3.2,1.0); m.done('haul_h')
# ---- repair truck
start(); whl(m,1.15,[-1.5,0,1.5],.66,.56); m.box(0,.72,0,1.7,.4,4.4,GUN,r=.05); m.box(0,1.05,-.05,2.2,.32,4.5,W,r=.06,grain=3); prof(m,[(.75,1.35),(2.2,1.35),(2.15,1.85),(1.85,2.5),(.75,2.55)],2.05,YEL,1.8,b=.07); prof(m,[(2.20,1.88),(1.94,2.44),(1.88,2.42),(2.12,1.86)],1.6,SCR,1.5,b=0,lit=.8,grain=0); [m.box(g*.99,1.9,1.35,.05,.42,.65,SCR,r=.01,lit=.5) for g in(-1,1)]; m.light(0,2.55,1.2,.13,(1,.5,.05),3.)
for g in(-1,1): m.box(g*.78,1.35,-.85,.55,.75,2.3,T,r=.05,grain=3); [m.box(g*1.07,1.45,-1.6+i*.75,.03,.52,.6,W2,r=.02) for i in range(3)]; m.box(g*1.15,1.28,0,.6,.08,4.3,W,r=.02)
m.post(0,1.35,-1.3,.34,.7,GUN,n=18,metal=.5); m.rod((0,2.0,-1.4),(0,3.55,-.6),.17,YEL,r2=.14,n=12); m.ball(0,3.55,-.6,.2,GUN,n=12); m.rod((0,3.55,-.6),(0,3.35,-2.4),.12,YEL,r2=.09,n=12); m.rod((0,2.3,-1.2),(0,3.1,-1.0),.06,MT,metal=.8,n=8); m.ball(0,3.32,-2.4,.15,GUN,n=10); m.rod((0,3.3,-2.4),(0,2.8,-2.4),.03,GUN,n=6); m.ball(0,2.95,-2.4,.16,(1,.75,.35),n=10,lit=2.4); lamps(m,2.22,1.2,.75,-2.3); m.done('fix_h')
# ---- supply truck
start(); whl(m,1.25,[-1.8,-.2,1.7],.7,.58); m.box(0,.75,0,1.8,.4,5.0,GUN,r=.05); m.box(0,1.1,-.6,2.4,.16,3.7,W2,r=.03,grain=3); prof(m,[(1.1,1.2),(2.55,1.2),(2.55,1.9),(2.35,2.35),(2.05,2.9),(1.1,2.9)],2.1,W,1.85,b=.08); m.box(0,2.88,1.5,1.8,.07,.8,T,r=.02); prof(m,[(2.43,2.34),(2.13,2.84),(2.06,2.82),(2.35,2.32)],1.65,SCR,1.55,b=0,lit=.8,grain=0); [(m.box(g*1.01,2.2,1.7,.05,.48,.6,SCR,r=.01,lit=.5),m.rod((g*.85,1.3,1.0),(g*.85,3.3,1.0),.07,GUN,n=8,metal=.5)) for g in(-1,1)]; lamps(m,2.56,1.4,.75,-2.5); m.box(0,.75,2.6,2.0,.3,.15,GUN,r=.04)
for i in range(4): z=-1.6+(i>>1)*1.45; x=(i%2-.5)*1.12; c=T if i%2 else SAND; m.box(x,1.26,z,1.0,1.05,1.3,c,r=.06,grain=3); [m.box(x+a*.5,1.24,z+b*.65,.1,1.1,.1,GUN,r=.02) for a in(-1,1) for b in(-1,1)]; m.box(x,2.27,z,.75,.07,1.0,W2,r=.02)
[[m.rod((g*1.2,1.2,z),(0,2.5,z),.03,GUN,n=5) for z in(-1.9,-1.1,-.5,.3)] for g in(-1,1)]; m.done('mule_h')
# ---- command track
start(); trk(m,1.55,5.8,1.25,.92,6); hull(m,5.7,2.4,.85,1.1); [prof(m,[(-2.8,1.33),(2.6,1.33),(2.85,1.2),(2.65,1.55),(-2.8,1.6)],1.02,W,b=.04,x=g*1.55) for g in(-1,1)]; prof(m,[(-2.35,1.9),(.45,1.9),(.3,2.95),(-2.2,2.95)],2.6,T,2.3,b=.1); m.box(0,2.93,-.95,2.1,.08,2.1,W,r=.03,grain=3); prof(m,[(.43,2.2),(.37,2.65),(.3,2.64),(.36,2.18)],1.9,SCR,1.85,b=0,lit=1.1,grain=0); [[m.box(g*1.27,2.3,-1.9+i*.75,.05,.3,.5,SCR,r=.01,lit=.7) for i in range(3)] for g in(-1,1)]; ant(m,-.9,2.95,-.2,3.0); ant(m,.9,2.95,-1.9,2.2); m.box(.6,3.0,-.5,.7,.35,.7,W2,r=.05,grain=3); lamps(m,2.8,1.38,.88,-2.88,.15); skirt(m,2.05,-2.2,2.2,.6,1.4,5); m.post(-.5,2.9,-1.6,.12,.4,GUN,n=10); exh(m,1.0,1.7,-2.6); m.done('cmdr_h')
top(); turret(m,1.8,1.4,.7); gunb(m,0,.35,.8,2.2,.12); m.done('cmdr_t')
# ---- mobile base
start(); whl(m,2.0,[-3,-1.2,1.2,3],1.0,.86); m.box(0,1.1,0,3.1,.7,8.6,GUN,r=.1); m.box(0,1.7,0,3.9,.5,8.7,W2,r=.1,grain=3); prof(m,[(-4.0,2.2),(1.9,2.2),(1.6,4.5),(-3.6,4.5)],3.9,W,3.3,b=.14); m.box(0,4.47,-1.0,3.1,.14,4.9,T,r=.04); [prof(m,[(-3.6,2.5),(1.5,2.5),(1.42,3.1),(-3.5,3.1)],.2,T,b=.04,x=g*1.93) for g in(-1,1)]; [[m.box(g*1.82,3.4,-3.0+i*1.1,.12,.5,.6,SCR,r=.02,lit=.8) for i in range(4)] for g in(-1,1)]; prof(m,[(2.1,2.2),(4.7,2.2),(4.6,2.9),(4.3,3.3),(3.4,4.3),(2.1,4.3)],3.3,W,2.9,b=.12); prof(m,[(4.38,3.32),(3.52,4.22),(3.44,4.18),(4.28,3.28)],2.6,SCR,2.5,b=0,lit=.9,grain=0); [m.box(g*1.56,3.2,3.2,.06,.7,.9,SCR,r=.02,lit=.6) for g in(-1,1)]
m.box(-.8,4.6,-2.6,1.1,.6,1.1,W2,r=.08,grain=3); m.ring(-.8,5.22,-2.6,.4,.05,GUN,n=20,m=6); [m.box(-.8,5.2,-2.6,.75,.05,.09,GUN,r=0,yaw=a) for a in(0,1.05,2.1)]; M=m.M; m.M=M@tr(.8,4.6,-.3); m.post(0,0,0,.14,.7,GUN,n=10); m.M=m.M@tr(0,.7,0)@rot('X',-.8); m.turn(0,0,0,[(.06,0),(.5,.08),(.9,.32),(.95,.4),(.85,.35),(.4,.15),(0,.1)],W,n=26); m.rod((0,.1,0),(0,.8,0),.035,GUN,n=6); m.M=M; ant(m,1.2,4.6,-3.3,2.4); ant(m,-1.2,4.6,.8,1.9); lamps(m,4.68,2.5,1.25,-4.4,.2); m.box(0,1.2,4.5,3.4,.5,.3,GUN,r=.08); [[m.box(g*2.0,2.05,z,1.0,.1,1.7,T,r=.03) for z in(-3,-1.2,1.2,3)] for g in(-1,1)]; [m.box(x,.95,-4.4,.5,.9,.2,YEL if i%2 else GUN,r=.02) for i,x in enumerate((-1.2,-.6,0,.6,1.2))]; m.done('mhq_h')
# ---- gunship
ground=False; start(); ground=False; bod=[(0,-1.9),(.38,-1.7),(.56,-.9),(.62,0),(.6,.9),(.48,1.7),(.25,2.3),(0,2.5)]; m.turn(0,.55,0,bod,W,n=26,M=F@Matrix.Diagonal((1,1,.9,1)),smooth=.3,grain=3); m.ball(0,.88,1.05,.42,SCR,n=20,sy=.8,sz=1.9,rough=.06,lit=.45); [m.ring(0,.86,1.05+z,.40-abs(z)*.14,.03,GUN,M=F,n=20,m=6) for z in(-.35,.25)]; m.turn(0,.72,-1.5,[(.3,0),(.16,-1.2),(.11,-2.1)][::-1],W,n=16,M=F,grain=3); prof(m,[(-3.95,.85),(-3.1,.85),(-3.6,1.95),(-4.1,1.95)],.14,T,b=.03); m.box(0,.9,-3.5,1.5,.08,.45,T,r=.03)
for g in(-1,1): prof(m,[(-.75,.82),(.55,.82),(.45,1.0),(-.65,1.0)],1.9,T,b=.05,x=g*1.35); M=m.M; m.M=M@tr(g*2.6,.78,-.1); m.turn(0,0,0,[(1.12,0),(1.22,.02),(1.28,.15),(1.24,.34),(1.14,.38),(1.08,.3),(1.08,.06)],W2,n=34,smooth=.4,grain=3); m.ring(0,.37,0,1.2,.035,T,n=34,m=6); [m.box(0,.02,0,2.2,.07,.1,GUN,r=.01,yaw=a) for a in(0,math.pi/2)]; m.M=M; m.turn(g*1.0,.55,-.35,[(.2,0),(.22,.05),(.22,1.1),(.14,1.2)],GUN,n=16,M=F,metal=.4); [m.ball(g*1.0+.09*math.cos(a),.55+.09*math.sin(a),.86,.05,RED,n=8) for a in(0,1.57,3.14,4.71)]; gunb(m,g*.42,.22,.9,1.4,.06,0); m.rod((g*.55,.05,-.7),(g*.55,.05,.9),.05,GUN,n=8); m.rod((g*.5,.35,0),(g*.55,.05,.1),.04,GUN,n=6)
m.turn(0,1.05,-.6,[(.3,0),(.24,.16),(0,.2)],W2,n=18); m.ball(0,.3,-2.0,.07,RED,n=8,lit=2); m.done('air_h')
# ---- jet
start(); ground=False; m.turn(0,.55,0,[(0,-2.5),(.36,-2.5),(.5,-1.9),(.55,-.6),(.5,.8),(.36,1.9),(.16,2.9),(0,3.35)],W,n=26,M=F@Matrix.Diagonal((1.05,1,.72,1)),smooth=.3,grain=3); m.ball(0,.82,1.2,.33,SCR,n=20,sy=.85,sz=2.3,rough=.06,lit=.4); m.ring(0,.84,1.1,.31,.025,GUN,M=F,n=18,m=6)
for g in(-1,1):
    bm=bmesh.new(); o=[(.35,1.2),(2.75,-2.1),(2.75,-2.55),(.35,-2.1)]; A=[bm.verts.new((g*x,.62 if x<1 else .60,z)) for x,z in o]; B=[bm.verts.new((g*x,.46 if x<1 else .54,z)) for x,z in o]; bm.faces.new(A); bm.faces.new(B[::-1]); [bm.faces.new((A[i],B[i],B[(i+1)%4],A[(i+1)%4])) for i in range(4)]; bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bmesh.ops.bevel(bm,geom=list(bm.edges),offset=.02,segments=1,affect='EDGES'); m.put(bm,T,grain=3)
    M=m.M; m.M=M@tr(g*.5,.8,0)@rot('Z',-g*.3); prof(m,[(-2.9,0),(-1.6,0),(-2.5,1.15),(-3.1,1.15)],.1,T,b=.02); m.M=M; prof(m,[(-1.6,.25),(.7,.25),(.55,.72),(-1.6,.75)],.42,W2,b=.06,x=g*.6); m.box(g*.6,.34,.68,.34,.32,.06,GUN,r=.02); m.turn(g*.27,.55,-2.35,[(.27,0),(.3,-.12),(.25,-.4)][::-1],GUN,n=18,M=F,metal=.6); m.turn(g*.27,.55,-2.72,[(.2,0),(.2,.04)],(1,.55,.2),n=16,M=F,lit=2.6); [(m.turn(g*x,.4,z,[(.03,0),(.085,.1),(.085,.9),(0,1.15)],MT,n=10,M=F),m.box(g*x,.42,z+.45,.04,.12,.4,GUN,r=.01)) for x,z in((1.15,-1.3),(1.65,-1.8))]; m.box(g*2.75,.5,-2.3,.05,.1,.5,RED,r=.02,lit=1.5)
m.done('jet_h')
# ---- bomber
start(); ground=False; prof(m,[(-2.85,.3),(-2.5,0),(2.3,0),(3.4,.55),(3.3,.75),(2.0,1.3),(-2.7,1.3)],1.5,W,1.1,b=.16); prof(m,[(2.62,1.05),(2.05,1.32),(1.75,1.36),(2.3,.98)],.95,SCR,.85,b=.02,lit=.6,grain=0); m.box(0,1.28,-.8,.8,.1,2.4,T,r=.03); m.box(0,-.06,-.1,.9,.12,2.2,GUN,r=.03); [m.box(0,-.1,-.9+i*.55,.8,.06,.05,YEL,r=0) for i in range(4)]
for g in(-1,1):
    prof(m,[(-1.7,.68),(1.1,.68),(.7,.98),(-1.6,.98)],2.7,T,b=.06,x=g*2.0); m.box(g*2.0,.66,1.05,2.6,.1,.14,W2,r=.03); m.turn(g*2.1,.62,-1.4,[(.34,0),(.44,.12),(.5,.7),(.5,1.5),(.44,2.05),(.38,2.1),(.34,1.9)],W2,n=24,M=F,grain=3); m.turn(g*2.1,.62,.5,[(0,-.1),(.34,-.1),(.34,0),(.1,.02),(0,.2)],GUN,n=18,M=F,metal=.5); m.turn(g*2.1,.62,-1.5,[(.3,0),(.3,.05)],(1,.55,.2),n=18,M=F,lit=2.6); m.box(g*3.38,.72,-.3,.08,.2,.5,RED,r=.02,lit=1.5)
    M=m.M; m.M=M@tr(g*.5,1.2,0)@rot('Z',-g*.25); prof(m,[(-3.0,0),(-1.9,0),(-2.7,1.3),(-3.25,1.3)],.14,T,b=.03); m.M=M
m.post(0,1.33,.6,.28,.14,GUN,n=18); gunb(m,0,1.5,.55,.9,.045,0); m.done('bomb_h')
# ---- what turns by itself
top(); [(m.box(0,i*.012,0,.22,.05,2.15,GUN,r=.01,yaw=i*math.pi/3)) for i in range(3)]; m.turn(0,-.1,0,[(.17,0),(.2,.05),(.16,.22),(0,.28)],W2,n=14,metal=.4); m.done('rotor_spin')
top(); m.rod((-1.7,0,0),(1.7,0,0),.55,GUN,n=20,metal=.5); [m.ring(x,0,0,.57,.05,W2,M=rot('Z',math.pi/2),n=20,m=6,metal=.5) for x in(-1.6,-.55,.55,1.6)]; [m.turn(-1.5+i*.15,.5*math.cos(i*1.7),.5*math.sin(i*1.7),[(.13,0),(.1,.15),(0,.36)],MT,n=6,M=rot('X',i*1.7),metal=.75,rough=.3) for i in range(21)]; m.done('drum_spin')
json.dump(OUT,open(sys.argv[-1],'w'))
