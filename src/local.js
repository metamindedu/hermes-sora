// Offline observation. Never reuse raw coordinates as a network request or a cache key.
const observations=[['unset','관측 안 함','none',0],['clear','맑음','none',6],['cloud','흐림','none',88],['drizzle','이슬비','rain',74],['rain','비','rain',92],['snow','눈','snow',68],['mix','진눈깨비','mixed',82]]
function makeLocal(fields,now){
  function num(k,label,min,max,required=false){
    const raw=String(fields[k]??'').trim()
    if(!raw&&!required)return null
    if(!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(+raw)||+raw<min||+raw>max)throw Error(`${label}: ${min}~${max} 범위의 숫자를 입력하세요.`)
    return +raw
  }
  const manual=fields.city==='custom', place=places[Number(fields.city)]
  if(!manual&&!place)throw Error('지역을 선택하세요.')
  const lat=manual?num('lat','위도',-90,90,true):place[1],lon=manual?num('lon','경도',-180,180,true):place[2]
  const selected=observations.find(o=>o[0]===fields.sky)
  if(!selected)throw Error('날씨를 선택하세요.')
  const temp=num('temp','기온',-100,70),humidity=num('humidity','습도',0,100),pm10=num('pm10','PM10',0,10000),pm25=num('pm25','PM2.5',0,10000)
  return {lat,lon,label:manual?'지정 좌표':place[0],time:Math.floor(now/1000),selected,temp,humidity,pm10,pm25,hasObservation:selected[0]!=='unset'||[temp,humidity,pm10,pm25].some(v=>v!==null)}
}
function offlineWeather(record,now){
  const {time,lat,lon,label,hasObservation}=record,age=now/1000-time,expired=hasObservation&&(age>=3600||age<0)
  const [,text,kind,cloud]=expired?observations[0]:record.selected
  const {temp=null,humidity=null,pm10=null,pm25=null}=expired?{}:record
  const solar=localSolar(now,lat,lon)
  return {...solar,offline:true,label,time,expired,hasObservation,text:expired?'입력 만료':text,kind,cloud,temp,humidity,pm10,pm25,wind:0,intensity:record.selected[0]==='drizzle'?.32:.85,dust:dustLevel(pm10==null?null:Math.round(pm10),pm25==null?null:Math.round(pm25))}
}
function localClock(seconds){return new Date(seconds*1000).toTimeString().slice(0,5)}
function nextSun(wx,now){const e=wx.events.find(e=>e.t>now/1000);return e?`${e.rise?'일출':'일몰'} ${localClock(e.t)}`:wx.day?'해가 떠 있음':'해가 져 있음'}
function offlineCaption(wx,now){return [wx.expired?'재입력 필요':wx.hasObservation?'직접 입력 '+localClock(wx.time):'오프라인',nextSun(wx,now)].join(' · ')}
