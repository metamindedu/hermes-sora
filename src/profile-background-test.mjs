import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'

const runtime=readFileSync(new URL('./panorama.js',import.meta.url),'utf8')+'\n'+readFileSync(new URL('./host.js',import.meta.url),'utf8').replace('export default {','const plugin = {')
const owner=(connectionId,profile='default')=>({connectionId,profile})
const sceneKey=(connectionId,profile='default')=>'scene-v1:'+JSON.stringify([connectionId,profile])
const local=owner('local'),cloud=owner('cloud-example'),other=owner('cloud-other')
function find(node,predicate){
  if(!node||typeof node!=='object')return null
  if(predicate(node))return node
  for(const child of (Array.isArray(node)?node:node.children??[])){
    const hit=find(child,predicate);if(hit)return hit
  }
  return null
}
function texts(node){return typeof node==='string'?node:(Array.isArray(node)?node:node?.children??[]).map(texts).join(' ')}
function control(tree,key,value){return find(tree,n=>n.props?.[key]===value)}
function action(tree,text){return find(tree,n=>n.tag==='button'&&n.children?.includes(text))}
function scene(tree,index){return find(tree,n=>n.tag?.name==='SceneButton'&&n.props.index===index)}
function mount(current,stored=new Map()){
  const contributions=[], watchers=new Set(), events=new Map(), writes=[]
  const theme={name:'newmeta-sora',customCSS:'test',colors:{primary:'#123456'},darkColors:{primary:'#123456'}}
  const tile={focused:true,landing:false,width:800,height:700,composer:{top:540,left:40,width:720}}
  const atom={get:()=>current,listen(fn){watchers.add(fn);return ()=>watchers.delete(fn)}}
  const SDK={host:{state:{focusedSessionOwner:atom}},useValue:a=>a.get(),useTheme:()=>({theme,themeName:theme.name}),useChatOverlay:()=>tile,useQuery:()=>({}),CHAT_OVERLAY_AREA:'chat.overlay',PALETTE_AREA:'palette',pluginSettingsHref:()=>''}
  const state=[],refs=[];let si=0,ri=0,blocked=false
  const dialog={open:false,showModal(){this.open=true},close(){this.open=false}}
  const React={Fragment:'fragment',createElement:(tag,props,...children)=>({tag,props,children}),useRef(value){return refs[ri++]??={current:value}},useState(value){const i=si++;if(!(i in state))state[i]=typeof value==='function'?value():value;return [state[i],next=>{state[i]=next}]},useSyncExternalStore:(_,get)=>get(),useLayoutEffect:()=>{}}
  const ctx={register:r=>contributions.push(r),registerSettingsPage:r=>contributions.push(r),onDispose(){},setInterval(){},addEventListener(_,name,fn){events.set(name,fn)},storage:{get:(k,f)=>stored.has(k)?stored.get(k):f,set(k,v){writes.push([k,v]);if(!blocked)stored.set(k,v)}}}
  const slots=[['lake','호수',0],['forest','솔숲',0],['plum','자두빛',0]]
  const noop=()=>{}
  const sandbox={ctx,React,SDK,SCENES:slots,PACK:[theme],THEME:theme,crypto,AbortController,document:{hidden:false},window:{},readSource:()=>null,sunPath:()=>({}),report:()=>['',''],readingCSS:'',sceneTips:['','',''],classicTips:['','',''],places:[],sourceCaption:()=>'',SOURCE_KEY:'weather',defaultGateway:()=>false}
  vm.runInNewContext(runtime+'; activate(ctx)',sandbox)
  const render=(fn,props)=>{si=ri=0;return fn(props)}
  function settings(){return render(contributions.find(x=>x.id==='sky').render)}
  const overlay=()=>{const n=contributions.find(x=>x.area==='chat.overlay').render();return render(n.tag,n.props)}
  function quick(){const n=find(overlay(),n=>n.tag?.name==='QuickScene');refs.splice(0,refs.length,{current:dialog},{current:{focus:noop}});return render(n.tag,n.props)}
  function open(){control(quick(),'aria-label','배경 변경').props.onClick({stopPropagation:noop});dialog.showModal();return quick()}
  return {settings,quick,open,stored,writes,block:()=>{blocked=true},storageEvent:key=>events.get('storage')({key}),setOwner(next){const before=current;current=next;watchers.forEach(fn=>fn(next,before))}}
}

test('cloud quick picker and settings persist exactly the chosen connection and profile',()=>{
  const saved=new Map([[sceneKey('local'),1],[sceneKey('cloud-other'),1],[sceneKey('cloud-example','writer'),1]])
  const app=mount(cloud,saved),picker=app.open()
  assert.match(texts(picker),/원격 프로필 · default/)
  const item=scene(picker,2);assert.equal(item.props.disabled,false);item.props.chooseScene(2)
  assert.deepEqual(app.writes,[[sceneKey('cloud-example'),2]])
  const reopened=mount(cloud,saved)
  assert.equal(scene(reopened.open(),2).props.selected,true)
  assert.equal(scene(reopened.settings(),2).props.selected,true)
  action(reopened.settings(),'외관 따르기').props.onClick()
  assert.equal(saved.get(sceneKey('cloud-example')),-1)
  for(const k of [sceneKey('local'),sceneKey('cloud-other'),sceneKey('cloud-example','writer')])assert.equal(saved.get(k),1)
})

test('local background uses its existing key and remains writable',()=>{
  const app=mount(local,new Map([[sceneKey('local'),2]]))
  assert.equal(scene(app.settings(),2).props.selected,true)
  scene(app.settings(),0).props.chooseScene(0)
  assert.deepEqual(app.writes,[[sceneKey('local'),0]])
})

test('unknown or malformed focus provides only a preview; no fallback to a local profile',()=>{
  for(const unresolved of [null,owner(''),owner('  '),owner('cloud-example',''),owner('cloud-example',' default '),owner(42)]){
    const app=mount(unresolved)
    const picker=app.open(), item=scene(picker,2)
    assert.match(texts(picker),/대화의 연결과 프로필을 확인할 수 없어/)
    assert.equal(item.props.disabled,true)
    assert.equal(scene(app.settings(),2),null)
    item.props.chooseScene(2)
    assert.deepEqual(app.writes,[])
  }
})

test('stale gallery and settings callbacks cannot write after focus changed, including A to B to A',()=>{
  const app=mount(cloud)
  const quick=scene(app.open(),2).props.chooseScene
  const settings=scene(app.settings(),2).props.chooseScene
  app.setOwner(other)
  quick(2);settings(2)
  app.setOwner({...cloud})
  quick(2);settings(2)
  assert.deepEqual(app.writes,[])
  scene(app.settings(),1).props.chooseScene(1)
  assert.deepEqual(app.writes,[[sceneKey('cloud-example'),1]])
  const same=scene(app.settings(),2).props.chooseScene
  app.setOwner({...cloud}) // equivalent SDK notification is not a scope change
  same(2)
  assert.equal(app.stored.get(sceneKey('cloud-example')),2)
})

test('same-profile concurrent change and failed write do not report success',()=>{
  const saved=new Map(),app=mount(cloud,saved)
  const stale=scene(app.settings(),2).props.chooseScene
  saved.set(sceneKey('cloud-example'),1)
  stale(2)
  assert.deepEqual(app.writes,[])
  app.block()
  scene(app.settings(),2).props.chooseScene(2)
  assert.equal(saved.get(sceneKey('cloud-example')),1)
  assert.match(texts(app.settings()),/저장되지 않았습니다/)
})

test('a pinned panorama still writes only the device-wide setting',()=>{
  const app=mount(cloud)
  control(app.settings(),'aria-label','통합 배경 기준').props.onChange({target:{value:'1'}})
  const picker=app.open()
  assert.match(texts(picker),/이 기기의 통합 배경 · 고정/)
  const layoutKey=app.writes[0][0]
  scene(picker,2).props.chooseScene(2)
  assert.equal(app.writes.length,2)
  assert.equal(app.writes[1][0],layoutKey)
  assert.equal(app.stored.get(layoutKey).pin,2)
  assert.equal(app.stored.has(sceneKey('cloud-example')),false)
})
