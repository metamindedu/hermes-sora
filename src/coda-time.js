// Durations are the time remaining AFTER the ten-second chapter. Swimming
// continues an existing line of motion, with the last animal entering 1.15 s later.
function codaTime(kind,step,storm=false){
  if(![0,1,2].includes(step))return 0
  switch(kind){
    case 'jeju':return 7900+1150*step
    case 'lake':return 2500+1150*step
    case 'forest':return storm?8000:16000
    case 'seoul':case 'plum':case 'palace':return 6000
    case 'busan':case 'paris':return 5000
    case 'manhattan':case 'mill':return 7000
    case 'village':return 8000
    case 'fuji':return 10000
    default:return 0
  }
}

// One immutable edit list per manual screening, in unscaled story milliseconds.
// Precipitation and the follow-up preference are sampled when the reel starts.
function soraProgram(kind,storm,follow=true){
  let duration=0
  const cuts=Object.freeze([0,1,2].map(step=>{
    const start=duration,extra=follow?codaTime(kind,step,storm):0
    duration+=10000+extra
    return Object.freeze({step,start,end:duration,extra})
  }))
  function at(ms){
    const time=Number.isFinite(ms)?Math.max(0,Math.min(duration,ms)):0
    const cut=cuts.find(item=>time<item.end)??cuts[2]
    return {...cut,ms:time-cut.start}
  }
  return Object.freeze({duration,cuts,at})
}
function chapterOpacity(kind,u,follow){
  // Do not blink the submerged animal out at the boundary between the clocks.
  const swim=follow&&(kind==='jeju'||kind==='lake')
  return Math.max(0,Math.min(1,u*10,swim?1:(1-u)*9))
}
