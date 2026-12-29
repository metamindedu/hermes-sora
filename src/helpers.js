// One focused tile, one observation lifetime. Never cache RPC bodies in the
// shared query client: subagent.list also returns goals and historical results.
function soraHelpers(ctx,sdk,refresh){
  const host=sdk.host,state=host?.state,undo=[]
  const atoms=['focusedSessionId','focusedSessionOwner','gateway','gatewayProfile','connectionId']
  if(state?.activeSessionId)atoms.push('activeSessionId')
  const off=()=>({attach(){return ()=>{}},busy(){},count(){return 0},dispose(){}})
  if(typeof ctx.onEvent!=='function'||typeof sdk.gatewayActivationEpoch!=='function'||atoms.some(k=>typeof state?.[k]?.get!=='function'||typeof state[k].listen!=='function'))return off()
  const id=v=>typeof v==='string'&&v.length>0&&v.length<=256&&v.trim()===v
  const key=p=>JSON.stringify([p.delegation_id,p.subagent_id])
  let binding=null,live=null,dead=false

  function scope(){
    try{
      if(dead||!binding||document.hidden||state.gateway.get()!=='open'||state.connectionId.get()!=='local')return null
      const session=state.focusedSessionId.get(),owner=state.focusedSessionOwner.get(),epoch=sdk.gatewayActivationEpoch()
      if(session!==binding.session||owner?.connectionId!=='local'||!id(owner.profile)||owner.profile!==state.gatewayProfile.get()||!Number.isSafeInteger(epoch)||epoch<0)return null
      if(state.activeSessionId&&state.activeSessionId.get()!==session)return null
      const profile=owner.profile,g=host.getGateway?.(),socket=g?.socketIdentity
      if(host.getGateway&&(!g||g.connectionState!=='open'))return null
      const local=g?.isDesktopLocal?.()
      if(local===false)return null
      // Desktop's event bus also carries other clients. Never ask a router to
      // find an owner. On this client an unqualified list uses the session's
      // unique attached profile; reject aliases and ambiguous/in-flight routes.
      let readable=false
      if(g&&state.activeSessionId&&g.role==='primary'&&g.sessionWire==='canonical'&&socket&&typeof socket==='object'&&
         local===true&&typeof g.request==='function'&&g.isAttached?.(session,profile)===true){
        const profiles=g.frameProfiles?.(session)
        if(profiles&&(profiles.size!==1||!profiles.has(profile)))return null
        // frameProfiles includes pending attachments. Require the established
        // owner as well (the client omits 'default' for an unqualified RPC).
        if(profiles&&typeof g.resolveHelloReplayProfile==='function'&&typeof g.resolveSessionProfile==='function'){
          if(g.resolveHelloReplayProfile(session)!==(profile==='default'?undefined:profile)||g.resolveSessionProfile(session,profile)!==profile)return null
          readable=true
        }
      }
      return {session,profile,epoch,g,socket,readable}
    }catch{return null}
  }
  function same(a,b){
    return a&&b&&a.session===b.session&&a.profile===b.profile&&a.epoch===b.epoch&&a.g===b.g&&a.socket===b.socket&&a.readable===b.readable
  }
  function cancel(s){
    if(s.timer!=null)window.clearTimeout(s.timer)
    s.timer=null;s.urgent=false
  }
  function reset(){
    const s=live;live=null
    if(!s)return
    cancel(s);s.pending?.controller?.abort()
    const changed=s.running.size>0
    s.running.clear();s.ended.clear();s.pending=null;s.unverified=null
    if(changed&&!dead)refresh()
  }
  function sync(){
    const next=scope()
    if(same(live,next))return live
    reset()
    if(next){
      live={...next,running:new Map(),ended:new Map(),proof:null,last:0,pending:null,failures:0,next:-Infinity,timer:null}
      schedule(live,0)
    }
    return live
  }
  // One coalesced read per burst. Parent busy is a reason to check, not a
  // child's lifetime. A quiet, empty conversation has no recurring timer.
  function schedule(s,delay){
    if(!s.readable||s!==live)return
    if(s.pending){s.pending.again=true;return}
    const now=performance.now(),due=Math.max(now+delay,s.next)
    if(s.timer!=null&&s.due<=due)return
    cancel(s);s.due=due;s.urgent=delay===0
    s.timer=window.setTimeout(()=>{
      s.timer=null;s.urgent=false
      if(s===live&&sync()===s)read(s)
    },Math.ceil(due-now))
  }
  function follow(s){
    if(s.running.size||s.queued)schedule(s,10000)
    else if(binding.busy)schedule(s,20000)
    else if(!s.pending&&!s.failures&&!s.urgent)cancel(s)
  }
  function project(result){
    const rows=result?.subagents
    if(!Array.isArray(rows))return null
    const running=new Set();let queued=false
    for(const row of rows){
      if(row?.status==='queued'){queued=true;continue}
      if(row?.status!=='running'){
        if(!['completed','failed','interrupted','cancelled','canceled','stopped','timed_out'].includes(row?.status))return null
        continue
      }
      // The native registry allows a null batch ID when no live log exists.
      if(!id(row.subagent_id)||!(row.delegation_id===null||id(row.delegation_id)))return null
      running.add(key(row))
    }
    return {running,queued}
  }
  function finish(s,k,awaitCleanup){
    s.running.delete(k)
    // Completion precedes native registry cleanup. Keep a bounded duplicate
    // fence for this observation, not the completed jobs or their outcomes.
    s.ended.set(k,awaitCleanup)
    if(s.ended.size>256){
      s.ended.delete(s.ended.keys().next().value)
      if(s.proof)s.proof.floor=s.last
    }
  }
  async function read(s){
    const request={controller:typeof AbortController==='function'?new AbortController():null,touched:new Set(),again:false}
    s.pending=request;s.next=performance.now()+3000
    let snapshot=null
    try{
      const result=await s.g.request('subagent.list',{session_id:s.session},6000,request.controller?.signal)
      if(s!==live||sync()!==s)return
      snapshot=project(result)
    }catch(error){
      if(s===live&&['stale_generation','not_found','unauthorized','forbidden'].includes(error?.data?.reason)){
        reset();return
      }
    }
    if(s!==live||sync()!==s)return
    s.pending=null
    const before=s.running.size
    if(snapshot){
      s.seeded=true;s.failures=0;s.unverified=null;s.queued=snapshot.queued
      // The list has no sequence number. Merge unrelated rows, but give all
      // lifecycle frames received during this request precedence for their ID.
      // Once absence is witnessed, only a fresh roster may reinstate an ID.
      for(const [k,pending] of s.ended)if(pending&&!request.touched.has(k)&&!snapshot.running.has(k))s.ended.set(k,false)
      for(const k of s.running.keys())if(!request.touched.has(k)&&!snapshot.running.has(k))finish(s,k,false)
      for(const k of snapshot.running){
        if(request.touched.has(k)||s.ended.get(k)||s.running.has(k))continue
        s.ended.delete(k);s.running.set(k,0)
      }
      if(request.again)schedule(s,0)
      else follow(s)
    }else{
      // One failed read is not an empty roster. Repeated failure means the
      // previous projection is unknown; do not retire starts racing the read.
      const uncertain=new Set()
      for(const k of s.running.keys()){
        if(request.touched.has(k))continue
        if(s.unverified?.has(k))s.running.delete(k)
        else uncertain.add(k)
      }
      s.unverified=uncertain
      if(++s.failures>=2){
        s.queued=false
        if(s.running.size||request.again||binding.busy)schedule(s,30000)
      }else schedule(s,5000)
    }
    if(before!==s.running.size)refresh()
  }
  function event(e){
    if(dead||!binding||e?.session_id!==binding.session)return
    let s=sync()
    if(!s||e.replayed!==undefined&&e.replayed!==false)return
    // Synthetic replay gaps may lack both routing fields and a sequence.
    if(e.type==='session.replay_gap'){
      if((e.connectionId===undefined||e.connectionId==='local')&&(e.profile===undefined||e.profile===s.profile)){reset();sync()}
      return
    }
    if(e.connectionId!=='local'||e.profile!==s.profile)return
    if(!id(e.replay_epoch)||!Number.isSafeInteger(e.seq)||e.seq<1){reset();sync();return}
    if(s.proof&&s.proof.epoch!==e.replay_epoch){
      reset();s=sync()
      if(!s||e.type!=='session.info')return
    }
    const p=e.payload
    if(e.type==='session.info'){
      if(e.seq<=s.last)return
      // Pending-queue updates can omit profile_name. They do not establish
      // stream ownership, nor contradict a previously attested stream.
      if(p?.desktop_protocol!=='hermes-gateway-v1'||p.profile_name!==undefined&&p.profile_name!==s.profile){reset();sync();return}
      if(p.profile_name===s.profile){s.proof={epoch:e.replay_epoch,floor:e.seq};s.last=e.seq}
      return
    }
    // On remount a fresh session.info may never arrive. A seeded primary
    // can attest the exact (runtime ID, replay epoch) from its attachment.
    if(!s.proof&&s.seeded){
      try{if(s.g.resolveHelloReplayProfile(s.session,e.replay_epoch)===s.profile)s.proof={epoch:e.replay_epoch,floor:0}}catch{}
    }
    const identified=id(p?.delegation_id)&&id(p.subagent_id)
    if(!s.proof||!identified){
      if(s.readable){
        if(identified)s.pending?.touched.add(key(p))
        schedule(s,0)
      }
      else if(e.type==='subagent.complete')reset()
      return
    }
    const k=key(p),before=s.running.size
    if(e.seq<=s.proof.floor||e.seq<=(s.running.get(k)??0))return
    // Never synthesize a new worker from a stale start. A late completion
    // can still close its own earlier start despite another child's traffic.
    if(e.type==='subagent.start'&&e.seq<=s.last){
      if(e.seq<s.last&&!s.running.has(k)&&!s.ended.has(k))schedule(s,0)
      return
    }
    if(s.ended.has(k)){
      if(e.type==='subagent.start'&&e.seq>s.last)schedule(s,0)
      return
    }
    s.last=Math.max(s.last,e.seq)
    s.pending?.touched.add(k);s.unverified?.delete(k)
    if(e.type==='subagent.start'){
      s.running.set(k,e.seq)
    }else if(e.type==='subagent.complete'){
      finish(s,k,true)
    }
    if(!s.pending)follow(s)
    if(before!==s.running.size)refresh()
  }
  function dispose(){
    dead=true;binding=null;reset()
    for(const remove of undo.splice(0))if(typeof remove==='function')remove()
  }
  try{
    for(const k of atoms)undo.push(state[k].listen(sync))
    for(const type of ['session.info','session.replay_gap','subagent.start','subagent.complete'])undo.push(ctx.onEvent(type,event))
    undo.push(ctx.addEventListener(document,'visibilitychange',()=>{reset();sync()}))
  }catch{dispose();return off()}
  function attach(tile,session,busy=false){
    if(dead||!id(session))return ()=>{}
    const current={tile,session,busy:busy===true}
    binding=current;reset();sync()
    return ()=>{if(binding===current){binding=null;reset()}}
  }
  function busy(tile,session,value){
    if(!binding||binding.tile!==tile||binding.session!==session||typeof value!=='boolean'||binding.busy===value)return
    binding.busy=value
    const s=sync();if(s)schedule(s,0)
  }
  function count(tile,session){
    return binding&&binding.tile===tile&&binding.session===session&&same(live,scope())?live.running.size:0
  }
  return {attach,busy,count,dispose}
}
