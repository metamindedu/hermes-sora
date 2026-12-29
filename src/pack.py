from pathlib import Path
import json,zipfile,hashlib
src=Path(__file__).resolve().parent
root=src.parent
id='newmeta-sora'
pkg=root/id

def palette(bg,fg,card,soft,muted,primary,on,line,red):
    return dict(background=bg,foreground=fg,card=card,cardForeground=fg,muted=soft,mutedForeground=muted,popover=card,popoverForeground=fg,primary=primary,primaryForeground=on,secondary=soft,secondaryForeground=fg,accent=soft,accentForeground=fg,border=line,input=line,ring=primary,midground=primary,midgroundForeground=on,composerRing=primary,destructive=red,destructiveForeground=on,sidebarBackground=bg,sidebarBorder=line,userBubble=soft,userBubbleBorder=line)

def theme(key,label,light,dark):
    return dict(name=key,label='소라 · '+label+' (IP 날씨 자동)',description='선택 시 GeoJS IP 지역 추정 및 Open-Meteo 날씨 자동 조회 · '+label,colors=palette(*light.split()),darkColors=palette(*dark.split()),customCSS=f':root:is([data-hermes-theme="{key}"],[data-hermes-theme^="{key}-accent-"]) [data-sora-sky="{key}"] {{ pointer-events:none; }}')

themes=[theme(id,'호수','#eff5fa #11273c #fbfdff #dceaf3 #384e65 #074f78 #ffffff #66849b #a72242','#0c1728 #eef7ff #14263b #20364d #bdd1e4 #91deff #081728 #728da2 #ffa6ac'),
        theme(id+'-forest','솔숲','#eff6f0 #112f29 #fcfffa #dcebe3 #354f49 #075847 #ffffff #638177 #ae2342','#0b1c20 #effbf6 #142c30 #203d40 #bdd9d4 #8de8c2 #0a2023 #789892 #ffa6ac'),
        theme(id+'-plum','자두빛','#faf2f5 #311e37 #fffcfd #f1e2ea #55435b #792d59 #ffffff #896f87 #a81937','#1c1427 #fbf2ff #2c203b #3c2e4a #d9c7e1 #ffb9c9 #271429 #957e9e #ffac94')]

def read(f):return (src/f).read_text(encoding='utf8')
def put(p,text):p.write_text(text,encoding='utf8',newline='\n')
header='\n'.join('const '+name+' = '+json.dumps(t,ensure_ascii=False,separators=(',',':'))+';' for name,t in zip(['THEME','FOREST','PLUM'],themes))+'\nconst PACK=[THEME,FOREST,PLUM]\n'
shared=header+'\n'.join(read(f) for f in ['sky.js','calendar.js','keepsakes.js','return-art.js','keepsake-art.js','season-art.js','special-art.js','companions.js','landscape.js','postcards.js','solar.js','local.js','weather.js','precip.js','power.js','motion.js','brush.js','echo.js','living.js','nature.js','story-art.js','coda-time.js','coda-city.js','coda-nature.js','mementos.js','weather-scenes.js','weather-city.js','weather-land.js','weather-shore.js','sequence.js','afterglow.js','stories.js'])
plugin="import * as SDK from '@hermes/plugin-sdk'\nimport * as React from 'react'\n"+shared+'\n'+read('fronts.js')+read('patina.js')+read('patina-store.js')+read('source.js')+read('reading.js')+read('panorama.js')+'\n'+read('gallery.js')+'\n'+read('helpers.js')+'\n'+read('host.js')
put(pkg/'desktop/plugin.js',plugin)
preview=shared[:shared.index('async function weatherAt(')]+shared[shared.index('const dustExamples='):]
assert 'fetch(' not in preview and 'function sample(kind,' in preview
put(root/'Sora.html',read('preview.html').replace('/* SORA */',preview+read('preview.js')))
split=read('split-demo.html').replace('/* SORA */',preview+read('split-demo.js'))
assert 'fetch(' not in split and '/* SORA */' not in split
put(root/'Sora-Split.html',split)
with zipfile.ZipFile(root/'Sora-Desktop.zip','w',zipfile.ZIP_DEFLATED) as z:
    z.write(pkg/'desktop/plugin.js',id+'/plugin.js');z.write(pkg/'README.md',id+'/README.md')
with zipfile.ZipFile(root/'Sora-Desktop.zip') as z:
    assert z.testzip() is None and z.read(id+'/plugin.js')==(pkg/'desktop/plugin.js').read_bytes()
print('plugin SHA256',hashlib.sha256(plugin.encode()).hexdigest())
companion=root/'sora-weatherapi'
files=['README.md','__init__.py','provider.py','plugin.yaml']
with zipfile.ZipFile(root/'Sora-WeatherAPI.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in files:z.write(companion/f,companion.name+'/'+f)
with zipfile.ZipFile(root/'Sora-WeatherAPI.zip') as z:
    assert z.testzip() is None and all(z.read(companion.name+'/'+f)==(companion/f).read_bytes() for f in files)
for archive in ['Sora-Desktop.zip','Sora-WeatherAPI.zip']:print(archive,hashlib.sha256((root/archive).read_bytes()).hexdigest())