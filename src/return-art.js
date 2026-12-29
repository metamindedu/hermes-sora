// A return is one new visit per print, independent of the chapter on the bookmark.
// The player supplies the tile transform, both fades and the ten-second clock.
function paintReturn(c,{kind,w,H,day,season,wind},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1)return
  if(!['lake','forest','plum','mill','jeju','palace'].includes(kind))return
  const {min,max,sin,cos,PI}=Math,s=min(w,H)/100
  const air=Number.isFinite(wind)?max(-1,min(1,wind/40)):0
  const ink=day?'#20394c':'#15253f',paper=day?'#fff7de':'#e3f2ff',gold=day?'#ffb743':'#ffd183'
  const foam=day?'#e1fffa':'#b9edff',slate=day?'#63869b':'#799cb9',rust=day?'#ac5032':'#bb6250'
  const leaf=season==='winter'?'#bfdcdd':season==='autumn'?'#e7994d':season==='summer'?'#68a779':'#abd473'
  function ease(a,b,t=u){const p=min(1,max(0,(t-a)/(b-a)));return p*p*(3-2*p)}
  function pulse(a,b,d,e,t=u){return ease(a,b,t)*(1-ease(d,e,t))}
  function at(x,y,k=1,dir=1){c.save();c.translate(x,y);c.scale(dir*k,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  function stroke(col,d){c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function oval(col,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);fill(col)}
  function cut(col,...p){
    c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(col)
  }
  function line(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);stroke(col,d)
  }
  function slip(col,x,y,a,b,X,Y,h){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b-h,X,Y);c.quadraticCurveTo(a,b+h,x,y);fill(col)
  }
  c.save();c.lineCap='round';c.lineJoin='round'
  if(kind==='lake'){
    // Two ducklings fan out in depth. Re-sample their tracks behind them so
    // the old forks stay in the lake, rather than swinging with the birds.
    const room=min(.21*w,.228*w-12.65*s)
    function lane(i,t){
      const fork=pulse(.09,.45,.59,.95,t),near=i===2
      const dx=i?(near?10.3-4.85*ease(.24,.85,t):7.3-3*fork):0
      const dy=i?(near?1.83+1.95*fork:-1.21-2.79*fork):.43*sin(7*t)
      return [.585*w-room*(1-t)-s*dx,.812*H+s*(dy+.13*sin(31*t+2*i))]
    }
    for(const i of [1,0,2]){
      const [x,y]=lane(i,u),k=s*(i===1?.62:i?.71:1)
      const [a,b]=lane(i,max(0,u-.14)),[X,Y]=lane(i,max(0,u-.3))
      at(x,y,k)
      for(const side of [-1,1]){
        const tip=(X-x)/k-3.31,h=(Y-y)/k+side*1.83,m=(a-x)/k-2,n=(b-y)/k+side*.97
        slip(ink+'89',1,.07,m,n+.19,tip,h,.48)
        slip(foam,1,0,m,n,tip,h,.25)
        slip(foam,tip+.47,h+.43,tip+1.69,h+.16,tip+3.26,h+.21,.22)
      }
      oval(ink+'71',-.27,.22,i?2.69:3.48,.41)
      const dip=.15*sin(24*u+i)+.54*pulse(.5+i*.08,.57+i*.08,.6+i*.08,.67+i*.08)
      if(!i){
        cut(ink,-4.55,-2.52,-.7,-1.63,.42,0,-2.77,-.37)
        c.beginPath();c.moveTo(-3.76,-1.78);c.quadraticCurveTo(-1.3,-2.83,2.79,-1.94)
        c.quadraticCurveTo(3.9,.15,.29,.06);c.quadraticCurveTo(-2.62,.15,-3.76,-1.78);fill(paper)
        c.beginPath();c.moveTo(.1,-2.04);c.lineTo(1.33,-3.52+dip);c.lineTo(2.68,-3.12+dip)
        c.quadraticCurveTo(4.46,-.34,1.81,-.13);c.quadraticCurveTo(.36,-.39,.1,-2.04);fill(rust)
        slip(ink,-3.83,-1.76,-.53,-1.13,1.2,-1.61,1.19)
        slip('#4377bb',-3.54,-1.52,-2.17,-.92,-.66,-1.13,.47)
        slip('#b2ab96',-3.3,-1.79,-.04,-3,1.27,-1.51,.83)
        line(paper,.32,1.1,-3.08+dip,1.89,-2.54+dip,2.91,-2.86+dip)
      }else{
        cut(rust,-3.18,-2.25,-.2,-1.23,-1.49,-.16)
        oval(gold,0,-1.21,2.48,1.31)
        slip('#a6613d',-2.45,-1.72,-.62,-2.31,1,-1.27,1.14)
        slip(paper,-1.93,-.97,.06,.1,2.24,-.61,.59)
      }
      at(i?1.44:1.99,(i?-2.74:-3.81)+dip);c.rotate(.38*dip)
      oval(i?gold:day?'#106057':'#268381',0,0,1.41,1.29)
      slip(i?rust:'#75c99d',-1.18,-.66,-.41,-1.86,1.32,-.32,.41)
      if(i)slip(ink,-1.27,-.05,-.14,-.48,.64,-.16,.42)
      cut(i?'#e57932':gold,1.21,-.24,i?2.42:3.06,.09,i?2.14:2.89,.41,1.16,.29)
      oval(paper,.54,-.24,.29);oval(ink,.61,-.23,.19);c.restore()
      slip(foam,-3.16,.08,.73,.26,3.45,-.04,.21);c.restore()
    }
  }else if(kind==='forest'){
    // On the right bank the grown, still spotted yearling now leads. It
    // springs up the slope, looks back and waits for the doe to catch up.
    const hop=ease(.13,.4),wait=pulse(.34,.46,.59,.73),go=ease(.65,1)
    const unit=min(.00925*w,s),run=min(.031*w,7*s),hill=dx=>.868*H-.47*min(H,w)*dx/w
    for(const young of [false,true]){
      const walk=young?.58*hop+.42*go:.69*ease(.04,.61)+.31*go
      const k=unit*(young?.92:1.07),dx=(young?8.51:0)*unit+run*walk
      const x=.844*w+dx,y=hill(dx)
      const jump=young?sin(PI*hop):0,stride=sin(walk*PI*5)*(1-.69*wait),beat=sin(21*u+Number(young))
      const coat=young?'#e5a35f':day?'#bb6738':'#cd8054',shade=young?'#a45837':'#864431'
      at(x,y,k);oval(ink+'8c',0,.02,3.37-.68*jump,.35)
      c.translate(0,-2.31*jump)
      for(const side of [-1,1])for(const end of [-1,1]){
        const X=end*1.61+side*.34,foot=X+end*(.83*stride*side+1.08*jump)
        const knee=X-end*.38+.41*stride*side,Y=-.15-.56*max(0,side*end*cos(walk*PI*5))-.47*jump
        cut(side<0?shade:coat,X-.39,-3.79,X+.47,-3.62,knee+.2,-1.92,foot+.12,Y,foot-.15,Y,knee-.21,-1.9)
        cut(ink,foot-.16,Y-.23,foot+.13,Y-.21,foot+.29,Y+.13,foot-.19,Y+.14)
      }
      at(-2.38,-4.14);c.rotate(.31*beat)
      slip(paper,.19,.55,-.76,.07,-1.16,-1.03,.84);c.restore()
      const back=-5.36+.12*beat
      c.beginPath();c.moveTo(-2.61,-3.18);c.bezierCurveTo(-3.36,back,-.78,back,2.04,-4.91)
      c.bezierCurveTo(3.65,-2.18,.39,-2.06,-1.01,-2.58);c.lineTo(-2.23,-2.36);fill(coat)
      slip(paper,-1.87,-2.82,.43,-2.49,2,-3.11,.45)
      slip(gold,-2.63,-4.35,-1.03,back-.29,1.83,-4.92,.21)
      if(young)for(let j=0;j<7;j++)oval(paper,-1.96+j*.48,-4.36+(j%2)*.57+.09*sin(j),.16)
      const turn=young?wait:0,face=cos(PI*turn),head=1.82+.85*face
      const high=-7.39+.18*beat-.44*wait-.51*jump
      cut(coat,.57,-4.48,head-.5,high,head+.56,high,2.51,-3.56,1.84,-2.99)
      cut(paper,head+.41,high+.27,head+.69,high+.34,2.51,-3.56,2.13,-3.88)
      at(head,high);c.rotate(.1*beat-.14*jump)
      for(const side of [-1,1]){
        at(side*.34,-.43,1,side);c.rotate(.19*sin(27*u+side))
        slip(coat,-.17,.18,.12,-.67,1.1,-1.82,.97)
        slip('#f5bc9c',.01,-.1,.32,-.65,.89,-1.51,.44);c.restore()
      }
      oval(coat,0,0,.97,.9)
      cut(coat,.51*face,-.69,1.94*face,.17,1.55*face,.74,-.34*face,.54)
      slip(paper,-.31*face,.51,1.27*face,.75,1.83*face,.41,.37)
      oval(ink,1.82*face,.29,.25,.2);oval(ink,.39*face,-.16,.21);oval(paper,.4*face,-.23,.068)
      c.restore();c.restore()
    }
    // Blades part under the second set of hooves.
    for(let j=0;j<8;j++){
      const p=j/7,v=sin(14*u+j)+air,bend=.89*pulse(.21+.36*p,.4+.36*p,.48+.36*p,.63+.36*p)
      const dx=p*(8.51*unit+run)
      at(.844*w+dx,hill(dx),unit)
      slip(leaf,-.3,.33,.01,-1.14,1.02+bend+.34*v,-1.64+.55*bend,.54)
      slip('#488778',.16,.37,-.56,-.1,-1+.24*v,-.94,.45);c.restore()
    }
  }else if(kind==='plum'){
    // Same point on the permanent right quadratic as the old flowering spur.
    const q=.84,x=w+2-min(.29*w,.84*H)*q*(.82+.18*q),y=H*(.63-.28*q*(1.56-.56*q))
    const land=ease(.03,.49),tuck=pulse(.52,.66,.72,.81),press=pulse(.8,.86,.88,.94)
    const bounce=.42*sin(PI*ease(.47,.59))+.1*sin(11*u)*(1+.4*air)
    at(x,y,s)
    line(ink,.51,0,0,-5.69,2.6+bounce,-16,.79+bounce)
    line(ink,.26,-1.8,.75,-5.4,.57,-6.32,-2.21+bounce)
    slip(leaf,-5.68,-.84,-5.18,-2.71,-3.13,-2.62+air*.3,.87)
    slip(leaf,-14,.92,-15.43,.79,-17.58,-.97+air*.33,.86)
    c.translate(-9,bounce)
    c.beginPath();c.moveTo(-4.49,-1.21);c.quadraticCurveTo(0,-2.96,4.4,-1.26)
    c.bezierCurveTo(2.84,2.19,-2.89,2.12,-4.49,-1.21);fill('#744332')
    oval(ink,0,-1.09,4.16,.76)
    for(let j=0;j<6;j++){
      const side=j%2?1:-1,h=.31*j
      line(j%3?'#d9914f':gold,.24,side*(4.63-h),-1.58+h,side*2,1.56,-side*(3.84-h),-.76+h*.61)
    }
    // The stem is held at its fork. At the low point of the first nod the
    // bill releases it; the bird can lift away and tamp it in a second time.
    const glide=(1-land)*min(.31*w/s,48),flap=sin(19*PI*u)*(1-ease(.38,.53))
    const X=-5.55-glide,Y=.97-(1-land)*.11*H/s-4.6*sin(PI*land)
    at(X,Y,1.21)
    for(const side of [-1,1])line(ink,.18,.44*side,-1,.39*side,-.31,.48*side+.28,-.09)
    const nod=tuck+.91*press
    c.rotate(-.08+.46*nod)
    cut(ink,-1.03,-1.91,-4.63,-3.05,-4.19,-2.19,-4.6,-2.09,-1.24,-.84)
    slip('#8ad5ce',-4.4,-2.79,-2.44,-2.11,-1.33,-1.45,.28)
    oval('#31838b',-.05,-1.76,2.19,1.59)
    slip(paper,-1.44,-.85,.69,-.16,1.87,-2.12,1.16)
    at(.26,-2.1);c.rotate(.91*flap-.23)
    c.beginPath();c.moveTo(.36,.08);c.quadraticCurveTo(-.51,-1.79,-4.03,-.89)
    c.lineTo(-3.21,-.36);c.lineTo(-3.72,-.31);c.lineTo(-2.74,.26);c.lineTo(-3.21,.42)
    c.quadraticCurveTo(-.34,1.48,.36,.08);fill(ink)
    slip('#65b5b2',-3.59,-.85,-1.43,-1.11,.25,-.05,.61)
    slip(paper,-2.97,-.3,-1.69,-.04,-.68,-.04,.23);c.restore()
    oval(ink,1.23,-3.07,1.33,1.24);slip(paper,.23,-3.06,1.23,-2.4,2.4,-3.02,.68)
    oval(paper,1.71,-3.41,.29);oval(ink,1.78,-3.41,.19)
    cut(gold,2.34,-3.26,3.49,-2.92,2.32,-2.68)
    c.restore()
    const angle=-.08+.46*(u<.66?tuck:1),tilt=-.46+.48*tuck+.05*sin(29*u)*(1-land)
    at(X+1.21*(3.37*cos(angle)+2.92*sin(angle)),Y+1.21*(3.37*sin(angle)-2.92*cos(angle)))
    c.rotate(u<.66?tilt:.02)
    line('#60392b',.31,-3.83,-.82,-.17,.26,4.38,-.41)
    line('#edaf5a',.16,-3.79,-.88,-.17,.17,4.37,-.48)
    line('#905036',.23,1.14,-.14,2.14,-.48,2.95,-1.44)
    slip('#dfa052',2.44,-.93,3.1,-1.84,4.19,-1.81,.53)
    c.restore();c.restore()
  }else if(kind==='mill'){
    // Rank three on the high side falls a full two places behind, then
    // doubles its wing beat. The whole chevron levels above the swept disc.
    const lag=pulse(.12,.43,.48,.81),lead=w*(.27+.65*u)
    const level=.211*H+.083*H*(1-pulse(.01,.21,.68,.97))
    for(let i=0;i<7;i++){
      const rank=Math.ceil(i/2),side=i%2?1:-1,last=i===6,late=last?lag:0
      const x=lead-(rank*5.87+11.25*late)*s,y=level+(2.06*rank*side-.57*late+.18*sin(21*u-i))*s
      const wing=sin(PI*(14*u+(last?4*ease(.44,.79):0))-.76*i),body=day?ink:paper
      at(x,y,s*(1.09-.051*rank));c.rotate(-.035*late+.03*air)
      cut(slate,-.76,.09,-.13,-.86*wing,.84,-1.7*wing,1.42,-1.81*wing,.53,-.58*wing,.23,.13)
      c.beginPath();c.moveTo(-2.37,.19);c.quadraticCurveTo(-1.25,-.57,.55,-.29)
      c.quadraticCurveTo(1.16,-.24,1.62,-.69);c.quadraticCurveTo(2.62,-1.13,2.45,-.29)
      c.lineTo(1.61,-.16);c.quadraticCurveTo(.1,.96,-2.37,.19);fill(body)
      cut(gold,2.31,-.66,3,-.47,2.37,-.37)
      slip(day?paper:ink,1.74,-.64,1.87,-.16,2.2,-.33,.24)
      const b=1.94*wing
      cut(body,.17,-.07,-.77,b*.81,-2.56,b,-2.23,b*.72,-2.66,b*.68,-1.12,b*.34,-.81,.25)
      slip(day?'#516b7a':'#91b2cb',-2.29,b*.88,-.93,b*.8,-.39,.08,.18);c.restore()
    }
  }else if(kind==='jeju'){
    // No leap: draw the whole swimmer, with a travelling bend from rostrum
    // to flukes and a separate strip of foam where it breaks the surface.
    for(const calf of [false,true]){
      const k=s*(calf?.72:1),t=u-(calf?.139:0),roll=pulse(.13,.34,.46,.63,t)
      const lift=pulse(.49,.621,.65,.752,t),beat=sin(32*t),dip=ease(.426,.639,t)
      const x=w*(.724+.201*u)-(calf?8.36:0)*s,y=.797*H+(calf?3.55:0)*s
      const back=3.28-3.53*roll+.21*beat,nose=back+.15+1.29*dip
      const tail=2.48+.51*beat-1.96*roll-4.79*lift,bend=tail*.69+back*.31
      const dark=day?'#164560':'#74bad5',light=day?'#6eb8c5':'#b6e6f3'
      at(x,y,k)
      c.save();c.globalAlpha*=.68+.32*max(roll,lift)
      c.beginPath();c.moveTo(-4.64,tail-.26);c.quadraticCurveTo(-3.59,bend-.36,-1.14,back-1.32)
      c.quadraticCurveTo(-.72,back-1.76,-1.64,back-2.97);c.quadraticCurveTo(-.14,back-2.76,.57,back-1.43)
      c.bezierCurveTo(1.63,back-1.53,3.69,nose-1.31,4.01,nose-.26)
      c.quadraticCurveTo(5.65,nose-.35,5.19,nose+.08);c.quadraticCurveTo(4.65,nose+.48,3.49,nose+.55)
      c.bezierCurveTo(.64,back+2.11,-2.57,bend+1.24,-4.64,tail+.29);fill(dark)
      slip(light,-4.1,tail,-.09,back-1.82,3.97,nose-.26,.64)
      slip(foam,-3.48,bend+.71,1.04,back+1.36,4.88,nose+.19,.53)
      cut(dark,.24,back+.22,1.22,back+.62,-.95,back+2.12,-.79,back+1.36)
      oval(ink,3.28,nose-.21,.19);oval(paper,3.34,nose-.27,.069)
      at(-4.51,tail);c.rotate(.38-.99*lift+.22*beat);c.scale(1,.64+.64*lift)
      c.beginPath();c.moveTo(.38,.12);c.quadraticCurveTo(-.49,-1.65,-2.72,-1.68)
      c.lineTo(-1.63,-.14);c.lineTo(-2.55,1.51);c.quadraticCurveTo(-.77,1.54,.38,.12);fill(dark)
      slip(foam,-2.59,-1.59,-1.16,-1.45,.02,-.21,.19)
      c.restore();c.restore()
      const surface=max(roll,lift)
      if(surface>0){
        at(-4.24*lift,0);c.globalAlpha*=surface
        slip(foam,-5.34,.13,-.42,-.1,4.37,.06,.29)
        slip(foam,-4.78,.94,-2.61,.6,1.68,.51,.19);c.restore()
      }
      // The little fan stays at the point where each tail slipped under.
      const p=(t-.7)/.079
      if(p>0&&p<1){
        at(-4.52-(t-.7)*.201*w/k,0);c.globalAlpha*=1-p*p
        for(const j of [-2,-1,1,2])oval(foam,j*(.38+p),-p*(1-p)*(9-j*j),.15,.29)
        c.restore()
      }
      c.restore()
    }
  }else if(kind==='palace'){
    // One waits in the shallows. Its mate brakes with splayed primaries,
    // folds them, then answers the first bow before setting down a foot.
    for(const mate of [false,true]){
      const k=s*(mate?.96:1),dir=mate?-1:1,flight=mate?1-ease(0,.402):0
      const X=.432*w-dir*7.88*s,Y=.814*H+(mate?.62:0)*s
      const bow=mate?pulse(.573,.66,.69,.806):pulse(.47,.583,.64,.755)
      const tap=mate?sin(PI*ease(.699,.797)):.62*sin(PI*ease(.655,.744)),open=mate?1-ease(.4,.555):0
      const flap=open*(.82+.59*sin(12*PI*u))
      at(X,Y,k,dir)
      c.save();if(mate)c.globalAlpha*=ease(.32,.402)
      for(let j=0;j<3;j++){
        const a=.31*sin(25*u+j),b=.28+j*.61
        slip(j===1?ink+'86':paper+'96',-2.82+a,b,a,b+.17,2.09+a,b+.09,.41-.07*j)
      }
      c.restore()
      for(const contact of mate?[.402,.797]:[.744]){
        const p=(u-contact)/.127
        if(p<=0||p>=1)continue
        c.save();c.globalAlpha*=(1-p)*ease(0,.11,p)
        for(const r of [1+5.91*p,.53+4.36*p]){
          c.beginPath();c.ellipse(.86,0,r,r*.21,0,.22,2*PI-.25);stroke(foam,.19)
        }
        c.restore()
      }
      c.translate(-flight*.271*w/k,-flight*.395*H/k)
      for(const side of [-1,1]){
        const foot=.86*side-5.44*flight,up=(side===1?tap:0)+flight*3.44
        line(ink,.26,side*.51,-4.39,.3*side-1.52*flight,-2.3,foot,-up)
        cut(gold,foot-.15,-up-.17,foot+.77,-up,foot-.16,.09-up)
      }
      const h=-4.21+.39*bow+.19*sin(23*u)*flight
      at(0,h)
      cut(ink,-4.22,1.02,-1.83,-1.23,1.49,-.39)
      c.beginPath();c.moveTo(-3.38,.56);c.quadraticCurveTo(-1.3,-1.77,2.33,-1.15)
      c.bezierCurveTo(3.53,.79,.41,2.42,-3.38,.56);fill(paper)
      const neck=3.03+1.2*bow-.61*flight,top=-4.83+2.92*bow+.15*sin(14*u)-.24*flight
      c.beginPath();c.moveTo(1.81,.16);c.bezierCurveTo(4.08,-2.39,.12,top+.53,neck,top)
      stroke(ink,1.13);stroke(paper,.86)
      at(neck,top);c.rotate(.31*bow-.06)
      oval(paper,0,0,1.17,.74);slip(ink,-2.48,.2,-1.13,-.99,.83,-.48,.39)
      cut(gold,.84,-.23,3.57,.37,.83,.24);oval(ink,.44,-.13,.21);oval(gold,.45,-.15,.095)
      c.restore()
      at(1.51,-.48);c.rotate(.18+.54*flap)
      c.beginPath();c.moveTo(.61,.09);c.quadraticCurveTo(-1.32,-1.72,-4.32-2.55*open,-.16-2*flap)
      for(let j=0;j<5;j++){
        const a=-4.31+j*.39-open*(2.67-j*.21),b=-.08+j*.28-flap*(2.21-j*.47)
        c.lineTo(a,b);c.lineTo(a+.94+.6*open,b+.08)
      }
      c.quadraticCurveTo(-.03,1.22,.61,.09);fill(slate)
      slip(paper,-4.03-2.48*open,-.19-1.94*flap,-1.42,-1.43,.34,.04,.57)
      slip(ink,-3.86-2.37*open,.39-1.02*flap,-1.74,.08,-.13,.56,.27)
      c.restore();c.restore();c.restore()
    }
  }
  c.restore()
}
