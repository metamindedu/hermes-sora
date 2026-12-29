import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const read=n=>readFileSync(new URL(n+'.js',import.meta.url),'utf8')
const {soraFronts,parseNow}=vm.runInNewContext(['fronts','sky','weather'].map(read).join('\n')+';({soraFronts,parseNow})')
const start=Date.UTC(2026,11,29,1,0)/1000
function fixture(){
 const feed=soraFronts()
 function take(delta,code=0,other={},place='A',lag=0){
   const time=start+delta*60
   const wx=parseNow({utc_offset_seconds:32400,current:{time,is_day:1,weather_code:code,wind_speed_10m:5,wind_direction_10m:0,cloud_cover:5,...other}},null,time*1000)
   return {...feed.observe(wx,place,time*1000+lag)}
 }
 return {take,feed}
}
test('rain, snow, mixed and fog edges: one station, no false first visit or repeated sample',()=>{
 const {take}=fixture()
 assert.deepEqual(take(0,61),{})
 assert.deepEqual(take(0,0),{})
 assert.deepEqual(take(15),{plum:'weather',lake:'weather',jeju:'weather'})
 assert.deepEqual(take(30),{});assert.deepEqual(take(45,71),{forest:'weather-snow'})
 assert.deepEqual(take(60),{forest:'weather'});assert.deepEqual(take(75,45),{seoul:'weather-fog'})
 assert.deepEqual(take(90,48),{});assert.deepEqual(take(105),{seoul:'weather'})
 assert.deepEqual(take(120,80),{village:'weather'});assert.deepEqual(take(135,71,{rain:1}),{})
 assert.deepEqual(take(150),{})
})
test('real speed, not signed screen wind; hysteresis spans intervening observations',()=>{
 const {take}=fixture(),speed=(d,v)=>take(d,1,{wind_speed_10m:v,wind_direction_10m:0})
 speed(0,12);assert.deepEqual(speed(15,30),{leafGust:true,fuji:'weather',village:'weather'})
 assert.deepEqual(speed(30,26),{});assert.deepEqual(speed(45,32),{});assert.deepEqual(speed(60,21),{})
 assert.deepEqual(speed(75,18),{mill:'weather'});assert.deepEqual(speed(90,14),{})
 speed(105,45);assert.deepEqual(speed(120,null),{});assert.deepEqual(speed(135,9),{})
})
test('a missing wind reading cannot rearm a gale; only a measured lull or a new baseline can',()=>{
 const {take}=fixture(),speed=(d,v,place='A')=>take(d,1,{wind_speed_10m:v},place)
 const gust={leafGust:true,fuji:'weather',village:'weather'}
 assert.deepEqual([12,31,null,24,31].map((v,i)=>speed(i*15,v)),[{},gust,{},{},{}])
 assert.deepEqual(speed(75,18),{mill:'weather'});assert.deepEqual(speed(90,30),gust)
 for(const [t,v] of [[105,null],[120,null],[135,19],[150,35],[165,null],[180,18]])assert.deepEqual(speed(t,v),{})
 assert.deepEqual(speed(195,31),gust)
 assert.deepEqual(speed(210,null),{});assert.deepEqual(speed(225,24,'B'),{});assert.deepEqual(speed(240,31,'B'),gust)
 assert.deepEqual(speed(300,24,'B'),{});assert.deepEqual(speed(315,30,'B'),gust)
})
test('cloud change requires both original readings; missing values do not mean a clear sky',()=>{
 const {take}=fixture(),cloud=(d,v)=>take(d,1,{cloud_cover:v})
 cloud(0,38);assert.deepEqual(cloud(15,71),{village:'weather'});assert.deepEqual(cloud(30,null),{})
 assert.deepEqual(cloud(45,87),{});assert.deepEqual(cloud(60,30),{lake:'weather'})
 assert.deepEqual(cloud(75,50),{});assert.deepEqual(cloud(90,68),{})
})
test('sunrise/sunset use supplied epochs; Paris needs evening rain; 23:00 belongs to the selected station',()=>{
 const samples=(rise,old,kind,events=true)=>{
   const book=soraFronts(),pair={time:start,code:old==='rain'?61:0,kind:old,offset:0}
   book.observe(pair,'x',start*1000)
   const wx={...pair,time:start+900,kind,code:kind==='rain'?61:0,events:events?[{t:start+430,rise}]:[]}
   return {...book.observe(wx,'x',wx.time*1000)}
 }
 assert.deepEqual(samples(true,'none','none'),{manhattan:'weather'})
 assert.deepEqual(samples(false,'none','none'),{palace:'weather'})
 assert.deepEqual(samples(false,'rain','rain'),{})
 assert.deepEqual(samples(false,'rain','none'),{plum:'weather',lake:'weather',paris:'weather',palace:'weather'})
 assert.deepEqual(samples(false,'none','none',false),{})
 const {take}=fixture();take(765);assert.deepEqual(take(780),{busan:'weather'});assert.deepEqual(take(795),{})
 const foreign=fixture();foreign.take(765);assert.deepEqual(foreign.take(780,0,{},'B'),{})
})
test('disconnected, reset, changed, stale and invalid observations cannot be bridged',()=>{
 for(const flag of ['issue','demo','offline','manual','keyed']){
  const {take,feed}=fixture();take(0,61);feed.observe({[flag]:true},'A',start*1000);assert.deepEqual(take(15),{})
 }
 const {take,feed}=fixture();take(0,61);assert.deepEqual(take(15,0,{},'B'),{})
 take(30,61);feed.reset();assert.deepEqual(take(45),{})
 take(60,61);assert.deepEqual(take(106),{});take(120,61);assert.deepEqual(take(135,0,{},'A',-1),{})
 take(150,61);assert.deepEqual(take(149),{});assert.deepEqual(take(165),{})
 take(180,61);assert.deepEqual(take(195,999),{});assert.deepEqual(take(210),{})
 take(225,61);assert.deepEqual(take(240,0,{},'A',31*60000),{})
})
