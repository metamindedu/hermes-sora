import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const js=['sky.js','weather.js'].map(f=>readFileSync(new URL(f,import.meta.url),'utf8')).join('\n')
const api=Function('fetch',js+';return {weatherAt,sunPath,parseNow,dustLevel,coordinates,report}')
const {weatherAt,sunPath,parseNow,dustLevel,coordinates,report}=api(globalThis.fetch)
for(const q of [null,false,'',NaN,91,Infinity,'1e2'])assert.throws(()=>coordinates(q,2))
assert.deepEqual(coordinates('37.5723',126.984),{latitude:'37.6',longitude:'127.0'})
for(const [p,f,n] of [[80,35,2],[81,0,3],[0,36,3],[151,null,5],[null,76,5],[null,null,0],[32,76,5],[251,9,6],[80.5,35.49,3]])assert.equal(dustLevel(p,f),n)
const now=Date.now(),time=Math.floor(now/1000)
for(const [code,kind] of [[0,'none'],[45,'none'],[53,'rain'],[71,'snow'],[85,'snow'],[95,'rain']]){
 const w={current:{weather_code:code,time,is_day:1},utc_offset_seconds:0}
 const q=parseNow(w,null,now);assert.equal(q.kind,kind);assert.equal(q.pm25,null);assert.equal(q.dust,0)
 assert.throws(()=>parseNow(w,null,now+5500000))
}
const events=[-18,-6,6,18,30].map((n,i)=>({t:time+n*3600,rise:i%2===0}))
for(const [n,phase] of [[-6,'일몰'],[0,'밤'],[6,'일출'],[12,'낮'],[18,'일몰'],[22,'밤']])assert.equal(sunPath((time+n*3600)*1000,{events}).phase,phase)
const ctl=new AbortController();let count=0
const test=api(async(url,init)=>{count++;assert.equal(init.credentials,'omit');assert.equal(init.referrerPolicy,'no-referrer');assert.equal(init.redirect,'error');assert.equal(init.cache,'no-store');assert.equal(url,'https://get.geojs.io/v1/ip/geo.json');return {ok:true,json(){ctl.abort();return {latitude:'1',longitude:'2'}}}})
await assert.rejects(test.weatherAt('ip',ctl.signal));assert.equal(count,1)
console.log('PASS bounds, dust, WMO, stale, phases, IP cancellation')
if(process.argv.includes('--live')){const result=await weatherAt(['Seoul',37.6,127],new AbortController().signal);assert.equal(result.events.length,6);for(const k of ['pm10','pm25','humidity','temp'])assert.ok(Number.isFinite(result[k]));console.log('Live public city, NOT device:',report(result,sunPath(Date.now(),result)),new Date(result.time*1000).toISOString())}
