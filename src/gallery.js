
// QuickScene owns the dialog. This print has no live landmark layer or weather station.
function GalleryPreview(props){
  const h=React.createElement
  const {dark,paused,accent,ink,panel,muted,viewMode='normal',setViewMode}=props
  const expanded=viewMode!=='normal',quiet=viewMode==='quiet'
  const zoom=React.useRef(null),hideControls=React.useRef(null),showControls=React.useRef(null)
  const previous=React.useRef('normal'),scroll=React.useRef(0),deck=React.useRef(null)
  const [memory,setMemory]=React.useState('')
  const [seasonChoice,setSeasonChoice]=React.useState('현재')
  const [picked,setFrame]=React.useState('')
  const [demo,setDemo]=React.useState(null),[open,setOpen]=React.useState(false)
  // Freeze only this print. Neither a 30 s host tick nor new weather should
  // move the sky under a paused frame. On stop, latest props take over.
  const {now,wx}=demo?.snapshot??props
  const [holding,setHolding]=React.useState(false)
  const [act,setAct]=React.useState(0),[rate,setRate]=React.useState(1)
  const speeds=[.5,1,1.5,2]
  const timeline=React.useRef(null),range=React.useRef(null),stamp=React.useRef(null)
  const playButton=React.useRef(null),allButton=React.useRef(null),frameSelect=React.useRef(null)
  const [trial,setTrial]=React.useState(null)
  const variant=trial??props.variant
  const canvas=React.useRef(null),controls=React.useRef(null)
  const [time,setTime]=React.useState('현재'),[sky,setSky]=React.useState('현재')
  function toggleSize(){
    if(!expanded)scroll.current=canvas.current.closest('dialog').scrollTop
    setViewMode(expanded?'normal':'large')
  }
  // Never refocus on a clock tick or a resize. Restore the dialog's scroll
  // after React has put the settings, journal and scene cards back in place.
  React.useLayoutEffect(()=>{
    const from=previous.current
    previous.current=viewMode
    if(from===viewMode)return
    const dialog=canvas.current.closest('dialog')
    if(!dialog?.open)return
    const target=quiet?showControls:from==='quiet'?hideControls:zoom
    if(expanded)deck.current.scrollTop=0
    target.current?.focus({preventScroll:true})
    dialog.scrollTop=expanded?0:scroll.current
  },[viewMode])
  const [media]=React.useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)'))
  const [reduced,setReduced]=React.useState(media.matches)
  const playing=typeof time==='number',still=paused||reduced
  const [kind,name,tone]=SCENES[variant],palette=PACK[tone][dark?'darkColors':'colors']
  const frame=picked==='return'&&!keepsakeTitle(kind,picked)?'':picked.startsWith('weather')&&!weatherSceneInfo(kind,picked)?'weather':picked
  // One read-only projection per landscape, not one storage read per day tick.
  const book=React.useMemo(()=>{
    let entry
    try{entry=props.journal?.(kind)}catch{} // A missing book never locks a preview.
    return {next:[0,1,2].includes(entry?.next)?entry.next:0,
      reunion:entry?.reunion===true,
      seen:[0,1,2].map(i=>entry?.seen?.[i]===true),
      events:Object.keys(SORA_OCCASIONS).filter(id=>Array.isArray(entry?.events)&&entry.events.includes(id))}
  },[props.journal,kind,props.now,open])
  // Only '현재' uses the station's solar events (including polar day/night).
  // The illustrative day always has a dawn and a sunset, even without a station.
  const setting=!demo?.cuts&&weatherSceneInfo(kind,frame)
  const minutes=time==='현재'&&setting?setting[2]:playing?time:({새벽:365,낮:720,노을:1075,밤:1380})[time]
  const date=new Date(now)
  const clock=time==='현재'&&!setting?sunPath(now,wx):sunPath(date.setHours(0,minutes,0,0),null)
  const weather=sky==='현재'?setting?{kind:frame==='weather-snow'?'snow':'none',cloud:18,dust:0,intensity:.72}:wx:{
    kind:sky==='비'?'rain':sky==='눈'?'snow':'none',dust:sky==='황사'?5:0,
    cloud:({맑음:0,흐림:100,비:93,눈:72,황사:24})[sky],intensity:.88
  }

  React.useLayoutEffect(()=>{
    const el=canvas.current,dialog=el.closest('dialog')
    let run=null,closed=false
    function cancelTimer(){
      if(run?.timer!=null)window.clearTimeout(run.timer)
      run=null
    }
    function stop(){
      if(!run)return
      if(run.demo){
        const trigger=run.demo.cuts?allButton:playButton
        if(!unavailable()&&timeline.current?.contains(document.activeElement))trigger.current?.focus({preventScroll:true})
        setDemo(null);setHolding(false)
      }else setTime('현재')
      cancelTimer();view.animate=null
    }
    function unavailable(){return closed||!dialog?.open||document.hidden||!document.hasFocus()||media.matches||view.paused}
    function draw(ms){
      view.position=ms
      const demo=run?.demo
      if(!demo)return
      const cut=demo.at(ms)
      // Keep the still selection and the cached print independent of the reel.
      if(demo.cuts&&cut.step!==view.act){view.act=cut.step;setAct(cut.step)}
      try{view.animate?.(ms,cut)}catch{stop()}
    }
    // The demo owns the print. Replace just the clock on every seek or pause,
    // so even a queued tick from before a resume cannot touch the new clock.
    function clockFrom(demo,offset=0,hold=false){
      cancelTimer()
      const active=run={demo,timer:null}
      if(hold)return
      const start=performance.now(),speed=demo?view.rate:1,duration=demo?.duration??60000
      const interval=demo?100/Math.max(1,speed):250
      active.elapsed=()=>offset+(performance.now()-start)*speed
      function schedule(ms){
        const edge=demo?.cuts?demo.at(ms).end:duration
        active.timer=window.setTimeout(tick,Math.min(interval,Math.ceil((edge-ms)/speed)))
      }
      function tick(){
        if(run!==active)return
        const elapsed=active.elapsed()
        if(unavailable()||elapsed>=duration)return stop()
        // Late frames skip ahead, even across several cuts.
        if(demo)draw(elapsed)
        else setTime(330+Math.floor(1440*elapsed/duration))
        if(run===active)schedule(elapsed)
      }
      schedule(offset)
    }
    function play(demo=null){
      if(run?.demo===demo)return stop()
      if(unavailable())return
      stop()
      if(demo){
        view.position=0;view.act=0;setAct(0)
        if(!demo.cuts)setFrame(demo.frame)
        setDemo(demo)
      }
      else setTime(330)
      clockFrom(demo)
    }
    function seek(demo,ms,hold=true){
      if(!demo||run?.demo!==demo||!Number.isFinite(ms))return
      ms=Math.max(0,Math.min(demo.duration,ms))
      if(unavailable()||(!hold&&ms===demo.duration))return stop()
      if((run.timer===null)!==hold)setHolding(hold)
      clockFrom(demo,ms,hold)
      if(ms!==view.position)draw(ms)
    }
    function changeRate(demo,speed){
      if(!demo||run?.demo!==demo||!speeds.includes(speed)||speed===view.rate)return
      // Account for the fraction since the last paint at the OLD rate.
      const hold=run.timer===null,ms=hold?view.position:run.elapsed()
      view.rate=speed;setRate(speed)
      seek(demo,ms,hold)
    }
    function visibility(){if(document.hidden)stop()}
    function motionChanged(){if(media.matches)stop();setReduced(media.matches)}
    const view=controls.current={play,stop,seek,draw,changeRate,rate,paint:null,animate:null,paused,owns:demo=>run?.demo===demo,
      pause:demo=>seek(demo,view.position),resume:demo=>seek(demo,view.position,false),
      jump:(demo,ms)=>seek(demo,ms,run?.timer===null),
      skip:demo=>seek(demo,demo.at(view.position).start+10000,run?.timer===null)}
    const resize=new ResizeObserver(()=>view.paint?.())
    resize.observe(el)
    // A queued close from a StrictMode cleanup can arrive after showModal reopens it.
    function onClose(){if(!dialog.open)dispose()}
    const listeners=[[window,'blur',stop],[document,'visibilitychange',visibility],[media,'change',motionChanged],[dialog,'close',onClose]]
    for(const [target,event,fn] of listeners)target.addEventListener(event,fn)
    function dispose(){
      if(closed)return
      closed=true;cancelTimer();resize.disconnect();view.paint=null;view.animate=null;controls.current=null
      for(const [target,event,fn] of listeners)target.removeEventListener(event,fn)
    }
    return dispose
  },[media])
  React.useLayoutEffect(()=>{
    const view=controls.current
    if(view){view.paused=paused;view.stop()}
  },[paused,variant,props.variant,props.mementos,props.seasonMode,dark])

  React.useLayoutEffect(()=>{
    const view=controls.current,el=canvas.current
    if(!view)return
    function paint(){
      if(demo&&!view.owns(demo))return // A settings change already stopped this print.
      const w=el.clientWidth,height=el.clientHeight
      view.animate=null
      if(!w||!height)return view.stop() // showModal runs in the parent's layout effect
      const season=soraSeason(seasonChoice==='현재'?props.seasonMode:Object.keys(SORA_SEASONS).find(k=>SORA_SEASONS[k]===seasonChoice),now)
      const trial=trialMark(memory,season),mark=trial.mark
      const blend=trial.blend??(seasonChoice==='현재'&&props.keepsakes!==false?seasonBlend(props.seasonMode,now):null)
      const H=paintSky(el,w,height,{clock,weather,season,mark,blend,variant,dark,base:palette.background,landing:true})
      if(!H)return view.stop()
      const ctx=el.getContext('2d'),args={kind,w,H,day:clock.day,season,storm:demo?.wet??wet}
      function art(cut){
        ctx.save()
        try{
          if(cut)return paintSequence(ctx,{...args,step:cut.step,event:cut.event??null,extra:cut.extra},cut.ms)
          if(keepsakeTitle(kind,frame))paintKeepsakeVisit(ctx,{...args,event:frame},.45)
          else if(weatherSceneInfo(kind,frame))paintWeatherStory(ctx,{...args,event:frame},.45)
          else if(Object.hasOwn(SORA_OCCASIONS,frame))paintSpecial(ctx,{...args,event:frame},.52)
          else storyArt(ctx,{...args,step:Number(frame)},.44)
        }finally{ctx.restore()}
      }
      if(!demo&&frame)art()
      if(['rain','snow','mixed'].includes(weather?.kind))precipitation(ctx,w,H)
      if(!demo)return
      // Copy the print (including static precipitation) once, at backing resolution.
      // Only the miniature moves. The detached bitmap lives exactly as long as this run.
      const print=document.createElement('canvas')
      print.width=el.width;print.height=el.height
      const base=print.getContext('2d')
      if(!base)return view.stop()
      base.drawImage(el,0,0)
      view.animate=(ms,cut)=>{
        ctx.drawImage(print,0,0,w,height);art(cut)
        // Uncontrolled range: update alongside the canvas, not via a React tick.
        const position=Math.floor(ms/50)*50,part=cut.extra>0&&cut.ms>=10000?'여운':'본편'
        const text=(demo.cuts?(cut.step+1)+'막 · ':'')+part+' · '+(position/1000).toFixed(2)+'초 / '+(demo.duration/1000).toFixed(2)+'초'
        if(range.current){range.current.value=String(position);range.current.setAttribute('aria-valuetext',text)}
        if(stamp.current)stamp.current.textContent=text
      }
      view.draw(view.position)
    }
    function precipitation(c,w,H){
      // Static, repeatable marks on the same bitmap, not the window particle engine.
      const density=weather.intensity??.7
      c.save();c.lineCap='round'
      c.fillStyle='#fcfdff';c.strokeStyle='#e1f4ff'
      const count=Math.min(150,Math.ceil(w*H*(.0006+.001*density)))
      for(let i=0;i<count;i++){
        const x=w*((.27+i*.75487767)%1),y=H*((.63+i*.56984029)%1),s=(i*37%23)/23
        c.beginPath()
        if(weather.kind==='snow'||(weather.kind==='mixed'&&i%2)){
          c.globalAlpha=.55+.45*s;c.arc(x,y,.7+s*1.45,0,Math.PI*2);c.fill()
        }else{
          const length=5+s*9,dx=length*((weather.wind??-16)/65)
          c.globalAlpha=.4+.36*s;c.lineWidth=.65+s*.7
          c.moveTo(x,y);c.lineTo(x+dx,y+length);c.stroke()
        }
      }
      c.restore()
    }
    view.paint=paint;paint()
  },[variant,dark,now,wx,time,sky,seasonChoice,props.seasonMode,props.keepsakes,memory,frame,demo])

  const group={display:'flex',alignItems:'center',flexWrap:'wrap',gap:6,minWidth:0}
  const border='1px solid color-mix(in srgb,'+accent+' 30%,'+panel+')'
  const tint='color-mix(in srgb,'+accent+' 10%,'+panel+')'
  const control={...group,fontFamily:'inherit',fontSize:12,lineHeight:1.5,fontWeight:650,border,borderRadius:8,padding:expanded?'5px 6px':'5px 9px',minHeight:30,
    background:panel,color:ink,cursor:'pointer',boxSizing:'border-box',whiteSpace:'normal'}
  const selectStyle={fontFamily:'inherit',fontWeight:650,fontSize:12,minWidth:0,maxWidth:'100%',padding:'4px 6px',border,borderRadius:7,background:panel,color:ink,cursor:'pointer'}
  const chapter=i=>(i+1)+'막 · '+storyTitle(kind,i)
  const title=id=>keepsakeTitle(kind,id)??weatherSceneInfo(kind,id)?.[0]??SORA_OCCASIONS[id]??chapter(Number(id))
  const choice=frame||(book.reunion&&props.keepsakes!==false?'return':String(book.next))
  const wet=['rain','snow','mixed'].includes((sky==='현재'?props.wx:weather)?.kind)
  const extra=props.mementos===false?0:codaTime(kind,Number(choice),wet)
  const durationText=(extra?'이야기와 여운 · 약 '+Math.round(10+extra/1000)+'초':'10초 시연')+' · 기록하지 않음'
  const currentTitle=demo?.cuts?chapter(act):frame?title(frame):''
  const playbackStatus=(holding?'일시정지 · ':'시연 중 · ')+currentTitle
  function launcher(all){
    const active=!!demo&&!!demo.cuts===all
    const label=active?'장면 정지':all?'3막 연속 재생':'장면 재생'
    const hint=still?'움직임 정지 또는 동작 줄이기 중에는 한 컷만 볼 수 있어요.':active?'한 컷으로 돌아가기':
      all?'1막부터 3막까지 한 번 재생 · 기록하지 않음':durationText
    function replay(){
      const view=controls.current
      if(still||!view||(demo&&!view.owns(demo)))return
      if(active)return view.stop()
      const snapshot={now:props.now,wx:props.wx}
      if(all)return view.play({...soraProgram(kind,wet,props.mementos!==false),wet,snapshot})
      const special=Object.hasOwn(SORA_OCCASIONS,choice)||!!keepsakeTitle(kind,choice)||!!weatherSceneInfo(kind,choice)
      view.play({frame:choice,wet,snapshot,duration:10000+extra,extra,
        at:ms=>({ms,start:0,step:special?0:Number(choice),event:special?choice:null,extra})})
    }
    return h('button',{type:'button',ref:all?allButton:playButton,disabled:still,onClick:replay,
      'aria-label':label,title:hint,style:{...control,background:active||!all?tint:panel,
        cursor:still?'not-allowed':'pointer',opacity:still?.6:1}},label)
  }
  function transport(){
    const hint='방향키로 0.05초씩 이동합니다. 위치를 바꾸면 일시정지합니다.'
    const tail=demo.cuts?demo.cuts[act].extra:demo.extra
    return h('div',{ref:timeline,role:'group','aria-label':'장면 재생 조절',
      style:expanded?{...group,justifyContent:'center',width:'100%'}:{...group,gap:8,padding:'7px 10px',border,borderRadius:10,background:tint}},
      demo.cuts&&h('div',{role:'group','aria-label':'막 이동',style:{...group,flexBasis:expanded?'auto':'100%'}},
        demo.cuts.map(({step,start})=>{
          const selected=act===step,label=(step+1)+'막으로'
          return h('button',{key:step,type:'button','aria-label':label,'aria-current':selected?'step':undefined,
            title:chapter(step),'aria-description':storyTitle(kind,step),onClick:()=>controls.current?.jump(demo,start),
            style:{...control,color:selected?accent:ink,border:selected?'1px solid '+accent:border,
              fontWeight:selected?750:550,textDecoration:selected?'underline':'none'}},label)
        }),!expanded&&h('strong',{role:'status'},playbackStatus)),
      h('label',{style:{flex:'1 1 210px',minWidth:0}},
        h('span',{style:{...group,justifyContent:expanded?'center':'space-between'}},!expanded&&h('strong',null,'장면 위치'),
          h('span',{ref:stamp,'aria-hidden':true,style:{fontVariantNumeric:'tabular-nums'}})),
        h('input',{ref:range,type:'range',min:0,max:demo.duration,step:50,defaultValue:0,
          'aria-label':'장면 위치','aria-description':hint,title:hint,
          onPointerDown:e=>{if(e.button===0)controls.current?.pause(demo)},
          onChange:e=>controls.current?.seek(demo,e.currentTarget.valueAsNumber),
          style:{display:'block',width:'100%',minWidth:0,margin:0,height:24,accentColor:accent,cursor:'pointer'}})),
      h('div',{style:{...group,justifyContent:expanded?'center':undefined}},
        h('button',{type:'button',style:{...control,width:'7.5em',justifyContent:'center'},
          onClick:()=>holding?controls.current?.resume(demo):controls.current?.pause(demo)},holding?'이어서 재생':'일시정지'),
        tail>0&&h('button',{type:'button',style:control,title:'현재 막의 여운이 시작되는 곳으로 이동',
          onClick:()=>controls.current?.skip(demo)},'여운으로'),
        h('label',{style:group},'재생 속도',
          h('select',{'aria-label':'재생 속도',value:String(rate),style:selectStyle,
            onChange:e=>controls.current?.changeRate(demo,Number(e.currentTarget.value))},
            speeds.map(speed=>h('option',{key:speed,value:String(speed)},speed+'배'))))),
      !expanded&&h('span',{style:{color:muted}},hint))
  }
  const next=book.reunion&&props.keepsakes!==false?'다음 방문 · '+keepsakeTitle(kind,'return'):'다음 막 · '+chapter(book.next)
  const counts='이 풍경 '+book.seen.filter(Boolean).length+'/3 · 공통 '+book.events.length+'/8'
  function choose(set,value){controls.current?.stop();set(value)}
  function pick(id){
    choose(setFrame,id)
    // On a small screen the picked entry may be a full page below the print.
    const target=still?frameSelect:playButton
    target.current?.focus({preventScroll:true})
    canvas.current?.scrollIntoView?.({block:'center',inline:'nearest'})
  }
  function pages(){
    const rare=['meteor','cranes','fireflies']
    function list(label,ids,seen){
      return h('div',{role:'group','aria-label':label,style:{display:'grid',alignContent:'start',gap:6,minWidth:0}},
        h('strong',{style:{paddingInline:4}},label),
        ids.map((id,i)=>{
          const done=seen(i,id),selected=frame===id
          return h('button',{key:id,type:'button','aria-pressed':selected,onClick:()=>pick(id),
            'aria-label':title(id),'aria-description':(done?'자동 상영 완주':'미기록')+' · 한 컷 보기',
            style:{...control,flexWrap:'nowrap',padding:'4px 6px',justifyContent:'space-between',textAlign:'left',
              fontWeight:selected?700:500,background:selected?tint:panel}},
            h('span',null,title(id)),h('span',{style:{flex:'none',color:done?ink:muted,fontWeight:done?700:500}},done?'✓ 완주':'미기록'))
        }))
    }
    const completed=(_,id)=>book.events.includes(id)
    return h('div',{'data-sora-journal':'',style:{display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:8,padding:'9px 10px',border,borderRadius:10,background:tint}},
      h('div',{style:{...group,justifyContent:'space-between'}},h('strong',null,next),h('span',null,'제목을 누르면 한 컷을 볼 수 있어요.')),
      h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,181px),1fr))',gap:12}},
        list(name+' 이야기',['0','1','2'],i=>book.seen[i]),
        list('기념일',Object.keys(SORA_OCCASIONS).filter(id=>!rare.includes(id)),completed),
        list('희귀 장면',rare,completed)),
      h('span',null,'자동으로 끝까지 재생된 장면만 기록 · 시연은 기록하지 않음'))
  }
  function row(label,values,current,choose){
    function button(value){
      const play=value==='하루 재생',selected=play?playing:value===current,disabled=play&&still
      const title=play?(disabled?'움직임 정지 또는 동작 줄이기 중에는 시간대를 직접 선택하세요.':playing?'중지하고 현재 시각으로 돌아가기':'60초 동안 하루를 재생한 뒤 현재 시각으로 돌아갑니다.'):undefined
      return h('button',{key:value,type:'button',disabled,title,'aria-pressed':selected,
        'aria-label':play&&playing?'하루 재생 중지':value,onClick:()=>{if(!disabled)choose(value)},
        style:{fontFamily:'inherit',fontSize:12,lineHeight:1.25,fontWeight:selected?700:550,whiteSpace:'nowrap',
          minHeight:27,padding:'4px 2px',borderRadius:8,border:'1px solid color-mix(in srgb,'+accent+' 25%,'+panel+')',
          color:selected?accent:ink,background:selected?'color-mix(in srgb,'+accent+' 13%,'+panel+')':panel,
          cursor:disabled?'not-allowed':'pointer',opacity:disabled?.55:1}},play&&playing?'중지':value)
    }
    // Wrap in groups of three instead of leaving a single chip on a new line.
    return h('div',{role:'group','aria-label':label,style:{display:'flex',alignItems:'baseline',gap:9}},
      h('strong',{style:{flex:'none'}},label),h('div',{style:{...group,flex:1}},[0,3].map(i=>
        h('div',{key:i,style:{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:6,flex:'1 1 182px'}},values.slice(i,i+3).map(button)))))
  }
  const zoomLabel=expanded?'작게 보기':'크게 보기',dayLabel=playing?'하루 재생 중지':'하루 재생'
  const description=sky==='현재'?(setting?'날씨 이야기 시연':wx?.text||'시각 기준'):sky
  return h('section',{'data-sora-preview':kind,'aria-label':'풍경 미리보기',style:{display:'grid',gridTemplateColumns:'minmax(0,1fr)',
    ...(expanded?{position:'relative',height:'100%',boxSizing:'border-box',gridTemplateRows:'minmax(0,1fr) auto',padding:quiet?0:6}:
      {gap:7,padding:'12px 16px 0'}),color:ink,fontSize:12,lineHeight:1.5,wordBreak:'keep-all',overflowWrap:'anywhere',whiteSpace:'normal'}},
    h('style',null,'[data-sora-preview] :is(button,select,input){scroll-margin-top:100px} [data-sora-preview] [data-sora-deck] :is(button,select,input){scroll-margin:5px} [data-sora-preview] select:focus-visible,[data-sora-preview] :is(input,button):focus-visible{outline:2px solid var(--sora-tone,currentColor);outline-offset:2px}'),
    !expanded&&h('div',{style:{...group,justifyContent:'space-between'}},h('label',{style:{...group,fontWeight:650,fontSize:13}},'미리보기',
        h('select',{'aria-label':'미리 볼 풍경',value:variant,onChange:e=>choose(setTrial,Number(e.currentTarget.value)),style:selectStyle},
          SCENES.map(([id,title],i)=>h('option',{key:id,value:i},title)))),
      h('label',{style:{...group,fontWeight:650}},'장면 한 컷',
        h('select',{ref:frameSelect,'aria-label':'장면 한 컷',value:frame,onChange:e=>choose(setFrame,e.currentTarget.value),style:selectStyle},
          h('option',{value:''},'풍경만'),[0,1,2].map(i=>h('option',{key:i,value:String(i)},chapter(i))),
          Object.entries(SORA_OCCASIONS).map(([k,v])=>h('option',{key:k,value:k},v)),
          h('optgroup',{label:'풍경의 기억'},keepsakeChoices(kind).map(id=>h('option',{key:id,value:id},title(id)))),
          h('optgroup',{label:'날씨 이야기'},weatherChoices(kind).map(id=>h('option',{key:id,value:id},title(id))))))),
    !expanded&&h('span',{style:{color:muted}},'임시 보기 · 아래 카드를 누르면 풍경만 적용됩니다.'),
    !expanded&&h('div',{role:'group','aria-label':'풍경의 기억',style:{...group,background:tint,borderRadius:10,padding:'5px 8px'}},
      h('label',{style:{...group,fontWeight:650}},'풍경의 기억',
        h('select',{'aria-label':'흔적 시연',style:selectStyle,value:memory,onChange:e=>choose(setMemory,e.currentTarget.value)},
          h('option',{value:''},'흔적 없음'),Object.entries(SORA_MARKS).map(([k,v])=>h('option',{key:k,value:k},v)))),
      keepsakeChoices(kind).map(id=>h('button',{key:id,type:'button','aria-label':title(id),onClick:()=>pick(id),
        'aria-pressed':frame===id&&!demo?.cuts,style:{...control,background:frame===id&&!demo?.cuts?tint:panel}},title(id)))),
    !expanded&&h('div',{role:'group','aria-label':'날씨 이야기',style:{...group,background:tint,borderRadius:10,padding:'5px 8px'}},
      h('strong',{style:{color:ink}},'날씨 이야기'),weatherChoices(kind).map(id=>{
        const [caption,when]=weatherSceneInfo(kind,id)
        return h('button',{key:id,type:'button','aria-label':caption,'aria-description':when+' · 장면 한 컷',
          'aria-pressed':frame===id&&!demo?.cuts,title:when,onClick:()=>pick(id),
          style:{...control,background:frame===id&&!demo?.cuts?tint:panel}},caption)
      }),!demo?.cuts&&weatherSceneInfo(kind,frame)&&h('span',{style:{color:muted}},weatherSceneInfo(kind,frame)[1]+' · 연출 시연')),
    h('div',{style:{position:'relative',pointerEvents:'none',minWidth:0,minHeight:0}},
      h('canvas',{ref:canvas,role:'img','aria-label':name+' · '+clock.phase+' · '+description+(currentTitle?' · '+currentTitle:''),
        style:{display:'block',width:'100%',borderRadius:11,pointerEvents:'none',
          ...(expanded?{position:'absolute',inset:0,height:'100%'}:{height:'auto',aspectRatio:'4',minHeight:125,maxHeight:155})}}),
      playing&&!expanded&&h('span',{'aria-hidden':true,style:{position:'absolute',left:7,bottom:7,padding:'1px 6px',borderRadius:6,background:panel,color:ink,fontVariantNumeric:'tabular-nums'}},date.toTimeString().slice(0,5))),
    // Keep the uncontrolled range and timestamp mounted under the hidden deck.
    // The existing ResizeObserver repaints the same canvas at its new dimensions.
    h('div',{ref:deck,'data-sora-deck':expanded?'':undefined,style:expanded?
      {display:quiet?'none':'grid',gridTemplateColumns:'minmax(0,1fr)',gap:6,padding:'6px 4px 4px',maxHeight:'46dvh',
        boxSizing:'border-box',overflow:'auto',overscrollBehavior:'contain'}:{display:'contents'}},
      h('div',{style:{...group,justifyContent:expanded?'center':'space-between'}},
        h('div',{style:group},
          h('button',{ref:zoom,type:'button','aria-label':zoomLabel,style:control,onClick:toggleSize},zoomLabel),
          expanded&&h('button',{ref:hideControls,type:'button','aria-label':'조작부 숨기기',style:control,
            onClick:()=>setViewMode('quiet')},'조작부 숨기기')),
        h('div',{style:{...group,justifyContent:expanded?'center':undefined}},
          launcher(false),launcher(true),
          expanded&&h('button',{type:'button','aria-label':dayLabel,disabled:still,onClick:()=>{if(!still)controls.current?.play()},
            style:{...control,background:playing?tint:panel,cursor:still?'not-allowed':'pointer',opacity:still?.6:1}},dayLabel),
          !expanded&&!demo?.cuts&&h('span',{role:'status',style:{color:muted}},still?'한 컷만 보기':demo?playbackStatus:frame?durationText:next)),
        !expanded&&h('button',{type:'button','aria-label':'풍경 수첩','aria-description':counts,'aria-expanded':open,onClick:()=>setOpen(!open),
          style:{...control,background:open?tint:panel}},
          h('span',{style:group},h('svg',{'aria-hidden':true,width:11,height:15,viewBox:'0 0 11 15',fill:accent},
            h('path',{d:'M1 0H10V14L5.5 10.5 1 14Z'})),'풍경 수첩'),
          h('span',{style:{color:ink,fontWeight:500,fontVariantNumeric:'tabular-nums'}},counts),h('span',{'aria-hidden':true},open?'▴':'▾'))),
      demo&&!still&&transport()),
    quiet&&h('button',{ref:showControls,type:'button','aria-label':'조작부 보이기',onClick:()=>setViewMode('large'),
      style:{...control,position:'absolute',right:10,bottom:10,padding:'4px 8px'}},'조작부 보이기'),
    !expanded&&open&&pages(),
    !expanded&&row('시간',['현재','새벽','낮','노을','밤','하루 재생'],time,value=>value==='하루 재생'?controls.current?.play():choose(setTime,value)),
    !expanded&&row('날씨',['현재','맑음','흐림','비','눈','황사'],sky,value=>choose(setSky,value)),
    !expanded&&row('계절',['현재','봄','여름','가을','겨울','끄기'],seasonChoice,value=>choose(setSeasonChoice,value)))
}
