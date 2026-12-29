// No secret, account, session, profile, pointer or draft enters a request.
const places=[['서울',37.6,127],['인천',37.5,126.7],['수원',37.3,127],['성남',37.4,127.1],['고양',37.7,126.8],['용인',37.2,127.2],['춘천',37.9,127.7],['강릉',37.8,128.9],['원주',37.3,127.9],['대전',36.4,127.4],['세종',36.5,127.3],['청주',36.6,127.5],['천안',36.8,127.1],['대구',35.9,128.6],['포항',36,129.4],['울산',35.5,129.3],['부산',35.2,129.1],['창원',35.2,128.7],['광주',35.2,126.9],['전주',35.8,127.1],['목포',34.8,126.4],['여수',34.8,127.7],['제주',33.5,126.5],['서귀포',33.3,126.6]]
function coordinates(lat,lon){
  const parse=(v,max)=>{if(!['number','string'].includes(typeof v)||!/^[-+]?\d{1,3}(\.\d+)?$/.test(String(v).trim())||Math.abs(+v)>max)throw Error('range');return (+v).toFixed(1)}
  return {latitude:parse(lat,90),longitude:parse(lon,180)}
}
const bounded=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi?v:null
// AirKorea concentration bands, each non-clear band split for the artwork only.
// Apply the same rounding to the number, the badge and the scene, regardless of source.
const pmBreaks={pm10:[31,56,81,116,151,251],pm25:[16,26,36,56,76,126]}
const pmGrades=['좋음','보통','나쁨','매우 나쁨']
const pmInks={light:['#0756ae','#006638','#845200','#b11930'],dark:['#82c6ff','#69e2a1','#ffdb62','#ff929b']}
function pmReading(key,value){
  if(bounded(value,0,10000)===null)return {text:'—',name:'자료 없음',grade:-1,level:0}
  const n=Math.round(value),level=pmBreaks[key].filter(start=>n>=start).length,grade=Math.ceil(level/2)
  return {text:String(n),name:pmGrades[grade],grade,level}
}
const dustLevel=(pm,small)=>Math.max(pmReading('pm10',pm).level,pmReading('pm25',small).level)
function parseNow(data,air,now=Date.now()){
  const w=data?.current, a=air?.current, valid=(x,ms)=>x&&Number.isFinite(x.time)&&now-x.time*1000>=-300000&&now-x.time*1000<ms
  if(!valid(w,5400000)||!Number.isInteger(w.weather_code)||!Number.isFinite(data.utc_offset_seconds))throw Error('expired')
  const code=w.weather_code, snow=[71,73,75,77,85,86].includes(code)||w.snowfall>0
  const rain=(code>=51&&code<=67)||(code>=80&&code<=82)||code>=95||w.rain>0||w.showers>0||(!snow&&w.precipitation>0)
  const kind=snow?(rain?'mixed':'snow'):rain?'rain':'none'
  const text=kind==='mixed'?'진눈깨비':snow?'눈':code>=95?'뇌우':rain?(code<=57&&code>=51?'이슬비':code>=80?'소나기':'비'):code>=45?'안개':code===3?'흐림':code===2?'구름 많음':code===1?'구름 조금':code===0?'맑음':'기타'
  const pm=key=>{const n=valid(a,7200000)?bounded(a[key],0,10000):null;return n===null?null:Math.round(n)}
  const pm10=pm('pm10'),pm25=pm('pm2_5'),events=[]
  for(const rise of [true,false])for(const t of (data.daily?.[rise?'sunrise':'sunset']??[]).slice(0,3))if(Number.isFinite(t)&&Math.abs(t-now/1000)<200000)events.push({rise,t})
  events.sort((a,b)=>a.t-b.t)
  const speed=bounded(w.wind_speed_10m,0,400)??0,dir=bounded(w.wind_direction_10m,0,360)??0
  // The horizontal wind used by the particles cannot tell a northerly gale
  // from calm. Retain nullable original readings for transition detection.
  return {kind,text,code,speed:bounded(w.wind_speed_10m,0,400),cover:bounded(w.cloud_cover,0,100),sunlit:w.is_day===1,temp:bounded(w.temperature_2m,-110,70),humidity:bounded(w.relative_humidity_2m,0,100),pm10,pm25,dust:dustLevel(pm10,pm25),cloud:bounded(w.cloud_cover,0,100)??0,
    day:w.is_day===1,events,wind:minmax(-speed*1.35*Math.sin(dir*Math.PI/180),-40,40),intensity:minmax(.45+Math.sqrt(bounded(w.precipitation,0,1000)??0)*.32,.35,1),time:w.time,airTime:valid(a,7200000)?a.time:null,offset:data.utc_offset_seconds}
}
async function weatherAt(point,signal,stationReady){
  async function get(url){
    const r=await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'})
    if(!r.ok)throw Error('service');return r.json()
  }
  let pos,label
  if(point==='ip'){
    const geo=await get('https://get.geojs.io/v1/ip/geo.json')
    pos=coordinates(geo.latitude,geo.longitude)
    const city=typeof geo.city==='string'?geo.city.replace(/[^\p{L} .-]/gu,'').trim().slice(0,24):''
    label=city?'IP · '+city:'IP 추정 지역'
  }else{pos=coordinates(point[1],point[2]);label=point[0]}
  signal.throwIfAborted()
  const common=new URLSearchParams({...pos,timezone:'auto',timeformat:'unixtime'})
  const [weather,air]=await Promise.all([get(`https://api.open-meteo.com/v1/forecast?${common}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,precipitation,rain,showers,snowfall,cloud_cover,is_day&daily=sunrise,sunset&past_days=1&forecast_days=2`),get(`https://air-quality-api.open-meteo.com/v1/air-quality?${common}&current=pm10,pm2_5`).catch(()=>null)])
  signal.throwIfAborted()
  const result={...parseNow(weather,air),label}
  // Same rounded location as the forecast request; never attach it to query results or storage.
  stationReady?.(JSON.stringify([pos.latitude,pos.longitude,label]))
  return result
}
const dustExamples=[[21,9],[44,19],[70,30],[96,42],[132,64],[195,96],[310,160]]
function sample(kind,dust=0){
  const snow=kind==='snow',rain=kind==='rain'
  const [pm10,pm25]=dustExamples[dust]??dustExamples[0]
  return {demo:true,kind,text:snow?'눈':rain?'비':'맑음',temp:snow?-3:rain?12:22,humidity:snow?86:rain?94:52,pm10,pm25,dust:dustLevel(pm10,pm25),cloud:snow?48:rain?84:4,wind:rain?-30:8,intensity:.92,label:'시연'}
}
function airReport(wx){
  const line=(key,label)=>{const r=pmReading(key,wx[key]);return label+' '+r.text+' ('+r.name+')'}
  return line('pm10','PM10')+' · '+line('pm25','PM2.5')+' µg/m³'+(wx.dust?' · 황사 효과 '+wx.dust+'/6':'')
}
const stamp=(sec,offset=0)=>sec==null?'—':new Date((sec+offset)*1000).toISOString().slice(11,16)
const val=(v,suffix='')=>v==null?'—':Math.round(v)+suffix
function report(wx,clock){
  if(!wx)return [clock.phase+' · 소라','설정 › 플러그인 › 소라']
  if(wx.offline){
    if(!wx.hasObservation||wx.expired)return [clock.phase+' · '+wx.label,wx.expired?'관측값 만료':'위치만 적용']
    const unit=(x,s)=>x==null?'—':Number(x.toFixed(1))+s
    return [`${clock.phase} · ${wx.text}  ${unit(wx.temp,'°C')}  습도 ${unit(wx.humidity,'%')}`,airReport(wx)]
  }
  return [`${wx.demo?'시연 · ':''}${clock.phase} · ${wx.text}  ${val(wx.temp,'°C')}  습도 ${val(wx.humidity,'%')}`,airReport(wx)]
}
