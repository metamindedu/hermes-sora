// One absolute visit clock for every cut of the same world. The caller owns
// the tile transform, playback policy and the duration after the ten-second cut.
function paintSequence(c,args,ms){
  const {w,H,kind,step,event,extra=0}=args
  if(![w,H,ms,extra].every(Number.isFinite)||w<=0||H<=0||ms<0||extra<0)return
  if(!event&&![0,1,2].includes(step))return
  if((event==='return'||event==='leaves')&&ms<10000){
    const u=ms/10000
    draw(paintKeepsakeVisit,u,chapterOpacity(kind,u,false));return
  }
  if(event&&event.startsWith('weather')&&ms<10000){
    const u=ms/10000
    draw(paintWeatherStory,u,chapterOpacity(kind,u,false));return
  }
  const follow=!event&&extra>0,swim=kind==='jeju'||kind==='lake'
  function draw(painter,u,weight=1){
    c.save()
    try{c.globalAlpha*=weight;painter(c,args,u)}finally{c.restore()}
  }
  // Distance in ms from the join. Zero speed there, normal speed and no
  // time debt at the far end of the ramp. Sampling needs no previous frame.
  function ramp(t,span){
    if(t>=span)return t
    const v=t/span
    return t*v*(2-v)
  }
  if(ms>=10000){
    const elapsed=ms-10000
    if(follow&&elapsed<extra)draw(paintMemento,(swim?elapsed:ramp(elapsed,400))/extra)
    return
  }
  const u=ms/10000
  // Preserve the opening, the entire standalone fade and each swimmer's
  // uninterrupted dive. Only replace the outgoing fade for the other codas.
  if(!follow||swim||u<=.5){
    draw(event?paintSpecial:storyArt,u,chapterOpacity(kind,u,follow))
    return
  }
  // Let the actors reach their actual end positions. The first coda frame
  // is anchored there (both Fuji lenses and both Namsan stops included).
  const left=10000-ms,t=Math.max(0,1-left/720),mix=t*t*(3-2*t)
  draw(storyArt,left>=1000?u:1-ramp(left,1000)/10000,1-mix)
  if(mix>0)draw(paintMemento,0,mix)
}
