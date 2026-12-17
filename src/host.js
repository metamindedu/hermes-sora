
const h=React.createElement
const member=(name)=>PACK.findIndex(t=>name===t.name||new RegExp('^'+t.name+'-accent-[a-f0-9]{6}$','i').test(name))
function identify(view){
  const name=view.theme?.name?.replace(/-(dark|light)$/,'')
  const i=member(name)
  return i>=0&&view.theme.customCSS===PACK[i].customCSS?i:-1
}
// Inspect only structural empty-state markers. Never read messages or drafts.
function watchBlank(t,surface){
  let rail=null
  const rows=new MutationObserver(check),resize=new ResizeObserver(check),owner=new MutationObserver(check)
  function check(){
    if(!t.sky)return
    const list=t.bounds.querySelector('[data-slot="aui_thread-content"]')
    if(rail!==list){rows.disconnect();if(rail)resize.unobserve(rail);rail=list;if(rail){rows.observe(rail,{childList:true});resize.observe(rail)}}
    const empty=!!rail&&!surface.hasAttribute('data-chat-empty-owned')&&
      !rail.querySelector('[data-slot="aui_message-group"],[data-slot="aui_turn-pair"],[data-role="user"],[data-slot="aui_assistant-message-root"]')&&
      (!!rail.querySelector('[data-chat-empty-host]')||t.draft===true)
    if(empty!==t.blank){t.blank=empty;t.paint?.()}
  }
  resize.observe(t.bounds);owner.observe(surface,{attributes:true,attributeFilter:['data-chat-empty-owned','data-chat-landing']})
  t.inspect=check;check()
  return ()=>{rows.disconnect();resize.disconnect();owner.disconnect();t.inspect=null;rail=null}
}
function createWindowScene(){
  let layer=null,anim=null,serial=0,dead=false,blocked=false,checked=-Infinity
  const tiles=new Map()
  function geometry(){
    const ledges=[],reading=[],now=performance.now()
    if(now-checked>160){checked=now;blocked=!!document.querySelector('[aria-modal="true"],[role="menu"][data-state="open"],[role="dialog"][data-state="open"],[data-radix-popper-content-wrapper]')}
    for(const [id,t] of tiles){
      const b=t.box, r=t.el.getBoundingClientRect()
      if(!r.width||!r.height||!b||!t.el.isConnected)continue
      const k=r.width/t.width,j=r.height/t.height
      const x=r.left+k*b.left,y=r.top+j*b.top,width=b.width*k
      if(Number.isFinite(x+y+width)&&width>60&&y>0&&y<=window.innerHeight&&x+width>0&&x<window.innerWidth){
        const edge={id,x:x+8,y:y-1,width:width-16}
        ledges.push(edge);reading.push(t.reader.measure(t,r,edge))
      }else t.reader.hide()
    }
    return {width:window.innerWidth,height:window.innerHeight,ledges,reading,blocked:blocked||!ledges.length}
  }
  function release(){anim?.dispose();anim=null;layer?.remove();layer=null}
  function stage(){
    if(dead||!tiles.size)return release()
    const t=[...tiles.values()].find(t=>t.focused)||tiles.values().next().value
    if(!t.fx||(!t.fx.dust&&t.fx.kind==='none'))return release()
    if(!layer){
      layer=document.createElement('canvas');layer.dataset.soraWeather='';layer.setAttribute('aria-hidden','true')
      Object.assign(layer.style,{position:'fixed',inset:'0',width:'100vw',height:'100vh',pointerEvents:'none',zIndex:'32',userSelect:'none'})
      document.body.appendChild(layer)
      try{anim=motion(layer,geometry,()=>{for(const t of tiles.values())t.reader.hide()})}catch{return release()}
    }
    anim.update(t.fx)
  }
  return {mount(t){const id='ledge-'+(++serial);tiles.set(id,t);return ()=>{tiles.delete(id);stage()}},stage,dispose(){dead=true;tiles.clear();release()}}
}
function activate(ctx){
  const pool=createWindowScene(),prints=windowPrints(),listeners=new Set(),scope=crypto.randomUUID()
  let ver=0,disposed=false,life=new AbortController()
  let attempt=null
  function readLayout(){try{return splitOptions(ctx.storage?.get(SPLIT_KEY,null))}catch{return splitOptions(null)}}
  function setLayout(delta){
    if(disposed)return
    const layout=splitOptions({...get().layout,...delta})
    let layoutError=false
    try{ctx.storage.set(SPLIT_KEY,layout);layoutError=JSON.stringify(ctx.storage.get(SPLIT_KEY,null))!==JSON.stringify(layout)}catch{layoutError=true}
    change({layout,layoutError})
  }
  let snapshot={layout:readLayout(),layoutError:false,point:readSource(ctx.storage),sample:null,local:null,paused:false,brush:true,hud:true,strength:1,epoch:0,now:Date.now(),visible:!document.hidden,saveError:false}
  const subscribe=notify=>{listeners.add(notify);return ()=>listeners.delete(notify)}
  const get=()=>snapshot
  function change(patch){if(disposed)return;snapshot={...snapshot,...patch};listeners.forEach(f=>f())}
  function select(point,demo=null,local=null,save=true){
    if(disposed)return
    life.abort();life=new AbortController();attempt=null
    let saveError=false
    if(save){
      const name=sourceName(point)
      try{ctx.storage.set(SOURCE_KEY,name);saveError=ctx.storage.get(SOURCE_KEY,null)!==name}catch{saveError=true}
    }
    change({point,local,sample:demo,saveError,epoch:++ver,now:Date.now()})
  }
  function syncSource(){select(readSource(ctx.storage),null,null,false)}
  function routeChanged(){if(snapshot.point==='weatherapi')select('weatherapi',null,null,false)}
  for(const atom of [SDK.host?.state?.connectionId,SDK.host?.state?.gatewayProfile,SDK.host?.state?.gateway]){
    if(typeof atom?.listen==='function')ctx.onDispose(atom.listen(routeChanged))
  }
  const owners=SDK.host?.state?.focusedSessionOwner
  const exactPart=s=>typeof s==='string'&&s.length>0&&s===s.trim()
  function keyFor(o){
    // Use the SDK's connection-qualified owner, never the window's default profile.
    // Keep the existing local key format; remote settings are device-local too.
    return exactPart(o?.connectionId)&&exactPart(o.profile)?'scene-v1:'+JSON.stringify([o.connectionId,o.profile]):null
  }
  const sceneOwnerLabel=o=>(o.connectionId==='local'?'로컬 프로필 · ':'원격 프로필 · ')+o.profile
  let sceneOwnerKey=keyFor(owners?.get?.()),sceneOwnerRevision=0
  if(typeof owners?.listen==='function')ctx.onDispose(owners.listen(owner=>{
    const key=keyFor(owner)
    if(key!==sceneOwnerKey){sceneOwnerKey=key;sceneOwnerRevision++;change({})}
  }))
  function useLook(){
    const owner=owners&&SDK.useValue?SDK.useValue(owners):null,key=keyFor(owner)
    const raw=key?ctx.storage?.get(key,-1):-1
    return {owner,key,revision:sceneOwnerRevision,look:Number.isInteger(raw)&&SCENES[raw]?raw:-1}
  }
  function useStation(view){
    const s=React.useSyncExternalStore(subscribe,get),i=identify(view)
    const keyed=s.point==='weatherapi',ready=!keyed||defaultGateway()
    const live=!!s.point&&member(view.themeName)===i&&i>=0&&s.visible&&!disposed&&ready
    const gate=life.signal
    React.useLayoutEffect(()=>{
      if(!live&&s.point&&s.epoch===get().epoch){
        SDK.queryClient?.cancelQueries({queryKey:[THEME.name,scope,s.epoch],exact:true})
      }
    },[live,s.epoch])
    const q=SDK.useQuery({queryKey:[THEME.name,scope,s.epoch],enabled:live,queryFn:async({signal})=>{
      const stop=AbortSignal.any([gate,signal])
      if(!live||stop.aborted||disposed||document.hidden||get().epoch!==s.epoch)throw Error('inactive')
      if(attempt&&(attempt.data.manual||Date.now()<attempt.next))return attempt.data
      try{
        // Do not start a transport for an observer discarded on the same tick.
        await Promise.resolve()
        stop.throwIfAborted()
        if(disposed||get().epoch!==s.epoch||document.hidden)throw Error('inactive')
        const data=await (keyed?keyRequest(stop):weatherAt(s.point,stop))
        stop.throwIfAborted()
        if(disposed||get().epoch!==s.epoch)throw Error('changed')
        attempt={next:Date.now()+900000,data}
        return data
      }catch{
        if(stop.aborted||disposed||get().epoch!==s.epoch||document.hidden)throw Error('inactive')
        const data={issue:'갱신 실패 · 15분 후 재시도'}
        attempt={next:Date.now()+900000,data};return data
      }
    },refetchInterval:live?()=>attempt?.data.manual?false:attempt?Math.max(1000,Math.min(900000,attempt.next-Date.now())):900000:false,refetchIntervalInBackground:false,refetchOnWindowFocus:true,staleTime:880000,gcTime:0,retry:false})
    const stale=q.data&&Date.now()-q.data.time*1000>=5400000
    let wx=s.local?offlineWeather(s.local,s.now):s.sample??(live&&!q.isError&&!q.data?.issue&&!stale?q.data:null)
    if(wx?.airTime&&Date.now()-wx.airTime*1000>=7200000)wx={...wx,pm10:null,pm25:null,dust:0}
    const status=!s.point?'':!ready?'로컬 default 연결 필요':!live?'연동 대기':q.data?.issue||((q.isError||stale)?'갱신 실패 · 자동 재시도':!wx?'날씨 확인 중…':'')
    return {s,i,wx,clock:sunPath(s.now,wx),status}
  }
  function Overlay(){
    const view=SDK.useTheme(), i=identify(view)
    const tile=SDK.useChatOverlay(0)
    if(i<0||!tile.composer||tile.width<120||tile.height<88||![tile.width,tile.height,tile.composer.top,tile.composer.left,tile.composer.width].every(Number.isFinite))return null
    return h(Tile,{key:tile.sessionId??'new',tile,view})
  }
  function Tile({tile,view}){
    const {s,wx,clock,status,i}=useStation(view),target=useLook(),{look}=target,variant=s.layout.mode==='wide'&&s.layout.pin>=0?s.layout.pin:look<0?i:look,tone=SCENES[variant][2],dark=(view.renderedMode??view.resolvedMode)==='dark'
    const node=React.useRef(null),rec=React.useRef({})
    React.useLayoutEffect(()=>{
      const el=node.current, surface=el?.closest('[data-chat-surface]'),bounds=surface?.querySelector('[data-slot="composer-bounds"]')
      if(!el?.closest('[data-slot="chat-overlay"]')||!bounds||!surface.contains(el)||disposed)return
      const sky=document.createElement('canvas');sky.setAttribute('aria-hidden','true')
      Object.assign(sky.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'-1'})
      const t=rec.current;Object.assign(t,{el,sky,bounds});bounds.appendChild(sky);t.reader=readingLayer(surface,bounds)
      const unprint=prints.mount(t)
      const leave=pool.mount(t),observer=new ResizeObserver(()=>t.paint?.());observer.observe(bounds)
      const unwatch=watchBlank(t,surface)
      function clean(){unprint();unwatch();observer.disconnect();leave();t.reader.remove();sky.remove();t.paint=null;t.sky=null}
      cleanups.add(clean);return ()=>{if(cleanups.delete(clean))clean()}
    },[])
    React.useLayoutEffect(()=>{
      const t=rec.current;if(!t.sky||disposed)return
      Object.assign(t,{width:tile.width,height:tile.height,box:tile.composer,focused:tile.focused,landing:tile.landing,scrolledUp:tile.scrolledUp,fx:effect(wx,dark,s.paused,s.strength)})
      const draft=tile.sessionId==null&&!tile.busy
      if(draft!==t.draft){t.draft=draft;t.inspect?.()}
      t.sky.dataset.soraSky=PACK[i].name;t.sky.dataset.soraView=variant<3?PACK[variant].name:SCENES[variant][0]
      t.paint=()=>{
        if(!t.sky)return
        const claimed=t.el.closest('[data-chat-surface]')?.hasAttribute('data-chat-empty-owned')
        const empty=!tile.busy&&!!(tile.landing||t.blank)&&!claimed
        t.sky.dataset.soraState=empty?'empty':'reading'
        const base=look<0&&variant===i?view.theme.colors.background:PACK[tone][dark?'darkColors':'colors'].background
        t.art={empty,claimed,mode:s.layout.mode,options:{clock,weather:wx,dark,variant,base},
          key:[i,variant,dark,base,Math.floor(s.now/60000),s.epoch,wx?.time,wx?.kind,wx?.cloud,wx?.dust,clock.phase,window.devicePixelRatio].join('|'),
          env:{enabled:s.brush&&!s.paused&&member(view.themeName)===i,animate:s.layout.animate,interact:s.layout.interact,echo:s.layout.echo,
            kind:SCENES[variant][0],day:clock.day,strength:s.strength*(empty?1:.83)}}
        prints.stage()
      }
      t.paint();pool.stage()
    })
    const accent=PACK[tone][dark?'darkColors':'colors'].primary
    const eligible=tile.focused&&s.hud&&tile.width>=236&&tile.composer.top>100
    // Hiding the HUD must not shrink the scroll range and swallow the first wheel step.
    const right=tile.landing?11:Math.max(10,Math.min(tile.width-226,tile.width-tile.composer.left-tile.composer.width+6))
    const available=Math.floor(tile.width-right-10),compact=available<430,space=available-(compact?38:70)
    const wide=space>=715,tiny=space<330,micro=space<275,tight=space<220
    SDK.useChatOverlay(eligible&&!tile.landing?(wide?52:72):0)
    const show=eligible&&!tile.scrolledUp
    const lines=status?[status,'소라 · 설정에서 확인']:report(wx,clock)
    // A fixed public forecast page, never the request URL or a location payload.
    const site=wx&&!wx.demo&&!wx.offline&&s.point&&!status&&typeof ctx.os?.openExternal==='function'
      ?wx.keyed?{label:'WeatherAPI.com',url:'https://www.weatherapi.com/weather/'}
        :{label:'네이버 날씨',url:'https://weather.naver.com/'}
      :null
    async function openForecast(event){
      event.stopPropagation()
      if(!event.isTrusted||!site||disposed||document.hidden||get().epoch!==s.epoch||get().point!==s.point||!get().hud)return
      if(wx.keyed&&!defaultGateway())return
      try{if(await ctx.os.openExternal(site.url))return}catch{}
      if(!disposed)SDK.host.notify?.({kind:'error',message:site.label+' 페이지를 열 수 없습니다. 기본 브라우저를 확인하세요.'})
    }
    const description=site?site.label+' · 기본 브라우저에서 열기':''
    const caption=wx&&!wx.demo?(wx.offline?offlineCaption(wx,s.now):stamp(wx.time,wx.offset)+(wx.keyed?' · WeatherAPI.com':' · Open-Meteo / CAMS')):''
    const region=wx?.keyed?'개인 키':wx?.demo?'시연':wx?.label|| (Array.isArray(s.point)?s.point[0]:'')
    const place=region.replace(/^IP · /,'')
    const detail=[region,...lines,caption,description].filter(Boolean).join('  ·  ')
    const muted=PACK[tone][dark?'darkColors':'colors'].mutedForeground
    const ink=PACK[tone][dark?'darkColors':'colors'].foreground
    const panel=PACK[tone][dark?'darkColors':'colors'].card
    const clip={overflow:'hidden',textOverflow:'ellipsis',minWidth:0,whiteSpace:'nowrap'}
    const row={display:'flex',alignItems:'center',minWidth:0,whiteSpace:'nowrap',gap:tight?3:tiny?5:9}
    const label={color:muted,fontSize:tiny?10:11,fontWeight:550}
    const icon=site&&!tight&&h('span',{'data-sora-link':'','aria-hidden':true,style:{fontSize:14,lineHeight:'16px',fontWeight:650,color:accent}},'↗')
    const fmt=(v,unit='')=>v==null?'—':(wx.offline?Number(v.toFixed(1)):Math.round(v))+unit
    function air(name,v,limit){
      const warn=v!=null&&v>=limit
      const color=warn?PACK[tone][dark?'darkColors':'colors'].destructive:accent
      return h('span',{'data-sora-air':name,style:{...row,flex:'none',gap:tiny?3:5}},
        h('span',{style:label},name),h('strong',{style:{fontSize:tiny?12:13,fontWeight:750,background:'color-mix(in srgb,'+color+' 10%,'+panel+')',color,borderRadius:5,padding:tiny?'0 3px':'0 6px'}},fmt(v)))
    }
    const reading=wx&&!status&&!(wx.offline&&(!wx.hasObservation||wx.expired))
    const city=place&&h('span',{'data-sora-region':'',dir:'auto',style:{...clip,color:accent,fontWeight:750,maxWidth:wide?124:154}},place)
    const main=reading?h('span',{'data-sora-summary':'',style:{...row,justifyContent:'space-between'}},
      city,region.startsWith('IP · ')&&!tiny&&h('span',{style:{...label,fontSize:10,marginLeft:-6}},'추정'),
      h('span',{style:{...row,gap:5,flex:'none'}},!tiny&&h('span',{style:label},clock.phase),wx.text,h('strong',{style:{fontSize:tiny?12:14,fontWeight:750}},fmt(wx.temp,'°C'))),
      h('span',{style:{...row,gap:tight?1:4,flex:'none'}},!tight&&h('span',{style:label},'습도'),h('b',{'aria-label':'습도 '+fmt(wx.humidity,'%')},fmt(wx.humidity,'%'))),
      !wide&&!micro&&h('span',{style:label},wx.demo?'':wx.offline?localClock(wx.time):stamp(wx.time,wx.offset)),!wide&&icon)
      :h('span',{style:{...row,...clip}},city,h('span',{style:clip},status|| (wx?.offline?lines[1]:'날씨 연결 꺼짐')))
    const airRow=reading&&h('span',{'data-sora-particles':'',style:{...row,flex:'none',justifyContent:'space-between',...(wide?{borderLeft:'1px solid color-mix(in srgb,'+muted+' 28%,transparent)',paddingLeft:11}:{})}},
      air(tiny?'PM10':'미세먼지',wx.pm10,81),air(tiny?'PM2.5':'초미세먼지',wx.pm25,36),
      h('span',{style:label},'µg/m³'),wide&&caption&&h('span',{style:{...label,marginLeft:4}},caption),wide&&icon)
    return h('div',{ref:node,'data-sora-tile':'',style:{position:'absolute',inset:0,pointerEvents:'none',userSelect:'none'}},
      h('style',null,readingCSS),
      show&&h('div',{'data-sora-weather-row':'',style:{position:'absolute',...(tile.landing?{top:10}:{bottom:Math.max(0,tile.height-tile.composer.top+16)}),right,display:'flex',alignItems:'stretch',gap:6,maxWidth:available}},
        h(site?'button':'div',{'data-sora-hud':'',title:detail,'aria-label':detail,...(site?{type:'button',onClick:openForecast}:{role:'group'}),
        style:{minWidth:0,'--sora-tone':accent,pointerEvents:site?'auto':'none',cursor:site?'pointer':'default',appearance:'none',boxSizing:'border-box',fontFamily:'inherit',
          background:panel,border:'1px solid color-mix(in srgb,'+accent+' 29%,'+panel+')',borderRadius:11,color:ink,
          display:'flex',flexDirection:wide?'row':'column',gap:wide?11:3,padding:tight?'4px 4px':tiny?'4px 7px':'5px 10px',lineHeight:'18px',textAlign:'left',fontSize:tiny?11:12,fontWeight:550,fontVariantNumeric:'tabular-nums',width:'max-content',maxWidth:space}},
          main,airRow),
        member(view.themeName)===i&&s.visible&&h(QuickScene,{target,variant,layout:s.layout,compact,accent,ink,panel,muted})))
  }
  const cleanups=new Set()
  const buttonStyle={font:'inherit',fontSize:13,background:'var(--theme-card-seed,var(--card))',color:'var(--dt-foreground,var(--foreground))',border:'1px solid var(--dt-border,var(--border))',borderRadius:9,padding:'7px 11px',maxWidth:'100%',cursor:'pointer'}
  const act=(text,fn,selected=false,disabled=false)=>h('button',{type:'button',onClick:fn,disabled,style:{...buttonStyle,...(selected?{color:'var(--dt-primary-foreground,var(--primary-foreground))',background:'var(--dt-primary,var(--primary))'}:{}),opacity:disabled?.5:1}},text)
  const line=(...children)=>h('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',margin:'10px 0'}},...children)
  function storeScene({key,look,revision},index,say){
      if(disposed||!key||keyFor(owners?.get?.())!==key||revision!==sceneOwnerRevision)return say('대상 프로필을 다시 확인하세요.')
      try{
        if(ctx.storage.get(key,-1)!==look)return say('설정이 바뀌었습니다. 페이지를 다시 열어 주세요.')
        ctx.storage.set(key,index)
        if(ctx.storage.get(key,null)!==index)throw Error('storage')
        change({});say('');return true
      }catch{say('저장되지 않았습니다. 앱의 저장 공간을 확인해 주세요.')}
  }
  // One trigger on the focused tile. The native top layer escapes clipped split panes.
  function QuickScene({target,variant,layout,compact,accent,ink,panel,muted}){
    const [scope,toggle]=React.useState(null),[error,fail]=React.useState('')
    const dialog=React.useRef(null),trigger=React.useRef(null)
    const {key,owner,look,revision}=target,pinned=layout.mode==='wide'&&layout.pin>=0
    const enabled=pinned||!!key
    const identity=JSON.stringify([key,revision,layout.mode,layout.pin,look])
    const open=scope===identity
    React.useLayoutEffect(()=>{if(scope!==null&&!open)toggle(null)},[scope,open])
    const end=()=>{dialog.current?.close();toggle(null);trigger.current?.focus({preventScroll:true})}
    React.useLayoutEffect(()=>{
      const el=dialog.current
      if(!open||!el||disposed)return
      const close=()=>el.close()
      cleanups.add(close);el.showModal()
      return ()=>{cleanups.delete(close);close()}
    },[open])
    function choose(index){
      if(disposed||!dialog.current?.open||!enabled||document.hidden)return
      const saved=readLayout()
      if(saved.mode!==layout.mode||saved.pin!==layout.pin||get().layout!==layout){
        fail('배경 설정이 바뀌었습니다. 닫고 다시 열어 주세요.');return
      }
      if(pinned){
        if(JSON.stringify(saved)!==JSON.stringify(layout))return fail('설정이 바뀌었습니다. 다시 열어 주세요.')
        setLayout({pin:index})
        if(get().layoutError)SDK.host.notify?.({kind:'error',message:'저장하지 못해 이 창에만 적용했습니다.'})
      }else if(!storeScene(target,index,fail))return
      end()
    }
    const name=SCENES[variant][1]
    const border='1px solid color-mix(in srgb,'+accent+' 29%,'+panel+')'
    const control={background:panel,border,borderRadius:10,pointerEvents:'auto',color:accent,cursor:'pointer',fontFamily:'inherit',fontSize:12,fontWeight:650,display:'inline-flex',gap:5,alignItems:'center',justifyContent:'center',lineHeight:1.25,whiteSpace:'nowrap',boxSizing:'border-box',padding:0}
    return h(React.Fragment,null,
      h('button',{ref:trigger,type:'button','data-sora-pick':'','aria-label':'배경 변경','aria-haspopup':'dialog','aria-expanded':open,title:'배경 변경 · '+name,
        style:{...control,width:compact?32:64,flex:'none',minHeight:30,alignSelf:'stretch','--sora-tone':accent},
        onClick:e=>{e.stopPropagation();if(!disposed){fail('');toggle(identity)}}},
        h('svg',{'aria-hidden':true,width:17,height:17,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinejoin:'round',strokeLinecap:'round'},h('path',{d:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 16l5-5 4 4 3-3 6 6M16 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z'})),!compact&&'배경'),
      open&&h('dialog',{ref:dialog,role:'dialog','aria-modal':true,'aria-label':'배경 변경','data-sora-gallery':'',
        onCancel:e=>{e.preventDefault();end()},onClick:e=>{e.stopPropagation();if(e.target===dialog.current){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)end()}},
        style:{pointerEvents:'auto',position:'fixed',inset:0,margin:'auto',width:'min(646px,94vw)',maxWidth:'94vw',maxHeight:'min(86vh,710px)',padding:0,border,borderRadius:18,background:panel,color:ink,fontFamily:'inherit',boxSizing:'border-box',overflow:'auto',overscrollBehavior:'contain',boxShadow:'0 16px 56px #06142738','--sora-tone':accent}},
        h('div',{style:{position:'sticky',top:0,background:panel,padding:'14px 16px 10px',zIndex:1,borderBottom:border}},
          h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}},h('strong',{style:{fontSize:17}},'배경 변경'),h('button',{type:'button',onClick:end,style:{...control,padding:'6px 11px'}},'닫기')),
          h('div',{style:{color:muted,fontSize:12,lineHeight:1.5,marginTop:4,overflowWrap:'anywhere'}},pinned?'이 기기의 통합 배경 · 고정':key?sceneOwnerLabel(owner)+' · 이 기기에 저장':'대화의 연결과 프로필을 확인할 수 없어 미리보기만 가능합니다.','  /  ',name),
          error&&h('div',{role:'alert',style:{fontSize:12,marginTop:5}},error)),
        h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,124px),1fr))',padding:14,gap:10}},
          SCENES.map(([id],index)=>h(SceneButton,{key:id,index,selected:index===variant,disabled:!enabled,chooseScene:choose}))),
        h('div',{style:{padding:'0 14px 14px',display:'flex',alignItems:'center',flexWrap:'wrap',gap:10}},
          enabled&&h('button',{type:'button',style:{...control,padding:'8px 10px'},onClick:()=>choose(-1)},pinned?'활성 프로필 따르기':'외관 따르기'),
          h('span',{style:{color:muted,fontSize:12}},'배경을 바꿔도 날씨 위치는 유지됩니다.'))))
  }
  function SceneButton({index,selected,disabled,chooseScene}){
    const image=React.useRef(null),[kind,label,tone,group]=SCENES[index]
    React.useLayoutEffect(()=>{
      if(!image.current)return
      const day=group==='전원'||kind==='fuji',glow=['palace','manhattan','plum','paris'].includes(kind)?.79:0
      try{paintSky(image.current,212,106,{clock:{day,p:day?.61:.52,light:day?.86:.22,glow,dawn:false},weather:null,dark:true,variant:index,base:PACK[tone].darkColors.background,showcase:true})}catch{image.current.style.visibility='hidden'}
    },[index])
    return h('button',{type:'button',disabled,'aria-label':label,'aria-pressed':selected,onClick:()=>chooseScene(index),style:{...buttonStyle,overflow:'hidden',padding:0,textAlign:'left',border:selected?'2px solid var(--dt-primary,var(--primary))':buttonStyle.border,opacity:disabled?.55:1}},h('canvas',{'aria-hidden':true,ref:image,style:{display:'block',width:'100%',aspectRatio:'2',pointerEvents:'none'}}),h('span',{style:{display:'block',padding:'5px 8px',fontSize:12,overflowWrap:'anywhere'}},(selected?'✓ ':'')+label))
  }
  function LocalPanel({disabled,s}){
    const prior=s.local,city=prior?places.findIndex(v=>v[0]===prior.label):-1
    const [f,edit]=React.useState({city:prior?(city<0?'custom':String(city)):'0',lat:prior&&city<0?String(prior.lat):'',lon:prior&&city<0?String(prior.lon):'',sky:'unset'})
    const [error,fail]=React.useState('')
    const on=k=>e=>{const value=e.target.value;edit(old=>({...old,[k]:value}));fail('')}
    const input=(k,l)=>h('label',{key:k,style:{display:'grid',gap:3,fontSize:12,minWidth:0}},l,h('input',{'aria-label':l,type:'text',autoComplete:'off',spellCheck:false,inputMode:'decimal',placeholder:'—',maxLength:16,value:f[k]??'',onChange:on(k),style:{...buttonStyle,minWidth:0,width:'100%',cursor:'text'}}))
    function submit(){if(disposed||disabled)return;try{const next=makeLocal(f,Date.now());select(null,null,next)}catch(e){fail(e.message)}}
    const pick=(k,label,items)=>h('select',{'aria-label':label,style:buttonStyle,value:f[k],onChange:on(k)},items.map(([id,name])=>h('option',{key:id,value:id},name)))
    return h('div',{style:{border:'1px solid var(--dt-border,var(--border))',borderRadius:12,padding:12,marginTop:9}},
      h('strong',null,'오프라인 · 외부 전송 없음'),
      h('p',{style:{fontSize:12,margin:'5px 0'}},'도시를 고르거나 좌표를 직접 입력하세요. 기기에서 일출·일몰을 계산합니다. 날씨와 실외 측정값은 선택 사항입니다.'),
      line(pick('city','오프라인 위치',[...places.map(([label],i)=>[String(i),label]),['custom','직접 좌표']]),pick('sky','직접 관측한 날씨',observations)),
      f.city==='custom'&&h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:7,marginBottom:8}},input('lat','위도 (북 +)'),input('lon','경도 (동 +)')),
      h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,108px),1fr))',gap:7}},input('temp','기온 (°C)'),input('humidity','습도 (%)'),input('pm10','PM10 (µg/m³)'),input('pm25','PM2.5 (µg/m³)')),
      line(act('오프라인 적용',submit,!!s.local,disabled),s.local&&act('위치·관측 지우기',()=>select(null))),
      error&&h('div',{role:'alert'},error),h('div',{style:{fontSize:12}},'적용하면 기존 연결과 관측을 대체합니다. 빈칸은 미측정이며 입력값은 1시간 뒤 만료됩니다. 일출·일몰은 PC 시간으로 표시합니다.'))
  }
  function Settings(){
    const view=SDK.useTheme(),{s,i,wx,clock,status}=useStation(view),[city,setCity]=React.useState(()=>String(Math.max(0,places.indexOf(s.point)))),[lat,A]=React.useState(''),[lon,B]=React.useState(''),[error,msg]=React.useState('')
    const target=useLook(),{owner,key,look}=target,[feedback,say]=React.useState('')
    const saveScene=index=>storeScene(target,index,say)
    const disabled=i<0||member(view.themeName)!==i
    const layout=s.layout,wide=layout.mode==='wide'
    const switcher=(label,selected,delta)=>h('button',{type:'button','aria-pressed':selected,
      onClick:()=>setLayout(delta),style:{...buttonStyle,flex:'1 1 120px',minHeight:38,
        ...(selected?{color:'var(--dt-primary-foreground,var(--primary-foreground))',background:'var(--dt-primary,var(--primary))'}:{})}},label)
    const connect=p=>{msg('');select(p)}
    const sub=(text)=>h('div',{style:{fontSize:12,color:'var(--ui-text-secondary,var(--muted-foreground))',lineHeight:1.65,overflowWrap:'anywhere'}},text)
    const heading=text=>h('h3',{style:{fontSize:15,fontWeight:650,marginTop:22,marginBottom:6}},text)
    return h('section',{style:{maxWidth:650,padding:'4px 6px 24px',lineHeight:1.6,fontSize:13,color:'var(--dt-foreground,var(--foreground))',wordBreak:'keep-all',overflowWrap:'anywhere'}},
      h('strong',{style:{fontSize:21}},'소라 · 창가의 날씨'),
      heading('배경 및 분할 화면'),
      line(switcher('통합 배경',wide,{mode:'wide'}),switcher('세션별 배경',!wide,{mode:'tile'})),
      sub(wide?'기본값 · 분할된 대화 영역 전체에 해와 달, 풍경을 한 번만 그립니다.':'각 대화에 풍경 전체를 표시합니다. 움직임은 선택한 대화에서만 재생합니다.'),
      wide&&line(h('label',null,'통합 배경 기준　',h('select',{value:layout.pin,'aria-label':'통합 배경 기준',style:{...buttonStyle,maxWidth:'100%'},onChange:e=>setLayout({pin:Number(e.target.value)})},h('option',{value:-1},'활성 프로필 따르기'),SCENES.map(([id,label],n)=>h('option',{key:id,value:n},'고정 · '+label))))),
      line(...[['animate','랜드마크 자동 움직임'],['interact','마우스 상호작용'],['echo','풍경 연쇄 효과']].map(([id,name])=>h('label',{key:id,style:{display:'inline-flex',alignItems:'center',gap:6,cursor:'pointer'}},h('input',{type:'checkbox',checked:layout[id],onChange:e=>setLayout({[id]:e.target.checked})}),name))),
      sub('연쇄 효과는 랜드마크를 조작한 뒤 잠깐 나타납니다. 세 옵션은 이 기기의 소라 창에 공통으로 저장됩니다. 비·눈의 커서 효과는 그대로입니다.'),
      s.layoutError&&h('div',{role:'alert'},'저장하지 못해 이 창에만 적용했습니다.'),
      heading('이 창의 날씨'),h('div',{role:'status'},disabled?'먼저 외관에서 소라 테마를 선택하세요.':status||(wx?wx.label+' · '+report(wx,clock).join(' / '):'연결 안 됨 · 기기 시각으로 하늘만 표시')),
      wx?.offline&&sub(offlineCaption(wx,s.now)),
      wx&&!wx.demo&&!wx.offline&&sub(`현지 날씨 ${stamp(wx.time,wx.offset)} · 대기 ${stamp(wx.airTime,wx.offset)} · ${wx.pm10==null||wx.pm25==null?'일부 대기 정보 없음':wx.dust?'먼지 효과 켜짐':'먼지 효과 없음'}`),
      sub('현재 방식: '+(s.local?'오프라인':s.sample?'시연':sourceCaption(s.point))+' · 이 기기의 모든 소라 창에 공통입니다.'),
      s.saveError&&h('div',{role:'alert'},'설정 저장 실패 · 이 창에만 적용했습니다. 다시 열면 이전 방식이 사용될 수 있습니다.'),
      heading('자동 날씨 · 기본값'),sub('테마를 선택하면 GeoJS가 공인 IP로 도시를 추정하고 Open-Meteo에 소수 첫째 자리 좌표를 보내 약 15분마다 갱신합니다. VPN 등으로 위치가 틀리면 도시를 한 번 지정하세요. 지정 도시는 IP 추정을 사용하지 않습니다.'),
      line(act('IP로 현재 지역 자동 연결',()=>connect('ip'),s.point==='ip',disabled),act('연결 해제',()=>connect(null),false,!s.point&&!s.sample&&!s.local)),
      line(h('select',{'aria-label':'고정 지역',style:buttonStyle,value:city,onChange:e=>setCity(e.target.value)},places.map(([name],k)=>h('option',{key:k,value:String(k)},name))),act('선택 지역 연결',()=>connect(places[+city]),s.point===places[+city],disabled)),
      sub('자동·도시·개인 키 선택과 연결 해제는 재시작 후에도 유지됩니다. 아래 직접 좌표는 이 창에서만 사용하고 이후에는 자동 연결이 꺼집니다.'),
      h('details',null,h('summary',{style:{cursor:'pointer'}},'다른 지역 · 대략적인 좌표 입력'),line(...[[lat,A,'위도'],[lon,B,'경도']].map(([v,f,l])=>h('input',{key:l,'aria-label':l,placeholder:l,inputMode:'decimal',maxLength:14,style:{...buttonStyle,width:108,cursor:'text'},value:v,onChange:e=>f(e.target.value)})),act('좌표 연결',()=>{try{const v=coordinates(lat,lon);connect(['지정 지역',v.latitude,v.longitude]);A('');B('')}catch{msg('위도는 −90~90, 경도는 −180~180 범위로 입력하세요.')}},false,disabled)),error&&sub(error)),
      sub('개인 비상업용 · Open-Meteo 날씨 / CAMS ENSEMBLE 및 CAMS Global 대기질 모델 추정값입니다. 측정소 실측값과 다를 수 있습니다.'),
      heading('다른 기상 자료 · WeatherAPI.com'),
      sub('선택 사항입니다. 지역마다 정확도가 다릅니다. 키는 테마가 아닌 로컬 default의 sora-weatherapi 플러그인 보안 입력란에 등록하세요. 고정 위치는 해당 모듈에서 설정합니다. 계정 한도 또는 비용이 적용될 수 있습니다.'),
      line(act(s.point==='weatherapi'?'개인 키 다시 확인':'개인 키로 자동 연결',()=>connect('weatherapi'),s.point==='weatherapi',disabled||!defaultGateway())),
      sub(defaultGateway()?'개인 키 선택 시 기존 IP 추정과 Open-Meteo 연결은 중단됩니다. 문제가 생겨도 다른 제공자로 자동 전환하지 않습니다.':'개인 키 연결은 로컬 default 게이트웨이가 열려 있을 때만 가능합니다.'),
      heading('수동 모드'),h(LocalPanel,{key:s.epoch,disabled,s}),
      heading('프로필별 풍경'),sub('외관에서 소라를 고른 뒤 이곳에서 대화 배경과 정보창 강조색을 별도로 저장하세요. 고정 풍경을 선택한 경우 프로필 설정보다 우선합니다. 앱 전체의 밝기와 색상은 설정 → 외관에서 선택합니다.'),
      key?h('div',null,h('div',{style:{marginTop:8}},'저장 대상 · '+sceneOwnerLabel(owner)+' · 이 기기에 저장'),line(act('외관 따르기',()=>saveScene(-1),look===-1,disabled)),h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,135px),1fr))',gap:8}},SCENES.map(([id],index)=>h(SceneButton,{key:id,index,selected:look===index,disabled,chooseScene:saveScene}))),feedback&&sub(feedback)):sub('대화의 연결과 프로필이 확인되면 이 기기에 배경을 저장할 수 있습니다.'),
      heading('효과와 정보창'),line(act(s.paused?'움직임 재개':'움직임 정지',()=>change({paused:!get().paused})),act(s.hud?'정보창 숨기기':'정보창 표시',()=>change({hud:!get().hud})),act('잔잔하게',()=>change({strength:.56}),s.strength<1),act('보통',()=>change({strength:1}),s.strength===1)),
      sub('실시간 정보창을 누르면 기본 브라우저에서 네이버 날씨(기본) 또는 WeatherAPI.com(개인 키)이 열립니다. 지역과 키는 링크에 포함하지 않습니다. 눈이 쌓인 곳을 쓸어 보세요. 시스템 동작 줄이기가 우선합니다.'),
      line(act(s.brush?'풍경 반응 끄기':'풍경 반응 켜기',()=>change({brush:!get().brush}))),
      sub(layout.interact?'빈 풍경을 왼쪽 클릭하면 별빛·꽃잎·물결이 나타납니다. '+(layout.echo?sceneTips:classicTips)[wide&&layout.pin>=0?layout.pin:look<0?Math.max(0,i):look]+' 풍경 반응을 끄면 랜드마크도 멈춥니다.':'마우스 상호작용이 꺼져 있습니다.'),
      heading('날씨 시연 · 자동 연결 끄기'),line(...[['맑음','none'],['비','rain'],['눈','snow'],['먼지','none',true],['비와 먼지','rain',true]].map(([name,k,d])=>act(name,()=>select(null,sample(k,d)),false,disabled))),sub('시연에서 실제 날씨로 돌아가려면 위에서 지역을 다시 연결하세요.'))
  }
  function pulse(){if(!document.hidden)change({now:Date.now(),visible:true})}
  ctx.addEventListener(window,'storage',e=>{if(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+SPLIT_KEY)change({layout:readLayout(),layoutError:false});if(e.key==='hermes.plugin.'+THEME.name+'.'+SOURCE_KEY||e.key===null){if(e.newValue==null)select(null,null,null,false);else syncSource();return}const key=keyFor(owners?.get?.());if(key&&(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+key))change({})})
  ctx.addEventListener(window,'resize',prints.stage)
  ctx.setInterval(pulse,30000)
  ctx.addEventListener(document,'visibilitychange',()=>document.hidden?change({visible:false}):pulse())
  ctx.onDispose(()=>{disposed=true;attempt=null;life.abort();snapshot={...snapshot,local:null,sample:null,point:null};for(const fn of cleanups)fn();cleanups.clear();pool.dispose();prints.dispose();listeners.clear()})
  ctx.register({id:'weather',area:SDK.CHAT_OVERLAY_AREA,render:Overlay})
  ctx.registerSettingsPage({id:'sky',title:'소라 · 창가의 날씨',icon:'cloud',render:Settings})
  ctx.register({id:'sora-settings',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.settings',label:'소라: 날씨 연결 및 효과 설정',run:()=>SDK.host.navigate(SDK.pluginSettingsHref(THEME.name))}})
  ctx.register({id:'sora-pause',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.pause',label:'소라: 움직임 정지 또는 재개',run:()=>change({paused:!get().paused})}})
}
export default {
  id: THEME.name, name: THEME.label, version:'1.5.3',description:'테마 선택 시 GeoJS IP 지역 추정과 Open-Meteo 날씨 조회가 시작됩니다. 설정에서 해제할 수 있습니다.',defaultEnabled:false,
  register(ctx){
    for(const data of PACK)ctx.register({id:data.name,area: SDK.THEMES_AREA,data})
    if(SDK.CHAT_OVERLAY_AREA&&SDK.useChatOverlay&&SDK.useTheme&&SDK.useQuery&&SDK.PALETTE_AREA&&SDK.pluginSettingsHref&&ctx.registerSettingsPage&&ctx.addEventListener&&ctx.onDispose&&ctx.setInterval)activate(ctx)
  }
}
