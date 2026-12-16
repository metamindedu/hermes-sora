import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'
const js=readFileSync(new URL('living.js',import.meta.url),'utf8')
test('manual-only landmarks never advance during idle, down, redraw, or blur; response clock is independent',()=>{
 let time=0,serial=0;const jobs=new Map(),handlers={},timings=[],down=[]
 const listener={addEventListener(){},removeEventListener(){}}
 const root={...listener,addEventListener(k,f){handlers[k]=f},contains:()=>true,closest:()=>null}
 const el={dataset:{},style:{},remove(){},setAttribute(){}}
 const window={...listener,matchMedia:()=>({...listener,matches:false}),setTimeout(f){jobs.set(++serial,f);return serial},clearTimeout(id){jobs.delete(id)},requestAnimationFrame(f){return this.setTimeout(f)},cancelAnimationFrame(id){jobs.delete(id)}}
 const document={...listener,hidden:false,hasFocus:()=>true,createElement:()=>el}
 const sky={parentElement:root,isConnected:true,after(){},getBoundingClientRect:()=>({left:0,top:0,width:800,height:600})}
 const context={save(){},restore(){},clearRect(){},translate(){}}
 const live=vm.runInNewContext(js+';livingPrint(sky)',{window,document,sky,performance:{now:()=>time},fitCanvas:()=>context,soraBrush:()=>({update(){},stop(){},dispose(){}})})
 const env={w:800,height:600,H:600,empty:true,enabled:true,animate:false,kind:'mill'}
 const part={init:()=>({}),x:10,y:30,w:200,h:200,paint(c,s,t){timings.push(t)},interval:()=>100,hit:()=>true,down(x,y,s,t){down.push(t)}}
 const event={pointerId:1,isPrimary:true,target:root,pointerType:'mouse',button:0,clientX:110,clientY:120}
 live.update(env,part);time=1000;handlers.pointerdown({...event,buttons:1});handlers.pointerup({...event,buttons:0});assert.deepEqual(down,[0]);time=60000;live.update(env,{...part});assert.equal(timings.at(-1),0);assert.equal(jobs.size,0)
 live.update({...env,animate:true},part);time+=240;live.update({...env,animate:true},{...part});assert.equal(timings.at(-1),240)
 live.update(env,part);time+=15000;live.update(env,{...part});assert.equal(timings.at(-1),240)
 live.sleep();time+=15000;live.update(env,part);assert.equal(timings.at(-1),240)
 live.update({...env,kind:'fuji'},part);time+=4700;live.update({...env,kind:'fuji'},{...part});assert.equal(timings.at(-1),4700)
 live.dispose();assert.equal(jobs.size,0)
})
