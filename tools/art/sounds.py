# python3 sounds.py <game-sound-effects/public/sounds> <cache> <out> [sets]: recorded effects, places and music (all CC0)
import subprocess,os,sys,glob,json,urllib.parse
S,C,R=sys.argv[1:4]; ONLY=sys.argv[4:]; os.makedirs(C+'/mus',exist_ok=True)
ls=lambda p: sorted(glob.glob(S+'/'+p+'.mp3'))
T='https://opengameart.org/sites/default/files/'
# each set is one game: name: files, longest seconds, how loud
SETS={}
M=dict(boom=(ls('sci-fi-sounds/explosionCrunch_*'),1.6,1),bigboom=(ls('sci-fi-sounds/lowFrequency_explosion_*'),2,1.2),crash=(ls('opengameart/car_crash-*')+ls('impact-sounds/impactMetal_heavy_*'),1.5,.8),thud=(ls('impact-sounds/impactSoft_heavy_*'),.6,.9),land=(ls('impact-sounds/impactSoft_medium_*'),.4,.8),mg=(ls('opengameart/turret-2')+ls('opengameart/gunshot-[34]'),.3,.6),laser=(ls('sci-fi-sounds/laserLarge_*'),.8,.7),zap=(ls('sci-fi-sounds/forceField_*'),1,.7),rocket=(ls('sci-fi-sounds/thrusterFire_00[01]'),1,.8),boost=(ls('sci-fi-sounds/thrusterFire_00[234]'),1.4,.8),lob=(ls('opengameart/whoosh-[245]'),1,.8),spread=(ls('opengameart/gunshot-[12]'),.6,.9),splash=(ls('opengameart/splash-*'),1.2,.8),scrape=(ls('impact-sounds/impactPlate_light_*'),.5,.4),flap=(ls('opengameart/wing_flap-*'),.8,.7),skid=(ls('freesound/tire_skid-4'),5,.7),win=(ls('opengameart/applause-1'),6,.6),click=(ls('ui-audio/click*'),.2,.5),
 b_monkey=(ls('freesound/monkey-1'),1.8,.9),b_lion=(ls('opengameart/roar-[12]'),2.2,.9),b_yeti=(ls('opengameart/roar-[34]'),2.2,.9),b_mummy=(ls('opengameart/zombie-*'),2,.8),b_worm=(ls('opengameart/roar-5'),1,.9),b_pelican=(ls('opengameart/seagull-[2345]'),1.5,.8),b_ufo=(ls('sci-fi-sounds/computerNoise_00[01]'),1,.6),
 l_beach=(ls('opengameart/ocean_wave-1'),9,.7),l_jungle=(ls('opengameart/forest-1'),15,.7),l_snow=(ls('opengameart/wind-4'),15,.6),l_planet=(ls('opengameart/wind-1'),9,.6),l_world=(ls('opengameart/bird-1'),9,.5),l_space=(ls('sci-fi-sounds/spaceEngine_001'),5,.4),l_neon=(ls('freesound/traffic-1'),15,.5))
MUS=dict(menu=('menu-music','awesomeness.wav','mrpoly'),beach=('enchanted-tiki-86','enchanted%20tiki%2086_0.mp3','cynicmusic'),jungle=('tower-defense-theme','DST-TowerDefenseTheme_1.mp3','DST'),snow=('happy-synths-loop-with-slight-christmas-feeling','Christmas%20synths.ogg','3xBlast'),space=('magic-space','magic%20space.mp3','CodeManu'),planet=('desert-theme','caravan.ogg.ogg','yd'),world=('bossa-nova','8bit%20Bossa.mp3','Joth'),neon=('night-prowler','S31-Night%20Prowler.ogg','section31'))
SETS['snd']=(M,MUS)
imp=lambda n: ls('impact-sounds/'+n+'_*')
# Rubber Regime
SETS['snd-rubber']=(dict(whoosh=(ls('opengameart/whoosh-[245]'),.5,.5),hit=(imp('impactPunch_medium')+imp('impactPunch_heavy'),.5,.9),squeak=(ls('interface-sounds/pluck_*'),.3,.35),ko=(ls('interface-sounds/bong_*')+imp('impactPunch_heavy'),1,.8),boom=(ls('sci-fi-sounds/explosionCrunch_*'),1.6,1),splash=(ls('opengameart/splash-*'),1.4,.8),cash=(ls('rpg-audio/handleCoins*'),.7,.6),click=(ls('ui-audio/click*'),.2,.5),ready=(ls('interface-sounds/confirmation_*'),.7,.6),alarm=(ls('opengameart/alarm-1'),2,.5),deny=(ls('interface-sounds/error_*'),.5,.5),l_war=(ls('opengameart/ocean_wave-1'),9,.5),l_road=(ls('opengameart/wind-1'),7,.5),l_rumble=(ls('opengameart/crowd-1'),15,.35)),
 dict(war=('battle-theme-a','battleThemeA.mp3','cynicmusic'),road=('fast-fight-battle-music-looped','fight_looped.wav','XCVG'),rumble=('medieval-minstrel-dance','Loop_Minstrel_Dance_0.wav','RandomMind')))
# Cinderwake
SETS['snd-cinder']=(dict(boom=(ls('sci-fi-sounds/explosionCrunch_*'),1.8,1),bigboom=(ls('sci-fi-sounds/lowFrequency_explosion_*'),2,1.2),mg=(ls('opengameart/turret-2')+ls('opengameart/gunshot-[34]'),.28,.7),cannon=(ls('opengameart/gunshot-[12]'),1.3,1),laser=(ls('sci-fi-sounds/laserLarge_*'),.8,.7),pulse=(ls('sci-fi-sounds/laserSmall_*'),.5,.6),rocket=(ls('sci-fi-sounds/thrusterFire_00[01]'),1.2,.8),hit=(imp('impactMetal_medium'),.4,.6),build=(imp('impactMetal_heavy')+ls('opengameart/hammer-*'),.8,.7),place=(imp('impactPlate_heavy'),.8,.9),step=(imp('footstep_concrete'),.35,.5),reload=(ls('opengameart/reload-*'),.9,.7),l_wind=(ls('opengameart/wind-4'),15,.4)),
 dict(menu=('mythica','mythica.mp3','congusbongus'),calm=('space-music-out-there','OutThere_0.ogg','yd'),battle=('battle-theme-a','battleThemeA.mp3','cynicmusic')))
# Cousin Crossfire
SETS['snd-crossfire']=(dict(shoot=(ls('opengameart/gunshot-[12]')+ls('sci-fi-sounds/explosionCrunch_000'),1.4,1),boom=(ls('sci-fi-sounds/explosionCrunch_*'),1.8,1),bigboom=(ls('sci-fi-sounds/lowFrequency_explosion_*'),2,1.2),beam=(ls('sci-fi-sounds/laserLarge_*'),.8,.7),zap=(ls('sci-fi-sounds/laserSmall_*'),.4,.6),splat=(ls('opengameart/dig-1')+imp('impactSoft_heavy'),.8,.9),boost=(ls('sci-fi-sounds/forceField_*'),.9,.6),got=(ls('interface-sounds/confirmation_*'),.7,.6),pop=(ls('opengameart/pop-*'),.3,.6),crack=(imp('impactGlass_heavy')+imp('impactMetal_heavy'),.9,.8),turn=(ls('interface-sounds/maximize_*'),.5,.4),l_wind=(ls('opengameart/wind-4'),15,.45)),
 dict(menu=('medieval-minstrel-dance','Loop_Minstrel_Dance_0.wav','RandomMind'),match=('tower-defense-theme','DST-TowerDefenseTheme_1.mp3','DST')))
# Thawbreakers
SETS['snd-thaw']=(dict(dig=(ls('opengameart/ice-*')+imp('impactMining'),.6,.8),ember=(ls('interface-sounds/glass_00[1-4]'),.5,.5),item=(ls('interface-sounds/confirmation_*'),.7,.6),freeze=(ls('opengameart/ice-[12]'),.4,.35),trap=(imp('impactSoft_heavy'),.6,.8),shatter=(imp('impactGlass_heavy'),.8,.8),hurt=(imp('impactPunch_heavy'),.6,.9),boom=(ls('sci-fi-sounds/explosionCrunch_*'),1.5,1),bell=(imp('impactBell_heavy'),2,.7),puff=(ls('opengameart/spray-*'),.7,.5),exit=(ls('opengameart/magic-*'),1.4,.6),blink=(ls('opengameart/portal-*'),1,.6),boots=(ls('opengameart/spring-*'),.6,.6),ui=(ls('ui-audio/click*'),.2,.4),l_cave=(ls('opengameart/wind-1'),7,.3)),
 dict(menu=('snowfall','Snowfall%20%28Looped%20ver.%29_0.ogg','Kistol'),a=('insistent-background-loop','Insistent.ogg','yd'),b=('galactic-temple','','yd'),c=('searching','Searching.ogg','yd'),d=('mythica','mythica.mp3','congusbongus')))
SETS['snd-thaw'][1].pop('b')
credits=[]
for name,(M,MUS) in SETS.items():
    for k,(p,f,a) in MUS.items(): credits.append(f'{urllib.parse.unquote(f)} by {a}, https://opengameart.org/content/{p}')
    if ONLY and name not in ONLY: continue
    O=R+'/'+name+'/'; os.makedirs(O,exist_ok=True)
    out={}
    for k,(fs,mx,v) in M.items():
        n=0
        for f in fs:
            d=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout); L=min(d,mx); loop=k.startswith('l_') or k=='skid'
            pk=subprocess.run(['ffmpeg','-i',f,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr; pk=float(pk.split('max_volume:')[1].split()[0]); af=f'volume={-1.5-pk}dB'+('' if loop else f',afade=t=out:st={max(0,L-.12)}:d=0.12')
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f,'-t',str(L),'-af',af,'-ac','2' if k.startswith('l_') else '1','-c:a','libvorbis','-q:a','5',f'{O}{k}{n}.ogg'],check=True); n+=1
        out[k]=[n,v]
    for k,(p,f,a) in MUS.items():
        c=f'{C}/mus/'+p
        if not os.path.exists(c): subprocess.run(['curl','-sfL','-A','Mozilla/5.0','-o',c,T+f],check=True)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',c,'-t','240','-vn','-af','loudnorm=I=-17:TP=-2','-ar','44100','-ac','2','-c:a','libvorbis','-q:a','5',f'{O}m_{k}.ogg'],check=True)
        print(k,subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size','-of','csv=p=0',f'{O}m_{k}.ogg'],capture_output=True,text=True).stdout.strip())
    json.dump(out,open(O+'list.json','w'))
open(R+'/CREDITS.txt','w').write('Everything here is free to use (CC0). With thanks to:\nPoly Haven (polyhaven.com): scanned surfaces, models and skies\nambientCG (ambientcg.com): grass\nKenney (kenney.nl), and people on OpenGameArt and Freesound: sound effects\nMusic:\n  '+'\n  '.join(dict.fromkeys(credits))+'\n')
