
// One shared renderer for all visible docked tiles. No click, key or input handlers.
function motion(canvas,geometry,hideBehind=()=>{}){
  const media=window.matchMedia('(prefers-reduced-motion: reduce)'),engine=createPrecip()
  let frame=null,elapsed=0,previous=null,env={},active=false,dead=false,context=null,W=0,H=0,lastDpr=0,lastKind='none'
  const clear=()=>context?.clearRect(0,0,W,H)
  function cancel(){if(frame!==null)window.cancelAnimationFrame(frame);frame=null;previous=null;active=false;engine.leave()}
  function stop(){cancel();clear();hideBehind()}
  function tick(t){
    frame=null;if(!active||dead)return
    if(previous===null||t-previous>=39){
      const dt=previous===null?0:Math.min(.05,(t-previous)/1000);previous=t;elapsed+=dt
      try{
        const {width,height,ledges,blocked,reading=[]}=geometry()
        if(!width||!height||blocked){clear();hideBehind();engine.leave()}
        else {
          if(!context||width!==W||height!==H||lastDpr!==window.devicePixelRatio){W=width;H=height;lastDpr=window.devicePixelRatio;context=fitCanvas(canvas,W,H)}else clear()
          if(!context)return stop()
          airVeil(context,W,H,elapsed,env.dust)
          const under=()=>{for(const mask of reading)mask.under(context)}
          if(env.kind!=='none')engine.draw(context,W,H,dt,{...env,ledges,under})
          else under()
          for(const mask of reading)mask.eraseEditor(context)
        }
      }catch{stop();return}
    }
    frame=window.requestAnimationFrame(tick)
  }
  function sync(){
    if(dead||document.hidden||media.matches||env.paused||(!env.dust&&env.kind==='none'))return stop()
    if(!active){active=true;frame=window.requestAnimationFrame(tick)}
  }
  function move(e){if(active&&e.pointerType!=='touch')engine.pointer(e.clientX,e.clientY)}
  function leave(){engine.leave()}
  function lost(e){e.preventDefault();context=null;cancel();hideBehind()}
  const bindings=[[window,'pointermove',move],[window,'blur',leave],[document.documentElement,'pointerleave',leave],[document,'visibilitychange',sync],[media,'change',sync],[canvas,'contextlost',lost],[canvas,'contextrestored',sync]]
  for(const [node,event,fn] of bindings)node.addEventListener(event,fn,{passive:event!=='contextlost'})
  return {
    update(next){if(dead)return;env=next;if(lastKind!==env.kind){engine.reset();lastKind=env.kind;clear()}sync()},
    dispose(){if(dead)return;dead=true;stop();engine.reset();for(const [node,event,fn] of bindings)node.removeEventListener(event,fn)},
    stats:()=>({active,...engine.stats()})
  }
}
function effect(wx,dark,paused,strength=1){return {kind:wx?.kind??'none',wind:wx?.wind??0,intensity:wx?.intensity??.5,dust:wx?.dust??0,dark,paused,strength}}