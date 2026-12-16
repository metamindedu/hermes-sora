// UTC Unix ms, degrees north/east. The three days are local *mean* solar
// days (4 minutes per degree), not civil dates. No device clock or zone.
function localSolar(now,lat,lon){
  // Keep the short orbital series within roughly ten centuries of J2000
  // (UTC years 1000–3000); intended for modern dates, not historical timing.
  if(!Number.isFinite(now)||now < -30610224000000||now >= 32535216000000||
     !Number.isFinite(lat)||Math.abs(lat)>90||!Number.isFinite(lon)||Math.abs(lon)>180)
    throw new RangeError('Invalid solar time or coordinates')

  const {sin,cos,PI}=Math, rad=PI/180, seconds=86400
  const north=sin(lat*rad), horizontal=Math.abs(lat)===90?0:cos(lat*rad)
  const east=lon===-180?180:lon
  // Standard upper-limb sunrise: solar centre at -0.833° on a level horizon.
  // Elevation, terrain and actual refraction are unknown; grazing times in
  // particular can vary greatly. UTC approximates both UT1 and ephemeris time.
  const horizon=sin(-0.833*rad)
  function height(t){
    // Meeus low-precision apparent Sun, recomputed at each candidate instant.
    const d=t/seconds-10957.5, T=d/36525 // days, centuries since J2000 noon
    const mean=280.46646+T*(36000.76983+0.0003032*T)
    const anomaly=rad*(357.52911+T*(35999.05029-0.0001537*T))
    const centre=(1.914602-T*(0.004817+0.000014*T))*sin(anomaly)
      +(0.019993-0.000101*T)*sin(2*anomaly)+0.000289*sin(3*anomaly)
    const node=rad*(125.04-1934.136*T), nutation=-0.00478*sin(node)
    const lambda=rad*(mean+centre-0.00569+nutation)
    const tilt=rad*(23.4392911-T*(0.01300417+T*(0.000000164-0.000000504*T))+0.00256*cos(node))
    const sidereal=280.46061837+360.98564736629*d+T*T*(0.000387933-T/38710000)
    const theta=rad*(sidereal+nutation*cos(tilt)+east)
    // Sun direction dotted with the local zenith gives sin(altitude), without
    // division by cos(latitude) or clamping nonexistent polar hour angles.
    return north*sin(tilt)*sin(lambda)
      +horizontal*(cos(theta)*cos(lambda)+sin(theta)*cos(tilt)*sin(lambda))-horizon
  }

  const ts=now/1000, offset=east*240
  const start=(Math.floor((ts+offset)/seconds)-1)*seconds+Math.ceil(-offset)
  const end=start+3*seconds, events=[]
  // Do not assume two crossings per day. An interval's linear interpolation
  // error is <= max|height''| * width²/8. In days, rotation contributes about
  // (2π * 1.003)² times horizontal; allow for orbital motion and margin too.
  // Only prune intervals safely on one side: even brief polar dips can have
  // the same sign at both ends. Visit left first for strict chronological order.
  const curvature=42*horizontal+0.002
  function scan(a,ha,b,hb){
    const above=hb>=0, width=b-a
    if(width===1){
      // First whole Unix second in the new state; sub-second dips are unresolved.
      if((ha>=0)!==above) events.push({rise:above,t:b})
      return
    }
    if((ha>=0)===above && Math.min(Math.abs(ha),Math.abs(hb))>curvature*(width/seconds)**2/8) return
    const mid=a+Math.floor(width/2), hm=height(mid)
    scan(a,ha,mid,hm)
    scan(mid,hm,b,hb)
  }
  const initial=height(start-1)
  scan(start-1,initial,end-1,height(end-1))
  let day=initial>=0
  for(const event of events){
    if(event.t>ts) break
    day=event.rise
  }
  return {events,day}
}
