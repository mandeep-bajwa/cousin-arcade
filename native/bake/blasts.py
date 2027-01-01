# Puts four Unity Labs image sequences (CC0) on one sheet for core/blasts.gd.  blasts.py <folder with the unzipped flipbooks> out.png
import sys
from PIL import Image
o=Image.new('RGBA',(2048,2048))
for i,n in enumerate(['Explosion00/Explosion00_5x5','Explosion01/Explosion01_5x5','Explosion02/Explosion02_5x5','WispySmoke01/WispySmoke01_8x8']): o.paste(Image.open(f'{sys.argv[1]}/{n}.tga').convert('RGBA'),(i%2*1024,i//2*1024))
o.save(sys.argv[2])
