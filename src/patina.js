// One live Open-Meteo feed. The host owns source resets, season and opt-in.
// These are paint strengths, not estimates of snow depth or accumulated rain.
function soraPatina(){
  const minute=60000,interval=15*minute
  const life={snow:48*60,wet:8*60,leaves:24*60},layers=Object.keys(life)
  const maxGrade={snow:16,wet:7,leaves:3}
  const clamp=x=>Math.max(0,Math.min(1,x))
  const field=(x,min,max,fallback)=>Number.isFinite(x)&&x>=min&&x<=max?x:fallback
  const empty=()=>({snow:0,wet:0,leaves:0,shift:0})
  let station,stamp,clock,base,paint,until,grade,drift
  function clear(){paint=empty();until={};grade={};drift=0;base=0}
  function reset(){station=null;stamp=clock=-1;clear()}
  reset()

  // Reads do not integrate frame by frame. Remember the clock high-water mark
  // so a rollback cannot bring back a layer that has already expired.
  function advance(now){
    if(!Number.isSafeInteger(now)||now<0||now>8640000000000000||now<clock)return false
    clock=now;return true
  }
  function fade(from,to,end,power){
    return to>=end?0:Math.pow((end-to)/(end-from),power)
  }
  function project(now){
    const p=empty()
    for(const k of layers)if(paint[k])p[k]=paint[k]*fade(base,now,until[k]*minute,grade[k])
    // A report moves the scatter over time, not in a jump. Don't extrapolate
    // an old wind indefinitely. Only the resulting position may leave memory.
    if(p.leaves)p.shift=paint.shift+drift*clamp((now-base)/(45*minute))
    return p
  }
  function read(now){return advance(now)?project(now):empty()}

  function observe(wx,id,now){
    if(!advance(now)||!wx||wx.demo||wx.offline||wx.manual||wx.keyed||wx.issue||wx.error||wx.expired||
       typeof id!=='string'||!id.trim()||!['none','rain','snow','mixed'].includes(wx.kind)||
       !Number.isFinite(wx.time))return clear()
    const at=wx.time*1000
    if(at<0||at>now||now-at>45*minute)return clear()
    if(station!==null&&station!==id){clear();stamp=-1}
    station=id
    if(at<=stamp)return

    // Settle all old paint under its OLD rates before changing the weather.
    // The remaining-time ratio composes across reports, even at different
    // redraw frequencies. Only a new deposit moves that layer's deadline.
    const p=project(now)
    const temp=field(wx.temp,-110,70,wx.kind==='snow'||wx.kind==='mixed'?0:12)
    const wind=field(wx.wind,-40,40,0)/40
    const breeze=clamp(field(wx.speed,0,400,Math.abs(wind)*30)/30)
    const cloud=field(wx.cover,0,100,field(wx.cloud,0,100,60))
    const sun=(wx.sunlit??wx.day)===true?1-cloud/100:0
    const dry=1-field(wx.humidity,0,100,70)/100
    const snow=wx.kind==='snow'||(wx.kind==='mixed'&&temp<=1)
    const rain=wx.kind==='rain'||(wx.kind==='mixed'&&!snow)
    grade={
      snow:1+Math.min(15,Math.floor(Math.max(0,temp)*.72+sun*1.6+breeze+(rain?2:0))),
      wet:1+Math.floor(clamp((temp+5)/40)*1.5+dry*2+sun*1.5+breeze*1.5),
      leaves:1+Math.floor(breeze*2)
    }
    // No backfilling an unattended night. A close pair of samples earns only
    // its elapsed fraction of one normal refresh. Expiry is bucketed down to
    // half-hours, never later than the limit even for delayed observations.
    const step=stamp<0?1:clamp((at-stamp)/interval)
    function add(k,dose){
      const end=Math.floor(at/(30*minute))*30+life[k]
      const amount=step*dose*fade(at,now,end*minute,grade[k])
      p[k]+=amount*(1-p[k]);until[k]=end
    }
    const strength=field(wx.intensity,0,1,.55)
    if(snow)add('snow',.12+.26*strength)
    if(rain)add('wet',.32+.43*strength)
    if(wx.kind==='none'&&breeze>0)add('leaves',.035+.14*breeze)
    drift=p.leaves?.6*wind*(1-Math.sign(wind)*p.shift):0
    paint=p;base=now;stamp=at
  }

  // A closed, flat, numeric schema. No station, observation time, weather
  // fields, direction of motion or event history. All times are epoch minutes.
  const fields=['saved','shift',...layers.flatMap(k=>[k,k+'Until',k+'Grade'])]
  const hundredths=x=>Math.trunc(x*100+Math.sign(x)*1e-10)/100||0
  function snapshot(now){
    if(!advance(now))return null
    const saved=Math.floor(now/minute),p=project(Math.max(base,saved*minute))
    const s={saved,shift:0}
    for(const k of layers){
      s[k]=hundredths(p[k])
      s[k+'Until']=s[k]?until[k]:0
      s[k+'Grade']=s[k]?grade[k]:0
    }
    if(s.leaves)s.shift=hundredths(p.shift)
    return layers.some(k=>s[k])?s:null
  }
  function restore(raw,now){
    clear();station=null;stamp=-1
    if(!advance(now))return false
    const s={}
    try{
      if(!raw||typeof raw!=='object'||Array.isArray(raw)||Reflect.ownKeys(raw).length!==fields.length)return false
      const proto=Object.getPrototypeOf(raw)
      if(proto&&Object.getPrototypeOf(proto)!==null)return false
      for(const key of fields){
        const d=Object.getOwnPropertyDescriptor(raw,key)
        if(!d?.enumerable||!Number.isFinite(d.value))return false
        s[key]=d.value
      }
    }catch{return false}
    if(!Number.isSafeInteger(s.saved)||s.saved<0||s.saved>Math.floor(now/minute)||
       Math.abs(s.shift)>1||s.shift!==hundredths(s.shift)||(!s.leaves&&s.shift))return false
    for(const k of layers){
      const n=s[k],end=s[k+'Until'],rate=s[k+'Grade']
      if(n<0||n>1||n!==hundredths(n)||!Number.isInteger(rate)||!Number.isSafeInteger(end))return false
      if(n===0){if(end||rate)return false}
      else if(rate<1||rate>maxGrade[k]||end%30||end<=s.saved||end>s.saved+life[k])return false
    }
    for(const k of layers)if(s[k+'Until']*minute>now){
      paint[k]=s[k];until[k]=s[k+'Until'];grade[k]=s[k+'Grade']
    }
    if(!layers.some(k=>paint[k]))return false
    if(paint.leaves)paint.shift=s.shift
    base=s.saved*minute
    // Bind on the first valid report, even if it is a cached repeat. A report
    // from the saved minute or earlier must not deposit a second time.
    stamp=(s.saved+1)*minute-1
    return true
  }
  return {observe,read,reset,restore,export:snapshot}
}
