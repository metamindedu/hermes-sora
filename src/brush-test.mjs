import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const code=readFileSync(new URL('brush.js',import.meta.url),'utf8')
function setup(){
  let now=0,serial=0,draws=0,cb=null;const timers=new Map(),events=new Map(),nodes=new Set()
  const target={addEventListener:(k,f)=>events.set(k,f),removeEventListener:k=>events.delete(k)}
  const c=new Proxy({clearRect(){draws++}},{get:(o,k)=>o[k]??(()=>{})})
  const media={...target,matches:false},window={...target,matchMedia:()=>media,setTimeout(f,t){timers.set(++serial,[f,now+t]);return serial},clearTimeout:k=>timers.delete(k)}
  const document={...target,hidden:false,createElement(){const a={style:{},dataset:{},setAttribute(){},getContext:()=>c,remove(){nodes.delete(a)}};return a}}
  const sky={isConnected:true,after:n=>nodes.add(n)}
  const {soraBrush,soraMotif}=vm.runInNewContext(code+';({soraBrush,soraMotif})',{window,document,performance:{now:()=>now},queueMicrotask})
  const b=soraBrush(sky),subscriber=f=>{cb=f;return ()=>{cb=null}}
  function advance(t){let end=now+t;while(timers.size){const [id,[run,due]]=timers.entries().next().value;if(due>end)break;timers.delete(id);now=due;run()}now=end}
  return {media,events,nodes,b,document,advance,soraMotif,send:(x,y)=>cb?.({type:'pointer',x,y}),update:o=>b.update({enabled:true,w:1000,H:800,empty:true,day:true,kind:'lake',strength:1,...o},subscriber),stats:()=>[nodes.size,timers.size,draws,!!cb]}
}
test('day and night sky, built and natural prints use distinct local responses',()=>{
 const {soraMotif:m}=setup();for(const [kind,x,y,day,want] of [['lake',.5,.8,true,'water'],['forest',.19,.5,false,'flies'],['forest',.19,.5,true,'leaves'],['plum',.15,.4,true,'petals'],['seoul',.5,.6,false,'windows'],['busan',.5,.8,true,'water'],['manhattan',.2,.6,false,'windows'],['jeju',.52,.76,true,'water'],['mill',.38,.79,true,'seeds'],['village',.58,.79,true,'seeds'],['palace',.16,.42,true,'petals'],['fuji',.3,.15,false,'stars'],['paris',.3,.15,true,'swift']])assert.equal(m(kind,x,y,day),want)
})
test('bounded input burst, no idle timer, no repaint on leave or disposal',async()=>{
 const t=setup();t.update();await Promise.resolve();assert.deepEqual(t.stats(),[0,0,0,true]);for(let i=0;i<3000;i++){t.send(130+i%730,640);t.advance(1);assert.ok(t.stats()[0]<=2&&t.stats()[1]<=1)}
 t.advance(1000);const stable=t.stats();assert.equal(stable[0],2);assert.equal(stable[1],0);assert.ok(stable[2]>30&&stable[2]<180);t.advance(30000);assert.deepEqual(t.stats(),stable)
 t.send(420,340);t.b.receive({type:'leave'});assert.equal(t.stats()[1],0);t.send(430,320);t.b.dispose();assert.equal(t.events.size+t.stats()[0]+t.stats()[1],0);assert.equal(t.stats()[3],false)
})
test('reduced motion, hidden, disabled, input and reading-column gates',async()=>{
 const t=setup();t.update({empty:false,box:{left:120,width:760,top:600,bottom:800}});await Promise.resolve();t.send(500,400);assert.equal(t.stats()[0],0);t.send(43,330);assert.equal(t.stats()[1],1);t.b.receive({type:'input'});assert.equal(t.stats()[1],0)
 for(const [target,key,event] of [[t.media,'matches','change'],[t.document,'hidden','visibilitychange']]){t.send(43,330);target[key]=true;t.events.get(event)();assert.equal(t.stats()[1],0);assert.equal(t.stats()[3],false);target[key]=false;t.events.get(event)();await Promise.resolve();assert.equal(t.stats()[3],true)}
 t.update({enabled:false});assert.equal(t.stats()[3],false);t.update();t.b.dispose();await Promise.resolve();assert.equal(t.stats()[3],false)
})
