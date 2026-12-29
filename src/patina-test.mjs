import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const source=name=>readFileSync(new URL(name,import.meta.url),'utf8')
const context={Date:undefined,Math:Object.assign(Object.create(Math),{random:()=>assert.fail('random')})}
vm.runInNewContext(source('patina.js'),context)
const {soraPatina}=context
const now=m=>1800000000000+60000*m
const sample=(m,kind='none',extra={})=>Object.freeze({time:now(m)/1000,kind,temp:-4,humidity:90,intensity:.8,...extra})
const zero={snow:0,wet:0,leaves:0,shift:0}
const json=x=>JSON.parse(JSON.stringify(x))
function start(kind,more={},delay=0){
  const s=soraPatina()
  s.observe(sample(0,kind,more),'A',now(delay));return s
}
function check(p){
  assert.deepEqual(Object.keys(p).sort(),['leaves','shift','snow','wet'])
  for(const k of Object.keys(p))assert.ok(p[k]<=(1)&&p[k]>=(k==='shift'?-1:0),k)
  if(!p.leaves)assert.equal(p.shift,0)
}

test('standalone, empty, detached results and reset',()=>{
  assert.deepEqual(Object.keys(context).sort(),['Date','Math','soraPatina'])
  const s=soraPatina()
  assert.deepEqual(Object.keys(s).sort(),['export','observe','read','reset','restore'])
  assert.deepEqual({...s.read(now(0))},zero);assert.equal(s.export(now(0)),null)
  s.observe(sample(0,'snow'),'A',now(0));s.read(now(0)).snow=99
  assert.ok(s.read(now(0)).snow<1)
  s.reset();assert.deepEqual({...s.read(now(0))},zero)
  s.observe(sample(0,'rain'),'B',now(0));assert.ok(s.read(now(0)).wet>0)
})

test('actual parseNow units; snow and rain accumulate, mixed follows temperature',()=>{
  const parse=vm.runInNewContext(source('weather.js')+';parseNow',{minmax:(n,a,b)=>Math.min(b,Math.max(a,n))})
  for(const [code,key] of [[75,'snow'],[61,'wet']]){
    const s=soraPatina()
    for(const m of [0,15,30]){
      const wx=parse({utc_offset_seconds:32400,current:{time:now(m)/1000,weather_code:code,precipitation:2,
        temperature_2m:-2,wind_direction_10m:270,wind_speed_10m:12,relative_humidity_2m:82,cloud_cover:85}},null,now(m))
      const before=s.read(now(m))[key]
      s.observe(Object.freeze(wx),'A',now(m));assert.ok(s.read(now(m))[key]>before)
    }
  }
  assert.ok(start('mixed',{temp:1}).read(now(0)).snow>0)
  assert.ok(start('mixed',{temp:2}).read(now(0)).wet>0)
  assert.ok(start('rain',{intensity:1}).read(now(0)).wet>start('rain',{intensity:.4}).read(now(0)).wet)
})

test('elapsed not redraw count; no duplicate, older report or long gap can backfill deposits',()=>{
  const a=start('snow'),b=start('snow')
  for(let i=0;i<=30;i++)a.read(now(i))
  a.observe(sample(0,'rain',{temp:60}),'A',now(30))
  a.observe(sample(-1,'none',{wind:40}),'A',now(30))
  assert.deepEqual(a.read(now(40)),b.read(now(40)))
  const close=start('snow'),normal=start('snow')
  close.observe(sample(1,'snow'),'A',now(1));normal.observe(sample(15,'snow'),'A',now(15))
  assert.ok(close.read(now(15)).snow<normal.read(now(15)).snow)
  a.observe(sample(3000,'snow'),'A',now(3000));assert.equal(a.read(now(3000)).snow,start('snow').read(now(0)).snow)
  assert.deepEqual(start('rain',{},40).read(now(40)),start('rain').read(now(40)))
})

test('snow survives a cold night, water dries in hours; new weather changes only future decay',()=>{
  const cold=start('snow'),warm=start('snow',{temp:14}),wet=start('rain')
  assert.ok(cold.read(now(24*60)).snow>.05)
  assert.equal(cold.read(now(48*60)).snow,0)
  const before=warm.read(now(120)).snow
  assert.ok(before<start('snow').read(now(120)).snow)
  warm.observe(sample(120),'A',now(120));assert.equal(warm.read(now(120)).snow,before)
  assert.ok(warm.read(now(240)).snow<before)
  const damp=wet.read(now(180)).wet
  assert.ok(damp>.1)
  for(const more of [{humidity:10},{temp:35},{speed:40},{sunlit:true,cover:0}]){
    const quick=start('rain',more);assert.ok(quick.read(now(180)).wet<damp)
    const low=quick.read(now(210)).wet
    quick.observe(sample(210),'A',now(210));assert.equal(quick.read(now(210)).wet,low)
  }
  assert.equal(wet.read(now(480)).wet,0)
  const s=start('snow',{},25)
  s.observe(sample(42,'rain'),'A',now(42));assert.ok(s.read(now(42)).snow>0)
  assert.equal(s.read(now(42+480)).wet,0);assert.equal(s.read(now(2880)).snow,0)
})

test('horizontal leaf movement eases through reversals, then stops and expires',()=>{
  const s=start('none',{wind:40})
  const first=s.read(now(0)),mid=s.read(now(15)),end=s.read(now(30))
  assert.ok(first.leaves>0&&first.shift===0&&mid.shift>0&&mid.shift<end.shift&&end.shift<1)
  s.observe(sample(30,'none',{wind:-40}),'A',now(30))
  assert.ok(s.read(now(30)).leaves>first.leaves);assert.equal(s.read(now(30)).shift,end.shift)
  assert.ok(s.read(now(35)).shift<end.shift)
  const west=s.read(now(75)).shift
  assert.ok(west<0);assert.equal(s.read(now(120)).shift,west)
  assert.deepEqual({...s.read(now(1470))},zero)
})

test('bad feeds, station changes and rollback fail closed; no resurrection on replay',()=>{
  for(const bad of [null,{manual:true},{demo:true},{offline:true},{keyed:true},{issue:true},{expired:true},
    {error:true},{time:NaN},{time:Infinity},{time:now(16)/1000},{time:now(-31)/1000},{kind:'hail'}]){
    const s=start('rain');s.observe(bad&&sample(15,'snow',bad),'A',now(15));assert.deepEqual({...s.read(now(15))},zero)
    s.observe(sample(0,'rain'),'A',now(15));assert.equal(s.export(now(15)),null)
  }
  for(const id of ['',null,42,' ',{}]){
    const s=start('rain');s.observe(sample(15,'snow'),id,now(15));assert.deepEqual({...s.read(now(15))},zero)
  }
  const s=start('snow');s.observe(sample(0,'rain'),'B',now(0));assert.deepEqual(s.read(now(0)),start('rain').read(now(0)))
  s.read(now(480));assert.deepEqual({...s.read(now(10))},zero);assert.equal(s.export(now(10)),null)
  s.observe(sample(15,'rain'),'B',now(15));assert.deepEqual({...s.read(now(490))},zero)
  for(const bad of [null,NaN,Infinity,-1,'1'])assert.deepEqual({...s.read(bad)},zero)
})

function decorated(){
  const s=soraPatina()
  for(const [m,kind] of [[1,'snow'],[16,'rain'],[31,'none']]){
    const wx=sample(m,kind,{wind:-26.2,temp:-5.25,humidity:93.4,label:'private',latitude:37.6})
    s.observe(wx,'private-station',now(m+2))
  }
  return s
}
test('only quantized paint, minute deadlines and decay grades cross the boundary',()=>{
  const s=decorated(),at=now(48)+23456,snap=s.export(at)
  const keys=['saved','shift','snow','snowUntil','snowGrade','wet','wetUntil','wetGrade','leaves','leavesUntil','leavesGrade']
  assert.deepEqual(Object.keys(snap).sort(),keys.sort());assert.equal(snap.saved,Math.floor(at/60000))
  for(const k of keys){
    if(k in zero)assert.equal(snap[k],Math.round(snap[k]*100)/100)
    else assert.ok(Number.isSafeInteger(snap[k])&&snap[k]>=1&&snap[k]<=snap.saved+2880)
  }
  for(const n of [-26.2,-5.25,93.4,37.6,now(31)/1000])assert.ok(!Object.values(snap).includes(n))
  const r=soraPatina(),copy=json(snap);assert.equal(r.restore(copy,at),true)
  snap.snow=copy.snow=1;assert.ok(s.export(at).snow<1&&r.read(at).snow<1)
  for(const key in zero)assert.ok(Math.abs(r.read(at)[key]-s.read(at)[key])<.02)
  const first=r.read(at);r.observe(sample(45,'rain'),'bound',at);assert.deepEqual(r.read(at),first)
  r.observe(sample(60),'bound',now(60));assert.ok(r.read(now(60)).snow>0)
  r.observe(sample(75),'other',now(75));assert.deepEqual({...r.read(now(75))},zero)
})

test('restore ages each layer separately; fresh saves cannot roll its lifetime forward',()=>{
  let s=decorated()
  const first=json(s.export(now(50)))
  for(const m of [60,120,240,480,600,1440,1470,1800,2400]){
    const copy=json(s.export(now(m))),r=soraPatina()
    assert.equal(r.restore(copy,now(m)),true)
    for(const key of ['snow','wet','leaves']){
      assert.ok(r.read(now(m))[key]<=s.read(now(m))[key]+1e-10)
      if(copy[key])assert.equal(copy[key+'Until'],first[key+'Until'])
      if(now(m)>=first[key+'Until']*60000)assert.equal(r.read(now(m))[key],0)
    }
    assert.ok(r.read(now(m)).snow>0);s=r
  }
  assert.equal(s.export(now(2880)),null);assert.equal(soraPatina().restore(first,now(2880)),false)
  const late=soraPatina();assert.equal(late.restore(first,now(1440)),true)
  assert.equal(late.read(now(1440)).wet,0);assert.ok(late.read(now(1440)).snow<first.snow)
})

test('strict closed schema: reject extra, missing, inherited, accessor, malformed and future values',()=>{
  const raw=json(decorated().export(now(50))),without={...raw};delete without.snow
  let called=false
  const accessor=Object.defineProperty({...raw},'wet',{get(){called=true;return .5}})
  const forged=[null,[],{},without,'{}',accessor,Object.assign(Object.create({station:'x'}),raw),
    new Proxy(raw,{ownKeys(){throw Error('bad')}}),...[{station:'x'},{saved:raw.saved+1},{saved:raw.saved+.1},
      {saved:-1},{saved:NaN},{wet:'0.5'},{leaves:Infinity},{snow:-.01},{wet:1.01},{snow:.456},{shift:-2},
      {leaves:0,leavesGrade:0,leavesUntil:0},{snowGrade:17},{wetGrade:1.2},{leavesGrade:null},{wetUntil:raw.saved},
      {wetUntil:raw.wetUntil+600},{snowUntil:raw.snowUntil+.5},{wet:0}].map(edit=>({...raw,...edit}))]
  for(const bad of forged){
    const s=soraPatina();assert.equal(s.restore(bad,now(50)),false);assert.deepEqual({...s.read(now(50))},zero)
  }
  assert.equal(called,false)
})

test('bounded over sustained wind, saturation, missing metrics and repeated rate changes',()=>{
  const s=soraPatina()
  for(let i=0;i<1000;i++){
    const m=i*15,kind=['snow','rain','none'][Math.floor(i/70)%3]
    const extra=i%7?{wind:i%200<100?40:-40,intensity:1}:{wind:Infinity,speed:-1,temp:NaN,humidity:[],intensity:1e308}
    s.observe(sample(m,kind,extra),'A',now(m));check(s.read(now(m)));check(s.read(now(m+14)))
    const snap=json(s.export(now(m+14)))
    if(snap){assert.equal(Object.keys(snap).length,11);assert.equal(soraPatina().restore(snap,now(m+14)),true)}
  }
})
