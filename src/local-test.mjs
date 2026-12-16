import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const code=['sky.js','weather.js','local.js','solar.js'].map(f=>readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')
const {makeLocal,offlineWeather,sunPath,report}=Function('fetch',code+';return {makeLocal,offlineWeather,sunPath,report}')(()=>{throw Error('unexpected network')})
const date=Date.parse('2026-12-16T03:00:00Z'),f={city:'custom',lat:'37.5665',lon:'126.9780',sky:'rain',temp:'0',humidity:'94',pm10:'81'}
for(const bad of [{lat:91},{lon:''},{temp:'nan'},{pm25:'-1'},{humidity:101},{sky:'X'}])assert.throws(()=>makeLocal({...f,...bad},date))
const rec=makeLocal(f,date);assert.equal(rec.lat,37.5665);assert.equal(rec.lon,126.978)
for(const [age,expired] of [[-1,true],[0,false],[3599,false],[3600,true],[86400,true]]){
 const now=date+age*1000,wx=offlineWeather(rec,now);assert.equal(wx.expired,expired);assert.equal(wx.kind,expired?'none':'rain');assert.equal(wx.temp,expired?null:0);assert.equal(wx.dust,expired?0:1);assert.equal(wx.pm25,null);assert.ok(wx.events.length>=2);assert.equal(sunPath(now,wx).day,true)
}
const fixed=makeLocal({city:'0',sky:'unset'},date),wx=offlineWeather(fixed,date);assert.equal(wx.hasObservation,false);assert.ok(report(wx,sunPath(date,wx)).join().includes('위치만 적용'))
console.log('PASS local-only bounds, fractional location, missing vs zero, age, next day, no network')