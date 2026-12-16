import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import test from 'node:test'
import vm from 'node:vm'

const source=file=>readFileSync(new URL(file,import.meta.url),'utf8')
// No ambient clock, local zone, DST lookup or network in the calculation.
const box=vm.createContext({Date:undefined,Intl:undefined})
vm.runInContext(source('solar.js'),box,{filename:'solar.js'})
const {localSolar}=box
const sky=vm.createContext({})
vm.runInContext(source('sky.js'),sky,{filename:'sky.js'})
const utc=Date.parse

function check(now,lat,lon){
  const result=localSolar(now,lat,lon), {day,events}=result
  assert.equal(typeof day,'boolean')
  assert.ok(Array.isArray(events))
  const solarDay=t=>Math.floor((t+lon*240)/86400)
  for(const [i,event] of events.entries()){
    assert.equal(typeof event.rise,'boolean')
    assert.ok(Number.isSafeInteger(event.t))
    assert.ok(Math.abs(solarDay(event.t)-solarDay(now/1000))<=1)
    if(i){
      assert.ok(events[i-1].t<event.t)
      assert.notEqual(events[i-1].rise,event.rise)
    }
    assert.equal(localSolar(event.t*1000-1,lat,lon).day,!event.rise)
    assert.equal(localSolar(event.t*1000,lat,lon).day,event.rise)
  }
  assert.equal(sky.sunPath(now,result).day,day)
  return result
}

function near(event,iso){
  assert.ok(Math.abs(event.t-utc(iso)/1000)<120,`${new Date(event.t*1000).toISOString()} vs ${iso}`)
}

test('only localSolar is exposed; input bounds are strict and non-coercing',()=>{
  assert.equal(typeof localSolar,'function')
  for(const bad of [null,false,'0',undefined,NaN,Infinity,-Infinity,Number.MAX_VALUE]){
    for(const args of [[bad,0,0],[0,bad,0],[0,0,bad]])
      assert.throws(()=>localSolar(...args),{name:'RangeError'})
  }
  for(const sign of [-1,1]){
    assert.throws(()=>localSolar(0,sign*90.001,0),{name:'RangeError'})
    assert.throws(()=>localSolar(0,0,sign*180.001),{name:'RangeError'})
  }
  const first=Date.UTC(1000,0,1), end=Date.UTC(3001,0,1)
  assert.throws(()=>localSolar(first-1,0,0),{name:'RangeError'})
  assert.throws(()=>localSolar(end,0,0),{name:'RangeError'})
  for(const t of [first,0,end-1]) assert.equal(localSolar(t,0,0).events.length,6)
  assert.deepEqual(Object.keys(box).sort(),['Date','Intl','localSolar'])
})

// Rough independent checks, not measured observations. At a solstice take
// declination ±23.44°, equation of time -1.9 / +1.7 minutes. UTC noon in
// minutes is 720 - 4*lon - E; add/subtract 4*acos((sin(-.833°)-sin(lat)*
// sin(dec))/(cos(lat)*cos(dec))) in degrees. Allow 2 min for rounding/drift.
test('Seoul, Greenwich and Sydney: both solstices, UTC dates and sunPath phases',()=>{
  for(const [lat,lon,noon,rise,set] of [
    [37.5665,126.978,'2026-06-21T03:00Z','2026-06-20T20:11Z','2026-06-21T10:57Z'],
    [37.5665,126.978,'2026-12-22T03:00Z','2026-12-21T22:43Z','2026-12-22T08:17Z'],
    [51.48,0,'2026-06-21T12:00Z','2026-06-21T03:43Z','2026-06-21T20:21Z'],
    [-33.87,151.21,'2026-12-22T02:00Z','2026-12-21T18:41Z','2026-12-22T09:06Z']
  ]){
    const result=check(utc(noon),lat,lon), {events}=result
    assert.equal(result.day,true)
    assert.equal(events.length,6)
    assert.equal(events[2].rise,true)
    near(events[2],rise); near(events[3],set)
    assert.equal(sky.sunPath(events[2].t*1000,result).phase,'일출')
    assert.equal(sky.sunPath(events[3].t*1000,result).phase,'일몰')
    assert.equal(sky.sunPath(utc(noon),result).phase,'낮')
    assert.equal(check(utc(noon)+43200000,lat,lon).day,false)
  }
})

test('equinox UTC, date line and year rollover retain adjacent solar days',()=>{
  const midnight=utc('2026-03-20T00:00Z')
  const zero=check(midnight,0,0)
  assert.equal(zero.day,false)
  near(zero.events[2],'2026-03-20T06:04Z'); near(zero.events[3],'2026-03-20T18:11Z')
  const east=check(midnight,0,180)
  assert.equal(east.day,true)
  assert.deepEqual(east,check(midnight,0,-180))
  near(east.events[2],'2026-03-19T18:04Z'); near(east.events[3],'2026-03-20T06:11Z')
  for(const lon of [-179.9,179.9,-74,127]){
    const boundary=Date.UTC(2027,0,1)-lon*240000
    const before=check(boundary-1,25,lon), after=check(boundary,25,lon)
    assert.equal(before.events.length,6); assert.equal(after.events.length,6)
    assert.deepEqual(before.events.slice(2),after.events.slice(0,4))
    assert.equal(after.day,false)
  }
})

test('polar summer/winter: no synthetic events, either hemisphere',()=>{
  for(const lat of [-90,-78,-69.65,69.65,78,90]){
    for(const month of [5,11]){
      const now=Date.UTC(2026,month,21,12)
      const result=check(now,lat,18.96)
      assert.equal(result.events.length,0)
      assert.equal(result.day,(lat>0)===(month===5))
      assert.equal(sky.sunPath(now,result).glow,0)
    }
  }
})

test('single seasonal crossings at the pole and brief near-tangent daylight',()=>{
  for(const [date,rise] of [['2026-03-18T18:00Z',true],['2026-09-25T18:00Z',false]]){
    const result=check(utc(date),90,0)
    assert.equal(result.events.length,1)
    assert.equal(result.events[0].rise,rise)
    assert.equal(result.day,rise)
  }
  // Near 90° - 23.44° + 0.833°, sunlight lasts only minutes between full hours.
  const noon=utc('2026-12-22T11:42Z')
  const {events,day}=check(noon,67.39,4)
  assert.equal(day,true)
  assert.equal(events.length,6)
  assert.ok(events[3].t-events[2].t<15*60)
  assert.equal(check(noon,67.45,4).events.length,0)
})
