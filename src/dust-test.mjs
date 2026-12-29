import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const src=['sky','weather','source','motion'].map(n=>readFileSync(new URL(n+'.js',import.meta.url),'utf8')).join('\n')
const {pmReading,dustLevel,sample,effect,report,parseNow,connectedWeather,airVeil}=Function(src+';return {pmReading,dustLevel,sample,effect,report,parseNow,connectedWeather,airVeil}')()
test('each PM grade uses its own cutoffs, visual subdivisions and rounded display',()=>{
  for(const [key,edges] of [['pm10',[31,56,81,116,151,251]],['pm25',[16,26,36,56,76,126]]]){
    edges.forEach((edge,i)=>{
      assert.equal(pmReading(key,edge-1).level,i)
      assert.equal(pmReading(key,edge-.51).level,i)
      const r=pmReading(key,edge-.5)
      assert.equal(r.text,String(edge));assert.equal(r.level,i+1)
      assert.equal(r.name,['보통','보통','나쁨','나쁨','매우 나쁨','매우 나쁨'][i])
    })
    assert.equal(pmReading(key,0).name,'좋음')
    for(const n of [NaN,'45',null,undefined,-1,Infinity,10001])assert.deepEqual(pmReading(key,n),{text:'—',grade:-1,name:'자료 없음',level:0})
  }
})
test('the worse normalized reading wins; missing and expired air are not clear observations',()=>{
  const time=1800000000,now=time*1000,w={current:{time,weather_code:0},utc_offset_seconds:0}
  for(const [pm10,pm25,level] of [[0,16,1],[70,36,3],[101,75,4],[150,76,5],[251,75,6],[80.5,null,3],[null,125.5,6],[null,null,0]]){
    assert.equal(dustLevel(pm10,pm25),level)
    const weather=parseNow(w,{current:{time,pm10,pm2_5:pm25}},now)
    const api=connectedWeather({version:1,owner:'default',source:'sora-weatherapi',status:'ok',time,pm10,pm25,temp:10,humidity:35,wind:1,cloud:0,intensity:.5,kind:'none',condition:'clear',events:[],day:true,offset:0},now)
    assert.equal(api.dust,level);assert.equal(weather.dust,level)
    assert.equal(report(api,{phase:'낮'})[1],report(weather,{phase:'낮'})[1])
  }
  const stale=parseNow(w,{current:{time:time-7200,pm10:400,pm2_5:200}},now)
  assert.equal(stale.dust,0);assert.match(report(stale,{phase:'낮'})[1],/자료 없음/)
})
test('seven examples: haze-only first step, no particle loop for clear, bounded increasing density',()=>{
  let prev=0
  for(let i=0;i<=6;i++){
    const wx=sample('none',i),fx=effect(wx,true,false)
    assert.equal(wx.dust,i);assert.equal(fx.dust,i<2?0:i)
    let count=0,depth=0,clipped=false
    const c={save(){depth++},restore(){depth--},rect(){},beginPath(){},clip(){clipped=true},ellipse(){count++},fill(){}}
    airVeil(c,1920,1080,1,fx.dust,1,[{left:110,top:0,width:740,height:940}]);assert.equal(depth,0)
    if(i<2)assert.equal(count,0);else assert.ok(clipped&&count>prev&&count<=220)
    prev=count
    for(const k of ['rain','snow'])assert.equal(effect(sample(k,i),false,false).kind,k)
  }
})
