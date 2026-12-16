import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
// Exercise the real registered Tile with an inert host. Only the identity of
// the session's bottom spacer, not the wheel direction, belongs to Sora.
const js=readFileSync(new URL('./panorama.js',import.meta.url),'utf8')+'\n'+readFileSync(new URL('./host.js',import.meta.url),'utf8').replace('export default {','const plugin = {')
function mount(){
  const theme={name:'newmeta-sora',customCSS:'test',colors:{primary:'#123456'}}
  const view={theme,themeName:theme.name}, rows=[],requests=[]
  const current={connectionId:'local',profile:'writer'}
  const tile={focused:true,landing:false,width:800,height:700,composer:{top:540,left:40,width:720}}
  const SDK={host:{state:{focusedSessionOwner:{get:()=>current}}},useValue:atom=>atom.get(),useTheme:()=>view,useChatOverlay:n=>{requests.push(n);return tile},useQuery:()=>({}),CHAT_OVERLAY_AREA:'chat.overlay',PALETTE_AREA:'palette',pluginSettingsHref:()=>''}
  const React={createElement:(tag,props,...children)=>typeof tag==='function'?tag(props):{tag,props,children},useRef:current=>({current}),useState:value=>[value,()=>{}],useSyncExternalStore:(_,get)=>get(),useLayoutEffect:()=>{}}
  const noop=()=>{},ctx={register:r=>rows.push(r),registerSettingsPage:noop,onDispose:noop,setInterval:noop,addEventListener:noop}
  vm.runInNewContext(js+'; activate(ctx)',{ctx,React,SDK,SCENES:[['lake','호수',0]],PACK:[theme],THEME:theme,crypto,AbortController,document:{hidden:false},window:{},readSource:()=>null,sunPath:()=>({}),report:()=>['',''],readingCSS:''})
  return state=>{
    Object.assign(tile,state);requests.length=0
    const el=rows.find(x=>x.area==='chat.overlay').render(),row=el?.children.at(-1)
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
