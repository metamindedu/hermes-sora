import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const read=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const source=['calendar','keepsakes','return-art','keepsake-art','weather-scenes','weather-city','weather-land','weather-shore','season-art','story-art','coda-time','coda-nature','coda-city','mementos','special-art','sky','landscape','postcards','nature','gallery'].map(read).join('\n')
const script=new vm.Script(source+'\n;({GalleryPreview,SCENES,sunPath})')
// Exercise the native dialog owner's actual mode and cancel handlers without
// starting the weather service, loading the Desktop shell or touching storage.
const host=read('host')
const quickScript=new vm.Script(host.slice(host.indexOf('  function QuickScene('),host.indexOf('  function SceneButton('))+'\nQuickScene')
const now=+new Date(2026,11,29,12,10)
const wx=Object.freeze({kind:'mixed',text:'진눈깨비',cloud:90,dust:2,day:false,wind:15,intensity:.7})
const nodes=el=>el?.tag?[el,...el.children.flat(Infinity).flatMap(nodes)]:[]

// No DOM, network, storage or global particle engine. Run the real Sora painters
// against a drawing-command recorder, substituting hooks and a monotonic clock.
function mount(options={}){
  const listeners=new Set(),timers=new Map(),hooks=[]
  function target(props={}){
    return Object.assign(props,{
      addEventListener(event,fn){listeners.add({target:this,event,fn})},
      removeEventListener(event,fn){for(const l of listeners)if(l.target===this&&l.event===event&&l.fn===fn)listeners.delete(l)},
      emit(event){for(const l of [...listeners])if(l.target===this&&l.event===event)l.fn()}
    })
  }
  let ms=0,id=0,resize=null,frame,painting=false,count=0,depth=0
  const media=target({matches:!!options.reduced}),dialog=target({open:false}),document=target({hidden:false,hasFocus:()=>true})
  const window=target({devicePixelRatio:2,matchMedia:()=>media,
    setTimeout(fn,delay){assert.equal(timers.size,0);assert.ok(delay>0&&delay<=250);timers.set(++id,{fn,due:ms+delay});return id},
    clearTimeout(key){timers.delete(key)}})
  const c={save(){depth++},restore(){assert.ok(--depth>=0)},
    createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),
    fill(){if(!painting)frame.flakes++},stroke(){if(!painting)frame.drops++}}
  for(const method of 'arc beginPath bezierCurveTo clearRect clip closePath ellipse fillRect lineTo moveTo quadraticCurveTo rect rotate scale setTransform transform translate'.split(' ')){
    c[method]=(...args)=>{for(const arg of args)if(typeof arg==='number')assert.ok(Number.isFinite(arg),method)}
  }
  const el={closest:tag=>tag==='dialog'?dialog:null,clientWidth:0,clientHeight:0,getContext:()=>c}
  el.scrollIntoView=options=>{assert.equal(options.block,'center');document.scrolled=el}
  document.createElement=tag=>{
    assert.equal(tag,'canvas')
    const print={getContext:()=>({drawImage(source,x,y){
      assert.equal(source,el);assert.deepEqual([x,y,print.width,print.height],[0,0,el.width,el.height])
      assert.equal(frame.art.length,0);assert.ok(!frame.print);frame.print=print
    }})}
    return print
  }
  c.drawImage=(source,x,y,w,h)=>{
    assert.equal(source,frame.print);assert.deepEqual([x,y,w,h],[0,0,el.clientWidth,el.clientHeight]);frame.copies++
  }
  class ResizeObserver{
    constructor(fn){this.fn=fn}
    observe(node){assert.equal(node,el);resize=this.fn}
    disconnect(){resize=null}
  }
  let pos,pending,tree,dirty,renders=0
  const React={
    createElement:(tag,props,...children)=>({tag,props,children}),
    useRef(value){return hooks[pos++]??={current:value}},
    useState(value){
      const slot=hooks[pos++]??={value:typeof value==='function'?value():value}
      return [slot.value,next=>{if(next!==slot.value){slot.value=next;dirty=true}}]
    },
    useMemo(make,deps){
      const slot=hooks[pos++]??={}
      if(!slot.deps||deps.some((v,i)=>!Object.is(v,slot.deps[i]))){slot.deps=deps;slot.value=make()}
      return slot.value
    },
    useLayoutEffect(effect,deps){
      const slot=hooks[pos++]??={}
      if(!slot.deps||deps.some((v,i)=>!Object.is(v,slot.deps[i])))pending.push(()=>{
        slot.dispose?.();slot.deps=deps;slot.dispose=effect()
      })
    }
  }
  const PACK=[0,1,2].map(()=>({colors:{background:'#eff5fa'},darkColors:{background:'#0c1728'}}))
  const env={React,PACK,window,document,ResizeObserver,performance:{now:()=>ms}}
  const {GalleryPreview,SCENES,sunPath}=script.runInNewContext(env)
  const draw=env.paintSky
  env.paintSky=(node,w,h,args)=>{
    assert.equal(node,el);assert.ok(!args.live);assert.equal(depth,0)
    frame={...args,flakes:0,drops:0,art:[],sequence:[],copies:0,count:++count};painting=true
    const H=draw(node,w,h,args);painting=false;assert.equal(H,h);return H
  }
  for(const name of ['storyArt','paintSpecial','paintMemento','paintWeatherStory','paintKeepsakeVisit']){
    const paint=env[name]
    env[name]=(ctx,args,u)=>{
      if(painting)return paint(ctx,args,u) // Some finales reuse an earlier chapter.
      assert.equal(ctx,c);assert.ok(u>=0&&u<=1);assert.equal(depth,1)
      frame.art.push({...args,u});painting=true
      try{return paint(ctx,args,u)}finally{painting=false}
    }
  }
  // Isolate the gallery/sequence contract. Dispatch to the previous chapter and
  // coda painters here only; the composed sequence is exercised separately.
  env.paintSequence=(ctx,args,elapsed)=>{
    assert.equal(ctx,c);assert.equal(depth,1)
    assert.ok(Number.isFinite(elapsed)&&elapsed>=0&&elapsed<=10000+args.extra+1e-8)
    frame.sequence.push({...args,elapsed})
    if(args.extra&&elapsed>=10000)return env.paintMemento(ctx,args,Math.min(1,(elapsed-10000)/args.extra))
    const u=elapsed/10000
    ctx.globalAlpha=env.chapterOpacity(args.kind,u,args.extra>0)
    if(['return','leaves'].includes(args.event))return env.paintKeepsakeVisit(ctx,args,u)
    return args.event?.startsWith('weather')?env.paintWeatherStory(ctx,args,u):args.event?env.paintSpecial(ctx,args,u):env.storyArt(ctx,args,u)
  }
  const props={variant:0,now,wx:null,dark:true,paused:false,ink:'#fff',panel:'#112233',accent:'#9df',muted:'#ddd',...options}
  let shell
  const QuickScene=options.host&&quickScript.runInNewContext({...env,h:React.createElement,GalleryPreview,SCENES,
    disposed:false,cleanups:new Set(),stories:{journal:props.journal},sceneOwnerLabel:()=>'',SceneButton:function SceneButton(){}})
  dialog.showModal=()=>{assert.equal(dialog.open,false);dialog.open=true}
  dialog.close=()=>{if(dialog.open){dialog.open=false;dialog.emit('close')}}
  function previewProps(){
    const quick=()=>QuickScene({...props,target:{key:'local',revision:0},layout:{season:props.seasonMode,mementos:props.mementos}})
    if(!shell){
      const trigger=quick().children[0].props
      trigger.ref.current={focus:()=>{document.focused=trigger['aria-label']}}
      trigger.onClick({stopPropagation(){}});pos=0;pending=[];dirty=false
    }
    shell=quick().children[1];shell.props.ref.current=dialog
    const previews=shell.children.filter(n=>n?.tag===GalleryPreview)
    assert.equal(previews.length,1)
    return previews[0].props
  }
  function render(delta){
    Object.assign(props,delta)
    do{
      pos=0;pending=[];dirty=false;renders++;tree=GalleryPreview(QuickScene?previewProps():props)
      const canvases=nodes(tree).filter(n=>n.tag==='canvas')
      assert.equal(canvases.length,1);canvases[0].props.ref.current=el
      assert.equal(canvases[0].props.style.pointerEvents,'none')
      for(const {tag,props:p,children} of nodes(tree))if(tag!=='canvas'&&p?.ref){
        const node=p.ref.current??={setAttribute(key,value){this[key]=value},contains(target){return target===this}}
        node.focus=({preventScroll})=>{assert.ok(preventScroll&&!p.disabled);document.focused=p['aria-label']??children[0]}
      }
      for(const run of pending)run()
    }while(dirty)
    assert.equal(depth,0)
  }
  function button(group,name){
    const row=nodes(tree).find(n=>n.props?.['aria-label']===group)
    const b=nodes(row).find(n=>n.tag==='button'&&n.children.includes(name))
    assert.ok(b,group+' / '+name);return b.props
  }
  function size(w,h){el.clientWidth=w;el.clientHeight=h;resize();assert.equal(depth,0)}
  render();assert.equal(timers.size,0);assert.equal(count,0)
  if(QuickScene)assert.ok(dialog.open)
  else dialog.open=true
  size(602,150)
  assert.deepEqual([...listeners].map(l=>l.event).sort(),['blur','change','close','visibilitychange'])
  return {tryScene(i){const pick=nodes(tree).find(n=>n.tag==='select');pick.props.onChange({currentTarget:{value:String(i)}});render()},get frame(){return frame},timers,SCENES,sunPath,size,button,render,el,media,document,window,dialog,
    click(group,label){button(group,label).onClick();render()},
    get renders(){return renders},
    get shell(){return shell},
    get deck(){return nodes(tree).find(n=>n.props?.['data-sora-deck']==='')},
    escape(cancel=false,repeat=false){
      let prevented=false,stopped=false
      shell.props[cancel?'onCancel':'onKeyDown']({key:'Escape',repeat,preventDefault(){prevented=true},stopPropagation(){stopped=true}})
      assert.ok(prevented&&stopped)
      if(dialog.open&&dirty)render()
    },
    get transport(){return nodes(tree).find(n=>n.props?.['aria-label']==='장면 재생 조절')},
    get range(){return this.find('장면 위치').props.ref.current},
    seek(valueAsNumber){this.find('장면 위치').props.onChange({currentTarget:{valueAsNumber}});if(dirty)render()},
    rate(value){this.find('재생 속도').props.onChange({currentTarget:{value:String(value)}});if(dirty)render()},
    wait(to){assert.equal(timers.size,0);ms=to},
    get pages(){return nodes(tree).find(n=>n.props?.['data-sora-journal']==='')},
    find(label){
      const n=nodes(tree).find(n=>n.props?.['aria-label']===label||n.tag==='button'&&n.children.includes(label))
      assert.ok(n,label);return n
    },
    tap(label){this.find(label).props.onClick();render()},
    selectMark(value){this.find('흔적 시연').props.onChange({currentTarget:{value}});render()},
    selectFrame(value){this.find('장면 한 컷').props.onChange({currentTarget:{value}});render()},
    advance(to){
      ms=to;assert.equal(timers.size,1)
      const [key,{fn,due}]=[...timers][0]
      if(ms>=due){timers.delete(key);fn();if(dirty)render()}
    },
    disposed(){assert.equal(listeners.size,0);assert.equal(timers.size,0);assert.equal(resize,null)},
    unmount(){for(const slot of hooks)slot.dispose?.();this.disposed()}}
}

test('one complete responsive panorama for each scene; no idle frames or external dependencies',()=>{
  const q=mount()
  assert.deepEqual(q.frame.clock,q.sunPath(now,null));assert.equal(q.frame.weather,null)
  assert.equal(q.el.width,1204);assert.equal(q.el.height,300)
  q.size(251,125);assert.equal(q.el.width,502);assert.equal(q.el.height,250)
  for(const [variant] of q.SCENES.entries()){
    q.render({variant,dark:false});assert.equal(q.frame.variant,variant);assert.equal(q.frame.base,'#eff5fa')
  }
  assert.equal(q.timers.size,0);q.unmount()
})

test('temporary print selection changes only the preview and resets on close',()=>{
  const q=mount({variant:8,wx});q.click('시간','밤');q.click('날씨','눈')
  for(const [i] of q.SCENES.entries()){
    q.tryScene(i);assert.equal(q.frame.variant,i);assert.equal(q.frame.clock.day,false);assert.ok(q.frame.flakes)
  }
  q.unmount();const fresh=mount({variant:8,wx});assert.equal(fresh.frame.variant,8);assert.equal(fresh.frame.weather,wx);fresh.unmount()
})

test('season trial changes the paint without mutating actual observations',()=>{
  const q=mount({wx,seasonMode:'autumn'});assert.equal(q.frame.season,'autumn')
  for(const [label,id] of [['봄','spring'],['여름','summer'],['가을','autumn'],['겨울','winter'],['끄기','off'],['현재','autumn']]){
    q.click('계절',label);assert.equal(q.frame.season,id);assert.equal(q.frame.weather,wx);assert.equal(q.timers.size,0)
  }
  q.unmount()
})
test('current station, simulated solar phases and all weather choices remain independent',()=>{
  const q=mount({wx})
  assert.equal(q.frame.weather,wx);assert.deepEqual(q.frame.clock,q.sunPath(now,wx))
  assert.ok(q.frame.flakes&&q.frame.drops);assert.equal(q.frame.clock.day,false)
  for(const [time,phase] of [['새벽','일출'],['낮','낮'],['노을','일몰'],['밤','밤']]){
    q.click('시간',time);assert.equal(q.frame.clock.phase,phase);assert.equal(q.frame.weather,wx)
  }
  for(const [sky,kind] of [['맑음','none'],['흐림','none'],['비','rain'],['눈','snow'],['황사','none']]){
    q.click('날씨',sky);assert.equal(q.frame.clock.phase,'밤');assert.equal(q.frame.weather.kind,kind)
    assert.equal(q.frame.flakes>0,sky==='눈');assert.equal(q.frame.drops>0,sky==='비')
    assert.equal(q.frame.weather.dust>0,sky==='황사')
    if(sky==='맑음'||sky==='흐림')assert.equal(q.frame.weather.cloud,sky==='흐림'?100:0)
  }
  q.click('시간','현재');assert.deepEqual(q.frame.clock,q.sunPath(now,wx))
  q.click('날씨','현재');assert.equal(q.frame.weather,wx)
  for(const kind of ['rain','snow']){
    q.render({wx:{...wx,kind}});assert.equal(q.frame.flakes>0,kind==='snow');assert.equal(q.frame.drops>0,kind==='rain')
  }
  assert.equal(q.timers.size,0);q.unmount()
})

test('one 4 Hz playback catches up after delays and returns to the latest current time at 60s',()=>{
  const q=mount();q.click('시간','하루 재생');const count=q.frame.count
  q.advance(249);assert.equal(q.frame.count,count)
  q.advance(250);assert.equal(q.frame.count,count+1)
  q.advance(16250);assert.equal(q.frame.clock.phase,'낮')
  q.advance(31250);assert.equal(q.frame.clock.phase,'일몰')
  q.render({now:now+30000,wx});q.advance(59999);assert.equal(q.timers.size,1)
  q.advance(60000);assert.equal(q.timers.size,0);assert.deepEqual(q.frame.clock,q.sunPath(now+30000,wx))
  assert.equal(q.button('시간','현재')['aria-pressed'],true);q.unmount()
})

test('stop, manual override, blur, hidden and motion preferences cancel rather than resume',()=>{
  const q=mount()
  for(const interrupt of [()=>q.click('시간','중지'),()=>q.window.emit('blur'),()=>{q.document.hidden=true;q.document.emit('visibilitychange')},
    ()=>{q.media.matches=true;q.media.emit('change')},()=>q.render({paused:true})]){
    q.click('시간','하루 재생');assert.equal(q.timers.size,1);interrupt();q.render()
    assert.equal(q.timers.size,0);assert.equal(q.button('시간','현재')['aria-pressed'],true)
    q.document.hidden=false;q.document.emit('visibilitychange');q.media.matches=false;q.media.emit('change');q.render({paused:false})
    assert.equal(q.timers.size,0)
  }
  q.click('시간','하루 재생');q.click('시간','밤');assert.equal(q.frame.clock.phase,'밤');assert.equal(q.timers.size,0);q.unmount()
  for(const flags of [{paused:true},{reduced:true}]){
    const s=mount(flags);assert.equal(s.button('시간','하루 재생').disabled,true)
    s.click('시간','하루 재생');s.click('시간','노을');s.click('날씨','눈')
    assert.equal(s.frame.clock.phase,'일몰');assert.ok(s.frame.flakes);assert.equal(s.timers.size,0);s.unmount()
  }
})

test('native dialog close without unmount and direct unmount both release timer, observer and listeners',()=>{
  for(const close of [true,false]){
    const q=mount();q.dialog.emit('close') // queued event after the same dialog reopened
    q.click('시간','하루 재생');assert.equal(q.timers.size,1)
    if(close){q.dialog.open=false;q.dialog.emit('close');q.disposed()}
    q.unmount()
  }
})

test('journal unfolds for the trial landscape only; counts and completed marks are independent of selection',()=>{
  const events=Object.freeze(['kite','cranes','kite','other']),reads=[]
  const q=mount({journal:kind=>{
    reads.push(kind)
    return Object.freeze({seen:Object.freeze([kind==='lake',false,false]),next:kind==='lake'?1:0,events})
  }})
  const toggle=()=>q.find('풍경 수첩').props
  assert.equal(toggle()['aria-expanded'],false);assert.equal(q.pages,undefined)
  assert.equal(toggle()['aria-description'],'이 풍경 1/3 · 공통 2/8')
  const count=q.frame.count
  q.tap('풍경 수첩');assert.equal(toggle()['aria-expanded'],true);assert.equal(q.frame.count,count)
  assert.ok(nodes(q.pages).some(n=>n.children.includes('자동으로 끝까지 재생된 장면만 기록 · 시연은 기록하지 않음')))
  assert.ok(nodes(q.pages).some(n=>n.children.includes('다음 막 · 2막 · 나란히 풍덩')))
  const groups=nodes(q.pages).filter(n=>n.props?.role==='group')
  assert.deepEqual(groups.map(n=>[n.props['aria-label'],nodes(n).filter(b=>b.tag==='button').length]),
    [['호수 이야기',3],['기념일',5],['희귀 장면',3]])
  const choices=nodes(q.find('장면 한 컷')).filter(n=>n.tag==='option')
  assert.equal(choices.length,15);assert.equal(choices.at(-1).props.value,'weather');assert.equal(choices[0].props.value,'')
  for(const option of choices.slice(1,12)){
    const id=option.props.value,label=option.children[0],done=['0','kite','cranes'].includes(id)
    assert.equal(q.find(label).props['aria-description'],(done?'자동 상영 완주':'미기록')+' · 한 컷 보기')
    q.tap(label);assert.equal(q.find(label).props['aria-pressed'],true)
    assert.equal(q.document.focused,'장면 재생');assert.equal(q.document.scrolled,q.el)
    assert.equal(q.find('장면 한 컷').props.value,id);assert.equal(q.timers.size,0)
    const [art]=q.frame.art
    assert.equal(art.event??String(art.step),id);assert.equal(art.u,art.event?.52:.44)
    assert.ok(!q.frame.print);assert.equal(toggle()['aria-description'],'이 풍경 1/3 · 공통 2/8')
  }
  q.selectFrame('');assert.equal(q.frame.art.length,0)
  q.tryScene(1);assert.equal(reads.at(-1),'forest');assert.equal(toggle()['aria-description'],'이 풍경 0/3 · 공통 2/8')
  assert.ok(nodes(q.pages).some(n=>n.children.includes('다음 막 · 1막 · 솔숲의 사슴')))
  q.tap('풍경 수첩');assert.equal(q.pages,undefined);assert.equal(toggle()['aria-expanded'],false)
  q.unmount()
})

test('preview styles constrain the journal and selects to the dialog, with scoped focus and theme colors',()=>{
  const q=mount();q.tap('풍경 수첩')
  const preview=q.find('풍경 미리보기'),css=nodes(preview).find(n=>n.tag==='style').children[0]
  assert.ok(css.includes('[data-sora-preview] select:focus-visible'));assert.ok(css.includes('scroll-margin-top'))
  assert.equal(preview.props.style.overflowWrap,'anywhere');assert.equal(q.pages.props.style.gridTemplateColumns,'minmax(0,1fr)')
  assert.ok(nodes(q.pages).some(n=>n.props?.style?.gridTemplateColumns?.includes('auto-fit,minmax(min(100%,')))
  for(const label of ['미리 볼 풍경','장면 한 컷'])assert.equal(q.find(label).props.style.maxWidth,'100%')
  q.render({panel:'#fafafa',ink:'#182534',accent:'#346683',dark:false})
  for(const n of nodes(q.pages).filter(n=>n.tag==='button')){
    const {style}=n.props
    assert.equal(style.color,'#182534');assert.equal(style.background,'#fafafa');assert.ok(style.border.includes('#346683'))
    assert.equal(style.minWidth,0);assert.equal(style.whiteSpace,'normal')
  }
  q.unmount()
})

test('without a journal all chapters and events are available; scene play defaults to act one',()=>{
  for(const journal of [undefined,()=>{throw Error('no book')},()=>({seen:[1],events:'kite',next:7})]){
    const q=mount({journal})
    assert.equal(q.find('풍경 수첩').props['aria-description'],'이 풍경 0/3 · 공통 0/8')
    q.tap('장면 재생');assert.equal(q.frame.art[0].step,0);q.tap('장면 정지')
    assert.equal(q.timers.size,0);assert.equal(q.frame.art[0].u,.44)
    q.tap('풍경 수첩');assert.equal(nodes(q.pages).filter(n=>n.tag==='button'&&!n.props.disabled).length,11)
    q.unmount()
  }
})

test('scene play uses the next act or selected event, caches the print and restores the still at the end',()=>{
  let reads=0
  const q=mount({wx,journal:()=>{reads++;return {seen:[true,true,false],next:2,events:[]}}})
  q.tap('장면 재생');assert.equal(q.find('장면 한 컷').props.value,'2')
  assert.equal(q.pages,undefined);assert.equal(q.timers.size,1)
  const base=q.frame
  assert.ok(base.drops&&base.flakes&&base.print)
  for(const at of [100,200,300,4150])q.advance(at)
  assert.equal(q.frame,base);assert.equal(base.copies,5);assert.equal(reads,1)
  assert.deepEqual(base.art.map(a=>[a.step,a.u]),[0,.01,.02,.03,.415].map(u=>[2,u]))
  q.size(248,125);assert.notEqual(q.frame.print,base.print)
  assert.equal(q.frame.art[0].u,.415);assert.equal(q.frame.art[0].w,248)
  q.advance(9999);assert.equal(q.frame.art.at(-1).u,.9999);assert.equal(q.timers.size,1)
  q.advance(10000);assert.equal(q.timers.size,1);assert.ok(q.frame.print)
  q.advance(12400);assert.equal(q.frame.art.at(-1).step,2);assert.ok(Math.abs(q.frame.art.at(-1).u-.5)<1e-6)
  q.advance(14800);assert.equal(q.timers.size,0);assert.ok(!q.frame.print)
  assert.equal(q.frame.art[0].u,.44);assert.equal(q.frame.art[0].step,2)
  q.selectFrame('meteor');assert.equal(q.frame.art[0].u,.52)
  q.tap('장면 재생');const special=q.frame;q.advance(20100)
  assert.equal(q.frame,special);assert.equal(special.art.at(-1).event,'meteor');assert.equal(special.art.at(-1).u,.53)
  q.advance(25300);assert.equal(q.timers.size,0);assert.equal(q.frame.art[0].u,.52)
  assert.equal(q.find('풍경 수첩').props['aria-description'],'이 풍경 2/3 · 공통 0/8');assert.equal(reads,1)
  q.unmount()
})

test('scene and day replace one another; stale callback cannot paint, reschedule or stop a newer run',()=>{
  const q=mount();q.click('시간','밤');q.tap('장면 재생');assert.equal(q.frame.clock.phase,'밤')
  const stale=[...q.timers.values()][0].fn
  q.click('시간','하루 재생');q.advance(250);assert.equal(q.button('시간','중지')['aria-pressed'],true)
  assert.ok(!q.frame.print);assert.equal(q.frame.art[0].u,.44)
  q.tap('장면 재생');assert.equal(q.button('시간','현재')['aria-pressed'],true)
  stale();assert.equal(q.timers.size,1);assert.equal(q.frame.art.length,1)
  q.advance(450);assert.equal(q.frame.art.at(-1).u,.02);q.tap('장면 정지');assert.equal(q.timers.size,0)
  q.unmount()
})

for(const play of ['장면 재생','3막 연속 재생']){
test(play+' · 포커스, 숨김, 동작, 크기 및 설정 전환으로 취소하면 다시 시작하지 않는다',()=>{
  for(const hold of [false,true])for(const interrupt of [q=>q.window.emit('blur'),q=>{q.document.hidden=true;q.document.emit('visibilitychange')},
    q=>{q.media.matches=true;q.media.emit('change')},q=>q.render({paused:true}),q=>q.size(0,0),
    q=>q.render({mementos:false}),q=>q.render({seasonMode:'off'}),q=>q.render({dark:false}),
    q=>q.tryScene(8),q=>q.render({variant:1}),q=>q.click('시간','밤'),q=>q.click('날씨','눈'),q=>q.click('계절','여름'),
    q=>q.selectFrame('kite'),q=>{q.tap('풍경 수첩');q.tap('3막 · 물살을 따라')}]){
    const q=mount();q.tap(play);q.advance(200)
    if(hold)q.tap('일시정지')
    const stale=q.find(hold?'이어서 재생':'여운으로').props.onClick
    interrupt(q);q.render();stale();q.render()
    assert.equal(q.timers.size,0);assert.equal(q.transport,undefined)
    q.media.matches=false;q.media.emit('change');q.document.hidden=false;q.document.emit('visibilitychange')
    q.render({paused:false});q.size(602,150);assert.equal(q.timers.size,0);assert.ok(!q.frame.print)
    assert.equal(q.find(play).props.disabled,false);q.unmount()
  }
  const q=mount();q.document.hasFocus=()=>false;q.tap(play);assert.equal(q.timers.size,0)
  q.document.hasFocus=()=>true;q.tap(play);q.document.hasFocus=()=>false;q.advance(100);assert.equal(q.timers.size,0);q.unmount()
  for(const flags of [{paused:true},{reduced:true}]){
    const s=mount(flags);assert.ok(s.find(play).props.disabled)
    s.tap(play);s.tap('풍경 수첩');s.tap('두루미 떼')
    assert.equal(s.document.focused,'장면 한 컷');assert.equal(s.frame.art[0].event,'cranes');assert.equal(s.timers.size,0)
    assert.equal(s.transport,undefined);assert.equal(s.frame.sequence.length,0);s.unmount()
  }
})

test(play+' · 모달 닫기와 해제 시 대기 중인 프레임과 모든 감시를 정리한다',()=>{
  for(const close of [true,false])for(const hold of [true,false]){
    const q=mount();q.dialog.emit('close');q.tap(play);q.advance(100)
    const stale=[...q.timers.values()][0].fn,copies=q.frame.copies
    if(hold)q.tap('일시정지')
    const click=q.find(hold?'이어서 재생':'여운으로').props.onClick
    if(close){q.dialog.open=false;q.dialog.emit('close');q.disposed()}
    q.unmount();stale();click();q.disposed();assert.equal(q.frame.copies,copies)
  }
})
}

test('Jeju gallery keeps the same print through the last dive, honors the off switch and stop',()=>{
  const q=mount({variant:8});q.selectFrame('2');q.tap('장면 재생');const print=q.frame.print
  q.advance(10500);assert.equal(q.frame.print,print);assert.equal(q.timers.size,1)
  q.advance(20199);assert.equal(q.frame.print,print);assert.equal(q.frame.art.at(-1).step,2)
  q.advance(20201);assert.equal(q.timers.size,0);assert.ok(!q.frame.print);q.unmount()
  const s=mount({variant:8,mementos:false});s.tap('장면 재생');s.advance(10000);assert.equal(s.timers.size,0);s.unmount()
})

function position(q,value,text){
  assert.equal(q.range.value,String(value))
  assert.equal(q.range['aria-valuetext'],text)
  assert.ok(nodes(q.transport).some(n=>n.props?.ref?.current?.textContent===text))
}

test('accessible native timeline tracks the cached print without React ticks; resume excludes paused time',()=>{
  const q=mount();q.selectFrame('1');assert.equal(q.transport,undefined);assert.equal(q.frame.sequence.length,0)
  q.tap('장면 재생')
  const slider=q.find('장면 위치'),p=slider.props,base=q.frame,renders=q.renders
  assert.deepEqual([slider.tag,p.type,p.min,p.max,p.step],['input','range',0,13650,50])
  assert.ok(p['aria-description'].includes('일시정지'));assert.equal(p.value,undefined)
  assert.equal(p.style.minWidth,0);assert.equal(p.style.width,'100%');assert.equal(q.transport.props.style.flexWrap,'wrap')
  position(q,0,'본편 · 0.00초 / 13.65초')
  for(const at of [100,200,300,4199])q.advance(at)
  assert.equal(q.renders,renders);assert.equal(q.frame,base);position(q,4150,'본편 · 4.15초 / 13.65초')
  const stale=[...q.timers.values()][0].fn,copies=base.copies
  q.tap('일시정지');q.wait(604199);stale();assert.equal(q.timers.size,0);assert.equal(base.copies,copies)
  q.tap('이어서 재생');stale();assert.equal(q.timers.size,1);assert.equal(base.copies,copies)
  q.advance(604299);assert.equal(q.frame,base);assert.ok(Math.abs(base.sequence.at(-1).elapsed-4299)<1e-8)
  q.tap('일시정지');q.size(238,125);position(q,4250,'본편 · 4.25초 / 13.65초')
  assert.equal(q.timers.size,0);assert.notEqual(q.frame.print,base.print);assert.equal(q.frame.sequence.at(-1).w,238)
  q.tap('장면 정지');assert.equal(q.transport,undefined);assert.ok(!q.frame.print)
  assert.equal(q.frame.art[0].u,.44);assert.equal(q.frame.sequence.length,0);q.unmount()
})

test('pointer grab pauses immediately, repeated seeks cross both directions, final 50 ms finishes once',()=>{
  const q=mount({variant:8,wx});q.selectFrame('2');q.tap('장면 재생');q.advance(500)
  const base=q.frame,input=q.find('장면 위치').props
  assert.equal(input.max,20200);input.onPointerDown({button:0});q.render();assert.equal(q.timers.size,0)
  const renders=q.renders
  for(const ms of [9950,10000,20200,12000,50,0,20150]){
    q.seek(ms);assert.equal(q.timers.size,0);assert.equal(q.frame,base);assert.equal(q.renders,renders)
    const part=ms<10000?'본편':'여운'
    position(q,ms,part+' · '+(ms/1000).toFixed(2)+'초 / 20.20초')
    const a=base.sequence.at(-1)
    assert.deepEqual([a.kind,a.step,a.event,a.extra,a.storm],['jeju',2,null,10200,true])
    assert.ok(Math.abs(a.elapsed-ms)<1e-8)
  }
  q.wait(7000);q.tap('이어서 재생');q.advance(7049);assert.equal(q.frame,base)
  q.document.activeElement=q.transport.props.ref.current
  q.advance(7050);assert.equal(q.timers.size,0);assert.equal(q.transport,undefined);assert.equal(q.frame.art[0].u,.44)
  assert.equal(q.document.focused,'장면 정지');q.unmount()
})

test('skip seeks exactly to the coda and preserves play or pause, including a live weather refresh',()=>{
  const q=mount({variant:1});q.tap('장면 재생');q.advance(350);q.render({wx})
  const stale=[...q.timers.values()][0].fn,base=q.frame
  q.tap('여운으로');position(q,10000,'여운 · 10.00초 / 26.00초')
  assert.equal(base.sequence.at(-1).storm,false);assert.equal(base.sequence.at(-1).elapsed,10000)
  const copies=base.copies;stale();assert.equal(base.copies,copies);assert.equal(q.timers.size,1)
  q.advance(850);position(q,10500,'여운 · 10.50초 / 26.00초');assert.equal(q.frame,base)
  q.tap('장면 정지');q.tap('장면 재생');q.seek(2050);assert.equal(q.timers.size,0)
  q.tap('여운으로');position(q,10000,'여운 · 10.00초 / 18.00초');assert.equal(q.timers.size,0)
  assert.equal(q.frame.sequence.at(-1).storm,true);q.wait(6000);q.tap('이어서 재생')
  q.advance(13999);assert.equal(q.timers.size,1);q.advance(14000);assert.equal(q.timers.size,0)
  assert.equal(q.transport,undefined);q.unmount()
})

test('range changes without a pointer pause playback; special and coda-off scenes end at 10 s',()=>{
  for(const [id,event,step] of [['meteor','meteor',0],['2',null,2]]){
    const q=mount({mementos:!!event});q.selectFrame(id);q.tap('장면 재생')
    assert.equal(q.find('장면 위치').props.max,10000);assert.ok(!nodes(q.transport).some(n=>n.children.includes('여운으로')))
    q.seek(9950);assert.equal(q.timers.size,0);position(q,9950,'본편 · 9.95초 / 10.00초')
    const a=q.frame.sequence.at(-1)
    assert.deepEqual([a.step,a.event,a.extra],[step,event,0])
    q.seek(10000);position(q,10000,'본편 · 10.00초 / 10.00초');q.tap('이어서 재생')
    assert.equal(q.transport,undefined);assert.equal(q.timers.size,0);assert.equal(q.frame.art[0].u,event?.52:.44);q.unmount()
  }
})

test('day replaces a paused scene; stale range and resume handlers cannot alter a later replay',()=>{
  const q=mount();q.tap('장면 재생');q.seek(3400)
  const resume=q.find('이어서 재생').props.onClick,seek=q.find('장면 위치').props.onChange
  q.click('시간','하루 재생');assert.equal(q.transport,undefined);assert.ok(!q.frame.print)
  resume();q.advance(250);assert.equal(q.button('시간','중지')['aria-pressed'],true)
  q.tap('장면 재생');q.advance(350);seek({currentTarget:{valueAsNumber:7700}});resume()
  position(q,100,'본편 · 0.10초 / 12.50초');assert.equal(q.timers.size,1);q.unmount()
})

function checkAct(q,step,elapsed,extra){
  const a=q.frame.sequence.at(-1)
  assert.deepEqual([a.step,a.elapsed,a.extra,a.event],[step,elapsed,extra,null])
  for(const i of [0,1,2]){
    const label=(i+1)+'막으로',b=q.find(label)
    assert.equal(b.tag,'button');assert.equal(b.props['aria-label'],label)
    assert.equal(b.props['aria-current'],i===step?'step':undefined)
    assert.ok(nodes(q.transport).includes(b))
  }
  const preview=nodes(q.find('풍경 미리보기')),title=q.find((step+1)+'막으로').props.title
  assert.ok(nodes(q.transport).find(n=>n.props?.role==='status').children[0].endsWith(title))
  assert.ok(preview.find(n=>n.tag==='canvas').props['aria-label'].endsWith(title))
}

test('연속 재생은 특별 장면과 수첩을 바꾸지 않고 1→2→3막을 한 번만 그린다',()=>{
  let reads=0
  const book=Object.freeze({next:2,seen:Object.freeze([true,true,false]),events:Object.freeze(['kite'])})
  const q=mount({journal:()=>{reads++;return book}})
  q.selectFrame('meteor');assert.equal(q.find('3막 연속 재생').props['aria-label'],'3막 연속 재생')
  q.tap('3막 연속 재생');const base=q.frame,renders=q.renders,p=q.find('장면 위치').props
  assert.deepEqual([p.min,p.step,p.max],[0,50,40950]);assert.ok(p['aria-description'].includes('방향키'))
  for(const [at,step,local,extra] of [[0,0,0,2500],[100,0,100,2500],[12499,0,12499,2500],
    [12500,1,0,3650],[22500,1,10000,3650],[26149,1,13649,3650],[26150,2,0,4800],[40949,2,14799,4800]]){
    if(at)q.advance(at)
    checkAct(q,step,local,extra)
    assert.equal(q.frame,base);assert.equal(q.renders,renders+step)
    assert.equal(q.find('장면 한 컷').props.value,'meteor');assert.equal(q.timers.size,1)
    if(step===1)assert.equal(q.find('2막으로').props.title,'2막 · 나란히 풍덩')
  }
  q.document.activeElement=q.transport.props.ref.current
  const stale=[...q.timers.values()][0].fn
  q.advance(40950);stale();assert.equal(q.timers.size,0);assert.equal(q.transport,undefined)
  assert.equal(q.document.focused,'장면 정지');assert.equal(q.frame.art[0].event,'meteor');assert.equal(q.frame.art[0].u,.52)
  assert.equal(q.find('풍경 수첩').props['aria-description'],'이 풍경 2/3 · 공통 1/8');assert.equal(reads,1)
  q.unmount()
})

test('막 이동과 현재 막 여운은 정지 여부를 유지하고, 전체 탐색은 50ms 단위로 멈춘다',()=>{
  const q=mount();q.selectFrame('1');q.tap('3막 연속 재생');const base=q.frame
  q.tap('2막으로');checkAct(q,1,0,3650);position(q,12500,'2막 · 본편 · 12.50초 / 40.95초')
  q.tap('여운으로');checkAct(q,1,10000,3650);position(q,22500,'2막 · 여운 · 22.50초 / 40.95초')
  q.advance(3650);checkAct(q,2,0,4800);assert.equal(q.timers.size,1)
  q.seek(12500);checkAct(q,1,0,3650);assert.equal(q.timers.size,0)
  q.seek(12450);checkAct(q,0,12450,2500);position(q,12450,'1막 · 여운 · 12.45초 / 40.95초')
  q.seek(40950);checkAct(q,2,14800,4800);assert.equal(q.timers.size,0)
  q.tap('1막으로');checkAct(q,0,0,2500);q.tap('3막으로');checkAct(q,2,0,4800)
  q.tap('여운으로');checkAct(q,2,10000,4800);position(q,36150,'3막 · 여운 · 36.15초 / 40.95초')
  assert.equal(q.timers.size,0);assert.equal(q.frame,base);q.size(238,125);checkAct(q,2,10000,4800)
  q.tap('장면 정지');assert.equal(q.find('장면 한 컷').props.value,'1');assert.equal(q.frame.art[0].step,1)
  assert.equal(q.frame.art[0].u,.44);assert.equal(q.timers.size,0);q.unmount()
})

for(const play of ['장면 재생','3막 연속 재생'])test(play+' · 배속 변경은 직전 속도까지 합산하고 멈춘 시간은 제외한다',()=>{
  const q=mount({mementos:false});q.selectFrame('meteor');q.tap(play)
  const select=q.find('재생 속도'),base=q.frame,elapsed=()=>base.sequence.at(-1).elapsed
  assert.equal(select.tag,'select');assert.equal(select.props.value,'1');assert.equal(select.props.style.maxWidth,'100%')
  assert.deepEqual(nodes(select).filter(n=>n.tag==='option').map(n=>n.props.value),['0.5','1','1.5','2'])
  assert.ok(!nodes(q.transport).some(n=>n.children.includes('여운으로')))
  const end=play==='장면 재생'?10000:30000
  assert.equal(q.find('장면 위치').props.max,end)
  q.advance(100);q.advance(149);assert.equal(elapsed(),100)
  const stale=[...q.timers.values()][0].fn
  q.rate(2);assert.equal(elapsed(),149);q.advance(249);assert.equal(elapsed(),349)
  stale();assert.equal(q.timers.size,1);assert.equal(elapsed(),349)
  q.rate(.5);q.advance(449);assert.equal(elapsed(),449)
  q.tap('일시정지');q.wait(9000);q.rate(1.5);q.rate(3);q.rate(NaN)
  assert.equal(q.find('재생 속도').props.value,'1.5');assert.equal(q.timers.size,0);assert.equal(elapsed(),449)
  q.wait(10000);q.tap('이어서 재생');q.advance(10200);assert.equal(elapsed(),749);assert.equal(q.frame,base)
  q.seek(end-50);q.rate(2);q.tap('이어서 재생');q.advance(10224);assert.equal(q.frame,base)
  q.advance(10225);assert.equal(q.transport,undefined);assert.equal(q.timers.size,0);assert.equal(q.frame.art[0].event,'meteor')
  q.tap(play);assert.equal(q.find('재생 속도').props.value,'2');q.unmount()
})

test('연속 재생의 기상과 여운은 시작할 때 고정되며 늦은 프레임은 여러 막을 건너뛴다',()=>{
  const q=mount({variant:1});q.tap('3막 연속 재생');q.render({wx})
  assert.equal(q.find('장면 위치').props.max,78000);q.advance(52500);checkAct(q,2,500,16000)
  assert.equal(q.frame.sequence.at(-1).storm,false);q.tap('장면 정지');assert.equal(q.frame.art.length,0)
  q.tap('3막 연속 재생');assert.equal(q.find('장면 위치').props.max,54000);q.tap('3막으로');checkAct(q,2,0,8000)
  assert.equal(q.frame.sequence.at(-1).storm,true);q.tap('장면 정지');assert.equal(q.find('장면 한 컷').props.value,'')
  assert.equal(q.frame.art.length,0);q.unmount()
})

test('단일·연속·하루 시계가 서로 교체되고 지난 막 이동과 속도 입력은 무효다',()=>{
  const q=mount();q.selectFrame('cranes');q.tap('장면 재생');q.tap('3막 연속 재생');q.rate(2)
  const jump=q.find('3막으로').props.onClick,speed=q.find('재생 속도').props.onChange
  const stale=[...q.timers.values()][0].fn
  q.tap('장면 재생');jump();speed({currentTarget:{value:'0.5'}});stale();q.advance(100)
  assert.equal(q.frame.sequence.at(-1).event,'cranes');assert.equal(q.frame.sequence.at(-1).elapsed,200)
  q.tap('3막 연속 재생');q.tap('일시정지');q.click('시간','하루 재생');assert.equal(q.transport,undefined)
  q.advance(30100);assert.equal(q.button('시간','중지')['aria-pressed'],true)
  q.tap('3막 연속 재생');jump();speed({currentTarget:{value:'1'}});q.advance(30200)
  checkAct(q,0,200,2500);assert.equal(q.button('시간','현재')['aria-pressed'],true);q.unmount()
})

test('the preview freezes the print during the clock pulse and restores the latest weather on stop',()=>{
  for(const mode of ['3막 연속 재생','장면 재생']){
    const q=mount({variant:1});q.tap(mode);q.advance(300);q.tap('일시정지');const cached=q.frame
    q.render({now:now+30000,wx});assert.equal(q.frame,cached);assert.equal(q.timers.size,0)
    q.tap('이어서 재생');q.advance(750);q.render({now:now+60000,wx})
    assert.equal(q.frame,cached);assert.equal(q.frame.sequence.at(-1).storm,false)
    q.tap('장면 정지');assert.notEqual(q.frame,cached);assert.equal(q.frame.weather,wx)
    assert.deepEqual(q.frame.clock,q.sunPath(now+60000,wx));q.unmount()
  }
})

for(const cancel of [false,true])test((cancel?'기본 취소':'Esc')+' · 조작부 → 확대 → 배경 변경 순서로 한 단계씩 복귀한다',()=>{
  const q=mount({host:true}),dialog=q.dialog
  const cards=()=>nodes(q.shell).filter(n=>n.tag?.name==='SceneButton').length
  const veil=()=>nodes(q.shell).some(n=>n.props?.['aria-label']==='대화 중 가림막 불투명도')
  const print=()=>nodes(q.find('풍경 미리보기')).find(n=>n.tag==='canvas').props
  const ref=print().ref
  assert.equal(q.shell.tag,'dialog');assert.equal(cards(),12);assert.ok(veil())
  q.tryScene(8);q.click('날씨','눈');q.click('시간','밤');q.click('계절','겨울')
  q.tap('풍경 수첩');q.tap('두루미 떼');dialog.scrollTop=184
  q.tap('크게 보기');assert.equal(dialog.scrollTop,0);assert.equal(q.document.focused,'작게 보기')
  assert.equal(q.shell.props['data-sora-view'],'large');assert.equal(q.shell.props.ref.current,dialog)
  assert.ok(q.shell.props.style.height.includes('dvh'));assert.ok(q.shell.props.style.width.includes('vw'))
  assert.equal(cards(),0);assert.ok(!veil());assert.equal(q.pages,undefined)
  const preview=nodes(q.find('풍경 미리보기'))
  for(const label of ['시간','날씨','계절','미리 볼 풍경','장면 한 컷','풍경 수첩'])assert.ok(!preview.some(n=>n.props?.['aria-label']===label))
  assert.equal(print().ref,ref);assert.equal(print().style.height,'100%');assert.equal(print().style.maxHeight,undefined)
  assert.equal(q.deck.props.style.overflow,'auto');assert.ok(q.deck.props.style.maxHeight.includes('dvh'))
  q.size(1200,680);assert.equal(q.frame.art[0].event,'cranes');assert.equal(q.frame.weather.kind,'snow')
  assert.equal(q.frame.variant,8);assert.equal(q.frame.season,'winter');assert.equal(q.frame.clock.phase,'밤')
  q.tap('조작부 숨기기');assert.equal(q.shell.props['data-sora-view'],'quiet');assert.equal(q.deck.props.style.display,'none')
  assert.equal(q.document.focused,'조작부 보이기');assert.equal(q.find('조작부 보이기').tag,'button')
  q.escape(cancel);assert.equal(q.shell.props['data-sora-view'],'large');assert.equal(q.document.focused,'조작부 숨기기')
  assert.notEqual(q.deck.props.style.display,'none');q.escape(false,true);assert.equal(q.shell.props['data-sora-view'],'large')
  q.escape(cancel);assert.ok(dialog.open);assert.equal(q.shell.props['data-sora-view'],'normal')
  assert.equal(q.document.focused,'크게 보기');assert.equal(dialog.scrollTop,184);assert.equal(print().ref,ref)
  assert.equal(cards(),12);assert.ok(veil());assert.ok(q.pages);assert.equal(q.find('미리 볼 풍경').props.value,8)
  assert.equal(q.find('장면 한 컷').props.value,'cranes');assert.ok(q.button('계절','겨울')['aria-pressed'])
  q.escape(cancel);assert.equal(dialog.open,false);assert.equal(q.document.focused,'배경 변경');q.unmount()
})

test('멈춘 여운과 배속·수첩·날씨를 고정한 채 실제 캔버스 해상도로 다시 그린다',()=>{
  const q=mount({host:true,wx});q.tap('풍경 수첩');q.selectFrame('meteor');q.tap('3막 연속 재생')
  q.rate(1.5);q.seek(37200);q.render({now:now+30000,wx:null})
  const slider=q.range,sequence=q.frame.sequence.at(-1)
  for(const [label,w,h] of [['크게 보기',1260,654],['조작부 숨기기',302,550],['조작부 보이기',604,159],['작게 보기',602,150]]){
    const prior=q.frame.print
    q.tap(label);q.size(w,h);assert.equal(q.timers.size,0);assert.notEqual(q.frame.print,prior)
    const ratio=Math.min(2,Math.sqrt(2050000/(w*h)))
    assert.deepEqual([q.el.width,q.el.height],[Math.round(w*ratio),Math.round(h*ratio)])
    assert.deepEqual(q.frame.sequence.at(-1),{...sequence,w,H:h});assert.equal(q.frame.weather,wx)
    assert.equal(q.range,slider);assert.equal(q.find('재생 속도').props.value,'1.5')
    position(q,37200,'3막 · 여운 · 37.20초 / 40.95초')
  }
  assert.ok(q.pages);assert.equal(q.find('장면 한 컷').props.value,'meteor')
  q.tap('이어서 재생');q.advance(100);checkAct(q,2,11200,4800)
  q.tap('장면 정지');assert.equal(q.frame.weather,null);q.unmount()
})

test('확대 조작부에서 단일·연속·하루를 전환하고 감상 중에도 한 시계로 이어 간다',()=>{
  const q=mount({host:true});q.tap('크게 보기');q.size(1024,480);q.tap('장면 재생')
  q.tap('일시정지');q.tap('여운으로');assert.equal(q.timers.size,0);assert.equal(q.range.value,'10000')
  q.tap('3막 연속 재생');q.tap('2막으로');q.rate(2);q.advance(500);assert.equal(q.range.value,'13500')
  const timer=()=>[...q.timers.values()][0],run=timer()
  q.tap('조작부 숨기기');q.size(1040,580);assert.equal(timer(),run);q.advance(7000)
  assert.equal(q.frame.sequence.at(-1).step,2);assert.equal(q.frame.sequence.at(-1).elapsed,350)
  q.tap('조작부 보이기');position(q,26500,'3막 · 본편 · 26.50초 / 40.95초')
  q.tap('작게 보기');q.size(602,150);q.advance(7500);checkAct(q,2,1350,4800)
  q.click('시간','하루 재생');const day=timer();q.tap('크게 보기');assert.ok(!q.transport)
  q.tap('조작부 숨기기');assert.equal(timer(),day);q.advance(23750);assert.equal(q.frame.clock.phase,'낮')
  q.escape();q.tap('하루 재생 중지');assert.equal(q.timers.size,0);q.tap('하루 재생')
  q.tap('작게 보기');q.advance(83750);assert.equal(q.timers.size,0);assert.ok(q.button('시간','현재')['aria-pressed']);q.unmount()
})

test('감상 중 초점·동작·설정 변경과 해제는 시계를 취소하며 복귀해도 되살리지 않는다',()=>{
  for(const play of ['장면 재생','3막 연속 재생','하루 재생']){
    for(const interrupt of [q=>q.window.emit('blur'),q=>{q.document.hidden=true;q.document.emit('visibilitychange')},
      q=>{q.media.matches=true;q.media.emit('change')},q=>q.render({paused:true}),q=>q.render({seasonMode:'off'})]){
      const q=mount({host:true});q.tap('크게 보기');q.tap(play);q.tap('조작부 숨기기')
      const stale=[...q.timers.values()][0].fn
      interrupt(q);q.render();assert.equal(q.timers.size,0);assert.ok(!q.frame.print)
      q.document.hidden=false;q.media.matches=false;q.media.emit('change');q.render({paused:false})
      q.escape();q.escape();stale();assert.equal(q.timers.size,0);assert.equal(q.transport,undefined);q.unmount()
    }
    const q=mount({host:true});q.tap('크게 보기');q.tap(play);q.tap('조작부 숨기기')
    const stale=[...q.timers.values()][0].fn;q.unmount();stale();q.disposed()
    const s=mount({host:true,reduced:true});s.tap('크게 보기');assert.ok(s.find(play).props.disabled)
    s.tap(play);assert.equal(s.timers.size,0);s.tap('조작부 숨기기');s.escape();s.unmount()
  }
})

test('weather stills and their 10s previews do not join the trilogy or change journal counts',()=>{
  const q=mount();let total=0
  for(let i=0;i<12;i++){
    q.tryScene(i)
    const options=nodes(q.find('장면 한 컷')).filter(n=>n.tag==='option'&&n.props.value.startsWith('weather'))
    assert.equal(options.length,[1,3].includes(i)?2:1)
    for(const node of options){
      const id=node.props.value;q.tap(node.children[0]);assert.equal(q.frame.art.at(-1).event,id)
      q.tap('장면 재생');assert.equal(q.find('장면 위치').props.max,10000);q.seek(4400)
      assert.equal(q.frame.sequence.at(-1).event,id);assert.equal(q.frame.sequence.at(-1).extra,0);q.tap('장면 정지')
      assert.equal(q.find('풍경 수첩').props['aria-description'],'이 풍경 0/3 · 공통 0/8');total++
    }
  }
  assert.equal(total,14);q.unmount()
})

test('keepsake trials: six animals and twelve leaf scenes use the ten second preview only; mark trials are local',()=>{
  const q=mount();let count=0
  for(let i=0;i<12;i++){
    q.tryScene(i)
    const choices=nodes(q.find('장면 한 컷')).filter(n=>n.tag==='option'&&['leaves','return'].includes(n.props.value))
    for(const opt of choices){
      const id=opt.props.value;q.tap(opt.children[0]);assert.equal(q.frame.art[0].event,id)
      q.tap('장면 재생');assert.equal(q.find('장면 위치').props.max,10000);q.seek(4550)
      assert.equal(q.frame.sequence.at(-1).event,id);q.tap('장면 정지');count++
    }
  }
  assert.equal(count,18);q.selectFrame('');q.selectMark('snow');assert.equal(q.frame.mark.snow,1)
  q.selectMark('tomorrow');assert.equal(q.frame.mark.snow,.46);q.selectMark('wet');assert.equal(q.frame.mark.wet,.94)
  q.selectMark('drying');assert.equal(q.frame.mark.wet,.28);q.selectMark('turn');assert.equal(q.frame.blend.amount,.5)
  q.selectMark('');assert.equal(q.frame.mark,null);assert.equal(q.timers.size,0);q.unmount()
})
