# Fetches CC0 art (Poly Haven, ambientCG) and turns it into what the games load. python3 fetch.py <cache> <out>
import json,os,sys,subprocess,io,zipfile,cv2,numpy as np
from concurrent.futures import ThreadPoolExecutor
C,O=sys.argv[1:3]; os.makedirs(C,exist_ok=True); os.makedirs(O+'/tex',exist_ok=True); os.makedirs(O+'/sky',exist_ok=True)
def get(u,f):
    f=os.path.join(C,f)
    if not os.path.exists(f) or not os.path.getsize(f): subprocess.run(['curl','-sfL','--retry','3','-A','Mozilla/5.0 RajahsArcade','-o',f,u],check=True)
    return f
def files(k): return json.load(open(get(f'https://api.polyhaven.com/files/{k}',f'files-{k}.json')))
PH=dict(sand='coast_sand_01',wetsand='aerial_beach_01',grassrock='aerial_grass_rock',cliff='rock_face_03',cliff2='cliff_side',forest='forest_ground_04',leaves='forest_leaves_02',mud='brown_mud_03',mossrock='mossy_rock',snow='snow_02',snowfield='snow_field_aerial',redsand='red_sand',redearth='terrain_red_01',redrock='rock_face',asphalt='asphalt_02',pit='asphalt_pit_lane',cobble='cobblestone_floor_08',planks='wood_floor_deck',deck='weathered_planks',plate='metal_plate',plate2='metal_plate_02',concrete='concrete_floor_worn_001',stone='castle_wall_slates',block='sandstone_blocks_05',laterite='red_laterite_soil_stones',plaster='beige_wall_001',brick='red_brick_03',roof='roof_slates_03',bark='bark_brown_02',palmbark='palm_tree_bark',moon='moon_01',gravel='gravel_ground_01')
AC=dict(grass='Grass004',lawn='Grass001')
def out(n,d,no,ro,q=(90,92)):
    r=2048; d,no=[cv2.resize(i,(r,r),interpolation=cv2.INTER_AREA) if i.shape[0]!=r else i for i in (d,no)]; ro=cv2.resize(ro,(r,r),interpolation=cv2.INTER_AREA); ro=ro if ro.ndim==2 else ro[...,0]
    m=((d.astype(np.float32)/255)**2.2).mean((0,1))[::-1]; no=no.copy(); no[...,0]=ro
    cv2.imwrite(f'{O}/tex/{n}_c.jpg',d,[cv2.IMWRITE_JPEG_QUALITY,q[0]]); cv2.imwrite(f'{O}/tex/{n}_n.jpg',no,[cv2.IMWRITE_JPEG_QUALITY,q[1],cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]); return n,[round(float(x),4) for x in m]
def ph(a):
    n,k=a; f=files(k); p=lambda key: cv2.imread(get(f[key]['2k']['jpg']['url'],f'{k}_{key}.jpg'))
    dk=next(x for x in f if x.lower().startswith('diff') or x.lower().startswith('col')); rk='Rough' if 'Rough' in f else 'arm'
    r=p(rk); return out(n,p(dk),p('nor_gl'),r if rk=='Rough' else r[...,1])
def ac(a):
    n,k=a; z=zipfile.ZipFile(get(f'https://ambientcg.com/get?file={k}_2K-JPG.zip',f'{k}.zip')); g=lambda s: cv2.imdecode(np.frombuffer(z.read(next(x for x in z.namelist() if s in x)),np.uint8),1)
    return out(n,g('_Color'),g('_NormalGL'),g('_Roughness'))
mean={}
def safe(f,a):
    try: return f(a)
    except Exception as e: print('MISS',a,repr(e)[:120]); return None
with ThreadPoolExecutor(3) as ex:
    for r in list(ex.map(lambda a:safe(ph,a),PH.items()))+list(ex.map(lambda a:safe(ac,a),AC.items())):
        if r: mean[r[0]]=r[1]
json.dump(mean,open(O+'/tex/mean.json','w'))
SKY=dict(beach='kloofendal_48d_partly_cloudy_puresky',jungle='kloofendal_38d_partly_cloudy_puresky',snow='kloppenheim_06_puresky',planet='industrial_sunset_02_puresky',world='qwantani_afternoon_puresky',neon='qwantani_night_puresky',space='satara_night_no_lamps')
info={}
for n,k in SKY.items():
    f=files(k)['hdri']; h=cv2.imread(get(f['2k']['hdr']['url'],k+'_2k.hdr'),cv2.IMREAD_UNCHANGED); H,W=h.shape[:2]; L=h.mean(2); b=cv2.GaussianBlur(L,(0,0),3); y,x=np.unravel_index(b.argmax(),b.shape)
    cv2.imwrite(f'{O}/sky/{n}.hdr',cv2.resize(h,(1024,512),interpolation=cv2.INTER_AREA)); info[n]=dict(u=round(x/W,4),el=round(float(90-180*y/H),1),peak=round(float(b.max()),1),med=round(float(np.median(L[:H//2])),3))
json.dump(info,open(O+'/sky/info.json','w')); print(info); print(mean)
