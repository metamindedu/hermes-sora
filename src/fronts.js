// A short-lived comparison of two actual Open-Meteo reports. Never persist
// observations, coordinates or event history. A missing field is not zero.
function soraFronts(){
  const minute=60000,limit=45*minute
  let prior=null
  function reset(){prior=null}
  function observe(wx,station,now){
    const result={}
    if(!wx||wx.demo||wx.keyed||wx.offline||wx.manual||wx.issue||typeof station!=='string'||!station.trim()||
       !Number.isFinite(now)||!Number.isFinite(wx.time)||wx.time*1000>now||now-wx.time*1000>limit||
       !['rain','snow','mixed','none'].includes(wx.kind)||!Number.isInteger(wx.code)||
       ![0,1,2,3,45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99].includes(wx.code)){
      reset();return result
    }
    const at=wx.time*1000,was=prior
    if(was&&station===was.station&&at===was.at)return result
    if(was&&station===was.station&&(at<was.at||now<was.received)){reset();return result}
    const wind=Number.isFinite(wx.speed)&&wx.speed>=0&&wx.speed<=400?wx.speed:null
    const cloud=Number.isFinite(wx.cover)&&wx.cover>=0&&wx.cover<=100?wx.cover:null
    const fog=wx.code===45||wx.code===48,kind=wx.kind
    const continuous=was&&station===was.station&&at-was.at<=limit&&now-was.received<=limit&&now-was.at<=limit
    // A gap in the speed field is not a lull. Keep the latch, not a made-up
    // reading: gust/calm below still require two adjacent measured speeds.
    const latched=!!(continuous&&was.windy)
    const windy=wind===null?latched:wind>=30||(latched&&wind>18)
    prior={station,at,received:now,kind,fog,wind,windy,cloud,offset:wx.offset}
    if(!continuous)return result
    const dry=kind==='none',rainEnds=dry&&was.kind==='rain',snowEnds=dry&&was.kind==='snow'
    const gust=wind!==null&&was.wind!==null&&!was.windy&&wind>=30
    const calm=wind!==null&&was.wind!==null&&was.windy&&wind<=18
    const cloudy=cloud!==null&&was.cloud!==null&&cloud>=70&&cloud-was.cloud>=30
    const clearing=cloud!==null&&was.cloud!==null&&cloud<=40&&was.cloud-cloud>=30
    const solar=Array.isArray(wx.events)?wx.events.filter(e=>Number.isFinite(e?.t)&&typeof e.rise==='boolean'):[]
    const crosses=rise=>solar.some(e=>e.rise===rise&&was.at<e.t*1000&&e.t*1000<=at)
    const evening=solar.some(e=>!e.rise&&at>=e.t*1000-60*minute&&at<=e.t*1000+150*minute)
    if(dry&&!fog&&(rainEnds||clearing))result.lake='weather'
    if(snowEnds)result.forest='weather'
    if(was.kind==='none'&&kind==='snow')result.forest='weather-snow'
    if(rainEnds){
      result.plum='weather'
      if(!fog&&wx.sunlit===true)result.jeju='weather'
      if(evening)result.paris='weather'
    }
    if(fog!==was.fog&&dry)result.seoul=fog?'weather-fog':'weather'
    if(gust)result.leafGust=true
    if(gust)result.fuji='weather'
    if(calm&&dry)result.mill='weather'
    if(gust||cloudy||(was.kind==='none'&&kind==='rain'))result.village='weather'
    if(dry&&crosses(true))result.manhattan='weather'
    if(dry&&crosses(false))result.palace='weather'
    // The last light is fictional; use the station's offset, not the PC clock.
    if(Number.isInteger(wx.offset)&&Math.abs(wx.offset)<=14*3600&&was.offset===wx.offset){
      const local=at+wx.offset*1000,edge=Math.floor(local/86400000)*86400000+23*3600000
      if(local>=edge&&was.at+wx.offset*1000<edge)result.busan='weather'
    }
    return result
  }
  return {observe,reset}
}
