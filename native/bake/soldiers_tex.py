import numpy as np, json
from PIL import Image
S='/tmp/get/sold/Sci-fi Soldiers 2/'; O='/home/claude/godot/cinder/art/man/'; import os; os.makedirs(O,exist_ok=True)
def L(n,k,sz=1024): return np.asarray(Image.open(S+n+'_'+k).convert('RGBA').resize((sz,sz),3)).astype(float)/255
for i,n in enumerate(('FederalSoldierSkin','EvilSkin')):
    a=L(n,'Albedo.tga'); s=L(n,'Specular.tga'); e=L(n,'Emission.png'); o=L(n,'Occlusion.png')[...,0]; lum=lambda q:q[...,:3]@[.3,.59,.11]
    al=lum(a); metal=np.clip((lum(s)-.14)*4,0,1)*(1-np.clip(al*3.2-.25,0,1)); r,g,b=a[...,0],a[...,1],a[...,2]
    if i==0: mask=np.clip((b-r-.06)*9,0,1)
    else: mask=np.clip((r-b-.1)*7,0,1)*np.clip((al-.06)*12,0,1)
    base=a[...,:3]*(1-metal[...,None])+s[...,:3]*metal[...,None]*1.25
    if i==0: k=np.clip(al/.34,0,1.7)/1.7; base=base*(1-mask[...,None])+k[...,None]*mask[...,None]
    else: base=np.clip(base*1.5,0,1); k=np.clip(al/.3,0,1.7)/1.7; base=base*(1-mask[...,None])+k[...,None]*mask[...,None]
    metal=metal*(1-mask); em=lum(e) if i else np.maximum(lum(e),0)
    Image.fromarray((np.clip(np.dstack([base,mask]),0,1)*255).round().astype('u1')).save(O+f'alb{i}.png'); ro=np.clip(1-.75*s[...,3]*(1 if i==0 else 1.3),.22,1)
    Image.fromarray((np.clip(np.dstack([o,ro,np.clip(em*1.6,0,1),metal]),0,1)*255).round().astype('u1')).save(O+f'orm{i}.png'); Image.open(S+n+'_NormalMap.png').convert('RGB').resize((1024,1024),3).save(O+f'nrm{i}.png'); print(n,'mask',mask.mean().round(3),'metal',metal.mean().round(3),'em',em.mean().round(3))
K='/tmp/bk/ktex/T_Guns_Batch'
for k,out in(('BaseColor','galb'),('ORM','gorm'),('Normal','gnrm')):
    q=Image.new('RGB',(2048,1024)); [q.paste(Image.open(f'{K}{b+1}_{k}.png').convert('RGB').resize((1024,1024),3),(b*1024,0)) for b in(0,1)]; q.save(O+out+'.png')
Z=np.load('man.npz'); pos,nor=Z['pos'],Z['nor']; n=pos.shape[1]; fr=pos.shape[0]; rows=-(-n//4096)
def pad(a,d): b=np.zeros((fr,rows*4096,4),a.dtype); b[:,:n,:3]=a; b[...,3]=d; return b.reshape(fr*rows,4096,4)
pad(pos,1).astype('f2').tofile('pos.bin'); np.clip(pad(nor,1)*127.5+127.5,0,255).round().astype('u1').tofile('nor.bin')
ID,F,uv,col=Z['id'],Z['f'],Z['uv'],Z['col']; SETS={'rifle':[10],'rocket':[13],'eng':[12,15],'sniper':[11],'flame':[14],'hero':[10,16]}; M={}
for f in(0,1):
    for k,g in SETS.items():
        T=F[np.isin(ID,[0,1+f]+g)[F].all(1)]; us,inv=np.unique(T,return_inverse=True); inv=inv.reshape(-1,3)[:,[0,2,1]]; p=pos[0][us]; M[k+str(f)]=dict(v=p.ravel().round(4).tolist(),n=nor[0][us].ravel().round(3).tolist(),uv=uv[us].ravel().round(5).tolist(),id=us.tolist(),mt=[0 if ID[a]<5 else 1 if uv[a][0]>=0 else 2 for a in us],col=col[us].ravel().round(3).tolist(),ix=inv.ravel().tolist()); print(k,f,len(us),len(T))
json.dump(dict(rows=rows,frames=fr,h=fr*rows,meshes=M),open('man.json','w')); print(json.loads(str(Z['info'])),rows,fr)

Z=np.load('hold.npz'); ID,F,uv,col,pos,nor=(Z[k] for k in('id','f','uv','col','pos','nor')); M={}
for f in(0,1):
    for k,g in dict(rifle=10,rocket=13,eng=12,sniper=11,flame=14,hero=10).items():
        T=F[np.isin(ID,[0,g])[F].all(1)]; us,inv=np.unique(T,return_inverse=True); inv=inv.reshape(-1,3)[:,[0,2,1]]; M[k+str(f)]=dict(v=pos[us].ravel().round(4).tolist(),n=nor[us].ravel().round(3).tolist(),uv=uv[us].ravel().round(5).tolist(),id=[0]*len(us),mt=[0 if ID[a]<5 else 1 if uv[a][0]>=0 else 2 for a in us],col=col[us].ravel().round(3).tolist(),ix=inv.ravel().tolist()); print('hold',k,f,len(us),len(T))
json.dump(dict(meshes=M),open('hold.json','w'))
