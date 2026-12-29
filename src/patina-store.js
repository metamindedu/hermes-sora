// Only an explicit opt-in for a saved preset can keep one decorative print.
// The existing weather preference is authoritative; no location is copied.
const PATINA_PERMISSION='patina-allow-v1',PATINA_PRINT='patina-print-v1'
function soraAlbum(storage){
  const engine=soraPatina()
  let ticket=null,lastTime=null,lastStation=null,hydrated=false,warning=false
  function permission(){
    try{
      const id=storage.get(PATINA_PERMISSION,null)
      return typeof id==='string'&&/^[0-9a-f-]{36}$/i.test(id)?id:null
    }catch{return null}
  }
  function matches(point){
    try{return Array.isArray(point)&&places.includes(point)&&readSource(storage)===point}catch{return false}
  }
  function write(k,v){
    try{storage.set(k,v);return JSON.stringify(storage.get(k,null))===JSON.stringify(v)}catch{return false}
  }
  function reset(){engine.reset();lastTime=lastStation=null;hydrated=false}
  function bind(point){
    reset();ticket=matches(point)?permission():null
  }
  function forget(){
    reset();ticket=null
    const revoked=write(PATINA_PERMISSION,false),removed=write(PATINA_PRINT,false)
    warning=!revoked||!removed
    return !warning
  }
  function enable(point){
    if(!matches(point))return false
    // Revoke before enabling a new generation. A late print from an old window
    // can never grant consent or be restored under the new generation.
    if(!forget())return false
    const id=crypto.randomUUID()
    if(!write(PATINA_PERMISSION,id)){warning=true;return false}
    ticket=id;return true
  }
  function confirmed(point){return !!ticket&&permission()===ticket&&matches(point)}
  function observe(wx,station,now,point){
    if(!wx||wx.issue||wx.demo||wx.keyed||wx.offline||wx.manual||wx.expired||!station||
       !Number.isFinite(wx.time)||!Number.isFinite(now)||now<wx.time*1000||now-wx.time*1000>2700000){reset();return}
    try{
      if(ticket&&!confirmed(point)){reset();ticket=null}
      if(!hydrated){
        hydrated=true
        if(ticket){
          const entry=storage.get(PATINA_PRINT,null)
          if(entry?.ticket===ticket)engine.restore(entry.picture,now)
        }
      }
      // The watermark is never saved. Duplicate polling cannot add precipitation.
      if(lastStation===station&&lastTime!==null&&wx.time<=lastTime)return
      lastStation=station
      engine.observe(wx,station,now);lastTime=wx.time
      if(!confirmed(point))return
      const picture=engine.export(now)
      warning=!write(PATINA_PRINT,picture?{ticket,picture}:false)
    }catch{reset();warning=true}
  }
  return {observe,bind,forget,enable,reset,permission,confirmed,read:now=>engine.read(now),get warning(){return warning}}
}
