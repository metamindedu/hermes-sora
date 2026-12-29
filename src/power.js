// One clock per Sora window. No input observation until a renderer needs it.
function soraPower(){
  const listeners=new Set(),capture={capture:true,passive:true}
  let last=0,blurred=null,alarm=null,level=0,pressure=false,score=0,disposed=false
  function notify(){for(const fn of listeners)fn()}
  function cancel(){if(alarm!==null)window.clearTimeout(alarm);alarm=null}
  function check(){
    cancel()
    if(disposed||!listeners.size)return
    const now=performance.now(),freeze=Math.min(last+180000,blurred===null?Infinity:blurred+15000)
    const next=now>=freeze?2:now>=last+60000?1:0
    const deadline=next===0?Math.min(freeze,last+60000):freeze
    if(next!==2)alarm=window.setTimeout(check,Math.ceil(deadline-now))
    if(next===level)return
    level=next
    if(level===2){score=0;pressure=false}
    notify()
  }
  // Record only time. While active, recheck the deadline on the existing alarm
  // instead of cancelling and allocating a new timer on every mouse sample.
  function activity(){
    if(blurred!==null||document.hidden)return
    last=performance.now()
    if(level)check()
  }
  function move(e){if(e.movementX||e.movementY||e.buttons)activity()}
  function blur(){if(blurred===null){blurred=performance.now();check()}}
  function focus(){blurred=null;last=performance.now();check()}
  function bind(on){
    const method=on?'addEventListener':'removeEventListener'
    for(const name of ['pointerdown','wheel','keydown','input'])window[method](name,activity,capture)
    window[method]('pointermove',move,capture)
    // Do not capture focus changes between controls within the same window.
    window[method]('blur',blur);window[method]('focus',focus)
  }
  function subscribe(fn){
    if(disposed)return ()=>{}
    listeners.add(fn)
    if(listeners.size===1){
      last=performance.now();blurred=document.hasFocus()?null:last
      level=score=0;pressure=false;bind(true);check()
    }
    return ()=>{if(listeners.delete(fn)&&!listeners.size){cancel();bind(false)}}
  }
  // Measure excess over the requested interval, not the intentional slowdown.
  // Six late frames to back off, 24 timely frames to climb back out.
  function sample(late){
    if(disposed||!listeners.size||level||blurred!==null)return
    score=Math.max(0,Math.min(24,score+(late>32?4:late<20?-1:0)))
    if(pressure?score===0:score===24){pressure=!pressure;notify()}
  }
  function dispose(){
    if(disposed)return
    disposed=true;cancel()
    if(listeners.size){bind(false);notify();listeners.clear()}
  }
  return {subscribe,sample,dispose,get slow(){return pressure||level===1},get still(){return disposed||level===2},get disposed(){return disposed}}
}
