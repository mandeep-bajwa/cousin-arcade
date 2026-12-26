# Pre-lit pictures for the two flat games: python3 flat.py <cache> <out>. Every tile repeats without a seam.
import cv2,sys,os,io,zipfile,subprocess,numpy as np
C,O=sys.argv[1:3]; os.makedirs(O+'/flat',exist_ok=True)
def ac(k):
    f=f'{C}/{k}.zip'
    if not os.path.exists(f): subprocess.run(['curl','-sfL','--retry','3','-A','Mozilla/5.0 RajahsArcade','-o',f,f'https://ambientcg.com/get?file={k}_2K-JPG.zip'],check=True)
    z=zipfile.ZipFile(f); g=lambda s: cv2.imdecode(np.frombuffer(z.read(next(x for x in z.namelist() if s in x)),np.uint8),1); return g('_Color'),g('_NormalGL')
def lit(n,c,no,k=1.0,size=1024):
    c=c.astype(np.float32)/255; no=no.astype(np.float32)/255*2-1; x,y=no[...,2],no[...,1]; z=np.sqrt(np.clip(1-x*x-y*y,.05,1))
    L=np.array([-.5,.62,.6]); L/=np.linalg.norm(L); d=(x*L[0]+y*L[1])*1.35*k+z*L[2]; s=np.clip(d/L[2],0.12,2.1); s=1+(s-1)*.85
    o=np.clip(c**1.0*s[...,None],0,1); o=cv2.resize(o,(size,size),interpolation=cv2.INTER_AREA); cv2.imwrite(f'{O}/flat/{n}.jpg',(o*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,88])
def tex(n): return cv2.imread(f'{O}/tex/{n}_c.jpg'),cv2.imread(f'{O}/tex/{n}_n.jpg')
for n in 'cliff cliff2 redrock stone mossrock redearth laterite sand snow snowfield moon mud grass forest leaves block brick plate plate2 concrete planks bark gravel roof cobble plaster'.split(): lit(n,*tex(n))
for n,k in dict(ice='Ice002',ice2='Ice003',marble='Marble006',rust='Metal053C',copper='Metal040').items():
    try: lit(n,*ac(k),k=1.6 if n.startswith('ice') else 1)
    except Exception as e: print('MISS',n,repr(e)[:80])
for n in 'beach jungle snow planet world sunset dusk clouds'.split():
    i=cv2.imread(f'{O}/sky/{n}.jpg'); i=cv2.resize(i,(4096,1088),interpolation=cv2.INTER_AREA); cv2.imwrite(f'{O}/flat/sky-{n}.jpg',i,[cv2.IMWRITE_JPEG_QUALITY,90])
