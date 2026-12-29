import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
// Exercise the real registered Tile with an inert host. Only the identity of
// the session's bottom spacer, not the wheel direction, belongs to Sora.
const js='const PATINA_PERMISSION="patina-allow-v1";const soraAlbum=()=>({bind(){},confirmed(){return false},permission(){return null},reset(){},read(){return null}});const seasonBlend=()=>null;\n'+readFileSync(new URL('./fronts.js',import.meta.url),'utf8')+'\n'+readFileSync(new URL('./panorama.js',import.meta.url),'utf8')+'\n'+readFileSync(new URL('./host.js',import.meta.url),'utf8').replace('export default {','const plugin = {')
function mount(setup){
  const theme={name:'newmeta-sora',customCSS:'test',colors:{primary:'#123456'}}
  const view={theme,themeName:theme.name}, rows=[],requests=[]
  const current={connectionId:'local',profile:'writer'}
  const tile={focused:true,landing:false,width:800,height:700,composer:{top:540,left:40,width:720}}
  const SDK={host:{state:{focusedSessionOwner:{get:()=>current}}},useValue:atom=>atom.get(),useTheme:()=>view,useChatOverlay:n=>{requests.push(n);return tile},useQuery:()=>({}),CHAT_OVERLAY_AREA:'chat.overlay',PALETTE_AREA:'palette',pluginSettingsHref:()=>''}
  const React={createElement:(tag,props,...children)=>typeof tag==='function'?tag(props):{tag,props,children},useRef:current=>({current}),useState:value=>[value,()=>{}],useSyncExternalStore:(_,get)=>get(),useLayoutEffect:()=>{}}
  const noop=()=>{},ctx={register:r=>rows.push(r),registerSettingsPage:noop,onDispose:noop,setInterval:noop,addEventListener:noop}
  const sandbox={ctx,React,SDK,soraPower:()=>({dispose(){}}),soraAfterglow:()=>({reset(){},read:()=>null}),soraStories:()=>({update(){},dispose(){}}),soraHelpers:()=>({count:()=>0,attach(){},dispose(){}}),GalleryPreview:()=>null,SCENES:[['lake','호수',0]],PACK:[theme],THEME:theme,crypto,AbortController,document:{hidden:false},window:{},readSource:()=>null,sunPath:()=>({}),report:()=>['',''],readingCSS:''}
  const commit=setup?.(sandbox)
  vm.runInNewContext(readFileSync(new URL('./reading.js',import.meta.url),'utf8')+'\n'+js+'; activate(ctx)',sandbox)
  return state=>{
    Object.assign(tile,state);requests.length=0
    const el=rows.find(x=>x.area==='chat.overlay').render(),row=el?.children.at(-1)
    commit?.(el)
    if(row){
      const [weather,picker]=row.children,button=picker.children[0]
      assert.equal(button.tag,'button');assert.equal(button.props['aria-label'],'배경 변경')
      assert.equal(button.props['aria-haspopup'],'dialog');assert.equal(button.props['aria-expanded'],false)
      assert.ok(weather.props.style.maxWidth+button.props.style.width+row.props.style.gap<=row.props.style.maxWidth)
      assert.equal(picker.children[1],false,'no gallery rendered on startup')
    }
    return {px:Math.max(...requests),shown:!!row}
  }
}
test('scrolling hides the HUD without shrinking the thread or consuming a wheel step',()=>{
 const render=mount(),bottom=render({scrolledUp:false});assert.ok(bottom.px>0&&bottom.shown)
 for(const step of [48,64,88,100,128,240]){
  const up=render({scrolledUp:true});assert.equal(up.shown,false);assert.equal(up.px,bottom.px)
  assert.equal(Math.max(0,step+up.px-bottom.px),step);assert.deepEqual(render({scrolledUp:false}),bottom)
 }
 assert.deepEqual(render({landing:true}),{px:0,shown:true});assert.deepEqual(render({landing:false,focused:false}),{px:0,shown:false})
})
test('quick picker is a weather sibling and follows focus without changing the spacer',()=>{
  const render=mount()
  for(const width of [236,320,360,480,768,1024,1440]){
    const composer={top:490,left:width*.1,width:width*.8}
    const a=render({width,composer,focused:true,scrolledUp:false})
    assert.ok(a.shown);assert.equal(render({scrolledUp:true}).px,a.px)
    assert.equal(render({scrolledUp:false,focused:false}).shown,false)
  }
})

test('a live reading-focus change hides the old body copy without changing the HUD, editor or task signals',()=>{
  let record,geometry,storageEvent,readingFocus=false,empty=false,claimed=false,copies=0,time=0
  const rail={isConnected:true,querySelector:s=>s.includes('empty-host')?empty:!empty,
    getBoundingClientRect:()=>({left:100,right:700,width:600})}
  const bounds={contains:()=>true,querySelector:()=>rail,appendChild(el){if('soraBehind' in el.dataset)bounds.behind=el}}
  const surface={contains:()=>true,hasAttribute:()=>claimed,querySelector:s=>s.includes('composer-bounds')?bounds:null}
  const el={isConnected:true,closest:()=>surface,getBoundingClientRect:()=>({left:0,right:800,top:0,bottom:700,width:800,height:700})}
  const target={clearRect(){},drawImage(){copies++}}
  class Observer{observe(){}disconnect(){}}
  const render=mount(s=>{
    const refs=[],effects=[];let ri=0,mounted=false
    s.React.useRef=current=>refs[ri++]??={current}
    s.React.useLayoutEffect=(fn,deps)=>{if(!mounted||deps?.length!==0)effects.push(fn)}
    s.ctx.storage={get:(key,fallback)=>key==='split-background-v1'?{readingFocus}:fallback}
    s.ctx.addEventListener=(_,name,fn)=>{if(name==='storage')storageEvent=fn}
    Object.assign(s,{SOURCE_KEY:'weather-source-v2',performance:{now:()=>time},ResizeObserver:Observer,MutationObserver:Observer,
      document:{hidden:false,querySelector:()=>null,body:{appendChild(){}},createElement:()=>({style:{},dataset:{},setAttribute(){},getContext:()=>target})},
      window:{innerWidth:800,innerHeight:700,requestAnimationFrame:()=>1},soraSeason:()=>null,
      soraHelpers:()=>({attach(t){record=t},count:()=>2}),effect:()=>({kind:'rain'}),
      motion(_,measure){geometry=measure;return {update(){}}}})
    return tree=>{tree.props.ref.current=el;ri=0;for(const effect of effects.splice(0))effect();mounted=true}
  })
  const change=value=>{readingFocus=value;storageEvent({key:'hermes.plugin.newmeta-sora.split-background-v1'})}
  function frame(){
    time+=200
    const {ledges,reading}=geometry(),clears=[]
    assert.equal(ledges.length,1)
    const c={canvas:{width:800,height:700},clearRect:(...args)=>clears.push(args)}
    reading[0].under(c);reading[0].eraseEditor(c)
    assert.ok(clears.some(([x,y,w,h])=>x===92&&y===0&&w===616&&h===540),'body cleared')
    assert.deepEqual(clears.at(-1),[40,540,720,160],'editor remains protected')
    return copies
  }
  const bottom=render({sessionId:'chat',scrolledUp:false,busy:true})
  assert.equal(record.quietReading,false);assert.equal(frame(),1);assert.equal(bounds.behind.style.display,'block')
  change(true);assert.deepEqual(render({}),bottom)
  assert.equal(bounds.behind.style.display,'none','no stale image even before the next weather tick')
  assert.deepEqual([record.quietReading,record.scrolledUp,record.art.options.busy,record.art.options.helpers],[true,false,true,2])
  assert.equal(frame(),1);assert.equal(frame(),1)
  const up=render({scrolledUp:true});assert.deepEqual(up,{px:bottom.px,shown:false})
  change(false);assert.deepEqual(render({}),up);assert.equal(frame(),1)
  assert.deepEqual(render({scrolledUp:false}),bottom);assert.equal(frame(),2)
  change(true);render({busy:false});assert.equal(record.quietReading,true)
  empty=true;record.inspect();assert.equal(record.quietReading,false);assert.equal(frame(),3)
  empty=false;record.inspect();assert.equal(record.quietReading,true);assert.equal(frame(),3)
  claimed=true;record.inspect();assert.equal(record.quietReading,false)
  claimed=false;record.inspect();assert.equal(record.quietReading,true)
  render({landing:true});assert.equal(record.quietReading,false)
})
