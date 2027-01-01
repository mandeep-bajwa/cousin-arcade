# The Skein of Cinderwake: crawlers, flyers, spikes and everything they grow, swept from smooth curves. x right, y up, z to the front, one unit a metre.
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
        c=(col,col,col,1) if isinstance(col,(int,float)) else (1,1,1,1) if col==T else (*col,0); s.L.append((P,N,F,c,(rough,metal,lit,grain))); bm.free()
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

from mathutils import noise
PI=math.pi; BO=(.66,.50,.37); BO2=(.40,.27,.20); FL=(.085,.045,.055); TEAL=(.05,.40,.45)
S1,S2,S3=.62,1.0,.26 # how bright the shell is: plates, paler plates, roots. Plain numbers are times the army's shell colour
SH=dict(rough=.3,grain=1); BN=dict(rough=.5,grain=2); SAC=dict(rough=.12,grain=3)
def cat(P,n):
    P=[Vector(p) for p in P]; Q=[P[0]*2-P[1]]+P+[P[-1]*2-P[-2]]; o=[]
    for i in range(1,len(Q)-2):
        a,b,c,d=Q[i-1:i+3]
        for j in range(n): t=j/n; o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t))
    return o+[P[-1]]
def lin(R,n): return [R[i]+(R[i+1]-R[i])*j/n for i in range(len(R)-1) for j in range(n)]+[R[-1]]
def grid(m,rows,col,close=1,caps=1,**k):
    bm=bmesh.new(); V=[[bm.verts.new(p) for p in r] for r in rows]; n=len(rows[0])
    for A,B in zip(V,V[1:]):
        for i in range(n if close else n-1): j=(i+1)%n; bm.faces.new((A[i],A[j],B[j],B[i]))
    if caps and close: bm.faces.new(V[0][::-1]); bm.faces.new(V[-1])
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); m.put(bm,col,smooth=k.pop('smooth',.1),**k)
# a smooth limb through points, with a width at each; flat squeezes it sideways, lump makes it uneven
def limb(m,P,R,col,n=9,s=4,flat=1.,up=(0,1,0),lump=0.,ribs=0,rib=.12,**k):
    C=cat(P,s); W=lin(R,s); rows=[]; U=Vector(up); L=len(C)
    for i,(c,r) in enumerate(zip(C,W)):
        d=(C[min(i+1,L-1)]-C[max(i-1,0)]).normalized(); a=d.cross(U); a=a.normalized() if a.length>1e-3 else Vector((0,0,1)); b=a.cross(d).normalized(); r=max(r,.004); q=1+rib*(abs(math.sin(i/(L-1)*PI*ribs))**.6-.5) if ribs else 1
        rows.append([c+(a*math.cos(t)*flat+b*math.sin(t))*r*q*(1+lump*noise.noise(c*1.7/max(.3,R[0])+Vector((t,0,0)))) for t in [j/n*math.tau for j in range(n)]])
    grid(m,rows,col,**k)
def horn(m,a,b,r,bend=(0,0,0),col=BO,n=7,s=3,**k): # a bone spike, dark at the root
    a=Vector(a);b=Vector(b);c=(a+b)/2+Vector(bend); limb(m,[a,c,b],[r,r*.66,.006],col,n=n,s=s,**{**BN,**k}); limb(m,[a-(c-a)*.12,a+(c-a)*.22],[r*1.5,r*1.02],S3,n=n,s=1,**SH)
def blade(m,P,r,col=BO,**k): limb(m,P,[r*.8,r,r*.8,r*.45,.006][:len(P)] if len(P)<6 else None,col,n=8,s=4,flat=.28,**BN)
def sac(m,x,y,z,r,sy=1.,col=T,lit=.9,net=1):
    m.ball(x,y,z,r,col,sy=sy,n=14,lit=lit,**SAC)
    if net:
        for i in range(4):
            a=i/4*math.tau+x; C,S=math.cos(a),math.sin(a); limb(m,[(x+C*r*1.02*math.cos(t),y+r*sy*1.03*math.sin(t),z+S*r*1.02*math.cos(t)) for t in(-.7,-.1,.5,.95)],[r*.2,r*.1,r*.07,r*.02],S3,n=5,s=2,**SH)
# one scale of the shell: pointed at the back (-x), arched across, with a raised keel and a lip that stands off the body
def scale(m,x,y,z,L,W,H,col,keel=.16,point=.5,lift=.12,nu=7,nv=10,M=None,thick=.07):
    top=[];bot=[]
    for i in range(nu+1):
        u=i/nu; rt=[];rb=[]
        for j in range(nv+1):
            v=j/nv*2-1; a=v*PI*.5; e=u-(point*(1-abs(v)**1.3)*.0); X=L*(.5-u)-L*point*.5*(1-abs(v)**1.15)*u**2; w=(math.sin(min(1,u*1.35+.22)*PI*.5))*(1-.10*u); Y=H*math.cos(a)**.72*w*(1-.12*u)+H*lift*u**3+H*keel*math.exp(-(v/.13)**2)*(.35+.65*u); Z=W*.5*math.sin(a)*w*1.04
            Y+=H*.05*noise.noise((X*2.1+x*7,Z*2.3,1.)); p=Vector((X,max(Y,0) if 0 else Y,Z)); rt.append(p); q=p*1; q.y-=H*thick*1.6; q.z*=1-thick; q.x+=L*.01; rb.append(q)
        top.append(rt+rb[::-1])
    R=m.M; m.M=m.M@tr(x,y,z)@(M or Matrix.Identity(4)); grid(m,top,col,**SH); m.M=R
def roots(m,r,n,seed=1,h=.9):
    random.seed(seed)
    for i in range(n):
        a=i/n*math.tau+random.uniform(0,.4); q=r*random.uniform(1.02,1.3); b=a+random.uniform(-.25,.25); P=[(math.cos(a)*r*.55,h*1.3,math.sin(a)*r*.55),(math.cos(a)*r*.8,h*.62,math.sin(a)*r*.8),(math.cos(b)*(r*.5+q*.5),.28,math.sin(b)*(r*.5+q*.5)),(math.cos(b+.1)*q,-.05,math.sin(b+.1)*q)]; limb(m,P,[h*.75,h*.5,h*.34,.05],S3,n=7,s=3,lump=.3,**SH)
def mound(m,r,h=.5,seed=3): # the skin that grows over the ground
    rows=[[Vector((math.cos(t)*R*(1+.10*noise.noise((math.cos(t)*1.6,math.sin(t)*1.6,seed))*k),y,math.sin(t)*R*(1+.10*noise.noise((math.cos(t)*1.6,math.sin(t)*1.6,seed))*k)) ) for t in [j/36*math.tau for j in range(36)]] for R,y,k in((r*1.08,-.12,2),(r*1.0,h*.35,2),(r*.85,h*.75,1.5),(r*.55,h,1),(.02,h*1.05,0))]
    grid(m,rows,S3,rough=.55,grain=1)
def hull(m,x,z,prof_,col,n=26,lobes=0,lobe=.06,seed=0,twist=0.,**k): # a grown dome: outline, soft lobes, uneven skin
    rows=[]; C=cat([(r,y,0) for r,y in prof_],3)
    for c in C: rows.append([Vector((x+math.cos(t)*c.x*q,c.y,z+math.sin(t)*c.x*q)) for t in [j/n*math.tau+c.y*twist for j in range(n)] for q in [1+lobe*(abs(math.cos(t*lobes/2)) if lobes else 0)+.05*noise.noise((math.cos(t)*2+seed,math.sin(t)*2,c.y*.4))]])
    grid(m,rows,col,**{**SH,**k})
def ribs(m,x,z,prof_,n,r,col=BO,out=1.05,tip=1.5,a0=0.): # bones that hold a dome, their tips free above it
    for i in range(n):
        a=a0+i/n*math.tau; C,S=math.cos(a),math.sin(a); P=[(x+C*q*out,y,z+S*q*out) for q,y in prof_]; q,y=prof_[-1]; P.append((x+C*q*tip,y+r*6,z+S*q*tip)); limb(m,P,[r*1.25]+[r]*(len(P)-2)+[.01],col,n=7,s=3,**BN)
def seam(m,x,z,r,y,w,lit=1.2,n=30): m.ring(x,y,z,r,w,T,n=n,m=5,lit=lit,**SAC)
def start(): global m; m=Model()
def done(k): m.done(k+'1')
SUB=9; AOD=4.0

# ---- hive core
start(); mound(m,10.3,.9); roots(m,8.8,13,1,1.15); A=[(8.9,.2),(8.9,1.8),(7.6,4.4),(5.2,6.4),(3.6,7.1)]; hull(m,0,0,A,S1,n=40,lobes=8,lobe=.07); ribs(m,0,0,A,8,.42,a0=PI/8,tip=1.35)
for k in range(3):
    for i in range(8): a=(i+.5*(k%2))/8*math.tau; R=(7.9,6.3,4.5)[k]; Y=(2.3,4.4,6.0)[k]; scale(m,math.cos(a)*R,Y,math.sin(a)*R,3.3-.3*k,3.9-.75*k,1.0,S2 if (i+k)%2 else S1,M=rot('Y',-a)@rot('Z',-.95+.22*k)@rot('Y',PI)@rot('X',0),nu=5,nv=8)
seam(m,0,0,3.9,6.95,.28); hull(m,0,0,[(3.9,6.9),(4.0,8.0),(3.2,9.7),(1.6,10.8),(.9,11.0)],S2,n=28,lobes=5,lobe=.1); sac(m,0,11.7,0,1.55,1.15,lit=1.5)
for i in range(5):
    a=i/5*math.tau+.3; C,S=math.cos(a),math.sin(a); sac(m,C*8.7,2.0,S*8.7,1.15); limb(m,[(C*4,6.5,S*4),(C*5.9,9.3,S*5.9),(C*5.2,12.4,S*5.2),(C*2.9,14.9,S*2.9)],[.95,.7,.42,.02],BO,n=9,s=4,**BN); limb(m,[(C*3.7,6.2,S*3.7),(C*5.0,7.9,S*5.0),(C*5.7,9.2,S*5.7)],[1.35,1.1,.72],S3,n=9,s=3,lump=.2,**SH)
M=m.M; m.M=rot('Y',0); limb(m,[(7.0,3.0,0),(9.0,2.9,0),(10.3,1.5,0)],[2.3,2.0,1.5],S1,n=14,s=3,ribs=3,**SH); m.ball(10.3,1.5,0,1.35,T,n=16,sz=1,lit=1.0,**SAC); [horn(m,(10.2,1.5+1.5*math.sin(t),1.5*math.cos(t)),(11.3,1.5+.7*math.sin(t),.7*math.cos(t)),.24,(.25,.3*math.sin(t),.3*math.cos(t))) for t in [j/7*math.tau for j in range(7)]]; m.M=M; done('hq_b')
# ---- power coil
start(); mound(m,7.6,.7); roots(m,6.4,10,2,.95); hull(m,0,0,[(5.4,.1),(5.5,1.0),(4.6,2.4),(3.2,3.2),(2.6,3.4)],S1,n=32,lobes=8,lobe=.1)
for i in range(6): y=3.2+i*1.25; R=2.75-i*.3; m.ring(0,y,0,R,.5-.03*i,S2 if i%2 else S1,n=26,m=9,**SH); [horn(m,(math.cos(a)*(R+.3),y,math.sin(a)*(R+.3)),(math.cos(a+.25)*(R+1.25),y+.55,math.sin(a+.25)*(R+1.25)),.16,(0,-.1,0),n=5,s=2) for a in [j/5*math.tau+i*.6 for j in range(5)]]
m.turn(0,2.6,0,[(1.7,0),(1.25,2.5),(.75,5.5),(.5,7.6)],T,n=18,lit=1.35,smooth=.2,**SAC); sac(m,0,11,0,1.3,lit=1.7); 
for i in range(4): a=i*PI/2+.8; C,S=math.cos(a),math.sin(a); limb(m,[(C*4.4,.6,S*4.4),(C*6.3,4.2,S*6.3),(C*5.2,8.0,S*5.2),(C*2.5,10.4,S*2.5)],[.75,.55,.38,.02],BO,n=8,s=4,**BN); limb(m,[(C*4.2,.5,S*4.2),(C*5.8,2.6,S*5.8),(C*6.3,4.3,S*6.3)],[1.1,.9,.58],S3,n=8,s=3,**SH); sac(m,math.cos(a+.78)*5.1,1.3,math.sin(a+.78)*5.1,.75)
done('power_b')
# ---- refinery
start(); mound(m,8.0,.6); 
M=m.M; m.M=tr(-4,0,-1); roots(m,5.6,8,3,.9); A=[(5.5,.2),(5.6,1.6),(4.5,4.2),(2.4,5.8),(1.2,6.2)]; hull(m,0,0,A,S1,n=34,lobes=6,lobe=.08); ribs(m,0,0,A,6,.34); [scale(m,math.cos(a)*4.7,2.2,math.sin(a)*4.7,3.2,3.6,.9,S2,M=rot('Y',-a)@rot('Z',-.95)@rot('Y',PI),nu=5,nv=8) for a in [i/6*math.tau+PI/6 for i in range(6)]]; sac(m,0,6.5,0,1.1,lit=1.3); m.M=M
for x,z,r in((4,-4.4,2.6),(7.6,-2,1.9)): hull(m,x,z,[(r*.9,0),(r*1.1,r*.7),(r*.95,r*1.4),(r*.66,r*1.75)],S2,n=20,lobes=5,lobe=.12); sac(m,x,r*1.75,z,r*.66,lit=1.1); [horn(m,(x+math.cos(a)*r*.75,r*1.55,z+math.sin(a)*r*.75),(x+math.cos(a)*r*.75,r*2.6,z+math.sin(a)*r*.75),.2,(math.cos(a)*.4,0,math.sin(a)*.4)) for a in [i/5*math.tau for i in range(5)]]
limb(m,[(-1,3.6,-2),(1.2,4.3,-3.4),(3.4,3.2,-4.2)],[.75,.55,.7],S3,n=10,s=4,ribs=7,rib=.3,**SH); limb(m,[(4.6,2.0,-3.6),(6.2,2.8,-2.4),(7.4,2.0,-2.1)],[.5,.38,.5],S3,n=9,s=3,ribs=5,rib=.3,**SH)
m.turn(5,-.1,3.4,[(4.5,0),(4.5,.45),(4.0,.8),(3.6,.45),(0,.4)],S3,n=28,**SH); m.turn(5,.32,3.4,[(3.5,0),(0,.05)],T,n=24,lit=.5,**SAC); [horn(m,(5+math.cos(a)*4.1,.3,3.4+math.sin(a)*4.1),(5+math.cos(a)*3.5,3.0+(i%2)*1.6,3.4+math.sin(a)*3.5),.34,(math.cos(a)*.9,0,math.sin(a)*.9)) for i,a in enumerate([-.9+j*.52 for j in range(8)]) if abs(a-.0)>.3]; done('ref_b')
# ---- hatchery: three pods around a mouth
start(); mound(m,7.4,.6); roots(m,6.2,9,5,.8)
for x,z,r in((-3,-2.6,3.3),(2.6,-3,2.7),(-1.6,3,2.9)):
    A=[(r*.8,.1),(r*1.02,r*.7),(r*.85,r*1.35),(r*.5,r*1.9),(r*.28,r*2.25)]; hull(m,x,z,A,S1,n=24,lobes=6,lobe=.13); [limb(m,[(x+math.cos(a)*r*.3,r*2.2,z+math.sin(a)*r*.3),(x+math.cos(a)*r*.62,r*2.55,z+math.sin(a)*r*.62),(x+math.cos(a)*r*.5,r*3.0,z+math.sin(a)*r*.5)],[r*.16,r*.13,.01],S2,n=6,s=3,flat=2.,**SH) for a in [i/6*math.tau for i in range(6)]]; m.ball(x,r*2.15,z,r*.3,T,n=12,lit=1.5,**SAC); [sac(m,x+math.cos(a)*r*.9,r*(.6+.35*(i%2)),z+math.sin(a)*r*.9,r*.3) for i,a in enumerate((.5,2.2,3.9))]; ribs(m,x,z,A[:4],4,.2,a0=.3,tip=1.2)
limb(m,[(.6,2.0,.4),(3.0,2.3,1.6),(5.0,1.8,2.5)],[1.9,2.1,2.0],S2,n=16,s=4,ribs=4,rib=.16,**SH); M=m.M; m.M=m.M@tr(5.0,1.8,2.5)@rot('Y',-.43); m.ball(.12,0,0,1.6,T,n=18,lit=.9,**SAC); [horn(m,(.1,1.95*math.sin(t),1.95*math.cos(t)),(1.3,1.0*math.sin(t),1.0*math.cos(t)),.25,(.4,.35*math.sin(t),.35*math.cos(t))) for t in [j/8*math.tau for j in range(8)]]; m.M=M; done('bar_b')
# ---- crawler factory: a long ribbed body with a mouth at the front
start(); [(setattr(m,'M',tr(x,0,0)),mound(m,6.3,.6,x),setattr(m,'M',Matrix.Identity(4))) for x in(-5,3)]; random.seed(9)
for i in range(6):
    for s in(-1,1): x=-9+i*3.1; limb(m,[(x,2.2,s*4.2),(x+.4,1.1,s*6.0),(x+random.uniform(-.8,.8),.0,s*7.4)],[.95,.6,.06],S3,n=8,s=3,lump=.3,**SH)
limb(m,[(-10.6,1.6,0),(-8,2.9,0),(-3.5,3.4,0),(1.5,3.1,0),(6.8,2.5,0)],[1.0,4.4,5.3,4.8,3.6],S3,n=22,s=4,ribs=10,rib=.07,**SH)
for i in range(5): r=5.9-abs(i-1.6)*.72; x=-7.4+i*3.3; scale(m,x,.5,0,5.6,r*2.25,r*1.2,S1 if i%2 else S2,nu=8,nv=16,keel=.1,lift=.07); m.ring(x+2.2,.9,0,r*.93,.17,T,M=rot('Z',PI/2),n=36,m=5,lit=1.0,**SAC); horn(m,(x-.9,r*1.25+.4,0),(x-3.2,r*1.25+3.6,0),.55,(.5,.7,0)); [horn(m,(x-.8,r*.95,g*r*.72),(x-2.4,r*.95+1.9,g*r*1.05),.3,(.2,.4,0)) for g in(-1,1)]
m.ring(7.5,2.5,0,3.35,.85,S1,M=rot('Z',PI/2),n=32,m=10,**SH); m.ball(7.0,2.5,0,3.0,T,sy=1,n=22,lit=.8,**SAC); [horn(m,(7.9,2.5+3.3*math.sin(t),3.3*math.cos(t)),(9.9,2.5+1.9*math.sin(t),1.9*math.cos(t)),.34,(.7,.6*math.sin(t),.6*math.cos(t))) for t in [j/11*math.tau for j in range(11)]]
for s in(-1,1): limb(m,[(8.2,.1,s*3.9),(9.9,3.6,s*5.2),(10.0,6.6,s*4.3),(9.4,8.8,s*2.3)],[.95,.72,.45,.02],BO,n=9,s=4,**BN); limb(m,[(8.1,0,s*3.9),(9.3,2.0,s*4.8),(9.9,3.7,s*5.2)],[1.35,1.15,.78],S3,n=9,s=3,**SH); [sac(m,-6+i*3.4,1.6,s*5.9,.85) for i in range(3)]
done('fac_b')
# ---- flyer nest
start(); mound(m,7.3,.7); roots(m,6.6,11,7,.8); rows=[[Vector((math.cos(t)*R*(1+.04*math.sin(t*8)),y+.12*math.sin(t*8+R),math.sin(t)*R*(1+.04*math.sin(t*8)))) for t in [j/56*math.tau for j in range(56)]] for R,y in((6.9,.1),(7.1,1.1),(6.6,2.1),(6.0,2.4),(5.5,2.0),(5.0,1.35),(3.0,1.1),(.02,1.0))]; grid(m,rows,S1,**SH); seam(m,0,0,3.8,1.3,.16,1.5,40); seam(m,0,0,2.0,1.15,.12,1.5,30); [limb(m,[(math.cos(a)*2.1,1.15,math.sin(a)*2.1),(math.cos(a)*3.7,1.3,math.sin(a)*3.7)],[.1,.1],T,n=5,s=1,lit=1.4,**SAC) for a in [i/6*math.tau+.5 for i in range(6)]]
for i in range(6): a=i/6*math.tau; C,S=math.cos(a),math.sin(a); limb(m,[(C*6,1,S*6),(C*7.7,4.2,S*7.7),(C*7.1,6.6,S*7.1),(C*5.2,8.3,S*5.2)],[.72,.52,.34,.02],BO,n=8,s=4,**BN); limb(m,[(C*5.8,.8,S*5.8),(C*7.0,2.6,S*7.0),(C*7.65,4.2,S*7.65)],[1.15,.9,.58],S3,n=8,s=3,**SH); sac(m,math.cos(a+.52)*6.3,2.3,math.sin(a+.52)*6.3,.62,lit=1.2); scale(m,C*6.5,1.9,S*6.5,2.6,2.6,.8,S2,M=rot('Y',-a)@rot('Z',-1.1)@rot('Y',PI),nu=5,nv=8)
done('pad_b')
# ---- research web
start(); mound(m,7.0,.6); roots(m,6.0,9,8,.85); A=[(5.5,.1),(5.6,1.3),(4.5,3.0),(2.9,4.0),(2.2,4.2)]; hull(m,0,0,A,S1,n=36,lobes=10,lobe=.09); seam(m,0,0,2.3,4.2,.22)
for i in range(5):
    a=i/5*math.tau; C,S=math.cos(a),math.sin(a); limb(m,[(C*3.4,2.4,S*3.4),(C*5.0,5.2,S*5.0),(C*4.6,7.7,S*4.6),(C*2.2,10.2,S*2.2),(0,11.2,0)],[.85,.58,.5,.3,.12],S2,n=9,s=4,ribs=9,rib=.18,**SH); sac(m,C*4.75,7.6,S*4.75,.78,lit=1.3); b=a+math.tau/5
    for f,q in((.35,5.1),(.62,7.7)): R=(4.9,4.6)[f>.5]; limb(m,[(C*R,q,S*R),(math.cos(a+.63)*R*.68,q-.75,math.sin(a+.63)*R*.68),(math.cos(b)*R,q,math.sin(b)*R)],[.1,.06,.1],T,n=5,s=4,lit=.8,**SAC)
    horn(m,(C*5.0,5.2,S*5.0),(C*7.0,6.9,S*7.0),.3,(.0,-.4,0)); scale(m,math.cos(a+.63)*4.4,1.9,math.sin(a+.63)*4.4,3.0,3.2,.8,S2,M=rot('Y',-a-.63)@rot('Z',-.85)@rot('Y',PI),nu=5,nv=8)
sac(m,0,6.6,0,2.0,1.1,lit=1.15); limb(m,[(0,4,0),(0,5,0)],[1.3,.8],S3,n=10,s=2,**SH); done('tech_b')
# ---- storm spire
start(); mound(m,7.3,.7); roots(m,6.4,12,9,.95); hull(m,0,0,[(5.8,.1),(5.9,1.2),(4.6,2.7),(3.0,3.5),(2.4,3.8)],S1,n=36,lobes=6,lobe=.14)
limb(m,[(0,3,0),(.25,7,.2),(-.2,11,-.15),(0,15.6,0)],[2.7,1.9,1.25,.75],S2,n=14,s=8,ribs=12,rib=.24,**SH); [m.ring(0,7+i*3,0,2.5-i*.5,.2,T,n=30,m=6,lit=1.6,**SAC) for i in range(3)]
for i in range(6): a=i/6*math.tau; C,S=math.cos(a),math.sin(a); H=9+(i%2)*4; limb(m,[(C*4.3,.8,S*4.3),(C*6.1,H*.42,S*6.1),(C*5.0,H*.75,S*5.0),(C*2.7,H,S*2.7)],[.8,.58,.38,.02],BO,n=8,s=4,**BN); limb(m,[(C*4.2,.6,S*4.2),(C*5.5,H*.25,S*5.5),(C*6.05,H*.42,S*6.05)],[1.15,.9,.62],S3,n=8,s=3,**SH); sac(m,math.cos(a+.52)*5.3,1.4,math.sin(a+.52)*5.3,.7)
sac(m,0,16.6,0,1.5,lit=2.); [limb(m,[(math.cos(a)*.6,14.6,math.sin(a)*.6),(math.cos(a)*2.0,16.2,math.sin(a)*2.0),(math.cos(a)*1.2,18.6,math.sin(a)*1.2)],[.34,.26,.02],BO,n=7,s=4,**BN) for a in [i/4*math.tau for i in range(4)]]; done('sup_b')
# ---- mending pool
start(); mound(m,7.2,.7); roots(m,6.4,10,11,.8); rows=[[Vector((math.cos(t)*R*(1+.06*math.sin(t*5+1)),y,math.sin(t)*R*(1+.06*math.sin(t*5+1)))) for t in [j/50*math.tau for j in range(50)]] for R,y in((6.6,.0),(6.8,1.2),(6.2,2.0),(5.6,1.95),(5.1,1.3),(5.0,.6))]; grid(m,rows,S1,caps=0,**SH); m.turn(0,1.05,0,[(5.3,0),(3,.05),(0,.06)],T,n=40,lit=.55,rough=.05,grain=3); random.seed(4); [m.ball(math.cos(i*2.4)*(.8+i*.36),1.12,math.sin(i*2.4)*(.8+i*.36),.26+random.random()*.36,T,n=10,lit=1.1,**SAC) for i in range(11)]
for i in range(3): a=i*2.1; C,S=math.cos(a),math.sin(a); limb(m,[(C*6,.8,S*6),(C*7.4,3.6,S*7.4),(C*5.8,6.5,S*5.8),(C*3.0,7.2,S*3.0)],[.72,.54,.36,.02],BO,n=8,s=4,**BN); limb(m,[(C*5.9,.7,S*5.9),(C*6.9,2.2,S*6.9),(C*7.35,3.5,S*7.35)],[1.1,.9,.58],S3,n=8,s=3,**SH); sac(m,C*3.2,6.5,S*3.2,.45,lit=1.5)
[scale(m,math.cos(a)*6.2,1.5,math.sin(a)*6.2,2.4,2.8,.7,S2,M=rot('Y',-a)@rot('Z',-1.1)@rot('Y',PI),nu=5,nv=8) for a in [i/7*math.tau+.45 for i in range(7)]]; done('depot_b')
# ---- refining annex: three tall bladders
start(); mound(m,7.0,.6); roots(m,5.9,9,13,.85)
for x,z,r in((-2.8,-2.8,2.9),(2.8,-2.4,2.4),(0,2.8,2.7)): A=[(r*.75,.1),(r*1.0,r*.9),(r*.92,r*1.8),(r*.55,r*2.6),(r*.3,r*2.95)]; hull(m,x,z,A,S1,n=26,lobes=7,lobe=.12); seam(m,x,z,r*1.03,r*1.45,.17,1.4); seam(m,x,z,r*.84,r*2.15,.13,1.4); ribs(m,x,z,A,5,.24,a0=x,tip=1.5); m.ball(x,r*2.95,z,r*.32,T,n=12,lit=1.5,**SAC); horn(m,(x,r*3.1,z),(x+math.cos(x)*1.2,r*4.2,z+math.sin(x)*1.2),.34,(.2,0,.2)); [scale(m,x+math.cos(a)*r*.95,r*.75,z+math.sin(a)*r*.95,r*.95,r*1.0,.5,S2,M=rot('Y',-a)@rot('Z',-1.3)@rot('Y',PI),nu=5,nv=7) for a in [i/5*math.tau+x+.6 for i in range(5)]]
[limb(m,[P,((P[0]+Q[0])/2,5.4,(P[2]+Q[2])/2),Q],[.5,.36,.5],S3,n=9,s=5,ribs=7,rib=.3,**SH) for P,Q in(((-1.2,4.0,-2.7),(1.2,4.0,-2.5)),((-2,4.2,-1.2),(-.8,4.2,1.2)),((2.2,3.6,-1.2),(1.0,3.9,1.2)))]; done('annex_b')
# ---- gun roots and the spikes on them
SUB=5; AOD=2.0
def stalk(A,n,seed): start(); mound(m,2.55,.35,seed); roots(m,2.15,8,seed,.42); hull(m,0,0,A,S1,n=22,lobes=6,lobe=.13,seed=seed)
stalk([(2.0,.1),(1.75,1.0),(1.15,2.1),(1.05,2.8),(1.3,3.3),(.9,3.6)],22,3); [horn(m,(math.cos(a)*1.2,2.9,math.sin(a)*1.2),(math.cos(a)*1.9,4.0,math.sin(a)*1.9),.16,(math.cos(a)*.2,-.1,math.sin(a)*.2)) for a in [i/5*math.tau+.4 for i in range(5)]]; seam(m,0,0,1.15,2.5,.1,1.3,22); [scale(m,math.cos(a)*1.55,.9,math.sin(a)*1.55,1.3,1.5,.35,S2,M=rot('Y',-a)@rot('Z',-1.15)@rot('Y',PI),nu=5,nv=7) for a in [i/5*math.tau for i in range(5)]]; done('tur_b')
stalk([(2.1,.1),(1.95,1.0),(1.5,2.0),(1.2,2.7),(.9,3.0)],22,5); [limb(m,[(math.cos(a)*1.8,.5,math.sin(a)*1.8),(math.cos(a)*2.4,2.0,math.sin(a)*2.4),(math.cos(a)*1.9,3.7,math.sin(a)*1.9)],[.34,.24,.01],BO,n=7,s=4,**BN) for a in [i*PI/2 for i in range(4)]]; [sac(m,math.cos(a)*1.75,1.2,math.sin(a)*1.75,.4) for a in [i*PI/2+.78 for i in range(4)]]; done('aat_b')
stalk([(2.3,.1),(2.05,1.2),(1.35,2.5),(1.1,3.4),(.8,3.75)],22,7); [sac(m,math.cos(a)*1.9,1.35,math.sin(a)*1.9,.52,lit=1.2) for a in [i*2.1 for i in range(3)]]; [limb(m,[(math.cos(a)*2.2,.3,math.sin(a)*2.2),(math.cos(a)*2.1,2.0,math.sin(a)*2.1),(math.cos(a)*1.3,3.6,math.sin(a)*1.3)],[.36,.26,.05],BO,n=7,s=4,**BN) for a in [i*2.1+1.05 for i in range(3)]]; done('rail_b')
def head(): global m,ground; m=Model(); ground=False
def spine(m,x,y,z,L,r,rise=.2): # a living gun: a ribbed throat, a bone barrel, light between
    limb(m,[(x-.15,y-.02,z),(x+L*.2,y+rise*.3,z),(x+L*.46,y+rise*.6,z)],[r*1.5,r*1.55,r*1.0],S3,n=9,s=4,ribs=4,rib=.25,**SH); limb(m,[(x+L*.42,y+rise*.55,z),(x+L*.7,y+rise*.8,z),(x+L*.97,y+rise*.95,z),(x+L,y+rise,z)],[r*.95,r*.62,r*.5,r*.34],BO,n=8,s=3,**BN); [m.ring(x+L*(.1+i*.13),y+rise*(.15+.2*i),z,r*(1.5-i*.14),r*.24,T,M=rot('Z',PI/2),n=14,m=5,lit=1.5,**SAC) for i in range(3)]; horn(m,(x+L*.45,y+rise*.6+r*.7,z),(x+L*.66,y+rise+r*2.4,z),r*.42,(-.03,0,0),n=5,s=2)
def pod(m,w=1.):
    limb(m,[(-1.1*w,.05,0),(-.3*w,.25*w,0),(.7*w,.15*w,0)],[.4*w,.62*w,.42*w],S3,n=12,s=3,**SH); scale(m,.05*w,-.05,0,1.5*w,1.62*w,.72*w,S2,nu=6,nv=10); scale(m,-.65*w,-.05,0,1.35*w,1.35*w,.72*w,S1,nu=6,nv=10)
    for s in(-1,1): horn(m,(-.4*w,.42*w,s*.42*w),(-1.45*w,1.05*w,s*.78*w),.13*w,(0,.2*w,.1*s)); m.ball(.72*w,.28*w,s*.28*w,.09*w,T,n=8,lit=2.,**SAC)
head(); pod(m,1.35); limb(m,[(.6,.7,0),(2.2,.95,0),(3.8,1.0,0),(4.9,.95,0)],[.42,.36,.2,.01],BO,n=10,s=4,**BN); limb(m,[(.2,.55,0),(1.2,.85,0),(1.9,.92,0)],[.62,.6,.44],S3,n=10,s=3,ribs=4,rib=.2,**SH); [(limb(m,[(.3,.45,s*.75),(1.7,.75,s*1.15),(3.0,1.05,s*.85)],[.27,.2,.01],BO,n=7,s=4,**BN),m.ring(.9+.0,.6,s*.95,.27,.06,T,M=rot('Z',PI/2),n=12,m=5,lit=1.5,**SAC)) for s in(-1,1)]; done('tur_g')
head(); m.ball(0,.5,0,.95,S1,n=18,sy=.95,**SH); scale(m,-.45,.35,0,1.9,2.1,1.05,S2,nu=6,nv=10); sac(m,.75,.95,0,.52,lit=1.5); [limb(m,[(.3,.8+.3*math.sin(a),.35*math.cos(a)),(1.4,1.35+.55*math.sin(a),.75*math.cos(a)),(2.6,2.2+.75*math.sin(a),.95*math.cos(a))],[.24,.17,.01],BO,n=7,s=4,**BN) for a in [i/7*math.tau for i in range(7)]]; done('aat_g')
head(); pod(m,1.5); limb(m,[(.2,.65,0),(1.6,1.0,0),(3.6,1.15,0)],[.68,.62,.38],S3,n=12,s=4,ribs=6,rib=.2,**SH); limb(m,[(3.3,1.12,0),(5.2,1.3,0),(7.4,1.4,0)],[.38,.25,.01],BO,n=9,s=5,**BN); [m.ring(1+i*.72,.88+i*.07,0,.68-i*.07,.1,T,M=rot('Z',PI/2),n=18,m=6,lit=1.8,**SAC) for i in range(4)]; [limb(m,[(.6,.5,s*.7),(2.4,1.0,s*.85),(4.0,1.35,s*.3)],[.2,.15,.01],BO,n=6,s=4,**BN) for s in(-1,1)]; done('rail_g')
head(); [(limb(m,[(math.cos(a)*2.6,.1,math.sin(a)*2.6),(math.cos(a+.3)*3.15,.45,math.sin(a+.3)*3.15),(math.cos(a+.62)*3.2,1.2,math.sin(a+.62)*3.2)],[.24,.17,.01],BO,n=6,s=3,**BN),m.ball(math.cos(a)*2.6,.18,math.sin(a)*2.6,.24,T,n=10,lit=2.,**SAC)) for a in [i/5*math.tau for i in range(5)]]; done('halo_spin')

# ---- crawlers
SUB=5; AOD=1.3
def bug(L,w,h,n=4,y=.9,scythe=0):
    limb(m,[(-L*.52,y+h*.12,0),(-L*.36,y+h*.05,0),(0,y+h*.02,0),(L*.28,y+h*.05,0),(L*.44,y+h*.12,0)],[h*.10,h*.34,h*.44,h*.4,h*.28],S3,n=14,s=3,flat=w/h*.86,ribs=n+3,rib=.10,**SH)
    for i in range(n): # plates overlap towards the tail, light shows between them
        u=i/(n-1); x=-L*.33+u*L*.66; q=.74+.34*math.sin(PI*(.2+u*.66)); scale(m,x,y-h*.05,0,L/n*1.75,w*1.06*q,h*q,S2 if i%2 else S1,nu=6,nv=12,keel=.2); limb(m,[(x+L/n*(.74-.10*abs(math.cos(t))),y-h*.05+h*q*.93*math.sin(t),w*.50*q*math.cos(t)) for t in [PI*(.06+.88*j/8) for j in range(9)]],[.02]+[.055*h**.5]*7+[.02],T,n=5,s=2,lit=1.25,**SAC)
        horn(m,(x-L/n*.45,y+h*q*1.02,0),(x-L/n*1.05,y+h*q*1.02+h*(.5+.25*q),0),.13*h,(L*.02,h*.16,0),n=6); [horn(m,(x-L/n*.4,y+h*q*.55,g*w*.43*q),(x-L/n*.95,y+h*q*.95,g*w*.74*q),.085*h,(0,-.05*h,g*.05*w),n=5,s=2) for g in(-1,1)]
    X=L*.46; scale(m,X+L*.02,y+h*.02,0,L*.30,w*.62,h*.56,S2,nu=6,nv=10,keel=.3,point=.9); limb(m,[(X-L*.06,y+h*.1,0),(X+L*.06,y+h*.06,0),(X+L*.16,y-h*.06,0)],[h*.34,h*.3,h*.1],S3,n=10,s=3,flat=w/h*.62,**SH) # head
    for g in(-1,1):
        [m.ball(X+L*(.085-.045*k),y+h*(.30+.06*k),g*w*(.15+.055*k),h*(.085-.018*k),T,n=8,sz=.8,lit=2.4,**SAC) for k in range(3)]
        limb(m,[(X+L*.04,y-h*.08,g*w*.22),(X+L*.20,y-h*.14,g*w*.37),(X+L*.36,y-h*.26,g*w*.10)],[.14*h,.105*h,.008],BO,n=7,s=4,flat=.6,**BN); limb(m,[(X+L*.05,y-h*.14,g*w*.10),(X+L*.14,y-h*.28,g*w*.15),(X+L*.22,y-h*.30,g*w*.05)],[.08*h,.06*h,.006],BO2,n=6,s=3,**BN)
        if scythe: a=(X-L*.14,y+h*.22,g*w*.40); b=(X+L*.02,y+h*1.22,g*w*.72); limb(m,[a,(X-L*.10,y+h*.75,g*w*.66),b],[.17*h,.15*h,.13*h],S1,n=9,s=3,**SH); m.ball(*b,.16*h,S3,n=10,**SH); limb(m,[b,(X+L*.24,y+h*1.05,g*w*.74),(X+L*.37,y+h*.55,g*w*.66),(X+L*.41,y+h*.02,g*w*.52)],[.13*h,.16*h,.10*h,.006],BO,n=8,s=4,flat=.3,up=(1,.3,0),**BN); horn(m,b,(b[0]-L*.10,b[1]+h*.42,b[2]),.08*h,(0,0,0),n=5,s=2)
    m.ball(X+L*.11,y-h*.10,0,h*.15,T,n=10,sz=w/h*.6,lit=1.3,**SAC); horn(m,(-L*.48,y+h*.12,0),(-L*.66,y+h*.55,0),.12*h,(-.05*L,-.05*h,0),n=6)
def leg(k,up,out,r=.13,far=0.):
    for side,g in(('r',1),('l',-1)):
        global m,ground; m=Model(); ground=False; o=out; limb(m,[(0,0,-.1*g),(.06,up*.72,g*o*.2),(.1,up,g*o*.48)],[r*1.3,r*1.75,r*1.05],S2,n=8,s=3,**SH); m.ball(.1,up,g*o*.48,r*1.25,S3,n=9,**SH); horn(m,(.1,up+r*.5,g*o*.48),(-.1,up+r*4.2,g*o*.56),r*.6,(0,0,g*.03),n=5,s=2); E=-.92-far; limb(m,[(.1,up,g*o*.48),(.1,up*.42,g*o*.80),(-.05,E,g*(o+far*.2))],[r*1.1,r*1.25,.012],S1,n=8,s=4,**SH); limb(m,[(.13,up*.5,g*o*.82),(.06,-.25,g*o*.97),(-.05,E-.01,g*(o+far*.2))],[r*.5,r*.6,.012],BO,n=6,s=3,**BN); done(k+'_leg6'+side)
def body(k,**o): start(); bug(**o)
body('tank',L=4.2,w=2.5,h=1.25,n=4,scythe=1); done('tank_h'); head(); pod(m); spine(m,.45,.3,0,2.8,.2); done('tank_t'); leg('tank',.85,1.55)
AOD=1.6; body('heavy',L=5.6,w=3.7,h=1.75,n=5,y=1.1,scythe=1); [sac(m,-.9+i*1.1,1.5,g*1.72,.26,net=0) for i in range(2) for g in(-1,1)]; done('heavy_h'); head(); pod(m,1.35); [spine(m,.6,.4,s*.45,3.3,.25) for s in(-1,1)]; done('heavy_t'); leg('heavy',1.05,2,.19)
AOD=2.4; body('giant',L=8,w=5.2,h=2.6,n=6,y=1.9,scythe=1); [sac(m,-2+i*1.6,2.3,s*2.5,.5) for i in range(3) for s in(-1,1)]; done('giant_h'); head(); pod(m,2.); [spine(m,.9,.6,s*.8,4.6,.38) for s in(-1,1)]; sac(m,-1.1,1.6,0,.5,lit=1.4); done('giant_t'); leg('giant',1.6,3.1,.3,far=.98)
AOD=1.5; body('cmdr',L=5.2,w=3.2,h=1.7,n=4,y=1.1,scythe=1); [limb(m,[(-.9,2.5,(i-2)*.16),(-1.5,3.6,(i-2)*.55),(-2.4,4.6,(i-2)*.95)],[.19,.13,.01],BO,n=7,s=4,**BN) for i in range(5)]; [limb(m,[(-1.5,3.6,(i-2)*.55),(-1.45,3.25,(i-1.5)*.5),(-1.5,3.6,(i-1)*.55)],[.05,.03,.05],T,n=5,s=3,lit=1.2,**SAC) for i in range(4)]; sac(m,-.75,2.85,0,.55,lit=1.4); done('cmdr_h'); head(); spine(m,.1,.2,0,2.5,.2); done('cmdr_t'); leg('cmdr',1.,1.9,.17)
AOD=1.0; body('scout',L=3.4,w=1.4,h=.85,n=4,y=.95,scythe=1); done('scout_h'); head(); [spine(m,0,.1,s*.2,1.6,.1) for s in(-1,1)]; m.ball(-.05,.05,0,.3,S2,n=12,sy=.7,**SH); done('scout_t'); leg('scout',1.,1.6,.1)
AOD=1.3; body('flak',L=3.8,w=2.2,h=1.,n=3); done('flak_h'); head(); pod(m,.9); [limb(m,[(.1,.3+(i%3)*.2,s*.45),(1.1,.55+(i%3)*.36,s*(.56+(i%3)*.07)),(2.2,.9+(i%3)*.5,s*(.6+(i%3)*.12))],[.15,.11,.02],BO,n=7,s=3,**BN) for i in range(3) for s in(-1,1)]; sac(m,.3,.55,0,.33,lit=1.5); done('flak_t'); leg('flak',.8,1.45)
body('arty',L=4.2,w=2.4,h=1.,n=4); done('arty_h'); head(); limb(m,[(-1.1,-.1,0),(-1.85,.9,0),(-1.6,2.1,0),(-.5,3.0,0),(.8,3.25,0),(2.0,3.0,0)],[.62,.58,.52,.48,.46,.7],S1,n=13,s=5,ribs=11,rib=.18,**SH); m.ball(2.05,3,0,.58,T,n=14,lit=1.6,**SAC); [limb(m,[(1.7,3+.62*math.sin(a),.62*math.cos(a)),(2.4,3+.72*math.sin(a),.72*math.cos(a)),(3.0,3+.4*math.sin(a),.4*math.cos(a))],[.15,.12,.01],BO,n=6,s=3,**BN) for a in [i/5*math.tau+.3 for i in range(5)]]; [horn(m,P,Q,.13,(0,.05,0),n=5,s=2) for P,Q in(((-2.1,1.5,0),(-3.0,2.1,0)),((-1.4,2.6,0),(-2.1,3.5,0)),((-.2,3.4,0),(-.7,4.3,0)))]; [sac(m,-1.7,1.0+i*.0,s*.5,.3,net=0) for i in(0,) for s in(-1,1)]; done('arty_t'); leg('arty',.85,1.55)
AOD=1.5; body('howi',L=5.4,w=3,h=1.25,n=5); done('howi_h'); head(); pod(m,1.2); limb(m,[(-.1,.35,0),(1.2,1.1,0),(2.7,1.85,0)],[.62,.66,.46],S3,n=12,s=4,ribs=6,rib=.2,**SH); limb(m,[(2.5,1.75,0),(4.2,2.55,0),(5.8,3.22,0),(6.05,3.32,0)],[.44,.32,.24,.14],BO,n=9,s=4,**BN); [m.ring(.8+i*.6,.88+i*.32,0,.72-i*.05,.1,T,M=rot('Z',PI/2+.49),n=18,m=6,lit=1.8,**SAC) for i in range(4)]; [limb(m,[(.4,.3,s*.6),(2.0,1.3,s*.75),(3.6,2.3,s*.25)],[.17,.13,.01],BO,n=6,s=4,**BN) for s in(-1,1)]; done('howi_t'); leg('howi',.95,1.8,.16)
body('haul',L=4.6,w=2.8,h=1.,n=3); [sac(m,x,1.95,z,r,.85,TEAL,lit=1.5) for x,z,r in((-1.4,0,1.15),(-.1,-.75,.85),(-.1,.75,.85))]; [limb(m,[(2.1,1,s*.7),(3.1,.8,s*.95),(3.7,.1,s*.5)],[.28,.24,.01],BO,n=8,s=4,flat=.6,**BN) for s in(-1,1)]; done('haul_h'); leg('haul',.8,1.6,.16)
body('fix',L=3.6,w=2.,h=.95,n=3); [(limb(m,[(0,1.6,s*.4),(.3,2.5,s*.75),(.9,3.05,s*.7)],[.18,.15,.11],S2,n=8,s=3,**SH),limb(m,[(.9,3.05,s*.7),(1.6,2.95,s*.65),(2.1,2.2,s*.5)],[.12,.1,.01],BO,n=7,s=3,**BN),m.ball(.95,3.05,s*.7,.13,T,n=8,lit=2.,**SAC)) for s in(-1,1)]; sac(m,-.5,2.05,0,.55,col=(.2,.9,.4),lit=1.5); done('fix_h'); leg('fix',.8,1.4)
body('mule',L=4.2,w=2.4,h=.9,n=3); [sac(m,-1.3+(i>>1)*1.3,1.95,(i%2-.5)*1.2,.7,lit=1.1) for i in range(4)]; done('mule_h'); leg('mule',.85,1.5)
AOD=2.4; body('mhq',L=8,w=5,h=2.6,n=5,y=1.4); [sac(m,-2.4+i*2.,2.1,s*2.45,.55) for i in range(3) for s in(-1,1)]; done('mhq_h'); leg('mhq',1.5,3.,.26,far=.45)
# ---- flyers
def wing(L,w,y,x=.5,q=1.,sw=-.5,fing=3): # skin stretched between bones
    for g in(-1,1):
        R=Vector((x+.35,y,g*.28)); E=Vector((x+sw*.1+.25,y+L*q*.30,g*(.28+L*q*.5))); TP=Vector((x+sw+.05,y+L*q*.16,g*(.28+L*q))); limb(m,[R,E,TP],[.13,.10,.01],BO,n=7,s=5,**BN); horn(m,E,E+Vector((.35,.25,0)),.06,n=5,s=2)
        lead=cat([R,E,TP],6); tl=[Vector((x-w*.75+(-w*.35)*math.sin(t*PI*.5)+(sw*1.25)*t-.16*abs(math.sin(t*PI*fing)),y-.05+L*q*.16*t*.8+.05*math.sin(t*PI),g*(.28+L*q*t*.97))) for t in [i/12 for i in range(13)]]; rows=[]
        for s_ in range(6): u=s_/5; rows.append([a.lerp(b,u)+Vector((0,.10*math.sin(u*PI)*(1-i/12)+.02*math.sin(i*2.1)*u,0)) for i,(a,b) in enumerate(zip(lead,tl))])
        top=[r+[p-Vector((0,.03,0)) for p in r[::-1]] for r in rows]; grid(m,top,.8,rough=.45,grain=1)
        for f in range(1,fing+1): t=f/fing-.5/fing*0; i=min(12,round(t*12)); i0=max(0,i-2); limb(m,[lead[i0]+Vector((0,.03,0)),lead[i0].lerp(tl[i],.5)+Vector((0,.08,0)),tl[i]+Vector((0,.01,0))],[.06,.045,.01],S3,n=5,s=3,**SH); limb(m,[lead[i0]+Vector((-.03,.07,0)),lead[i0].lerp(tl[i],.45)+Vector((0,.12,0))],[.02,.012],T,n=4,s=2,lit=1.4,**SAC)
ground=False; AOD=1.1
def fly(): global m,ground; m=Model(); ground=False
fly(); bug(L=3.6,w=1.4,h=.85,n=4,y=.6); wing(2.6,1.2,1.,.5,1.,-.5); wing(2.6,1.0,.95,-.6,.72,-1.1,2); limb(m,[(-1.5,.65,0),(-2.5,.8,0),(-3.3,1.5,0)],[.2,.14,.01],BO,n=7,s=4,**BN); [spine(m,.8,.3,s*.4,1.3,.09,.05) for s in(-1,1)]; [sac(m,-1.0,.65,s*.55,.24,net=0,lit=1.5) for s in(-1,1)]; done('air_h')
fly(); bug(L=4.4,w=1.,h=.7,n=4,y=.5); wing(2.3,1.8,.8,.4,1.,-1.1); wing(2.3,1.0,.75,-1.1,.55,-.9,2); m.ball(-2.15,.5,0,.27,T,n=12,lit=2.4,**SAC); [limb(m,[(-1.7,.6,s*.2),(-2.3,.95,s*.45),(-3.0,1.5,s*.6)],[.12,.1,.01],S1,n=6,s=3,flat=.4,**SH) for s in(-1,1)]; done('jet_h')
fly(); bug(L=4.4,w=2.2,h=1.2,n=4,y=.7); wing(3.,1.6,1.2,.6,1.,-.5,4); wing(3.,1.2,1.15,-.9,.7,-.9,3); [sac(m,-1+i*.9,.22,0,.47,lit=1.3) for i in range(3)]; done('bomb_h')
json.dump(OUT,open(sys.argv[-1],'w'))
