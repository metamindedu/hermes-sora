// The visit has already faded. Follow its moving light and displaced water,
// not a second copy of the vehicle. All distances below are in the tile world.
function paintCityCoda(c,{w,H,kind,day,step,season,storm},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1||![0,1,2].includes(step))return
  if(!['seoul','busan','manhattan','paris'].includes(kind))return
  const {min,max,sin,PI,exp}=Math,s=min(w,H)/100,finale=step===2,alpha=c.globalAlpha
  const ink=day?'#284453':'#182842',blue=day?'#397d91':'#5489a9',red=day?'#cd5846':'#ec8376'
  const paper=day?'#fff5d9':'#d4e5f1',gold=day?'#f7b453':'#ffcf80'
  const foam=season==='winter'?'#e1f5ff':day?'#d7f9f3':'#92d9ee',chop=storm?.23:.13
  function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
  function at(x,y,k=s,dir=1){c.save();c.translate(x,y);c.scale(dir*k,k)}
  function fill(color,a){c.closePath();c.globalAlpha=alpha*a;c.fillStyle=color;c.fill()}
  function cut(color,a,x,y,...p){
    if(!a)return
    c.beginPath();c.moveTo(x,y);for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(color,a)
  }
  function curl(color,a,x,y,b,d,X,Y,r,rx=0){
    if(!a)return
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(b+rx,d-r,X,Y);c.quadraticCurveTo(b-rx,d+r,x,y);fill(color,a)
  }
  function glint(color,a,x,y,r,h){curl(color,a,x-r,y,x,y,x+r,y,h)}
  function arc(color,a,x,y,r,h,from,to,d){
    if(!a)return
    c.beginPath();c.ellipse(x,y,r,h,0,from,to);c.globalAlpha=alpha*a;c.strokeStyle=color;c.lineWidth=d;c.stroke()
  }
  function station(up){
    // Both chapter-three hangers land at once, on separate cables. Trace the
    // last segment of storyArt's quadratic and let the hanger swing die away.
    const peak=w<500?.418:.345,X=w*peak+3.1*s,Y=H*(.484-.01*sin(peak*28))-2*s
    const lift=up&&finale?.068*H:0,x=up?X:.684*w,y=up?Y:.595*H
    const t=.2-.16*ease(u/.55),dx=(.684*w-X)*t,dy=(.595*H-Y)*t*(up?1:-1)
    at(x,y-lift,s,up?1:-1)
    curl(gold,.86,0,0,dx/(2*s),dy/(2*s)+2*t,dx/s,dy/s+4*t*(1-t),.34)
    const sway=.032*sin(19.44*u)*exp(-6*u)*(up?1:-1),settle=sin(12*u)*exp(-5*u)
    c.save();c.rotate(sway)
    cut(ink,.83,-.63,0,.63,0,.14,1.45,-.14,1.45)
    cut(up?red:blue,.78,-2.7,1.24,2.7,1.24,3,3.9,2.25,4.94,-2.25,4.94,-3,3.9)
    glint(paper,.8,0,4.18,2.72,.33);c.restore()
    // The shelter catches the car's three lit bays. One spill shortens at a
    // time, starting on the cable side; the lower stop closes a beat later.
    const delay=finale&&!up?.09:0,roof=1.05+.28*settle
    cut(ink,.9,-2.9,roof+.48,-2.36,roof-.15,2.5,roof-.15,3.26,roof+.48)
    glint(foam,.84,.19,roof,2.66,.27)
    for(let j=0;j<3;j++){
      const v=(1-j)*1.73,on=1-ease((u-.22-delay-.224*j)/.19)
      cut(ink,.89,v-.73,1.82,v+.73,1.82,v+.73,3.5,v-.73,3.5)
      if(!on)continue
      const bottom=1.84+1.64*on,flicker=sin(14*u+j)*.12
      glint(gold,.29*on,v,2.67,1.52+flicker,3.1*on)
      cut(j===1?paper:gold,on,v-.71,1.84,v+.71,1.84,v+.71,bottom,v-.71,bottom)
      cut(gold,.5*on,v-.62,3.48,v+.62,3.48,v+.78,3.48+on*(1.8+flicker),v-.9,3.48+on*1.19)
    }
    const ember=1-ease((u-.77-delay)/.16)
    glint(gold,.84*ember,2.65-4.8*ease(u),4.25,.86+.29*sin(17*u),.37)
    c.restore()
  }
  // Carry the three fractured cabin reflections from the waterline (including
  // storyArt's bob). The light coasts forward while the foam falls astern.
  function reflection(x,y,phase,a){
    for(let j=0;j<3;j++){
      const r=(1.7-.315*j)*(1-.37*u),wave=sin(phase+j)
      glint(j===1?gold:paper,a*(.76+.18*wave),x-1.6+1.7-.315*j+wave,y+.585+j*.52,r,.38-.12*u)
    }
  }
  function cruise(){
    at((step?.323:.673)*w,.796*H,s,step?-1:1)
    const drift=1-exp(-2.1*u),phase=3*PI*u
    // Split the fan into crests. Initially their tips almost touch; the older
    // outer ones slip back faster, leaving gaps and then just flecks of light.
    for(const side of [-1,1])for(let j=0;j<5;j++){
      const q=j/4,wave=sin(phase+1.8*j+side),reach=2.36+2.8*drift
      const x=-j*reach-2.8*drift,y=side*q*(1.18+2.15*drift)+chop*wave*q
      const r=(2.64+1.28*drift)*(1-.54*u),d=side*(.29+.43*drift)
      const a=1-ease((u-.26-.085*j)/.43)
      curl(side<0?foam:paper,.89*a,x,y,x-r*.48,y+d*.91+chop*wave,x-r,y+d,.48-.21*u)
      glint(j%2?paper:foam,.73*a,x-r-.63*drift,y+1.36*d,.51+.27*wave,.25)
    }
    const x=6*(1-exp(-.175*w*u/(6*s))),y=.17*sin(phase)
    reflection(x,y,phase,1-.7*u)
    if(finale)for(let j=0;j<9;j++){
      // Broken reflections of the nine pennants on the westbound passage.
      const a=1-ease((u-.43-j*.026)/.28),wave=sin(phase+j-4)
      const X=x+4-j*(1+drift*1.65),Y=y+.42+.73*wave+drift*(j%3)*.68
      cut([gold,red,paper][j%3],a,X-.68,Y,X+.58,Y-.12,X+.19*wave,Y+.87-.5*u)
    }
    c.restore()
  }
  function harbour(){
    // The empty tug mirrors about .713w. Only the middle visit tows cargo:
    // its transom is 16.6 tug units behind the tug, not at the tow rope.
    const k=.8*s,phase=4.2*PI*u,drift=1-exp(-2.45*u)
    at((finale?.566:.86)*w,.853*H,k,finale?-1:1)
    const x=5*(1-exp(-.189*w*u/(5*k))),y=.17*sin(phase)/.8
    reflection(x,y,phase,1-.68*u)
    for(let j=0;j<4;j++){
      const spin=sin(phase+j*1.6),a=1-ease((u-.15-j*.09)/.49)
      const X=-2.72-2*j-(3+j)*drift,Y=.28+j*.19+chop*spin
      const r=1.12+1.38*drift+.12*spin,h=.49+.81*drift
      arc(j===1?gold:foam,.85*a,X,Y,r,h,.58+.46*spin,4.37+.63*spin,.35-.18*u)
      arc(paper,.77*a,X-.75,Y,r*.68,h*.63,3.82+.41*spin,6.41+.52*spin,.24)
    }
    if(step===1){
      const lag=ease((u-.08)/.92),stern=-16.6+2.5*lag
      for(const side of [-1,1]){
        const h=side*(.64+1.69*lag),v=chop*sin(phase+side),a=1-ease((u-.54)/.48)
        curl(foam,.87*a,stern,0,stern-2.8,h*.84+v,stern-5-7*lag,h,.54-.23*lag)
        arc(paper,.78*a,stern-2-6*lag,v,2.28+1.73*lag,.54+.75*lag,side<0?3.5:.28,side<0?5.78:2.85,.27)
        for(let j=0;j<3;j++)glint(side<0?red:blue,.86*a,stern+(side<0?2.2:5)+.54*sin(phase-j+side),.49+j*.54+v,1.46-.29*j,.39)
      }
    }
    c.restore()
  }
  function landing(){
    // Follow the arch-to-landing diagonal back up the Seine. A short floating
    // pontoon, not a full hull, fits beside the printed boat at .546w.
    const k=.92*s,phase=3*PI*u,drift=1-exp(-2*u)
    at((step?.873:.671)*w,.813*H,k,step?1:-1)
    for(const side of [-1,1])for(let j=0;j<4;j++){
      const t=(j+.63*u)/4,reach=.23+.29*drift,spread=side*(1.92+2.75*drift)
      const dx=spread-.101*w*reach/k,dy=-.105*H*reach/k
      const a=1-ease((u-.21-j*.09)/.39),x=dx*t,y=dy*t
      const r=.42-.21*u
      curl(side<0?paper:foam,.84*a,x,y,x+dx*.13+side*.64,y+dy*.12,x+dx*(.26-.13*u),y+dy*(.26-.13*u),r,r)
    }
    const dock=3.42,v=.17*sin(phase)/.92,arrive=1-exp(-.0505*w*u/(2.18*k))
    reflection(2.18*arrive,1-exp(-.0525*H*u/k)+v,phase,1-.71*u)
    cut(ink,.74,dock-.25,-1.89,dock+.25,-1.89,dock+.31,1.17,dock-.28,1.17)
    cut(step?blue:red,.83,-1,1.33+v,dock+.59,1.18+v,dock+.42,1.85+v,-.52,1.97+v)
    glint(gold,.95,dock,-1.77,.58,.91)
    for(let j=0;j<4;j++){
      const wave=sin(phase*1.3-j),t=u-.115*j
      glint(j%2?paper:gold,.64+.18*wave,dock-.55+wave*.4,2.12+j*.59+v,.98+.18*wave,.34)
      if(t>0){
        const r=1.4+7.3*t,h=.43+1.3*t
        curl(foam,.83*(1-t)*ease(t/.11),dock-r,1.37+v,dock-r,1.37+v+h,dock,1.37+v+h,.31)
      }
    }
    c.restore()
  }
  function arch(){
    // The third launch retreats under the centre arch. Carry the four last
    // ellipses downstream; break each in the shadow before the next one.
    at(.772*w,.708*H)
    const pass=1-exp(-.0525*H*u/s)
    glint(gold,1-ease(u/.47),0,1.13-pass,1.76-1.5*pass,.42-.28*pass)
    for(let j=1;j<=4;j++){
      const t=ease((u-.054*j)/.67),a=1-ease((u-.156*j)/.47)
      const y=(j*.009+.023*u)*H/s,r=.007*w/s+(3.31+.62*j)*(1-exp(-3*u))
      const x=.36*j*u+chop*sin(10*u+j)*u,h=.003*H/s+.26*u
      arc(j%2?gold:foam,.9*a,x,y,r,h,.24*t,PI*(1-.15*t),.28-.13*u)
      arc(paper,.76*a,x,y,r,h,PI+.44*t,2*PI-1.43*t,.2)
      glint(gold,.78*a,x+sin(11*u+j)*r*.53,y+.51*h,.52*r,.38)
    }
    c.restore()
  }
  c.save();c.lineCap='round'
  if(kind==='seoul'){
    if(step!==1)station(true)
    if(step!==0)station(false)
  }else if(kind==='busan')cruise()
  else if(kind==='manhattan')harbour()
  else if(finale)arch()
  else landing()
  c.restore()
}
