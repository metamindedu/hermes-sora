// A scene has three visits. Only finished visits advance the picture. No identities,
// messages, places or weather readings in the device-local record.
function storyBook(storage){
  const memory=new Map()
  const key=kind=>'visits-v1:'+kind
  function read(kind,now){
    let last=memory.get(kind)
    try{
      const item=storage?.get(key(kind),null)
      if(item&&[0,1,2].includes(item.step)&&Number.isSafeInteger(item.at)&&item.at>=0&&item.at<=now&&(!last||item.at>last.at||last.at>now))last=item
    }catch{}
    if(!last||last.at>now)return {step:0,remaining:0,seen:0}
    // A legacy record proves only the last chapter, not every earlier one.
    const bits=Number.isInteger(last.seen)&&last.seen>=0&&last.seen<=7?last.seen:0
    const seen=bits|(1<<last.step)
    return {step:(last.step+1)%3,seen,returning:last.step===2&&seen===7&&last.returned!==true,remaining:Math.max(0,300000-(now-last.at))}
  }
  function finish(kind,step,at,returned=false){
    const value={step,at,seen:read(kind,at).seen|(1<<step)}
    if(returned)value.returned=true
    memory.set(kind,value)
    try{storage?.set(key(kind),value)}catch{} // blocked device storage: still rest this window
  }
  // Special visits are interludes. They never advance or reset a scene's chapter.
  function stamp(key,now){
    const valid=t=>Number.isSafeInteger(t)&&t>0&&t<=now?t:0
    let saved=0
    try{saved=valid(storage?.get(key,0))}catch{}
    return Math.max(saved,valid(memory.get(key)))
  }
  function special(view,now,roll){
    const festive=view.festivals&&soraFestival(now)
    if(festive){
      const last=stamp('occasion-v1:'+festive,now)
      if(!last||now-last>=24*3600000)return festive
    }
    if(!view.rare)return null
    const last=stamp('occasion-v1:rare',now)
    return last&&now-last<4*3600000?null:soraVisitor(view,roll)
  }
  function mark(event,at){
    const key='occasion-v1:'+(['meteor','cranes','fireflies'].includes(event)?'rare':event)
    // Rare interludes share a cooldown. Track discovery without extra timestamps.
    if(key==='occasion-v1:rare'){
      const flag='seen-rare-v1:'+event
      memory.set(flag,true);try{storage?.set(flag,true)}catch{}
    }
    for(const k of [key,'occasion-v1:last']){
      memory.set(k,at);try{storage?.set(k,at)}catch{}
    }
  }
  function rest(now){const last=stamp('occasion-v1:last',now);return last?Math.max(0,last+300000-now):0}
  function journal(kind,now=Date.now()){
    const {seen,step,returning}=read(kind,now)
    const events=Object.keys(SORA_OCCASIONS).filter(id=>{
      if(!['meteor','cranes','fireflies'].includes(id))return stamp('occasion-v1:'+id,now)>0
      const flag='seen-rare-v1:'+id
      if(memory.get(flag)===true)return true
      try{return storage?.get(flag,false)===true}catch{return false}
    })
    return {seen:[0,1,2].map(i=>!!(seen&(1<<i))),next:step,events,...(returning&&keepsakeTitle(kind,'return')?{reunion:true}:{})}
  }
  return {read,finish,special,mark,rest,journal}
}

// A single one-shot alarm at rest. During a visit paint one world into the visible
// cuts only; never redraw the cached landscape, never intercept pointer input.
function soraStories(storage,power){
  const book=storyBook(storage),media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let manualRate=1
  let view=null,alarm=null,unsubscribe=null,dead=false,playing=null,panels=[]
  // An edge belongs only to the focused landscape at receipt. React's cache
  // may still hold the old report until the next layout. Never replay it on
  // another print or after focus loss; no extra timers and no journal writes.
  let edge=null
  function clearWeather(){
    edge=null
    if(playing?.front){cancel();plan()}
  }
  function offerWeather(signals,stamp,wind){
    edge=null
    if(!ready()||playing||blocked()||view.manual||!view.weatherStories||!Number.isFinite(stamp)||
       !Number.isFinite(view.observed)||stamp<=view.observed)return
    const id=signals[view.kind]||(view.keepsakes&&signals.leafGust&&view.season==='autumn'&&!view.storm?'leaves':null)
    if(!id||(id!=='leaves'&&!weatherSceneInfo(view.kind,id)))return
    edge={id,stamp,wind,kind:view.kind,owner:view.owner,revision:view.revision,until:performance.now()+3500}
  }
  function cancel(keepEdge=false){
    if(!keepEdge)edge=null
    if(alarm!==null)window.clearTimeout(alarm)
    const report=playing?.onFrame
    alarm=null;playing=null
    for(const c of panels)c.remove()
    panels=[]
    report?.(null)
  }
  function ready(){return !!view&&!dead&&!document.hidden&&document.hasFocus()&&!media.matches&&!power?.still&&view.views.every(v=>v.t.sky.isConnected)}
  function blocked(){return !!document.querySelector('dialog[open],[aria-modal="true"],[role="menu"][data-state="open"]')}
  function later(fn,ms){
    const id=window.setTimeout(()=>{if(alarm!==id)return;alarm=null;fn()},ms)
    alarm=id
  }
  function plan(){
    if(!ready()||alarm!==null||playing||view.manual)return
    const at=Date.now(),gap=Math.max(book.read(view.kind,at).remaining,book.rest(at))
    later(()=>begin(false),Math.max(gap,35000+Math.random()*18000))
  }
  function sync(){
    if(dead)return
    const active=view&&!document.hidden&&!media.matches&&document.hasFocus()
    if(active&&!unsubscribe&&power)unsubscribe=power.subscribe(sync)
    if(!active&&unsubscribe){unsubscribe();unsubscribe=null}
    if(!ready())cancel();else plan()
  }
  // Use a single monotonic time for both sides of the cut. Only the standalone
  // preview has transport controls. Desktop ambient visits never seek or pause.
  function tick(){
    const t=playing
    if(!t)return
    const now=performance.now(),ms=t.hold?t.position:t.offset+Math.max(0,now-t.start)*t.rate
    if(!ready()||blocked()||(!t.hold&&now-t.last>1500)){cancel();plan();return}
    t.last=now
    const {kind,day,w,H,views,season}=view
    const cut=t.program?.at(ms)
    const local=cut?.ms??ms,index=cut?.step??t.step,tail=cut?.extra??t.extra
    const after=local>=10000
    if(after&&!t.finished){
      t.finished=true
      // Complete once at the chapter boundary, not at the optional ending.
      const at=Date.now()
      if(!t.manual&&!book.rest(at)&&!book.read(kind,at).remaining){
        if(t.event==='return')book.finish(kind,2,at,true)
        else if(t.event)book.mark(t.event,at)
        else book.finish(kind,t.step,at)
      }
    }
    if(ms>=t.end&&!t.hold){cancel();plan();return}
    t.position=ms
    const args={kind,day,w,H,season,step:index,event:t.event,extra:tail,storm:t.storm,wind:t.front?.wind??view.wind}
    try{
      for(const [i,v] of views.entries()){
        const layer=panels[i]
        if(after!==t.after||index!==t.step){
          if(after){
            delete layer.dataset.soraStory;delete layer.dataset.soraEpisode
            layer.dataset.soraMemento=kind
          }else{
            delete layer.dataset.soraMemento;layer.dataset.soraStory=kind
            layer.dataset.soraEpisode=t.event||String(index+1)
          }
        }
        const c=layer.getContext('2d'),sx=layer.width/v.w,sy=layer.height/v.h
        c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,layer.width,layer.height)
        c.setTransform(sx,0,0,sy,-v.x*sx,-v.y*sy)
        c.save();c.globalAlpha=1
        try{paintSequence(c,args,Math.min(local,9999+tail))}finally{c.restore()}
      }
      t.after=after;t.step=index
      t.onFrame?.({ms,end:t.end,hold:t.hold,after:after&&tail>0,step:index,
        local,start:cut?.start??0,program:t.program,rate:t.rate})
    }catch{cancel();plan();return}
    if(t.hold||t!==playing)return
    const settled=after&&kind==='forest'&&local>10000+.45*tail
    const pace=after?(power?.slow?(settled?680:200):(settled?320:100)):(power?.slow?175:82)
    const edge=after?(cut?.end??t.end):(cut?.start??0)+10000
    const delay=Math.max(50,pace/Math.max(1,t.rate))
    later(tick,Math.min(delay,Math.max(1,Math.ceil((edge-ms)/t.rate))))
  }
  function begin(manual,step,trial=null,skip=false,hold=false,program=null,front=null){
    if(!ready()||blocked()) {if(!manual)plan();return false}
    const at=Date.now(),last=book.read(view.kind,at)
    if(!manual&&(last.remaining||book.rest(at))){plan();return false}
    const event=manual?trial:book.special(view,at,Math.random())||
      (view.keepsakes&&last.returning&&keepsakeTitle(view.kind,'return')?'return':null)
    cancel()
    const now=performance.now(),index=step??last.step,position=skip?10000:0
    const extra=event||!view.mementos?0:codaTime(view.kind,index,view.storm)
    const rate=manual&&view.manual?manualRate:1
    playing={start:now,offset:position,rate,front,last:now,position,hold,manual,event,step:index,after:false,
      program,storm:view.storm,extra,end:program?.duration??(10000+extra),onFrame:manual&&view.manual?view.onFrame:null}
    const scale=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(680000/(view.w*view.height)))
    try{
      for(const v of view.views){
        const layer=document.createElement('canvas');panels.push(layer)
        layer.setAttribute('aria-hidden','true');layer.dataset.soraStory=view.kind
        layer.dataset.soraEpisode=event||String(playing.step+1)
        layer.width=Math.max(1,Math.round(v.w*scale));layer.height=Math.max(1,Math.round(v.h*scale))
        Object.assign(layer.style,{position:view.manual?'fixed':'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:view.manual?'0':'-1',opacity:v.t.art.empty?'.97':'.52'})
        if(front){
          layer.dataset.soraFront=view.kind
          if(!v.t.art.empty)layer.style.maskImage='linear-gradient(to right,#000,#0006 25%,#0006 75%,#000)'
        }
        v.t.sky.after(layer)
      }
      tick();return !!playing
    }catch{cancel();plan();return false}
  }
  function transport(ms,hold){
    const t=playing
    if(!view?.manual||!t?.manual||!Number.isFinite(ms))return false
    if(!ready()||blocked()){cancel();return false}
    // Freeze the last displayed frame, not the next scheduled one. A paused
    // frame may remain visible for minutes without accruing any clock debt.
    if(alarm!==null)window.clearTimeout(alarm)
    alarm=null
    t.hold=hold;t.position=Math.min(t.end,Math.max(0,ms))
    if(!hold&&t.position===t.end)t.position=0
    t.last=t.start=performance.now();t.offset=t.position;tick()
    return !!playing
  }
  function update(next){
    if(dead)return
    // Only a single, manual, standalone stage can be reframed in place. A
    // different tile/owner, pane rearrangement or a changed scene still cancels.
    const same=next&&view&&next.manual===view.manual&&next.kind===view.kind&&
      next.owner===view.owner&&next.revision===view.revision&&next.day===view.day&&
      next.season===view.season&&next.festivals===view.festivals&&next.rare===view.rare&&
      next.mementos===view.mementos&&next.views.length===view.views.length&&
      next.views.every((v,i)=>v.t.sky===view.views[i].t.sky&&v.t.art.empty===view.empty[i])
    const resized=same&&(next.H!==view.H||next.w!==view.w||next.height!==view.height||
      next.views.some((v,i)=>v.w!==view.views[i].w||v.h!==view.views[i].h||v.x!==view.views[i].x||v.y!==view.views[i].y))
    const reframe=resized&&next.manual&&next.views.length===1&&playing?.manual&&
      next.reframe===true&&view.reframe===true&&next.views[0].t===view.views[0].t&&
      [next.w,next.height,next.H,next.views[0].w,next.views[0].h].every(n=>Number.isFinite(n)&&n>0)
    // Day/night can change at the same instant as an eligible sunrise or sunset.
    if(!same||(resized&&!reframe))cancel(!playing)
    if(playing&&!playing.manual&&playing.event==='return'&&!next.keepsakes)cancel()
    if(playing?.event==='leaves'&&playing.front&&(!next.keepsakes||next.storm))cancel()
    if(playing?.front&&(!next?.weatherStories||next.observed!==playing.front.stamp))cancel()
    if(playing&&view.manual&&next.storm!==view.storm)cancel()
    if(playing?.after&&view.kind==='forest'&&next?.storm&&!view?.storm)cancel()
    view=next?{...next,empty:next.views.map(v=>v.t.art.empty)}:null
    sync()
    if(edge){
      const hit=edge
      if(!next||!next.weatherStories||(hit.id==='leaves'&&(!next.keepsakes||next.storm||next.season!=='autumn'))||next.manual||playing||next.kind!==hit.kind||
         next.owner!==hit.owner||next.revision!==hit.revision||!Number.isFinite(next.observed)||
         next.observed>hit.stamp||blocked()||performance.now()>hit.until)edge=null
      else if(next.observed===hit.stamp){
        edge=null
        if(ready())begin(true,0,hit.id,false,false,null,hit)
      }
    }
    if(playing&&reframe){
      const v=view.views[0],layer=panels[0]
      const scale=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(680000/(view.w*view.height)))
      if(alarm!==null)window.clearTimeout(alarm)
      alarm=null
      try{
        const w=Math.max(1,Math.round(v.w*scale)),h=Math.max(1,Math.round(v.h*scale))
        if(layer.width!==w)layer.width=w
        if(layer.height!==h)layer.height=h
        tick()
      }catch{cancel();plan()}
    }
  }
  const events=[[document,'visibilitychange'],[window,'focus'],[window,'blur'],[media,'change']]
  for(const [el,k]of events)el.addEventListener(k,sync)
  return {update,offerWeather,clearWeather,journal:kind=>book.journal(kind),
    // Neither the ambient scheduler nor the command palette is a transport.
    // Rates and play-all are private to the offline player's manual view.
    playAll(){
      return !!view?.manual&&begin(true,0,null,false,false,soraProgram(view.kind,view.storm,view.mementos))
    },
    jump(step){
      const t=playing
      if(!view?.manual||!t?.program||![0,1,2].includes(step))return false
      return transport(t.program.cuts[step].start,t.hold)
    },
    rate(value){
      if(!view?.manual||![.5,1,1.5,2].includes(value))return false
      manualRate=value
      const t=playing
      if(!t?.manual||t.rate===value)return true
      const at=t.hold?t.position:t.offset+Math.max(0,performance.now()-t.start)*t.rate
      if(!t.hold&&at>=t.end){cancel();return true}
      t.rate=value
      return transport(at,t.hold)
    },
    seek(ms,step,event=null){
      if(!view?.manual||!Number.isFinite(ms)||![0,1,2].includes(step)||
        (event!==null&&!Object.hasOwn(SORA_OCCASIONS,event)&&!weatherSceneInfo(view.kind,event)&&!keepsakeTitle(view.kind,event)))return false
      if(!playing&&!begin(true,step,event,false,true))return false
      return transport(ms,true)
    },
    toggle:()=>!!playing&&transport(playing.position,!playing.hold),
    previewCoda:step=>!!(view?.manual&&view.mementos&&[0,1,2].includes(step)&&begin(true,step,null,true)),
    preview:(step,event)=>begin(true,step,event),stop(){cancel();plan()},dispose(){
    dead=true;view=null;cancel();unsubscribe?.();unsubscribe=null
    for(const [el,k]of events)el.removeEventListener(k,sync)
  }}
}
