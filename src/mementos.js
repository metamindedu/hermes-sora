// Same normalized follow-up for the panorama, split tiles and cached gallery.
function paintMemento(c,args,u){
  const {kind,w,H,step,storm}=args
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>=1)return
  const duration=codaTime(kind,step,storm)
  if(!duration)return
  c.save()
  try{
    if(kind==='jeju'||kind==='lake'){
      // Per-swimmer fades are synchronized with their dives. No static wash.
      swimOn(c,args,10000+u*duration)
    }else{
      const t=Math.min(1,(1-u)/.12)
      c.globalAlpha*=t*t*(3-2*t)
      if(['busan','paris','manhattan','seoul'].includes(kind))paintCityCoda(c,args,u)
      else paintNatureCoda(c,args,u)
    }
  }finally{c.restore()}
}
