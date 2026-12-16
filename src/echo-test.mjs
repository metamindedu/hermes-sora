import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const source=readFileSync(new URL('echo.js',import.meta.url),'utf8')
function fixture(kind,split=false){
  let time=0,id=0,active=0,ink=0,paint=0,project=0,cuts=0,focused=true
  const q=new Map(), schedule=(f,delay=16)=>{q.set(++id,{f,at:time+delay}); return id}
  const window={requestAnimationFrame:schedule,cancelAnimationFrame:i=>q.delete(i),setTimeout:schedule,clearTimeout:i=>q.delete(i)}
  const document={hidden:false,hasFocus:()=>focused,createElement:()=>({dataset:{},style:{},setAttribute(){},remove(){active--}})}
  const sky={isConnected:true,after(){}}
  const c=new Proxy({clearRect(){paint++},fill(){ink++},stroke(){ink++},fillRect(){ink++}},{get:(o,k)=>o[k]??(()=>{})})
  function fitCanvas(el,w,h,budget){assert.ok(w<400&&h<400&&budget<=64000);active++;return c}
  const group=split?{projectEcho(){project++;cuts=2},clearEcho(){cuts=0}}:null
  const create=vm.runInNewContext(source+';printEcho',{document,window,performance:{now:()=>time},fitCanvas})
  const response=create({kind,w:1440,H:900,empty:true},{x:420,y:210,w:155,h:190,hit:()=>true},sky,false,group)
  function advance(ms){const until=time+ms;let guard=200;while(q.size){assert.ok(guard-->0);assert.equal(q.size,1);const [key,{f,at}]=q.entries().next().value;if(at>until)break;time=at;q.delete(key);f()}time=until}
  return {response,advance,blur(){focused=false},get stats(){return {pending:q.size,active,ink,paint,project,cuts}}}
}
const moving=['mill','lake','palace','fuji']
for(const kind of [...moving,'forest','plum','village','seoul','manhattan','busan','paris','jeju']){
  test(kind+': gesture only, local paint, then no resources',()=>{
    const f=fixture(kind),drag=moving.includes(kind),st={u:.5,v:.7,dir:1,on:true}
    f.response.trigger(560,410,st,!drag,1);f.advance(1000);assert.equal(f.stats.paint,0);assert.equal(f.stats.pending,0)
    f.response.trigger(560,410,st,drag,1);f.advance(530);assert.ok(f.stats.ink>0);assert.equal(f.stats.active,1)
    f.advance(1500);const before=f.stats;assert.equal(before.pending+before.active,0);assert.ok(before.paint<=22);f.advance(30000);assert.deepEqual(f.stats,before)
  })
}
test('high rate events share a clock across panes; no tail after blur or disposal',()=>{
  const f=fixture('lake',true)
  for(let i=0;i<1000;i++){f.response.trigger(0,0,{u:.4+i*.00015,v:.78},true,.01);f.advance(1)}
  assert.ok(f.stats.paint<=15);assert.equal(f.stats.active,1);assert.equal(f.stats.project,f.stats.paint);assert.equal(f.stats.cuts,2)
  f.blur();f.advance(100);f.response.stop();f.response.stop();assert.equal(f.stats.cuts+f.stats.pending+f.stats.active,0)
})
test('a scene change before the first frame cannot produce a ghost',()=>{
  const f=fixture('jeju');f.response.trigger(0,0,{on:true},false,0);f.response.stop();f.advance(5000);assert.equal(f.stats.paint+f.stats.pending+f.stats.active,0)
})
