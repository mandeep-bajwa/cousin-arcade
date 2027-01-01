# Puts the soldier, the motions and the guns together: one shape, and a picture that holds where every corner is in every moment.
import bpy,math,json,struct,sys
import numpy as np, os
HOLD=os.environ.get('HOLD')   # HOLD=1: only what you see in your own hands in first person
from mathutils import Matrix,Vector
S='/tmp/get/sold/Sci-fi Soldiers 2/'; K='/tmp/get/sci-fi_essentials_kit_models/glTF/'
bpy.ops.wm.open_mainfile(filepath=S+'Mesh.blend'); A=bpy.data.objects['metarig']
for b in A.pose.bones: b.matrix_basis=Matrix.Identity(4)
bones=list(A.data.bones); BI={b.name:i for i,b in enumerate(bones)}; par=[BI[b.parent.name] if b.parent else -1 for b in bones]
Rr=np.array([np.array(b.matrix_local.to_3x3()) for b in bones]); Hr=np.array([b.head_local for b in bones]); Tr=np.array([b.tail_local for b in bones])
# ---- the shape
P=[];Nn=[];UV=[];W=[];ID=[];COL=[];F=[]
def addmesh(me,M,wt,tag,col=(1,1,1),sc=None,uvf=None):
    me.calc_loop_triangles(); base={}; N3=np.array(M.to_3x3().inverted().transposed()); uvl=me.uv_layers[0].data if me.uv_layers else None; nm=me.corner_normals
    for t in me.loop_triangles:
        f=[]
        for li in t.loops:
            vi=me.loops[li].vertex_index; uv=tuple(round(c,5) for c in uvl[li].uv) if uvl else (0,0); n=nm[li].vector; key=(vi,uv,round(n.x,2),round(n.y,2),round(n.z,2))
            if key not in base:
                base[key]=len(P); p=np.array(M@me.vertices[vi].co)
                if sc: p=sc(p)
                P.append(p); q=N3@np.array(n); Nn.append(q/np.linalg.norm(q)); UV.append(uvf(*uv) if uvf else (uv[0],1-uv[1])); W.append(wt(vi)); ID.append(tag); COL.append(col)
            f.append(base[key])
        F.append(f)
hd=Hr[BI['head']]
def grow(c,k): return lambda p:c+(p-c)*k
for n,tag in (('Body',0),('HandSimple',0),('Head1',1),('Head3',2)):
    o=bpy.data.objects[n]; me=o.data; M=o.matrix_world.copy()
    if max((M@v.co).y for v in me.vertices)>1: M=Matrix.Rotation(math.pi/2,4,'X')@M
    gn=[g.name for g in o.vertex_groups]
    def wt(vi,me=me,gn=gn):
        L=[(BI[gn[g.group]],g.weight) for g in me.vertices[vi].groups if gn[g.group] in BI and g.weight>.001]; L.sort(key=lambda a:-a[1]); L=L[:4]; s=sum(w for _,w in L) or 1; return [(b,w/s) for b,w in L] or [(BI['hips'],1.)]
    addmesh(me,M,wt,tag,sc=grow(hd,1.22) if 'Head' in n else grow(Hr[BI['hand.R']],1.15) if n=='HandSimple' else None)
# ---- guns: in the gun's own place, muzzle along +X, held at the origin; bone -1 is the gun, -2 the back
GUN=-1;BACK=-2
def gun(n,tag,batch,k,col=(1,1,1)):
    b=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=K+n+'.gltf')
    for o in [o for o in set(bpy.data.objects)-b if o.type=='MESH' and 'Ico' not in o.name]:
        m=o.modifiers.new('d','DECIMATE'); m.ratio=.17 if not HOLD else .75; bpy.context.view_layer.update(); e=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); M=Matrix.Rotation(math.pi,4,'Z')@Matrix.Scale(k,4)@o.matrix_world
        addmesh(e,M,lambda vi:[(GUN,1.)],tag,col,uvf=lambda u,v:((u%1+batch)/2,1-v%1))
def prim(make,M,bone,tag,col,**k):
    bpy.ops.object.select_all(action='DESELECT'); make(**k); o=bpy.context.object
    if k.get('bev'): pass
    addmesh(o.data,M@o.matrix_world,lambda vi:[(bone,1.)],tag,col,uvf=lambda u,v:(-1,-1)); bpy.data.objects.remove(o)
cyl=bpy.ops.mesh.primitive_cylinder_add; cone=bpy.ops.mesh.primitive_cone_add; cube=bpy.ops.mesh.primitive_cube_add; X=Matrix.Rotation(math.pi/2,4,'Y'); T=Matrix.Translation
def tube(x0,x1,y,z,r,tag,col,bone=GUN,r2=None): prim(cone,T(((x0+x1)/2,y,z))@X,bone,tag,col,radius1=r,radius2=r if r2 is None else r2,depth=x1-x0,vertices=12)
def box(x,y,z,a,b,c,tag,col,bone=GUN): prim(cube,T((x,y,z))@Matrix.Diagonal((a/2,b/2,c/2,1)),bone,tag,col,size=2)
DK=(.03,.032,.038);GR=(.16,.17,.19);TM=(9,9,9);OR=(.8,.2,.03);YL=(.75,.42,.04)
gun('Gun_Rifle',10,0,1.15); gun('Gun_Sniper',11,1,1.0); gun('Gun_Pistol',12,0,1.25)
# launcher (13): on the shoulder; flame gun (14) with tanks on the back; tool box (12)
tube(-.55,.75,0,.17,.085,13,GR); tube(.75,.84,0,.17,.085,13,DK,r2=.11); tube(-.66,-.55,0,.17,.12,13,DK,r2=.085); tube(-.1,.12,0,.17,.1,13,TM); tube(.8,.98,0,.17,.06,13,OR); tube(.98,1.12,0,.17,.06,13,OR,r2=.005); box(0,0,.02,.06,.05,.2,13,DK); box(.34,0,.03,.05,.05,.16,13,DK); box(.05,.12,.24,.2,.06,.1,13,DK)
tube(-.3,.35,0,.06,.055,14,GR); tube(.35,.85,0,.07,.028,14,DK); tube(.85,.93,0,.07,.028,14,OR,r2=.05); tube(.1,.5,0,-.03,.04,14,TM); box(0,0,-.04,.05,.045,.16,14,DK); box(-.35,0,.03,.2,.05,.12,14,DK); tube(.86,.9,0,.02,.015,14,YL)
def tank(y,tag,col): prim(cyl,T((-.19,y,.02)),BACK,tag,col,radius=.085,depth=.46,vertices=12); prim(cone,T((-.19,y,.29)),BACK,tag,DK,radius1=.085,radius2=.03,depth=.08,vertices=12)
tank(-.09,14,OR); tank(.09,14,OR); box(-.13,0,.02,.08,.3,.3,14,DK,BACK)
box(-.2,0,0,.2,.36,.4,15,YL,BACK); box(-.2,0,.23,.16,.3,.07,15,DK,BACK); tube(-.24,-.2,.1,.35,.03,15,DK,BACK)          # engineer's pack
box(-.18,0,.02,.16,.3,.36,16,GR,BACK); box(-.18,0,.02,.18,.1,.38,16,TM,BACK); prim(cyl,T((-.2,.12,.42)),BACK,16,DK,radius=.008,depth=.6,vertices=5)          # the hero's radio
n=len(P); P=np.array(P);Nn=np.array(Nn);UV=np.array(UV);ID=np.array(ID);COL=np.array(COL);F=np.array(F); print('corners',n,'tris',len(F))
# ---- the motions
b0=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath='/home/claude/j-ponzo/gltf-universal-animation-library/glTF/AnimationLibrary_Godot_Standard.gltf'); R=[o for o in set(bpy.data.objects)-b0 if o.type=='ARMATURE'][0]
Mw=np.array(R.matrix_world.to_3x3()); Mw/=np.cbrt(np.linalg.det(Mw)); sb={b.name:b for b in R.data.bones}
MAP={'hips':'hips','spine':'spine.001','chest':'spine.003','neck':'neck','head':'head'}
for s in 'LR':
    for q in ('shoulder','upper_arm','forearm','hand','thigh','shin','foot','toe'): MAP[f'{q}.{s}']=f'{q}.{s}'
def unit(v): return v/max(1e-9,np.linalg.norm(v))
def swing(a,b): return np.array(Vector(unit(a)).rotation_difference(Vector(unit(b))).to_matrix())
SRr={k:Mw@np.array(sb['DEF-'+v].matrix_local.to_3x3()) for k,v in MAP.items()}; sdir={k:unit(SRr[k][:,1]) for k in MAP}; AL={k:swing(Tr[BI[k]]-Hr[BI[k]],sdir[k]) if k.split('.')[0] in('upper_arm','forearm','hand','thigh','shin') else np.eye(3) for k in MAP}
sh=(R.matrix_world@sb['DEF-hips'].head_local).z; kH=Hr[BI['hips']][2]/sh
def pose(act,fr):
    R.animation_data.action=act
    if hasattr(R.animation_data,'action_slot') and act.slots: R.animation_data.action_slot=act.slots[0]
    bpy.context.scene.frame_set(int(fr),subframe=fr%1); G=np.zeros((len(bones),3,3)); H=np.zeros((len(bones),3)); pb=R.pose.bones
    for i,b in enumerate(bones):
        k=b.name
        if k in MAP:
            D=(Mw@np.array(pb['DEF-'+MAP[k]].matrix.to_3x3()))@SRr[k].T; G[i]=D@AL[k]@Rr[i]
        else: G[i]=G[par[i]]@Rr[par[i]].T@Rr[i]
        H[i]=Hr[i] if par[i]<0 else H[par[i]]+G[par[i]]@Rr[par[i]].T@(Hr[i]-Hr[par[i]])
    d=np.array(R.matrix_world@pb['DEF-hips'].head)-np.array(R.matrix_world@sb['DEF-hips'].head_local); H+=d*kH; return G,H
kids=[[] for _ in bones]
for i,p in enumerate(par):
    if p>=0: kids[p].append(i)
def under(i): 
    L=[i]; 
    for k in kids[i]: L+=under(k)
    return L
def turnb(G,H,i,Q):  # turn a bone and all that hangs on it
    c=H[i].copy()
    for j in under(i): H[j]=c+Q@(H[j]-c); G[j]=Q@G[j]
def reach(G,H,s,goal,hdir,pole):
    u,f,h=(BI[q+'.'+s] for q in('upper_arm','forearm','hand')); a=np.linalg.norm(Hr[f]-Hr[u]); b=np.linalg.norm(Hr[h]-Hr[f]); d=goal-H[u]; L=min(np.linalg.norm(d),(a+b)*.995); d=unit(d); goal=H[u]+d*L; x=(a*a-b*b+L*L)/(2*L); y=math.sqrt(max(0,a*a-x*x)); pl=unit(pole-d*(pole@d)); el=H[u]+d*x+pl*y
    turnb(G,H,u,swing(H[f]-H[u],el-H[u])); turnb(G,H,f,swing(H[h]-H[f],goal-H[f])); cur=G[h]@Rr[h].T@(Tr[h]-Hr[h]); turnb(G,H,h,swing(cur,hdir))
def curl(G,H,s,k):
    for q in('f_index','f_middle','f_ring','f_pinky'):
        for j in('01','02','03'):
            i=BI[f'{q}.{j}.{s}']; ax=G[BI['hand.'+s]]@Rr[BI['hand.'+s]].T@np.array([0,1.,0]); turnb(G,H,i,np.array(Matrix.Rotation(k*(1 if s=='L' else -1),3,Vector(ax))))
def rot(ax,a): return np.array(Matrix.Rotation(a,3,ax))
# the front of the body is -Y; gun frame: columns are forward, left, up
def frame(fw,roll=0):
    f=unit(np.array(fw)); l=unit(np.cross([0,0,1.],f)); u=np.cross(f,l); return np.stack([f,l,u],1)
def hold(G,H,style,rec=0,tag=10):
    ch=BI['chest']; C=G[ch]@Rr[ch].T; cp=H[ch]+C@(Tr[ch]-Hr[ch]); fw=C@np.array([0,-1.,0]); fw[2]=0; fw=unit(.35*unit(fw)+.65*np.array([0,-1.,0]))
    rt=-np.cross([0,0,1.],fw)
    if style=='aim': g=cp+fw*(.3-rec*.07)+rt*.13+np.array([0,0,-.02+rec*.01]); gf=unit(fw+np.array([0,0,rec*.06])); lh=.3
    elif style=='low': g=cp+fw*.24+rt*.15+np.array([0,0,-.24]); gf=unit(fw*.9-rt*.25+np.array([0,0,-.42])); lh=.3
    elif style=='port': g=cp+fw*.26+rt*.2+np.array([0,0,-.3]); gf=unit(fw*.62-rt*.62+np.array([0,0,.22])); lh=.3
    E=frame(gf); dn=-E[:,2]
    reach(G,H,'R',g+E@np.array([-.05,0,-.03]),unit(gf*.75+dn*.6),unit(rt*.8+np.array([0,0,-1.]))); reach(G,H,'L',g+E@np.array([lh-.08,.03,-.02]),unit(gf*.8-rt*-.15+E[:,2]*-.1),unit(-rt*.7+np.array([0,0,-1.]))); curl(G,H,'L',.75); return E,g
AC={a.name:a for a in bpy.data.actions}
def act(n): return AC[n]
frames=[];info={}
def emit(G,H,E,g):
    Mb=[(G[i]@Rr[i].T) for i in range(len(bones))]; ch=BI['chest']; B3=Mb[ch]@frame([0,-1,0]); bp=H[ch]+Mb[ch]@((Hr[ch]+Tr[ch])/2-Hr[ch]); out=np.zeros((n,3)); on=np.zeros((n,3))
    for j in range(n):
        for b,w in W[j]:
            if b==GUN: out[j]+=g+E@P[j]; on[j]+=E@Nn[j]
            elif b==BACK: out[j]+=bp+B3@P[j]; on[j]+=B3@Nn[j]
            else: out[j]+=w*(H[b]+Mb[b]@(P[j]-Hr[b])); on[j]+=w*(Mb[b]@Nn[j])
    frames.append((out,on))
def clip(name,src,cnt,style,f0=0,f1=None,loop=True,rec=None,drop=0):
    a=act(src); s,e=a.frame_range; e=e if f1 is None else s+f1; s+=f0; info[name]=[len(frames),cnt]; last=None
    for i in range(cnt+(1 if loop else 0)):
        t=i/cnt if loop else i/(cnt-1); G,H=pose(a,s+(e-s)*t); H=H+np.array([0,0,-drop])
        if style=='hand':
            h=BI['hand.R']; Mh=G[h]@Rr[h].T; E=frame(unit(Mh@(Tr[h]-Hr[h]))+np.array([.001,0,0])); emit(G,H,E,H[h]+Mh@(Tr[h]-Hr[h]))
        else: E,g=hold(G,H,style,rec(i/(cnt-1)) if rec else 0); emit(G,H,E,g)
if HOLD:
    G,H=pose(act('Pistol_Idle_Loop'),act('Pistol_Idle_Loop').frame_range[0]); E,g=hold(G,H,'aim'); emit(G,H,E,g); p,q=frames[0]; p=(p-g)@E; q=q@E; q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9   # in the gun's own place: forward, left, up
    arm={i for i,b in enumerate(bones) if b.name.split('.')[0] in('upper_arm','forearm','hand','thumb','palm') or b.name.startswith(('f_','thumb','palm'))}; aw=np.array([sum(w for b,w in L if b in arm) if t==0 else 0 for L,t in zip(W,ID)]); ID=np.where((ID==0)&(aw<.5),99,ID)
    np.savez('hold.npz',pos=np.stack([p[:,0],p[:,2],-p[:,1]],1).astype('f4'),nor=np.stack([q[:,0],q[:,2],-q[:,1]],1).astype('f4'),uv=UV.astype('f4'),id=ID,col=COL.astype('f4'),f=F); print('hold',(ID==0).sum(),p[ID==0].min(0),p[ID==0].max(0)); sys.exit()
clip('idle','Pistol_Idle_Loop',16,'low'); clip('run','Jog_Fwd_Loop',16,'port'); clip('fire','Pistol_Idle_Loop',8,'aim',f1=3,loop=False,rec=lambda k:k)
clip('duck','Crouch_Idle_Loop',8,'aim',f1=4,loop=False,rec=lambda k:k); clip('die','Death01',26,'hand',loop=False)
fr=len(frames); print(info,fr); pos=np.array([f[0] for f in frames]); nor=np.array([f[1] for f in frames]); nor/=np.linalg.norm(nor,axis=2,keepdims=True)+1e-9
# to the game: forward is +X, up is +Y, feet on 0
Q=np.array([[0,-1,0],[0,0,1],[1,0,0]],float); Q=np.array([[0,-1.,0],[0,0,1.],[-1.,0,0]]); print('det',np.linalg.det(Q)); pos=pos@Q.T; nor=nor@Q.T
print('box idle',pos[0].min(0),pos[0].max(0),'run low',[round(pos[i][ID<5][:,1].min(),3) for i in range(16,32,3)],'die',pos[info['die'][0]+25].min(0),pos[info['die'][0]+25].max(0))
np.savez('man.npz',pos=pos.astype('f4'),nor=nor.astype('f4'),uv=UV.astype('f4'),id=ID,col=COL.astype('f4'),f=F,info=json.dumps(info))
