import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=n=>readFileSync(new URL(n+'.js',import.meta.url),'utf8')
const {companionPlan,helperLights,SCENES}=Function(read('companions')+'\n'+read('landscape')+'\nreturn {companionPlan,helperLights,SCENES}')()
test('each landscape has its own shape; six, eight and sixteen workers stay distinct on wide prints',()=>{
  const kinds=new Set()
  for(const [kind] of SCENES)for(const n of [1,2,3,4,6,8,16]){
    const plan=companionPlan(1440,820,kind,n)
    assert.equal(plan.length,n,kind+' '+n);assert.equal(new Set(plan.map(o=>[o.x,o.y].join(','))).size,n)
    kinds.add(plan[0].form)
  }
  assert.equal(kinds.size,12)
})
test('tight cuts group by space, never by status; logical headcount is not truncated',()=>{
  for(const [k] of SCENES)for(const [w,h]of [[236,210],[320,416],[768,900],[1400,720],[1920,370],[399,1150]]){
    for(const n of [1,3,6,12,24,35,128,1000]){
      const plan=companionPlan(w,h,k,n)
      assert.equal(plan.reduce((n,v)=>n+v.amount,0),n)
      for(const v of plan){
        assert.ok(v.x>0&&v.y>0&&v.x<w&&v.y<h&&v.size>0,JSON.stringify({k,w,h,n,v}))
        assert.ok(!v.top||v.top<v.y);assert.ok(!v.reflect||v.reflect>=v.y)
      }
    }
  }
  assert.equal(companionPlan(320,400,'jeju',6).length,6)
})
test('Jeju fleet clears the sail and the weather row on the tested docked layouts',()=>{
  for(const w of [320,360,768,1440])for(const n of [1,6,8,24]){
    for(const {x,y,size} of companionPlan(w,795,'jeju',n)){
      assert.ok(x+2.75*size<w*.655||x-2.4*size>w*.794)
      assert.ok(y<630)
    }
  }
})
test('invalid and zero counts paint nothing; drawing is deterministic, balanced, timer-free',()=>{
  for(const n of [undefined,null,NaN,0,-1,Infinity,1.1,'2'])helperLights(null,680,400,'jeju',n,false)
  const draw=(kind,n,day)=>{
    let depth=0;const calls=[]
    const c=new Proxy({save(){depth++},restore(){depth--;assert.ok(depth>=0)},createRadialGradient:()=>({addColorStop(){}})},
      {get:(obj,key)=>obj[key]??((...args)=>{assert.ok(args.every(Number.isFinite));calls.push(key,...args)})})
    helperLights(c,728,810,kind,n,day);assert.equal(depth,0);return calls
  }
  for(const [kind] of SCENES)for(const day of [true,false]){
    const first=draw(kind,7,day);assert.deepEqual(first,draw(kind,7,day));assert.notDeepEqual(first,draw(kind,3,day))
  }
})
