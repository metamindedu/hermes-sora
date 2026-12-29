import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read=name=>readFileSync(new URL('./'+name+'.js',import.meta.url),'utf8')
const {sunPath,lunarPhase,nightLight,taskSignal,moonCut}=Function(read('sky')+'\n'+read('panorama')+'\nreturn {sunPath,lunarPhase,nightLight,taskSignal,moonCut}')()

test('lunar quarters including 2024 solar and lunar eclipses; UTC phase independent of local weather',()=>{
  for(const [date,phase] of [['2024-04-08T18:21Z',0],['2024-04-15T19:13Z',.25],['2024-04-23T23:49Z',.5],['2024-05-01T11:27Z',.75],['2024-09-18T02:34Z',.5]]){
    const ms=Date.parse(date),value=lunarPhase(ms),err=Math.abs(value-phase)
    assert.ok(Math.min(err,1-err)<.008,`${date} phase ${value}`)
    assert.equal(sunPath(ms,{day:false}).lunar,value)
    assert.equal(sunPath(ms,{day:true}).lunar,value)
  }
  for(const ms of [-2208988800000,0,4123440000000])assert.ok(lunarPhase(ms)>=0&&lunarPhase(ms)<1)
})
test('moonlight dims with cloud and dust; waxing and waning crescents mirror',()=>{
  const light=(p,c=0,d=0)=>nightLight(p,c,d).shine
  assert.equal(light(0),0);assert.equal(light(.5),1);assert.ok(Math.abs(light(.25)-.5)<1e-8)
  assert.ok(light(.5,1)<light(.5,.5)&&light(.5,0,6)<light(.5,0,2))
  for(const p of [.125,.25,.375,.5,.75,.875]){
    let mirror=false,clip=false
    moonCut({translate(){},scale(a){mirror=a===-1},beginPath(){},lineTo(){},arc(){},ellipse(a,b,r){assert.ok(r>0)},closePath(){},clip(){clip=true}},1,2,10,p,nightLight(p,0,0).lit)
    assert.equal(mirror,p>.5);assert.ok(clip)
  }
})
test('work signal is owned by the tile, even on a pinned panorama; unknown is not busy',()=>{
  const a={busy:true,focused:false},b={busy:false,focused:true}
  assert.equal(taskSignal(a,'wide'),false);assert.equal(taskSignal(b,'wide'),false)
  assert.equal(taskSignal(a,'tile'),true);assert.equal(taskSignal(b,'tile'),false)
  a.focused=true;assert.equal(taskSignal(a,'wide'),true)
  for(const m of ['wide','tile']){
    assert.equal(taskSignal(a,m,true),false);assert.equal(taskSignal(a,m,false,true),false)
    for(const busy of [undefined,0,1,'true',null,false])assert.equal(taskSignal({...a,busy},m),false)
  }
})
