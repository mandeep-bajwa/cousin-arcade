from PIL import Image,ImageDraw,ImageFilter
A='/home/claude/godot/speedway/art/icon/'
S=1024; O=(28,34,40,255)
def shape(d,g,body,nose,fin,screw):
  for a in (-1,1): d.polygon([(150,512),(300,512),(330,512+a*(95+g)),(215-g,512+a*(215+g)),(150-g,512+a*(215+g))],fill=fin)
  d.ellipse((60-g,400-g,120+g,512+g),fill=screw); d.ellipse((60-g,512-g,120+g,624+g),fill=screw); d.rectangle((90,495-g,170,529+g),fill=screw)
  d.polygon([(140-g,470-g),(330,405-g),(330,619+g),(140-g,554+g)],fill=body); d.rectangle((320,405-g,760,619+g),fill=body)
  d.pieslice((620-g,405-g,940+g,619+g),-90,90,fill=nose); d.rectangle((700,405-g,780,619+g),fill=nose)
for k,c in dict(mis=(235,62,76,255),heat=(255,138,43,255),blue=(70,140,255,255)).items():
  im=Image.new('RGBA',(S,S)); d=ImageDraw.Draw(im); shape(d,22,O,O,O,O); shape(d,0,(108,138,128,255),c,c,(214,176,84,255))
  d.rectangle((640,405,690,619),fill=(255,226,120,255)); d.rounded_rectangle((330,428,630,462),17,fill=(176,200,190,255)); d.rounded_rectangle((705,428,850,460),16,fill=tuple((x+255)//2 for x in c[:3])+(255,))
  im=im.rotate(38,resample=Image.BICUBIC); im=im.crop(im.getbbox()); w,h=im.size
  def put(z): q=z/max(w,h); t=im.resize((int(w*q),int(h*q)),Image.LANCZOS); n=Image.new('RGBA',(256,256)); n.alpha_composite(t,((256-t.size[0])//2,(256-t.size[1])//2)); return n
  put(240).save(A+'torp-%s.webp'%k,lossless=True)
  g=Image.new('L',(256,256)); ImageDraw.Draw(g).ellipse((40,40,216,216),fill=150); g=g.filter(ImageFilter.GaussianBlur(24)); b=Image.new('RGBA',(256,256),(255,255,255,0)); b.putalpha(g); b.alpha_composite(put(172)); b.save(A+'torp-%s-halo.webp'%k,lossless=True)
