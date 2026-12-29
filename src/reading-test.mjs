import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import vm from 'node:vm'
function fixture(){
 let now=0,copies=0
 const erased=[],source={canvas:{width:2880,height:1800},clearRect(...a){erased.push(a)}}
 const target={clearRect(){},drawImage(...a){copies++;target.args=a}}
 const layer={style:{},dataset:{},setAttribute(){},getContext:()=>target,remove(){this.removed=true}}
 const ctx={window:{innerWidth:1440,innerHeight:900},performance:{now:()=>now},document:{createElement:()=>layer}}
 const reader=vm.runInNewContext(readFileSync(new URL('./reading.js',import.meta.url),'utf8')+';readingLayer',ctx)
 const rail={isConnected:true,getBoundingClientRect:()=>({left:350,right:1090,width:740})}
 const bounds={querySelector:()=>rail,contains:()=>true,appendChild(){}},surface={contains:()=>true,querySelector:()=>null}
 const r=reader(surface,bounds)
 const rect={left:0,right:1440,width:1440,top:0,bottom:900,height:900},ledge={x:358,y:802,width:724}
 function paint(time,tile={}){
  now=time;const mask=r.measure({width:1440,height:900,...tile},rect,ledge);mask.under(source);mask.eraseEditor(source);return mask.occluded
 }
 return {paint,layer,erased,rect,ledge,target,remove:r.remove,hide:r.hide,get copies(){return copies}}
}
test('reading plane: smaller samples keep exact projection and clear the full column and input every frame',()=>{
 const f=fixture();assert.equal(f.paint(0),null);assert.equal(f.copies,1)
 assert.deepEqual(f.target.args.slice(1,5),[684,0,1512,1604]);assert.ok(f.layer.width*f.layer.height<312000)
 assert.equal(f.layer.style.width,'756px');assert.equal(f.layer.style.height,'802px');assert.equal(f.layer.style.opacity,'.10')
 assert.deepEqual({...f.paint(40)},{left:342,right:1098,top:0,bottom:802});assert.equal(f.copies,1)
 assert.equal(f.erased.filter(x=>x[0]===342&&x[2]===756&&x[3]===803).length,2)
 assert.equal(f.erased.filter(x=>x[1]===803).length,4);assert.equal(f.paint(80),null);assert.equal(f.copies,2)
 f.ledge.y=791;assert.equal(f.paint(82),null);assert.equal(f.copies,3);f.hide();assert.equal(f.paint(84),null);assert.equal(f.copies,4)
})
test('quiet reading, scroll, hidden and landing transitions never keep a stale sampled column',()=>{
 const f=fixture();f.paint(0)
 for(const op of ['scrolledUp','quietReading']){const prior=f.copies;assert.ok(f.paint(20,{[op]:true}));assert.equal(f.layer.style.display,'none');assert.equal(f.copies,prior);assert.equal(f.paint(21),null);assert.equal(f.copies,prior+1)}
 assert.equal(f.paint(25,{landing:true}),null);assert.equal(f.layer.style.display,'none');assert.equal(f.paint(26),null)
 assert.equal(f.layer.style.display,'block');f.remove();assert.ok(f.layer.removed)
})
