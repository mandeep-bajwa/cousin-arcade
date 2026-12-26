# python3 sounds.py <game-sound-effects/public/sounds> <cache> <out>: recorded effects, places and music (all CC0)
import subprocess,os,sys,glob,json,urllib.parse
S,C,O=sys.argv[1:4]; O+='/snd/'; os.makedirs(O,exist_ok=True); os.makedirs(C+'/mus',exist_ok=True)
ls=lambda p: sorted(glob.glob(S+'/'+p+'.mp3'))
# name: files, longest seconds, how loud
M=dict(boom=(ls('sci-fi-sounds/explosionCrunch_*'),1.6,1),bigboom=(ls('sci-fi-sounds/lowFrequency_explosion_*'),2,1.2),crash=(ls('opengameart/car_crash-*')+ls('impact-sounds/impactMetal_heavy_*'),1.5,.8),thud=(ls('impact-sounds/impactSoft_heavy_*'),.6,.9),land=(ls('impact-sounds/impactSoft_medium_*'),.4,.8),mg=(ls('opengameart/turret-2')+ls('opengameart/gunshot-[34]'),.3,.6),laser=(ls('sci-fi-sounds/laserLarge_*'),.8,.7),zap=(ls('sci-fi-sounds/forceField_*'),1,.7),rocket=(ls('sci-fi-sounds/thrusterFire_00[01]'),1,.8),boost=(ls('sci-fi-sounds/thrusterFire_00[234]'),1.4,.8),lob=(ls('opengameart/whoosh-[245]'),1,.8),spread=(ls('opengameart/gunshot-[12]'),.6,.9),splash=(ls('opengameart/splash-*'),1.2,.8),scrape=(ls('impact-sounds/impactPlate_light_*'),.5,.4),flap=(ls('opengameart/wing_flap-*'),.8,.7),skid=(ls('freesound/tire_skid-4'),5,.7),win=(ls('opengameart/applause-1'),6,.6),click=(ls('ui-audio/click*'),.2,.5),
 b_monkey=(ls('freesound/monkey-1'),1.8,.9),b_lion=(ls('opengameart/roar-[12]'),2.2,.9),b_yeti=(ls('opengameart/roar-[34]'),2.2,.9),b_mummy=(ls('opengameart/zombie-*'),2,.8),b_worm=(ls('opengameart/roar-5'),1,.9),b_pelican=(ls('opengameart/seagull-[2345]'),1.5,.8),b_ufo=(ls('sci-fi-sounds/computerNoise_00[01]'),1,.6),
 l_beach=(ls('opengameart/ocean_wave-1'),9,.7),l_jungle=(ls('opengameart/forest-1'),15,.7),l_snow=(ls('opengameart/wind-4'),15,.6),l_planet=(ls('opengameart/wind-1'),9,.6),l_world=(ls('opengameart/bird-1'),9,.5),l_space=(ls('sci-fi-sounds/spaceEngine_001'),5,.4),l_neon=(ls('freesound/traffic-1'),15,.5))
out={}
for k,(fs,mx,v) in M.items():
    n=0
    for f in fs:
        d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout); L=min(d,mx); loop=k.startswith('l_') or k=='skid'
        pk=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr; pk=float(pk.split('max_volume:')[1].split()[0]); af=f'volume={-1.5-pk}dB'+('' if loop else f',afade=t=out:st={max(0,L-.12)}:d=0.12')
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-t',str(L),'-af',af,'-ac','2' if k.startswith('l_') else '1','-c:a','libvorbis','-q:a','5',f'{O}{k}{n}.ogg'],check=True); n+=1
    out[k]=[n,v]
T='https://opengameart.org/sites/default/files/'
MUS=dict(menu=('menu-music','awesomeness.wav','mrpoly'),beach=('enchanted-tiki-86','enchanted%20tiki%2086_0.mp3','cynicmusic'),jungle=('tower-defense-theme','DST-TowerDefenseTheme_1.mp3','DST'),snow=('happy-synths-loop-with-slight-christmas-feeling','Christmas%20synths.ogg','3xBlast'),space=('magic-space','magic%20space.mp3','CodeManu'),planet=('desert-theme','caravan.ogg.ogg','yd'),world=('bossa-nova','8bit%20Bossa.mp3','Joth'),neon=('night-prowler','S31-Night%20Prowler.ogg','section31'))
cr=[]
for k,(p,f,a) in MUS.items():
    c=f'{C}/mus/{k}'
    if not os.path.exists(c): subprocess.run(['curl','-sfL','-A','Mozilla/5.0','-o',c,T+f],check=True)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',c,'-t','240','-vn','-af','loudnorm=I=-17:TP=-2','-ar','44100','-ac','2','-c:a','libvorbis','-q:a','5',f'{O}m_{k}.ogg'],check=True); cr.append(f'{urllib.parse.unquote(f)} by {a}, https://opengameart.org/content/{p}')
    print(k,subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','csv=p=0',f'{O}m_{k}.ogg'],capture_output=True,text=True).stdout.strip())
json.dump(out,open(O+'list.json','w'))
open(O+'../CREDITS.txt','w').write('Everything here is free to use (CC0). With thanks to:\nPoly Haven (polyhaven.com): scanned surfaces, models and skies\nambientCG (ambientcg.com): grass\nKenney (kenney.nl), and people on OpenGameArt and Freesound: sound effects\nMusic:\n  '+'\n  '.join(cr)+'\n')
