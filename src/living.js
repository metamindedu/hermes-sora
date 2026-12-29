// One small, non-interactive bitmap above the print. All geometry is local to this tile.
const classicTips=[
  '돛단배를 잡아 호수 위로 옮겨 보세요.', '오두막을 클릭하면 창문 불이 꺼지고 켜집니다.',
  '왼쪽 꽃가지를 클릭하면 꽃잎이 한꺼번에 날립니다.', '남산 타워를 클릭해 조명을 켜고 끄세요.',
  '광안대교를 클릭해 불빛의 진행 방향을 바꾸세요.', '왼쪽 엠파이어스테이트 빌딩을 클릭해 창문 불을 바꿔 보세요.',
  '왼쪽 주황 지붕 집을 클릭해 창문 불을 켜고 끄세요.', '풍차 날개를 잡고 원하는 방향으로 돌려 보세요.',
  '등대를 클릭해 회전하는 불빛을 켜고 끄세요.', '연못의 분홍 연꽃을 드래그해 물 위로 옮겨 보세요.',
  '에펠탑을 클릭해 반짝임을 켜고 끄세요.', '산꼭대기를 드래그해 눈을 쓸어 보세요. 잠시 후 다시 쌓입니다.'
]
// One active landmark per print. Short material responses never drive the landmark clock.
const sceneTips=[
  '돛단배를 끌면 물살이 번집니다.', '오두막을 클릭하면 물에 불빛이 비칩니다.',
  '왼쪽 꽃가지를 클릭해 꽃잎과 꽃가루를 날려 보세요.', '남산 타워를 클릭하면 꼭대기에서 빛이 퍼집니다.',
  '광안대교를 클릭해 불빛의 방향을 바꿔 보세요.', '왼쪽 엠파이어스테이트 빌딩을 클릭하면 빛이 위로 흐릅니다.',
  '왼쪽 주황 지붕 집을 클릭하면 마당까지 빛이 번집니다.', '풍차 날개를 돌리면 꽃잎이 날립니다.',
  '등대 불빛을 클릭하면 배가 빛으로 답합니다.', '분홍 연꽃을 끌면 물결이 퍼집니다.',
  '에펠탑을 클릭해 꼭대기의 빛을 퍼뜨려 보세요.', '산꼭대기를 쓸면 눈가루가 날리고 다시 쌓입니다.'
]
function livingPrint(sky,preview=false,group=null){
  const root=group?document:sky.parentElement,brush=group||soraBrush(sky,preview),media=window.matchMedia('(prefers-reduced-motion: reduce)')
  const layer=document.createElement('canvas');layer.setAttribute('aria-hidden','true')
  Object.assign(layer.style,{position:preview?'fixed':'absolute',inset:'auto',pointerEvents:'none',userSelect:'none',zIndex:preview?'0':'-1',display:'none'})
  if(!group)sky.after(layer)
  const connected=()=>group?group.connected():sky.isConnected
  const project=()=>group?.project(layer,part&&c?box:null)
  let env,part,state,c,box,press,timer=null,dragTimer=null,lastPaint=-Infinity,raf=null,elapsed=0,start=null,dead=false,awake=false,bound=false
  let echoes=null
  function clearEcho(){echoes?.stop();echoes=null}
  function respond(x,y,moving,dx,final=false){
    if(!awake||env.echo===false||env.interact===false||!part||media.matches||document.hidden)return
    echoes??=printEcho(env,part,sky,preview,group)
    echoes.trigger(x,y,state,moving,dx,final)
  }
  const options={passive:true,capture:true}
  // Only snow recovery and a user-triggered petal burst use the response clock.
  let response=0,rate=1,power=null,unsubscribe=null
  const delta=()=>start===null?0:performance.now()-start
  const ambient=()=>elapsed+(env?.animate===false?0:delta()*rate)
  const now=()=>env?.kind==='fuji'||env?.kind==='plum'?response+delta():ambient()
  // Idle freezes the bitmap and both clocks, not the direct gesture bindings.
  // Only automatic motion is slowed; user-triggered responses keep real time.
  function schedule(){
    if(power?.disposed)return sleep()
    if(timer!==null)window.clearTimeout(timer)
    timer=null
    const delay=awake&&part&&c&&(env.animate!==false||state?.marks?.length||state?.burst)&&part.interval(state)
    const wanted=delay>0&&env.animate!==false?env.power??null:null
    if(power!==wanted){unsubscribe?.();power=wanted;unsubscribe=power?.subscribe(schedule)}
    const speed=power?.still?0:power?.slow?1/3:1
    if(rate!==speed){
      elapsed=ambient();response+=delta();rate=speed;start=awake&&rate?performance.now():null
    }
    if(delay>0&&rate){
      const period=Math.max(96,delay)*(state?.marks?.length||state?.burst?1:1/rate)
      const due=performance.now()+period
      timer=window.setTimeout(()=>{
        timer=null
        draw();power?.sample(performance.now()-due)
      },period)
    }
  }
  function clearJobs(){
    if(timer!==null)window.clearTimeout(timer)
    if(raf!==null)window.cancelAnimationFrame(raf)
    if(dragTimer!==null)window.clearTimeout(dragTimer)
    timer=raf=dragTimer=null
  }
  function draw(){
    clearJobs()
    if(!part||!c||dead)return schedule()
    if(awake&&(!connected()||document.hidden||media.matches||!document.hasFocus())){sleep();return}
    lastPaint=performance.now()
    c.save()
    try{
      c.clearRect(0,0,box.w,box.h);c.translate(-box.x,-box.y)
      c.lineJoin=c.lineCap='round';part.paint(c,state,now(),ambient())
    }catch{layer.style.display='none';part=null;project();schedule();return}finally{c.restore()}
    project()
    schedule()
  }
  // Coalesce pointer samples, not the final position. One local paint per 42ms at most.
  function dirty(){
    if(!awake||raf!==null||dragTimer!==null)return
    const wait=42-(performance.now()-lastPaint)
    if(wait>0)dragTimer=window.setTimeout(()=>{dragTimer=null;raf=window.requestAnimationFrame(draw)},wait)
    else raf=window.requestAnimationFrame(draw)
  }
  function release(){
    if(!press)return
    const old=press;press=null
    if(old.object&&part?.up){part.up(old.x,old.y,state,now());dirty()}
  }
  const blocked='input,textarea,button,a,select,label,summary,video,[contenteditable]:not([contenteditable="false"]),[inert],[role="button"],[role="dialog"],[role="menu"],[role="link"],[data-sora-hud],[data-slot="composer-surface"],.composer-human-message,[data-slot="aui_assistant-message-content"],.discovery-landing-heading,p,h1,h2,h3,h4,pre,code,table,dialog,.brand,.meter,.controls,.composer,.hint'
  function point(e){
    if(!awake||!e.target?.closest||e.target.closest(blocked)||!root.contains(e.target))return null
    if(group)return group.point(e)
    const r=sky.getBoundingClientRect();if(!r.width||!r.height)return null
    const x=(e.clientX-r.left)*env.w/r.width,y=(e.clientY-r.top)*env.height/r.height
    if(x<0||y<(preview?0:32)||x>env.w||y>env.H)return null
    return {x,y}
  }
  function down(e){
    release()
    if(e.button!==0||e.buttons!==1||!e.isPrimary||e.pointerType!=='mouse'||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
    const p=point(e);if(!p)return
    const object=!!part?.hit(p.x,p.y,state)
    press={...p,at:performance.now(),id:e.pointerId,ox:p.x,oy:p.y,object,moved:false}
    if(object&&part.down){clearEcho();part.down(p.x,p.y,state,now());dirty()}
  }
  function track(e,end){
    if(!press||press.id!==e.pointerId)return
    if(!e.isPrimary||e.pointerType!=='mouse'||(end?e.button!==0||e.buttons!==0:e.buttons!==1))return release()
    const p=point(e);if(!p){
      if(group&&!end&&press.object&&!e.target?.closest?.(blocked)&&group.gap(e))return
      return release()
    }
    const {x,y}=p,d=press
    if(Math.hypot(x-d.ox,y-d.oy)>4)d.moved=true
    if(d.object&&d.moved&&part?.move&&(x!==d.x||y!==d.y)){
      const angle=state.angle,u=state.u,v=state.v,mark=state.last
      part.move(x,y,state,now())
      if(env.kind==='mill'&&state.angle!==angle){
        const turn=state.angle-angle
        respond(x,y,true,Math.atan2(Math.sin(turn),Math.cos(turn)))
      }else if(env.kind==='fuji'&&state.last!==mark)respond(x,y,true,x-d.x)
      else if(u!==state.u||v!==state.v){d.wake=state.u-u;respond(x,y,true,d.wake)}
      dirty()
    }
    d.x=x;d.y=y
    if(!end)return
    if(d.wake!==undefined)respond(x,y,true,d.wake,true)
    release()
    if(d.moved||performance.now()-d.at>650)return
    if(d.object){if(part?.click){part.click(x,y,state,now());respond(x,y,false,0);dirty()}}
    else if(group)group.click(e)
    else brush.receive({type:'click',button:0,x,y})
  }
  function move(e){if(press)track(e,false)}
  function up(e){track(e,true)}
  function leave(e){if(e.target===root||group&&e.target===document.documentElement)release()}
  const listeners={pointerdown:down,pointermove:move,pointerup:up,pointercancel:release,pointerleave:leave,dragstart:release,wheel:release}
  function bind(want){
    if(want===bound)return
    bound=want
    for(const [name,f] of Object.entries(listeners))root[want?'addEventListener':'removeEventListener'](name,f,options)
  }
  function sleep(){
    awake=false;clearEcho();release();bind(false);clearJobs();brush.stop()
    elapsed=ambient();response+=delta();start=null;rate=1
    unsubscribe?.();unsubscribe=power=null
  }
  function sync(){
    if(dead||!env?.enabled||env.paused||env.power?.disposed||media.matches||document.hidden||!document.hasFocus()||!connected()){sleep();return}
    bind(env.interact!==false)
    if(!awake){awake=true;start=performance.now();draw()}
  }
  function update(o,next){
    const changed=env?.kind!==o.kind
    const reset=changed||env?.interact!==o.interact||env?.animate!==o.animate||env?.empty!==o.empty||env?.w!==o.w||env?.height!==o.height||env?.H!==o.H
    if(reset||next!==part||env?.echo!==o.echo||!o.enabled)clearEcho()
    if(reset){release();brush.stop()}
    if(changed){response=elapsed=0;start=awake&&rate?performance.now():null;state=null}
    if(env&&(env.animate!==o.animate||env.power!==o.power||!o.enabled||o.paused))sleep()
    env=o;if(!group)brush.update({...o,enabled:o.enabled&&o.interact!==false})
    if(next!==part){
      clearJobs();part=next;c=null;box=null;layer.style.display='none'
      if(part){
        if(!state)state=part.init()
        const x=Math.max(0,Math.floor(part.x)),y=Math.max(0,Math.floor(part.y))
        const w=Math.min(o.w,Math.ceil(part.x+part.w))-x,h=Math.min(o.H,Math.ceil(part.y+part.h))-y
        if(w>0&&h>0){
          box={x,y,w,h};layer.dataset.soraLive=o.kind
          Object.assign(layer.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',display:'block',opacity:preview?'1':'.86'})
          c=fitCanvas(layer,w,h,144000)
        }
      }
      draw()
    }
    sync()
  }
  window.addEventListener('blur',sleep);window.addEventListener('focus',sync)
  document.addEventListener('visibilitychange',sync);media.addEventListener('change',sync)
  return {update,sleep,project,dispose(){
    dead=true;sleep();if(!group)brush.dispose();layer.remove();part=state=c=null
    window.removeEventListener('blur',sleep);window.removeEventListener('focus',sync)
    document.removeEventListener('visibilitychange',sync);media.removeEventListener('change',sync)
  }}
}
