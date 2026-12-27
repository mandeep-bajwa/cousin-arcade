# every picture used in 3D is kept compressed on the graphics card, with smaller copies for the distance
import glob,re,sys
n=0
for f in glob.glob(sys.argv[1]+'/art/**/*.import',recursive=True):
    s=open(f).read()
    if 'importer="texture"' not in s or '/sky/' in f: continue
    hq='true' if re.search(r'(_n|nor|normal)',f.split('/')[-1]) else 'false'
    t=re.sub(r'compress/mode=\d','compress/mode=2',s); t=re.sub(r'mipmaps/generate=\w+','mipmaps/generate=true',t); t=re.sub(r'compress/high_quality=\w+','compress/high_quality='+hq,t); t=re.sub(r'detect_3d/compress_to=\d','detect_3d/compress_to=0',t)
    if t!=s: open(f,'w').write(t); n+=1
print(n,'changed')
