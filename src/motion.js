
// One shared renderer for all visible docked tiles. No click, key or input handlers.
function motion(canvas,geometry,hideBehind=()=>{}){
  const media=window.matchMedia('(prefers-reduced-motion: reduce)'),engine=createPrecip()
  let frame=null,elapsed=0,previous=null,env=null,active=false,dead=false,context=null,W=0,H=0,lastDpr=0,lastKind='none'
  let timer=null,due=null,power=null,unsubscribe=null,lostContext=false
  const clear=()=>context?.clearRect(0,0,W,H)
  function cancel(){
    if(frame!==null)window.cancelAnimationFrame(frame)
    if(timer!==null)window.clearTimeout(timer)
    frame=timer=due=null
  }
  function stop(){
    cancel();previous=null;active=false;engine.leave();clear();hideBehind()
    unsubscribe?.();unsubscribe=power=null
    window.removeEventListener('pointermove',move)
  }
  function request(){timer=null;frame=window.requestAnimationFrame(tick)}
  // Sleep between paints rather than waking on every display refresh. Keep the
  // last composite (including the reading masks and snowbanks) during idle.
  function pace(){
    if(power?.disposed)return stop()
    cancel();active=!power?.still
    if(!active){previous=null;return}
    if(previous===null||!power?.slow)request()
    else schedule(120)
  }
  function schedule(period){
    due=previous+period
    timer=window.setTimeout(request,Math.max(0,Math.ceil(due-performance.now())))
  }
  function tick(){
    frame=null;if(!active||dead)return
    const t=performance.now(),late=due===null?null:t-due
    const dt=previous===null?0:Math.min(.05,(t-previous)/1000);previous=t;elapsed+=dt
    try{
      const {width,height,ledges,blocked,reading=[],dustTiles}=geometry()
      if(!width||!height||blocked){clear();hideBehind();engine.leave();schedule(250);return}
      if(!context||width!==W||height!==H||lastDpr!==window.devicePixelRatio){W=width;H=height;lastDpr=window.devicePixelRatio;context=fitCanvas(canvas,W,H)}else clear()
      if(!context)return stop()
      const masks=reading.map(mask=>mask.occluded).filter(Boolean)
      const obscured=masks.length?(x,y,pad)=>{
        for(const r of masks)if(x-pad>r.left&&x+pad<r.right&&y-pad>r.top&&y+pad<r.bottom)return true
        return false
      }:null
      airVeil(context,W,H,elapsed,env.dust,env.strength,dustTiles,obscured)
      const under=()=>{for(const mask of reading)mask.under(context)}
      if(env.kind!=='none')engine.draw(context,W,H,dt,{...env,ledges,under,obscured})
      else under()
      for(const mask of reading)mask.eraseEditor(context)
    }catch{stop();return}
    schedule(power?.slow?120:40)
    if(late!==null)power?.sample(late)
  }
  function sync(){
    if(dead||!env||lostContext||document.hidden||media.matches||env.paused||env.power?.disposed||(!env.dust&&env.kind==='none'))return stop()
    const next=env.power??null
    if((!active&&!power)||power!==next){
      unsubscribe?.();power=next;unsubscribe=power?.subscribe(pace)
      window.addEventListener('pointermove',move,{passive:true})
      pace()
    }
  }
  function move(e){if(active&&e.pointerType!=='touch')engine.pointer(e.clientX,e.clientY)}
  function leave(){engine.leave()}
  function lost(e){e.preventDefault();lostContext=true;context=null;stop()}
  function restored(){lostContext=false;sync()}
  const bindings=[[window,'blur',leave],[document.documentElement,'pointerleave',leave],[document,'visibilitychange',sync],[media,'change',sync],[canvas,'contextlost',lost],[canvas,'contextrestored',restored]]
  for(const [node,event,fn] of bindings)node.addEventListener(event,fn,{passive:event!=='contextlost'})
  return {
    update(next){if(dead)return;env=next;if(lastKind!==env.kind){engine.reset();lastKind=env.kind;clear();hideBehind()}sync()},
    dispose(){if(dead)return;dead=true;stop();engine.reset();for(const [node,event,fn] of bindings)node.removeEventListener(event,fn)},
    stats:()=>({active,...engine.stats()})
  }
}
function effect(wx,dark,paused,strength=1){return {kind:wx?.kind??'none',wind:wx?.wind??0,intensity:wx?.intensity??.5,dust:wx?.dust>=2?wx.dust:0,dark,paused,strength}}
