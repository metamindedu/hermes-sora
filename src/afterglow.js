// One live feed only. The caller resets on source changes, including auditions.
// Keep just the comparison token, sample watermark and derived paint state.
function soraAfterglow(){
  const minute=60000, gap=45*minute, clamp=v=>Math.min(1,Math.max(0,v))
  let station,stamp,received,fall,trace
  function reset(){station=stamp=received=fall=trace=null}
  reset()
  function remaining(now){return trace.level-(now-received)*trace.rate}
  function observe(wx,now){
    if(!wx||wx.demo||wx.offline||wx.manual||wx.keyed||wx.issue||wx.expired||
       typeof wx.station!=='string'||!wx.station.trim()||!['rain','snow','mixed','none'].includes(wx.kind)||
       !Number.isFinite(now)||!Number.isFinite(wx.time))return reset()
    const at=wx.time*1000
    if(at>now||now-at>gap)return reset()
    if(station!==wx.station)reset()
    if(at===stamp)return // A repeat cannot dry the sky or renew a trace.
    if(stamp!==null&&(at<stamp||now<received)){fall=trace=null;return} // Keep the high-water mark.
    if(stamp!==null&&now-stamp>gap)reset()
    const temp=Number.isFinite(wx.temp)?wx.temp:null
    if(wx.kind!=='none'){
      fall=wx.kind==='mixed'?(temp>1?'slush':'snow'):wx.kind
      trace=null
    }else{
      if(fall)trace={kind:fall==='snow'?'snow':'wet',rain:fall==='rain',start:at}
      else if(trace)trace.level=remaining(now)
      fall=null
      if(trace){
        // Integrate the previous rate before changing it: a colder report cannot
        // put melted snow back. Durations are illustrative, not accumulation data.
        const snow=trace.kind==='snow', t=temp??(snow?1:15)
        const minutes=snow?180/(1+Math.max(0,t)*.24):85/(1+Math.max(0,t)*.055)
        trace.rate=1/(minute*minutes)
        trace.level??=1-(now-at)*trace.rate
        const clear=Number.isFinite(wx.cloud)&&wx.cloud>=0&&!['안개','흐림','구름 많음','기타'].includes(wx.text)
        trace.sun=trace.rain&&clear?clamp((65-wx.cloud)/48)*clamp(1-(wx.dust||0)/4):0
        if(trace.level<=0)trace=null
      }
    }
    station=wx.station;stamp=at;received=now
  }
  function read(now,clock){
    if(!trace||!Number.isFinite(now)||now<received||now-stamp>gap)return null
    const strength=remaining(now)
    if(strength<=0)return null
    const p=clock?.p, low=Number.isFinite(p)&&p>=0&&p<=1?clamp((.24-Math.min(p,1-p))/.14):0
    const daylight=clock?.day&&Number.isFinite(clock.light)?clamp(clock.light):0
    const rainbow=daylight*trace.sun*low*clamp(1-(now-trace.start)/(30*minute))*strength
    return {kind:trace.kind,strength,rainbow}
  }
  return {reset,observe,read}
}

// CSS-pixel coordinates in paintSky's clipped print, before the lower veil.
function paintAfterglow(c,{w,H,kind,day},trace){
  if(!trace||!(trace.strength>0)||!(w>0&&H>0))return
  const snow=trace.kind==='snow', strength=Math.min(1,trace.strength), unit=Math.min(w,H)
  const white=day?'#fffaf0':'#c4ddf3', blue=day?'#abccdd':'#7e9ebd', gold=day?'#fff0bd':'#ffce94'
  c.save()
  if(!snow&&day&&trace.rainbow>0){
    // A washed-out fragment, tapering away before the skyline and the greeting.
    const left=['seoul','busan','fuji'].includes(kind), r=Math.min(w*.37,H*.34)
    const x=left?w*.07:w*.93, y=.115*H, width=r*.014
    c.save();c.translate(x,y+r);if(!left)c.scale(-1,1)
    c.globalAlpha=.26*Math.min(1,trace.rainbow);c.lineWidth=width*1.1
    for(const [i,color] of ['#ff8177','#ffbb70','#ffed89','#88e4bf','#85c9ff','#c1a3f5'].entries()){
      const tint=c.createLinearGradient(0,-r,0,-r*.36)
      tint.addColorStop(0,color+'00');tint.addColorStop(.38,color);tint.addColorStop(1,color+'00')
      c.strokeStyle=tint;c.beginPath();c.arc(0,0,r-width*i,-1.42,-.36);c.stroke()
    }
    c.restore()
  }
  function cut(color,opacity,...xy){
    c.globalAlpha=opacity*strength;c.fillStyle=color;c.beginPath();c.moveTo(xy[0],xy[1])
    for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
    c.closePath();c.fill()
  }
  // Taper each piece towards its own footing as it thaws or dries.
  function patch(x,y,rx,ry,slope=0){
    const shrink=.4+.6*strength
    c.save();c.translate(x,y);c.transform(rx*shrink,slope*shrink,0,ry*shrink,0,0)
    cut(snow?blue:'#102d48',snow?.74:.46,-1,0,-.61,-.55,.55,-.46,1,.04,.41,.32,.16,.22,-.58,.37)
    if(snow){
      cut(white,.87,-1,0,-.73,-.4,-.61,-.38,-.38,-.89,.18,-1,.36,-.63,.64,-.54,1,.04,.12,-.17,-.37,.08)
      cut(blue,.56,.18,-1,.36,-.63,.64,-.54,1,.04,.46,-.24)
    }else{
      cut(blue,.49,-.93,0,-.42,-.36,.07,-.24,.3,-.37,.82,-.07,.24,.08,-.24,.22)
      cut(white,.72,-.77,-.01,-.52,-.18,.09,-.1,-.28,.01)
      cut(gold,.59,.06,.17,.48,.05,.67,.16,.31,.23)
    }
    c.restore()
  }
  // Two or three broken reflections at open water, never a continuous band.
  function glints(u,v,size){
    const x=w*u,y=H*v,r=Math.min(w*size,H*.14)
    for(const [i,a] of [0,.36,-.24,.12,-.51].entries()){
      const b=y+[0,.045,.14,.18,.29][i]*r,d=(i%2?.28:.52)*r,t=Math.max(.7,r*.023)
      const X=x+a*r
      cut(i===1||i===4?gold:white,.54,X-d,b,X,b-t,X+d,b-.31*t,X+.21*d,b+t*.42)
    }
  }
  if(['lake','forest','plum'].includes(kind)){
    // Two pine-covered spits; the cabin only exists above sky.js's size cutoff.
    for(const [u,v,b] of [[.047,.87,.04],[.136,.894,.044],[.178,.887,.014],[.845,.888,.024],[.925,.865,.045],[.98,.883,.018]])
      patch(w*u,H*v,w*b,unit*b*.33)
    if(snow&&w>315&&H>140){
      const s=Math.min(H*.056,w*.101)
      patch(.216*w+.77*s,.866*H-.89*s,.32*s,.16*s)
      patch(.216*w+1.02*s,.866*H-.65*s,.23*s,.12*s)
    }
    if(!snow){glints(.318,.917,.081);glints(.783,.908,.072);glints(.155,.944,.052)}
  }else if(['seoul','busan','manhattan'].includes(kind)){
    // Han and Gwangan decks are level. Brooklyn falls towards the left bank.
    const rise=kind==='manhattan'?Math.min(H,w*.82):0
    const deck=kind==='seoul'?.774*H:kind==='busan'?.729*H-.071*Math.min(H,w*.91):.71*H+.111*rise
    for(const [u,b] of [[.066,.054],[.145,.013],[.315,.038],[.42,.052],[.604,.067],[.72,.024],[.875,.058],[.965,.018]])
      patch(w*u,deck-.088*rise*u,w*b,unit*(.003+b*.064),-.088*rise*b)
    if(!snow){glints(.147,.852,.096);glints(.603,.887,.086);glints(.899,.838,.067)}
  }else if(kind==='village'){
    // Water collects along the wheel tracks and in low spots between furrows.
    for(const [u,v,b] of [[.18,.818,.056],[.28,.834,.023],[.067,.93,.051],[.334,.918,.042],[.696,.865,.059],[.805,.83,.024],[.9,.921,.074],[.788,.943,.035]])
      patch(w*u,H*v,w*b,unit*b*.3)
    for(const t of [.56,.72,.89]){
      const u=.49+.067*Math.sin(2*Math.PI*(t-.12))*(.42+.58*t)+.025*t
      patch(w*u,H*(.566+.451*t),w*t*t*.042,unit*t*.013)
    }
    if(snow)for(const [u,v,k] of [[.243,.665,.138],[.36,.629,.077],[.813,.657,.121]]){
      const b=Math.min(k*H,w*.114)
      patch(w*u,H*v-.663*b,.335*b,.145*b)
    }
  }else if(kind==='mill'){
    // Field beds end at the sinuous *left* edge of the canal in postcards.js.
    for(const [t,u,b] of [[.42,.15,.078],[.5,.47,.049],[.65,.33,.069],[.78,.087,.067],[.8,.54,.052],[.89,.29,.042]])
      patch(w*u,H*(.664+.336*t),w*b,unit*b*.21,H*.013*(.4+t)*b)
    if(!snow)for(const t of [.45,.62,.79]){
      const mid=.68+.18*Math.sin(t*2.45)-.01*t*t
      glints(mid,.664+.336*t,.155*t*t)
    }
  }else if(kind==='jeju'){
    // Turf below the lighthouse and the nearer basalt headland.
    for(const [u,v,b] of [[.168,.617,.036],[.237,.625,.019],[.285,.608,.022],[.04,.841,.032],[.108,.862,.029],[.169,.916,.041]])
      patch(w*u,H*v,w*b,unit*b*.35)
    if(!snow){glints(.603,.815,.069);glints(.708,.876,.085);glints(.907,.784,.057)}
  }else if(kind==='palace'){
    const b=Math.min(w*.84,H*1.08)
    for(const [u,v,r] of [[-.133,-.406,.078],[.069,-.398,.114],[.223,-.327,.05],[-.24,-.287,.057],[-.308,-.013,.092],[.27,-.014,.138]])
      patch(w*.48+u*b,H*.718+v*b,r*b,b*(v<-.1?.021:.011))
    if(!snow){glints(.213,.838,.062);glints(.794,.855,.063);glints(.374,.91,.079)}
  }else if(kind==='paris'){
    // Near embankment, then small catches along the arched bridge parapet.
    for(const [u,v,b] of [[.038,.878,.032],[.11,.895,.038],[.182,.935,.046],[.242,.957,.024]])
      patch(w*u,H*v,w*b,unit*b*.32)
    const deck=unit*.079
    for(const q of [.105,.34,.63,.864])
      patch(w*(.532+.48*q),H*.644-deck*(.29-.1*Math.abs(q*2-1)),w*.037,deck*.057,deck*(q<.5?-.0154:.0154))
    if(!snow){glints(.314,.859,.083);glints(.473,.917,.086);glints(.817,.781,.09)}
  }else if(kind==='fuji'){
    const b=Math.min(H*.269,w*.293)
    for(let j=0;j<5;j++)patch(w*.791,H*.677-b*(.204+j*.144),b*(.16-.02*j),b*.034)
    if(snow){
      // Lower gullies, below the interactive, sweepable cap.
      const f=Math.min(H*.357,w*.414)
      c.save();c.translate(w*.392,H*.669);c.scale(f,f)
      cut(white,.77,-.43,-.488,-.55,-.39,-.52,-.39,-.773,-.233,-.58,-.391)
      cut(white,.65,-.12,-.468,-.16,-.327,-.235,-.241,-.164,-.389)
      cut(blue,.89,.373,-.462,.57,-.297,.688,-.255,.529,-.351)
      c.restore()
    }else{glints(.173,.728,.075);glints(.583,.787,.082);glints(.84,.752,.062)}
  }
  c.restore()
}
