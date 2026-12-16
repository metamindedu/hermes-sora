
// A preference describes a source, never a credential, observed values or typed coordinates.
const SOURCE_KEY='weather-source-v2'
function sourceName(point){
  if(point==='ip'||point==='weatherapi')return point
  if(places.includes(point))return 'city:'+places.indexOf(point)
  return 'off'
}
function readSource(storage){
  try{
    const unset={},raw=storage.get(SOURCE_KEY,unset)
    // SDK v1.0.4 collapses malformed JSON, inaccessible storage and absence.
    // Check existence only for our exact own key, and fail closed on errors.
    if(raw===unset)return window.localStorage.getItem('hermes.plugin.'+THEME.name+'.'+SOURCE_KEY)===null?'ip':null
    if(raw==='ip'||raw==='weatherapi')return raw
    if(typeof raw==='string'&&/^city:(0|[1-9]\d?)$/.test(raw))return places[Number(raw.slice(5))]??null
  }catch{}
  return null
}
function sourceCaption(point){return point==='ip'?'자동 · IP 지역':point==='weatherapi'?'WeatherAPI.com · 개인 키':point?'자동 · '+point[0]:'자동 날씨 꺼짐'}
function defaultGateway(){
  const a=SDK.host?.state
  return a?.connectionId?.get()==='local'&&a?.gatewayProfile?.get()==='default'&&a?.gateway?.get()==='open'&&!!SDK.host.getGateway?.()
}
function connectedWeather(result,now){
  if(!result||result.version!==1||result.source!=='sora-weatherapi'||result.owner!=='default')return {issue:'연결 모듈 버전 확인'}
  if(result.status!=='ok'){
    const issues={missing:'개인 키 등록 필요',disabled:'키 사용 허용 필요',location:'조회 지역 설정 필요',denied:'키 또는 구독 확인',quota:'호출 한도 확인',stale:'제공 자료 지연',unavailable:'제공처 응답 지연'}
    return {issue:Object.hasOwn(issues,result.status)?issues[result.status]:'연결 모듈 설정 확인',manual:!['stale','unavailable'].includes(result.status)}
  }
  const {time,temp,humidity,pm10,pm25,wind,cloud,intensity,kind,condition,events,day,offset}=result
  const labels={clear:'맑음',partly:'구름 조금',cloud:'흐림',mist:'안개',haze:'연무',rain:'비',snow:'눈',mixed:'진눈깨비',drizzle:'이슬비',storm:'뇌우',other:'기타'}
  const valid=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b
  if(!Number.isInteger(time)||!valid(now-time*1000,-300000,5399999)||!valid(temp,-110,70)||!valid(humidity,0,100)||![pm10,pm25].every(v=>v===null||valid(v,0,10000))||!valid(wind,-40,40)||!valid(cloud,0,100)||!valid(intensity,.3,1)||!['none','rain','snow','mixed'].includes(kind)||!Object.hasOwn(labels,condition)||typeof day!=='boolean'||!valid(offset,-50400,50400)||!Array.isArray(events)||events.length>8||!events.every((e,i)=>typeof e?.rise==='boolean'&&Number.isInteger(e.t)&&Math.abs(e.t-now/1000)<240000&&(!i||events[i-1].t<e.t)))return {issue:'기상 자료 확인 필요'}
  return {keyed:true,label:'WeatherAPI.com',time,airTime:pm10===null&&pm25===null?null:time,temp,humidity,pm10,pm25,dust:dustLevel(pm10,pm25),wind,cloud,intensity,kind,text:labels[condition],events:events.map(({t,rise})=>({t,rise})),day,offset}
}
async function keyRequest(signal){
  signal.throwIfAborted()
  if(!defaultGateway())return {issue:'로컬 default 연결 필요'}
  const pinned=SDK.host.getGateway(),epoch=SDK.gatewayActivationEpoch?.()
  let result
  try{
    const info=await SDK.host.request('runtime.describe',{},6000)
    if(!Array.isArray(info?.capabilities)||!info.capabilities.includes('plugin-rpc-v1'))return {issue:'게이트웨이 RPC 미지원'}
    signal.throwIfAborted()
    if(!defaultGateway()||pinned!==SDK.host.getGateway()||epoch!==SDK.gatewayActivationEpoch?.())return {issue:'로컬 연결 변경됨'}
    result=await SDK.host.request('plugin.sora-weatherapi.current',{profile:'default',expected_profile:'default',version:1},18000)
  }catch{return {issue:'WeatherAPI 모듈 확인'}}
  signal.throwIfAborted()
  if(!defaultGateway()||pinned!==SDK.host.getGateway()||epoch!==SDK.gatewayActivationEpoch?.())return {issue:'로컬 연결 변경됨'}
  return connectedWeather(result,Date.now())
}
