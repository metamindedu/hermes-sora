// One environment and one landmark clock per window. Each chat is a clipped viewport.
const SPLIT_KEY='split-background-v1'
function splitOptions(value){
  const pin=value?.pin
  return {mode:value?.mode==='tile'?'tile':'wide',pin:Number.isInteger(pin)&&pin>=0&&pin<SCENES.length?pin:-1,
    readingFocus:value?.readingFocus===true&&Object.hasOwn(value,'readingFocus'),
    animate:value?.animate!==false,interact:value?.interact!==false,echo:value?.echo!==false,stories:value?.stories!==false,mementos:value?.mementos!==false,traces:value?.traces!==false,helpers:value?.helpers!==false,
    season:['spring','summer','autumn','winter','off'].includes(value?.season)?value.season:'auto',
    keepsakes:value?.keepsakes!==false,weatherStories:value?.weatherStories!==false,festivals:value?.festivals!==false,rare:value?.rare!==false}
}
function panoramaLayout(entries){
  const left=Math.min(...entries.map(e=>e.r.left)),top=Math.min(...entries.map(e=>e.r.top))
  const w=Math.max(...entries.map(e=>e.r.right))-left,h=Math.max(...entries.map(e=>e.r.bottom))-top
  return {w,h,left,top,views:entries.map(({t,r})=>({t,x:r.left-left,y:r.top-top,w:r.width,h:r.height}))}
}
function panoramaCrop(v,b){
  const x=Math.max(v.x,b.x),y=Math.max(v.y,b.y),w=Math.min(v.x+v.w,b.x+b.w)-x,h=Math.min(v.y+v.h,b.y+b.h)-y
  return w>0&&h>0?{x,y,w,h}:null
}
function taskSignal(tile,mode,claimed,paused){
  return !paused&&!claimed&&tile.busy===true&&(mode==='tile'||tile.focused===true)
}
function windowPrints(stories){
  const tiles=new Set()
  let shared=null,frame=null,disposed=false
  function reset(t){
    t.local?.dispose();t.local=null;t.mark?.dispose();t.mark=null
    t.echoPiece?.remove();t.echoPiece=null;t.echoCrop=null
    t.fragment?.remove();t.fragment=null;t.last=null;t.part=null;t.crop=null
  }
  function close(){
    shared?.live.dispose();shared=null
    for(const t of tiles)if(t.fragment||t.mark)reset(t)
  }
  function single(t){
    const a=t.art,w=t.bounds.clientWidth,height=t.bounds.clientHeight
    const sky=t.sky;sky.dataset.soraLayout='tile';sky.style.opacity='1'
    if(!t.local)t.local=livingPrint(sky)
    const key=[a.key,w,height,a.empty,a.empty?0:t.box.top].join('|')
    if(t.last!==key){
      t.part=null;t.horizon=paintSky(sky,w,height,{...a.options,landing:a.empty,room:t.box.top,live:p=>{t.part=p}})
      t.last=key;sky.dataset.ready='1'
    }
    const box={...t.box,bottom:t.landing?t.box.top+Math.min(195,height*.29):height}
    t.local.update({...a.env,animate:a.env.animate&&!t.quietReading,enabled:!!(t.horizon&&a.env.enabled&&t.focused&&!a.claimed&&w>=236&&height>=210),w,height,H:t.horizon,empty:a.empty,box},t.part)
  }
  function setup(){
    const source=document.createElement('canvas'),group={source,views:[],key:null,part:null}
    // Do not attach the master bitmap to the application or touch the shell background.
    function project(layer,box,echo=false){
      const field=echo?'echoPiece':'fragment',cache=echo?'echoCrop':'crop'
      for(const v of group.views){
        const t=v.t,cut=box&&(!echo||!t.art.claimed)&&panoramaCrop(v,box)
        if(!cut){if(t[field])t[field].style.display='none';continue}
        let dest=t[field]
        if(!dest){
          dest=t[field]=document.createElement('canvas');dest.setAttribute('aria-hidden','true');if(echo)dest.dataset.soraEchoSlice='';else dest.dataset.soraSlice=''
          Object.assign(dest.style,{position:'absolute',pointerEvents:'none',zIndex:'-1',userSelect:'none'})
          t.sky.after(dest)
        }
        const k=[v.x,v.y,v.w,v.h,cut.x,cut.y,cut.w,cut.h,t.art.empty,layer.width,layer.height].join('|')
        if(t[cache]!==k){
          Object.assign(dest.style,{left:(cut.x-v.x)*100/v.w+'%',top:(cut.y-v.y)*100/v.h+'%',width:cut.w*100/v.w+'%',height:cut.h*100/v.h+'%',opacity:'.86'})
          const width=Math.max(1,Math.round(cut.w*layer.width/box.w)),height=Math.max(1,Math.round(cut.h*layer.height/box.h))
          if(dest.width!==width)dest.width=width
          if(dest.height!==height)dest.height=height
          t[cache]=k
        }
        if(dest.style.display==='none')dest.style.display='block'
        const c=dest.getContext('2d');if(!c)continue
        c.globalCompositeOperation='copy'
        c.drawImage(layer,(cut.x-box.x)*layer.width/box.w,(cut.y-box.y)*layer.height/box.h,cut.w*layer.width/box.w,cut.h*layer.height/box.h,0,0,dest.width,dest.height)
      }
    }
    function owner(target){return group.views.find(v=>v.t.bounds.contains(target)&&!v.t.art.claimed)}
    group.live=livingPrint(source,false,{
      project,projectEcho:(layer,box)=>project(layer,box,true),
      clearEcho(){for(const {t} of group.views){t.echoPiece?.remove();t.echoPiece=null;t.echoCrop=null}},
      connected:()=>group.views.some(v=>v.t.sky?.isConnected),
      point(e){
        const v=owner(e.target);if(!v)return null
        const r=v.t.sky.getBoundingClientRect();if(!r.width||!r.height)return null
        const x=(e.clientX-r.left)*v.w/r.width,y=(e.clientY-r.top)*v.h/r.height
        // Chromium may round hit tests across a fractional splitter edge.
        if(x < -1||x>v.w+1||y < -1||y>v.h+1)return null
        return {x:v.x+x,y:v.y+y}
      },
      gap(e){
        // A drag can cross a divider but cannot begin on it or steal its native drag.
        const near=group.views.filter(({t})=>{
          const r=t.sky.getBoundingClientRect()
          return e.clientX>=r.left-16&&e.clientX<=r.right+16&&e.clientY>=r.top-16&&e.clientY<=r.bottom+16
        })
        return near.length>1
      },
      click(e){
        const v=owner(e.target);if(!v)return
        const r=v.t.sky.getBoundingClientRect(),t=v.t
        t.mark.receive({type:'click',button:0,x:(e.clientX-r.left)*t.bounds.clientWidth/r.width,y:(e.clientY-r.top)*t.bounds.clientHeight/r.height})
      },
      stop(){for(const v of group.views)v.t.mark?.stop()}
    })
    return group
  }
  function wide(entries,leader){
    const a=leader.art,{w,h,views}=panoramaLayout(entries)
    const g=shared??(shared=setup()),source=g.source
    const key=[a.key,w,h].join('|')
    let changed=g.views.length!==views.length||views.some((v,i)=>v.t!==g.views[i]?.t)
    g.views=views
    if(g.key!==key){
      g.part=null;g.H=paintSky(source,w,h,{...a.options,landing:true,live:p=>{g.part=p}})
      if(!g.H)throw Error('sky unavailable')
      g.key=key;changed=true
    }
    const enabled=!!(leader.focused&&a.env.enabled&&w>=236&&h>=210)
    for(const v of views){
      const t=v.t,sky=t.sky,empty=t.art.empty
      if(t.local)reset(t)
      const cropKey=[key,v.x,v.y,v.w,v.h,empty].join('|')
      if(t.last!==cropKey){
        const ctx=fitCanvas(sky,v.w,v.h,Math.ceil(source.width*source.height*v.w*v.h/(w*h)))
        if(!ctx)throw Error('crop unavailable')
        ctx.drawImage(source,v.x*source.width/w,v.y*source.height/h,v.w*source.width/w,v.h*source.height/h,0,0,v.w,v.h)
        sky.dataset.soraLayout='wide';sky.dataset.ready='1';t.last=cropKey;changed=true
      }
      if(!t.mark)t.mark=soraBrush(sky)
      const width=t.bounds.clientWidth,height=t.bounds.clientHeight
      const box={...t.box,bottom:t.landing?t.box.top+Math.min(195,height*.29):height}
      t.mark.update({...a.env,w:width,H:height,empty,box,enabled:enabled&&a.env.interact&&!t.art.claimed,
        project:(x,y)=>[(v.x+x*v.w/width)/w,(v.y+y*v.h/height)/h]})
    }
    // One landmark clock spans all visible crops, even when the leader is empty.
    const animate=a.env.animate&&!views.some(v=>v.t.quietReading)
    g.live.update({...a.env,animate,enabled,w,height:h,H:g.H,empty:true},g.part)
    if(changed)g.live.project()
    storyView(leader,views,w,h,g.H)
  }
  function storyView(t,views,w,height,H){
    const a=t?.art,e=a?.env
    if(!H||!t.focused||!e?.enabled||!e.animate||!e.stories||w<236||height<210||views.some(v=>v.t.quietReading||v.t.scrolledUp||v.t.art.claimed))return stories.update(null)
    const wx=a.options.weather
    stories.update({kind:e.kind,day:e.day,keepsakes:e.keepsakes,wind:wx?.wind,weatherStories:e.weatherStories,observed:e.observed,season:e.season,mementos:e.mementos,festivals:e.festivals,rare:e.rare,
      storm:!!wx&&wx.kind!=='none',clear:!wx||(wx.cloud<45&&wx.dust<3),revision:e.revision,owner:t,w,height,H,views})
  }
  function flush(){
    frame=null;if(disposed)return
    const entries=[]
    for(const t of tiles){
      if(!t.art||!t.sky?.isConnected)continue
      const r=t.sky.getBoundingClientRect()
      if(r.width>0&&r.height>0&&r.right>0&&r.bottom>0&&r.left<window.innerWidth&&r.top<window.innerHeight)entries.push({t,r})
      else reset(t)
    }
    const leader=entries.find(e=>e.t.focused)?.t??entries[0]?.t
    if(entries.length>1&&leader.art.mode==='wide'){
      try{wide(entries,leader);return}catch{close()}
    }
    close()
    for(const {t} of entries)try{single(t)}catch{reset(t);t.sky.width=1;t.horizon=0}
    if(!leader)return stories.update(null)
    const w=leader.bounds.clientWidth,h=leader.bounds.clientHeight
    storyView(leader,[{t:leader,x:0,y:0,w,h}],w,h,leader.horizon)
  }
  function stage(){if(!disposed&&!document.hidden&&frame===null)frame=window.requestAnimationFrame(flush)}
  function cancel(){if(frame!==null)window.cancelAnimationFrame(frame);frame=null}
  return {stage,mount(t){tiles.add(t);return ()=>{
    if(shared)shared.views=shared.views.filter(v=>v.t!==t)
    stories.update(null);tiles.delete(t);reset(t);t.art=null
    if(tiles.size)stage();else{cancel();close()}
  }},dispose(){disposed=true;stories.dispose();cancel();close();for(const t of tiles)reset(t);tiles.clear()}}
}