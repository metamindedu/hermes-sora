// Decorative episodes, not additional observations. The focused landscape
// determines the illustration; an event ID never contains a station or a date.
const SORA_WEATHER_SCENES={
  lake:['수면에 내린 물새','비가 그치거나 구름이 걷힐 때',840],
  forest:['눈을 털어낸 솔가지','눈이 그쳤을 때',880],
  plum:['꽃잎 사이 빗방울','비가 그쳤을 때',790],
  seoul:['안개 너머 남산','안개가 걷힐 때',470],
  busan:['다리 위 마지막 불빛','날씨 지역의 밤 11시를 지날 때',1380],
  manhattan:['새벽 항구의 예인선','비나 눈이 없는 일출 무렵',365],
  village:['들판을 건너는 바람','비가 시작되거나 바람·구름이 강해질 때',890],
  mill:['풍차에 내려앉은 새','강한 바람이 잦아들고 비·눈이 없을 때',860],
  jeju:['소나기 끝의 현무암','낮에 비가 그치고 안개가 없을 때',995],
  palace:['해 질 녘 두 물결','비나 눈이 없는 일몰 무렵',1075],
  paris:['비 갠 센강의 등불','해 질 무렵 비가 그쳤을 때',1115],
  fuji:['능선을 타는 눈보라','바람이 강해질 때',820]
}
function weatherSceneInfo(kind,id='weather'){
  if(id==='weather-snow'&&kind==='forest')return ['다시 쌓이는 눈','눈이 내리기 시작할 때',930]
  if(id==='weather-fog'&&kind==='seoul')return ['남산을 감싸는 안개','안개가 끼기 시작할 때',425]
  if(id==='weather'&&Object.hasOwn(SORA_WEATHER_SCENES,kind))return SORA_WEATHER_SCENES[kind]
  return null
}
function weatherChoices(kind){
  return ['weather','weather-snow','weather-fog'].filter(id=>weatherSceneInfo(kind,id))
}
function paintWeatherStory(c,args,u){
  const {kind,event}=args
  if(!weatherSceneInfo(kind,event)||!Number.isFinite(u)||u<0||u>1)return
  const opt={...args,refill:event==='weather-snow',fogIn:event==='weather-fog'}
  c.save()
  try{
    if(['lake','plum','jeju','palace'].includes(kind))paintWeatherShore(c,opt,u)
    else if(['forest','village','mill','fuji'].includes(kind))paintWeatherLand(c,opt,u)
    else paintWeatherCity(c,opt,u)
  }finally{c.restore()}
}
