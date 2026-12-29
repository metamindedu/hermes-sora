import assert from 'node:assert/strict'
import test from 'node:test'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
const src=readFileSync(new URL('helpers.js',import.meta.url),'utf8')
const child=(n=0,batch='job')=>({delegation_id:batch,subagent_id:'child'+n})
const row=(n=0,status='running',batch)=>({...child(n,batch),status})
const flush=()=>new Promise(resolve=>setImmediate(resolve))
function rig({connected=false,busy=false,configure=()=>{}}={}){
  let now=0,generation=1,seq=0,updates=0,unexpected=0
  const jobs=new Map(),events={},tile={},doc={hidden:false},calls=[]
  const window={setTimeout(fn,d){jobs.set(fn,now+d);return fn},clearTimeout(fn){jobs.delete(fn)}}
  const atom=value=>{const m=new Set();return {get:()=>value,listen:f=>{m.add(f);return ()=>m.delete(f)},set:v=>{value=v;for(const f of m)f(v)},size:()=>m.size}}
  const owner={connectionId:'local',profile:'writer'}
  const state={focusedSessionOwner:atom(owner),focusedSessionId:atom('A'),gateway:atom('open'),connectionId:atom('local'),gatewayProfile:atom('writer')}
  const forbidden=()=>{unexpected++;throw Error('unexpected access')}
  function guarded(value,keys){
    for(const k of keys)Object.defineProperty(value,k,{get:forbidden,enumerable:true})
    return value
  }
  const minimal=p=>guarded(p,['goal','summary','text','tool_preview','output_tail','files_read','tool_name','child_session_id','started_at','result'])
  const gateway={role:'primary',connectionState:'open',sessionWire:'canonical',socketIdentity:Promise.resolve(),
    isDesktopLocal:()=>true,isAttached:(session,profile)=>session==='A'&&profile==='writer',
    frameProfiles:()=>new Set(['writer']),resolveSessionProfile:(_session,p)=>p,
    resolveHelloReplayProfile:(_session,epoch)=>epoch?null:'writer',
    request(method,params,timeout,signal){
      return new Promise((resolve,reject)=>calls.push({method,params,timeout,signal,resolve,reject}))
    },connect:forbidden,close:forbidden,ensure:forbidden,attachForRequest:forbidden}
  const host={state,request:forbidden,requestProfile:forbidden,retainProfile:forbidden,profileRoutes:forbidden}
  if(connected){state.activeSessionId=atom('A');host.getGateway=()=>gateway}
  const sdk={gatewayActivationEpoch:()=>generation,host}
  function listen(k,f){events[k]=f;return ()=>delete events[k]}
  const ctx={onEvent:listen,addEventListener:(t,k,f)=>listen(k,f),storage:{set:forbidden,get:forbidden}}
  configure({state,host,sdk,gateway,doc,ctx})
  const helpers=vm.runInNewContext(src+';soraHelpers',{document:doc,window,performance:{now:()=>now},AbortController})(ctx,sdk,()=>updates++)
  const release=helpers.attach(tile,'A',busy),count=()=>helpers.count(tile,'A')
  const info={desktop_protocol:'hermes-gateway-v1',profile_name:'writer'}
  function send(type,changes={}){events[type]?.({session_id:'A',connectionId:'local',profile:'writer',seq:++seq,type,replay_epoch:'desktop',payload:type==='session.info'?info:minimal(child()),...changes})}
  function tick(ms=0){now+=ms;for(const [f,t]of [...jobs])if(t<=now){jobs.delete(f);f()}}
  async function reply(rows,index=calls.length-1){
    calls[index].resolve(guarded({subagents:rows.map(minimal)},['delegations','outcomes','history','text']))
    await flush();assert.equal(unexpected,0)
  }
  return {send,state,host,gateway,doc,tile,calls,reply,helpers,owner,count,tick,release,jobs,events,info,step:()=>generation++,updates:()=>updates,unexpected:()=>unexpected}
}
const local=options=>rig({connected:true,...options})
test('no count or duration cap; exact (batch,child), duplicate starts, all terminal outcomes, disposal',()=>{
  const r=rig();assert.deepEqual(Object.keys(r.events).sort(),['session.info','session.replay_gap','subagent.complete','subagent.start','visibilitychange'])
  r.send('subagent.start');assert.equal(r.count(),0);r.send('session.info');r.send('subagent.start');r.send('subagent.start');assert.equal(r.count(),1)
  assert.equal(r.helpers.count({},'A'),0);assert.equal(r.helpers.count(r.tile,'B'),0)
  for(let n=1;n<=40;n++)r.send('subagent.start',{payload:child(0,'job'+n)})
  assert.equal(r.count(),41);r.tick(7200000);assert.equal(r.count(),41);assert.equal(r.jobs.size,0)
  r.helpers.busy(r.tile,'A',true);r.helpers.busy(r.tile,'A',false);assert.equal(r.count(),41)
  for(let n=1;n<=40;n++){
    const payload={...child(0,'job'+n),status:['failed','interrupted','completed','cancelled'][n%4]}
    r.send('subagent.complete',{payload});r.send('subagent.complete',{payload});assert.equal(r.count(),41-n)
  }
  r.send('subagent.complete');assert.equal(r.count(),0);r.send('subagent.start',{payload:child(1)});assert.equal(r.count(),1)
  const stale=r.events['subagent.start'];r.helpers.dispose();stale({session_id:'A'});r.send('subagent.start');assert.equal(r.count(),0)
  assert.equal(r.jobs.size,0);assert.equal(r.unexpected(),0);assert.equal(Object.keys(r.events).length,0)
  for(const atom of Object.values(r.state))assert.equal(atom.size(),0)
})
test('replayed, wrongly routed, incomplete, unknown or stale evidence never lights a helper',()=>{
  const r=rig();for(const m of [{connectionId:'cloud'},{session_id:'B'},{profile:'other'},{replayed:true},{payload:{profile_name:'writer'}},{payload:{...r.info,profile_name:'other'}},{replay_epoch:null}]){
    r.send('session.info',m);r.send('subagent.start');assert.equal(r.count(),0)
  }
  for(const m of [{session_id:'B'},{connectionId:'cloud'},{profile:'other'},{seq:1},{replayed:true},{payload:{subagent_id:'c'}},{replay_epoch:'new'}]){
    r.send('session.info');r.send('subagent.start',m);assert.equal(r.count(),0)
  }
  r.send('session.info');r.send('subagent.start');assert.equal(r.count(),1);r.release();assert.equal(r.count(),0);assert.equal(r.jobs.size,0)
})
test('focus ABA, profile switch, activation epoch, gap and disconnection invalidate authority',()=>{
  const r=rig();for(const clear of [()=>{r.state.focusedSessionId.set('B');r.state.focusedSessionId.set('A')},()=>{r.state.gateway.set('closed');r.state.gateway.set('open')},()=>{r.state.focusedSessionOwner.set({...r.owner,profile:'other'});r.state.focusedSessionOwner.set(r.owner)},r.step,()=>r.send('session.replay_gap'),()=>r.events.visibilitychange()]){
    r.send('session.info');r.send('subagent.start');assert.equal(r.count(),1);clear();assert.equal(r.count(),0);r.send('subagent.start');assert.equal(r.count(),0)
  }
})
test('out-of-order frames are fenced per child; a late start cannot undo a completion',()=>{
  const r=rig();r.send('session.info')
  r.send('subagent.start',{seq:5});r.send('subagent.start',{seq:8,payload:child(1)})
  r.send('subagent.start',{seq:3,payload:child(3)});r.send('subagent.start',{seq:8,payload:child(4)})
  r.send('subagent.complete',{seq:4});assert.equal(r.count(),2)
  r.send('subagent.complete',{seq:7});assert.equal(r.count(),1)
  r.send('subagent.start',{seq:5});r.send('subagent.start',{seq:9});assert.equal(r.count(),1)
  r.send('subagent.complete',{seq:11,payload:child(2)});r.send('subagent.start',{seq:10,payload:child(2)});assert.equal(r.count(),1)
  r.send('subagent.complete',{seq:12,replayed:true,payload:child(1)});assert.equal(r.count(),1)
  r.send('session.info',{seq:13,payload:{desktop_protocol:'hermes-gateway-v1'}});assert.equal(r.count(),1)
  r.send('subagent.complete',{seq:14,payload:child(1)});assert.equal(r.count(),0)
})
test('initial list before any start; only current running IDs; no requests while statically idle',async()=>{
  const r=local();r.tick();assert.equal(r.calls.length,1)
  const call=r.calls[0];assert.equal(call.method,'subagent.list');assert.deepEqual({...call.params},{session_id:'A'})
  assert.ok(call.timeout>0&&call.timeout<=10000);assert.equal(call.signal.aborted,false)
  const rows=Array.from({length:8},(_,i)=>row(i))
  await r.reply([...rows,row(2),row(3,'queued'),row(12,'failed'),row(13,'completed'),row(15,'running',null)])
  assert.equal(r.count(),9);assert.equal(r.jobs.size,1)
  r.tick(10000);await r.reply(rows);assert.equal(r.count(),8)
  r.tick(10000);await r.reply([]);assert.equal(r.count(),0);assert.equal(r.jobs.size,0)
  r.tick(7200000);assert.equal(r.calls.length,3);assert.equal(r.updates(),3)
})
test('parent busy, queued work, background completion without an end event; no event storm',async()=>{
  const r=local({busy:true});r.tick();await r.reply([])
  r.helpers.busy({},'A',false);r.helpers.busy(r.tile,'B',false);r.helpers.busy(r.tile,'A',true)
  r.tick(19000);assert.equal(r.calls.length,1);r.tick(1000);await r.reply([row(0,'queued')]);assert.equal(r.count(),0)
  r.helpers.busy(r.tile,'A',false);r.tick(3000);await r.reply([row(0,'queued')]);assert.equal(r.count(),0)
  r.tick(10000);await r.reply([row()]);assert.equal(r.count(),1)
  for(let i=0;i<18;i++){r.tick(10000);await r.reply([row()]);assert.equal(r.count(),1)}
  assert.equal(r.updates(),1);r.tick(10000);await r.reply([]);assert.equal(r.count(),0);assert.equal(r.jobs.size,0)
  const prev=r.calls.length
  for(let i=0;i<100;i++)r.send('subagent.start')
  r.tick(2999);assert.equal(r.calls.length,prev);r.tick(1);assert.equal(r.calls.length,prev+1)
  await r.reply([row()]);assert.equal(r.count(),1)
  r.send('subagent.complete');r.tick(3000);await r.reply([]);assert.equal(r.count(),0)
})
test('a stale list neither erases newer starts nor resurrects a finished child; unrelated rows merge',async()=>{
  const r=local();r.tick();r.send('session.info');r.send('subagent.start');r.send('subagent.start',{payload:child(1)})
  r.send('subagent.complete');assert.equal(r.count(),1);r.tick(60000);assert.equal(r.calls.length,1)
  await r.reply([row(),row(2)]);assert.equal(r.count(),2)
  r.tick(10000);r.send('subagent.complete',{payload:child(1)});await r.reply([row(1),row(2)])
  assert.equal(r.count(),1);r.tick(10000);await r.reply([row(1),row(2)]);assert.equal(r.count(),1)
  r.send('subagent.complete',{payload:child(2)});assert.equal(r.count(),0)
})
test('only one unambiguous, attached primary local session may issue the roster read',()=>{
  for(const configure of [
    ({state:s})=>s.connectionId.set('remote'),({state:s})=>s.focusedSessionId.set('B'),
    ({state:s})=>s.activeSessionId.set('B'),({state:s})=>delete s.activeSessionId,
    ({state:s})=>s.gateway.set('closed'),({state:s})=>s.gatewayProfile.set('other'),
    ({state:s})=>s.focusedSessionOwner.set(null),({state:s})=>s.focusedSessionOwner.set({profile:'writer',connectionId:'remote'}),
    ({state:s})=>delete s.gatewayProfile.listen,({doc})=>doc.hidden=true,({sdk})=>sdk.gatewayActivationEpoch=()=>NaN,
    ({host})=>host.getGateway=()=>null,({host})=>host.getGateway=()=>{throw Error('offline')},
    ({gateway:g})=>g.role='secondary',({gateway:g})=>g.sessionWire='legacy',({gateway:g})=>g.connectionState='connecting',
    ({gateway:g})=>g.isDesktopLocal=()=>false,({gateway:g})=>g.socketIdentity=null,({gateway:g})=>g.isAttached=()=>false,
    ({gateway:g})=>delete g.frameProfiles,({gateway:g})=>g.frameProfiles=()=>new Set(['writer','other']),
    ({gateway:g})=>delete g.resolveHelloReplayProfile,({gateway:g})=>g.resolveHelloReplayProfile=()=>undefined,
    ({gateway:g})=>g.frameProfiles=()=>new Set(['other']),({gateway:g})=>g.resolveSessionProfile=()=> 'other',
  ]){
    const r=local({configure});r.send('session.info');r.send('subagent.start');r.helpers.busy(r.tile,'A',true);r.tick(60000)
    assert.equal(r.calls.length,0,String(configure));assert.equal(r.jobs.size,0);assert.equal(r.unexpected(),0);r.helpers.dispose()
  }
})
test('only exact current events survive without list support; no ambient fallback or remote display',()=>{
  const r=local({configure:({gateway:g})=>delete g.frameProfiles})
  r.send('subagent.start');assert.equal(r.count(),0);r.send('session.info');r.send('subagent.start');assert.equal(r.count(),1)
  r.state.connectionId.set('cloud');r.send('session.info');r.send('subagent.start');assert.equal(r.count(),0)
  r.state.connectionId.set('local');r.send('subagent.start');assert.equal(r.count(),0);assert.equal(r.unexpected(),0)
})
test('ABA, gap, generation, socket, same-tile reattach and visibility discard pending reads and re-seed',async()=>{
  for(const change of [
    r=>{r.state.focusedSessionId.set('B');r.state.focusedSessionId.set('A')},
    r=>{r.state.activeSessionId.set('B');r.state.activeSessionId.set('A')},
    r=>{r.state.gatewayProfile.set('other');r.state.gatewayProfile.set('writer')},
    r=>{r.state.connectionId.set('remote');r.state.connectionId.set('local')},
    r=>{r.state.gateway.set('closed');r.state.gateway.set('open')},
    r=>{r.state.focusedSessionOwner.set(null);r.state.focusedSessionOwner.set({...r.owner})},
    r=>{r.doc.hidden=true;r.events.visibilitychange();r.doc.hidden=false;r.events.visibilitychange()},
    r=>r.send('session.replay_gap',{profile:undefined,connectionId:undefined,seq:undefined}),
    r=>{r.helpers.attach(r.tile,'A');r.release()},
    r=>r.step(),r=>r.gateway.socketIdentity=Promise.resolve(),r=>{r.host.getGateway=()=>r.replacement;r.replacement={...r.gateway}}
  ]){
    const r=local();r.tick();r.send('session.info');r.send('subagent.start');assert.equal(r.count(),1)
    change(r);assert.equal(r.count(),0,String(change));await r.reply([row(2)],0);assert.equal(r.count(),0)
    assert.equal(r.calls[0].signal.aborted,true);r.tick();assert.equal(r.calls.length,2,String(change))
    await r.reply([row(1),row(2)]);assert.equal(r.count(),2);r.helpers.dispose();assert.equal(r.jobs.size,0)
  }
})
test('no stale dispatch on unmount, no post-dispose notification, including late rejection',async()=>{
  const r=local();r.release();r.tick();assert.equal(r.calls.length,0)
  r.helpers.attach(r.tile,'A');r.tick();r.helpers.dispose();r.calls[0].reject(Error('late'));await flush()
  assert.equal(r.calls[0].signal.aborted,true);assert.equal(r.updates(),0);assert.equal(r.jobs.size,0)
  const other=local();other.tick();other.helpers.dispose();await other.reply([row()]);assert.equal(other.updates(),0)
})
test('malformed or failed read is not an empty roster; no permanent stale lights on repeated failure',async()=>{
  const r=local();r.tick();await r.reply([row()]);r.tick(10000);r.calls[1].reject(Error('offline'));await flush()
  assert.equal(r.count(),1);r.tick(5000);await r.reply([row(),row(1)]);assert.equal(r.count(),2)
  r.tick(10000);await r.reply([{status:'running'}]);assert.equal(r.count(),2)
  r.tick(5000);r.calls.at(-1).resolve({});await flush();assert.equal(r.count(),0);assert.equal(r.jobs.size,0)
  r.helpers.busy(r.tile,'A',true);r.tick(3000);await r.reply([row(2)]);assert.equal(r.count(),1)
  r.state.gateway.set('closed');assert.equal(r.count(),0);assert.equal(r.jobs.size,0)
})
test('a seeded attachment attests its replay epoch on remount even without a new info frame',async()=>{
  const r=local({configure:({gateway:g})=>g.resolveHelloReplayProfile=(sid,epoch)=>sid==='A'&&(!epoch||epoch==='desktop')?'writer':null})
  r.tick();await r.reply([row()]);r.send('subagent.start',{replayed:true,payload:child(1)});assert.equal(r.count(),1)
  r.send('subagent.start',{payload:child(1)});assert.equal(r.count(),2)
  r.send('subagent.complete');assert.equal(r.count(),1)
  r.send('subagent.start',{replay_epoch:'different',payload:child(2)});assert.equal(r.count(),0)
  r.tick();await r.reply([]);r.send('subagent.start',{replay_epoch:'unmapped'});assert.equal(r.count(),0)
})
test('attached default is explicitly identified, not an assumed fallback',async()=>{
  const r=local({configure:({gateway:g,state:s})=>{
    s.gatewayProfile.set('default');s.focusedSessionOwner.set({profile:'default',connectionId:'local'})
    g.frameProfiles=()=>new Set(['default']);g.isAttached=(id,p)=>id==='A'&&p==='default'
    g.resolveHelloReplayProfile=()=>undefined
  }})
  r.tick();await r.reply([row()]);assert.equal(r.count(),1)
  r.tick(10000);r.calls.at(-1).reject({data:{reason:'stale_generation'}});await flush()
  assert.equal(r.count(),0);assert.equal(r.jobs.size,0)
})
test('in-flight hints do not relight a completed worker; a recovered end survives late duplicate starts',async()=>{
  const r=local();r.tick();r.send('subagent.complete');await r.reply([row()]);assert.equal(r.count(),0)
  r.tick(3000);await r.reply([]);r.send('session.info');r.send('subagent.start');assert.equal(r.count(),1)
  r.tick(10000);await r.reply([]);assert.equal(r.count(),0)
  r.send('subagent.start',{seq:3});assert.equal(r.count(),0)
})
test('a newly confirmed start between failures does not inherit an older worker’s failed checks',async()=>{
  const r=local();r.tick();await r.reply([row()]);r.send('session.info')
  r.tick(10000);await r.reply([{status:'unknown'}]);assert.equal(r.count(),1)
  r.send('subagent.start',{payload:child(1)});assert.equal(r.count(),2)
  r.tick(5000);r.calls.at(-1).reject(Error('offline'));await flush();assert.equal(r.count(),1)
  r.send('subagent.complete',{payload:child(1)});assert.equal(r.count(),0)
})
