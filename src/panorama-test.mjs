import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const code=readFileSync(new URL('panorama.js',import.meta.url),'utf8')
const {splitOptions,panoramaLayout,panoramaCrop}=vm.runInNewContext(code+';({splitOptions,panoramaLayout,panoramaCrop})',{SCENES:Array(12).fill(true)})
const clean=x=>JSON.parse(JSON.stringify(x))
test('missing / invalid layout is unified and does not select a profile or position',()=>{
 for(const input of [null,undefined,{},'tile',{mode:'split',pin:12},{mode:'all',pin:1.4},{pin:-4}])assert.deepEqual(clean(splitOptions(input)),{mode:'wide',pin:-1,readingFocus:false,animate:true,interact:true,echo:true,stories:true,mementos:true,traces:true,helpers:true,season:'auto',keepsakes:true,weatherStories:true,festivals:true,rare:true})
 const v={mode:'tile',pin:0,readingFocus:true,animate:false,interact:true,echo:false,stories:false,mementos:false,traces:false,helpers:false,season:'off',keepsakes:false,weatherStories:false,festivals:false,rare:false};assert.deepEqual(clean(splitOptions(v)),v)
})
const rect=(left,top,width,height)=>({r:{left,top,right:left+width,bottom:top+height,width,height}})
test('chat bounds exclude sidebars; pane order, gaps and nested rows retain coordinates',()=>{
 const {w,h,left,top,views:v}=panoramaLayout([rect(610,448,400,320),rect(132,48,470,720),rect(610,48,400,392)])
 assert.deepEqual([w,h,left,top],[878,720,132,48]);assert.deepEqual(v.map(p=>[p.x,p.y]).flat().join(','),'478,400,0,0,478,0')
 const boat={x:422,y:360,w:145,h:65}
 assert.deepEqual(clean(panoramaCrop(v[0],boat)),{x:478,y:400,w:89,h:25})
 assert.deepEqual(clean(panoramaCrop(v[1],boat)),{x:422,y:360,w:48,h:65})
 assert.equal(panoramaCrop(v[2],{x:0,y:0,w:478,h:218}),null)
})
test('fractional boundary and resized column never double-count landmark width',()=>{
 for(const offset of [321,525.51,675.25,911]){
 const {views}=panoramaLayout([rect(180,22,offset,700),rect(180+offset,22,1200-offset,700)])
 const cuts=views.map(v=>panoramaCrop(v,{x:489.75,y:100,w:290,h:58}));assert.ok(Math.abs(cuts.reduce((n,c)=>n+(c?.w||0),0)-290)<.0001)
 }
})

test('only an explicitly saved boolean opts into reading focus',()=>{
  for(const readingFocus of [false,null,undefined,1,'true',{},[]])assert.equal(splitOptions({readingFocus}).readingFocus,false)
  assert.equal(splitOptions(Object.create({readingFocus:true})).readingFocus,false)
  assert.equal(splitOptions({readingFocus:true}).readingFocus,true)
})

// Run the real panorama, landmark and story lifecycles. Supply only a tiny
// landmark, inert drawing surfaces and a clock whose pending jobs are visible.
test('reading stops the visible panorama clocks, not direct input or other independent prints',()=>{
  const jobs=new Map(),panels=new Set(),handlers=new Map()
  const events={addEventListener(k,f){handlers.set(k,f)},removeEventListener(k,f){if(handlers.get(k)===f)handlers.delete(k)}}
  const window={...events,innerWidth:900,innerHeight:600,matchMedia:()=>events,
    requestAnimationFrame:f=>{window.frame=f;return 1},cancelAnimationFrame(){window.frame=null},
    setTimeout(f,ms){jobs.set(f,ms);return f},clearTimeout:f=>jobs.delete(f)}
  const ctx={drawImage(){},clearRect(){},setTransform(){},save(){},restore(){},translate(){}}
  const canvas=()=>({style:{},dataset:{},setAttribute(){},getContext:()=>ctx,remove(){panels.delete(this)}})
  const document={...events,createElement:canvas,contains:()=>true,querySelector:()=>null,hasFocus:()=>true}
  let clicks=0
  const part={x:0,y:0,w:360,h:300,init:()=>({}),paint(){},interval:()=>120,hit:()=>true,click(){clicks++}}
  const sandbox={window,document,performance:{now:()=>100},fitCanvas:()=>ctx,paintSequence(){},
    paintSky(sky,w,h,o){sky.width=w;sky.height=h;o.live(part);return h},
    soraBrush:()=>({stop(){},update(){},dispose(){}})}
  const source=['living','stories'].map(name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')).join('\n')
  const prints=vm.runInNewContext(code+'\n'+source+';windowPrints(soraStories())',sandbox)
  function tile(left){
    const bounds={...events,contains:()=>true,clientWidth:400,clientHeight:500}
    const sky={...canvas(),isConnected:true,parentElement:bounds,getBoundingClientRect:()=>rect(t.left,0,400,500).r,
      after(layer){if(layer.dataset.soraStory)panels.add(layer)}}
    const t={left,sky,bounds,focused:left===0,box:{top:400},quietReading:false,art:{empty:true,mode:'wide',key:'lake',options:{},
      env:{kind:'lake',enabled:true,animate:true,interact:true,echo:false,stories:true}}}
    prints.mount(t);return t
  }
  const a=tile(0),b=tile(410)
  const flush=()=>{prints.stage();window.frame()}
  const active=()=>{flush();assert.equal(jobs.size,2);assert.ok([...jobs.values()].includes(120))}
  const quiet=()=>{flush();assert.equal(jobs.size,0);assert.equal(panels.size,0)}
  active()
  const [begin]=[...jobs].find(([,ms])=>ms>=35000);jobs.delete(begin);begin()
  assert.equal(panels.size,2,'automatic visit in progress')
  b.art.empty=false;b.quietReading=true;quiet()
  const pointer={target:{closest:()=>null},clientX:90,clientY:90,isPrimary:true,pointerType:'mouse',pointerId:1,button:0}
  handlers.get('pointerdown')({...pointer,buttons:1});handlers.get('pointerup')({...pointer,buttons:0})
  assert.equal(clicks,1,'the shared landmark still responds')
  b.art.empty=true;b.quietReading=false;active()
  b.art.empty=false;b.quietReading=true;quiet()
  b.left=910;active() // offscreen chat must not suppress the remaining print
  b.left=410;a.art.mode=b.art.mode='tile';active()
  a.focused=false;b.focused=true;quiet()
  b.quietReading=false;active() // toggle off with the same cached sky
  b.art.env.animate=false;b.quietReading=true;quiet()
  b.art.empty=true;b.quietReading=false;quiet() // do not override animation opt-out
  prints.dispose();assert.equal(jobs.size+panels.size,0)
})