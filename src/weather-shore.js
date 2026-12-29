// A ten-second visit in print coordinates. The host owns eligibility and both fades.
function paintWeatherShore(c,{w,H,kind,day,season,storm,wind},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1)return
  if(!['lake','plum','jeju','palace'].includes(kind))return
  const {min,max,sin,cos,exp,PI}=Math,s=min(w,H)/100
  const air=Number.isFinite(wind)?max(-1,min(1,wind/40)):0
  const ink=day?'#233c4e':'#19263e',paper=day?'#fff9e3':'#e1edff',gold=day?'#ffbe4c':'#ffcf78'
  const foam=day?'#e5fffa':'#b1e2f7',blue=day?'#73b8c9':'#6c9dbd'
  function ease(a,b,t=u){const k=max(0,min(1,(t-a)/(b-a)));return k*k*(3-2*k)}
  function at(x,y,k=1){c.save();c.translate(x,y);c.scale(k,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  function stroke(col,d){c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function cut(col,...p){
    c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(col)
  }
  function oval(col,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);fill(col)}
  function strand(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);stroke(col,d)
  }
  function sliver(col,x,y,a,b,X,Y,d){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b-d,X,Y);c.quadraticCurveTo(a,b+d,x,y);fill(col)
  }
  function flash(x,y,r){
    cut(paper,x-r*1.5,y,x-r*.2,y-r*.15,x,y-r,x+r*.18,y-r*.15,x+r*1.5,y,x+r*.17,y+r*.13,x,y+r,x-r*.17,y+r*.13)
  }
  c.save();c.lineCap='round'
  if(kind==='lake'){
    // Skim the open lane between the pier and the moored sail. The wake stays
    // attached to the point of entry rather than moving as a rigid tail.
    const touch=.28,t=max(0,u-touch),travel=.177*(1-exp(-3.2*t))+.024*t
    const x=w*(.414+.38*min(0,u-touch)+travel),y=.839*H
    const rise=H*.232*(1-ease(-.06,.307)),bob=.16*sin(36*u)+.36*exp(-18*t)*sin(62*t)
    const fold=ease(.343,.566),open=(1-fold)*(.88+.12*cos(46*u))
    at(x,y,s)
    if(t>0){
      const len=travel*w/s+1.9,spread=2.63*ease(0,.48,t)
      for(const side of [-1,1]){
        const b=side*(.45+spread),a=side*(1.12+spread*.25)+.15*sin(29*u)
        sliver(ink+'65',1,0,-len*.46,a,-len,b,.69)
        sliver(foam,1,-.11,-len*.46,a-.16,-len,b-.08,.31)
        for(let j=1;j<=5;j++){
          const p=(j+.14*sin(25*u+j))/6,X=-len*p,Y=2*p*(1-p)*a+p*p*b
          sliver(j%2?paper:blue,X+1,Y,-len*p-.31,Y+.41*side,X-1.39,Y+.27*side,.24)
        }
      }
      // Two short fans of kicked-up water, then only the swimming wake.
      for(let j=0;j<9;j++){
        const p=(t-.009*j)/(.131+.019*(j%3))
        if(p<0||p>=1)continue
        const X=-1.3-(2+j*.72)*p+.85*air*p,Y=-4*p*(1-p)*(1.6+j%4)
        oval(j%3?foam:blue,X,Y,.17,.24+.29*(1-p))
      }
    }
    c.save();c.globalAlpha*=.21+.4*ease(.17,.32)
    for(let j=0;j<4;j++){
      const a=.55*sin(44*u+j*2),b=.29+.56*j
      sliver(j===2?'#308985':ink,a-3+j*.91,b,a,b+.21,a+3.3,b,.69-j*.1)
    }
    c.restore()
    c.translate(0,-rise/s+bob);c.rotate(-.14*sin(PI*ease(.14,.41))+.023*sin(28*u))
    if(open>0)cut(ink,1,-1.6,1+2*open,-1.6-5.8*open,1.2,-1.8-5.5*open,-1.4,-1.3)
    if(u<.31){
      const foot=1-ease(.273,.31)
      cut('#dc7334',-.5,-1,-.27,.64*foot,1.35,.86*foot,.03,.23*foot,.18,-1)
    }
    // Mallard: upturned tail, chestnut bib, white collar and blue speculum.
    cut(ink,-1,-.2,-5.34,-2.51,-4.21,-.79,-2.31,-.13)
    c.beginPath();c.moveTo(-4.39,-1.78);c.bezierCurveTo(-.8,-2.68,2.92,-2.37,3.22,-1.43)
    c.quadraticCurveTo(3.2,.44,-.72,.05);c.quadraticCurveTo(-3.22,.03,-4.39,-1.78);fill(paper)
    c.beginPath();c.moveTo(.33,-2.1);c.lineTo(1.3,-3.44);c.lineTo(2.56,-3.15)
    c.bezierCurveTo(2.95,-2.06,4.04,-1.18,2.36,-.33);c.quadraticCurveTo(1.3,-.75,.33,-2.1);fill(day?'#a55036':'#974756')
    const nod=.18*sin(23*u)+.41*ease(.61,.72)*(1-ease(.73,.84))
    at(1.98,-3.37+nod)
    strand(paper,.42,-.88,.29,-.32,.89,.69,.63)
    oval(day?'#14615b':'#215361',.12,-.36,1.45,1.34)
    sliver('#53ae91',-1.04,-1,-.1,-2.1,1.34,-.89,.35)
    cut(gold,1.21,-.53,3.17,-.04,3.03,.23,1.11,.15)
    oval(paper,.64,-.69,.27);oval(ink,.68,-.69,.18);c.restore()
    at(.95,-1.58);c.rotate(open*1.02)
    c.beginPath();c.moveTo(.38,.39);c.quadraticCurveTo(.38,-1.48,-2.87,-1.19-open)
    c.lineTo(-4.49-2.05*open,-.46-1.2*open);c.lineTo(-3.69-open,-.1-.5*open)
    c.lineTo(-4.08-2*open,.27);c.lineTo(-3.15-open,.41);c.lineTo(-3.28-1.68*open,.85)
    c.quadraticCurveTo(-.67,1.1+.63*open,.38,.39);fill(ink)
    sliver('#456faf',-4.01-open,.08,-2.66,.38,-1.17,.62,.53+.22*open)
    sliver(paper,-4.02-open,-.24,-2.72,.1,-1.12,.48,.19)
    sliver('#a89f89',-3.82,-.58-.48*open,-.4,-1.7-open,.37,.34,1.04+.41*open)
    c.restore();c.restore()
  }else if(kind==='plum'){
    // Continue the tip of sky.js's right-hand quadratic. The opposite bough
    // remains free for the interactive petal shower and the task light.
    const winter=season==='winter',fall=season==='autumn',leaf=fall||season==='summer'
    const bark=day?'#603943':'#392c46',rim=fall?'#ffce66':winter?foam:leaf?'#bcda76':'#ffe5db'
    const tint=fall?'#d95e37':winter?'#bb3b56':leaf?'#378061':'#ed829d'
    const spring=(time,f)=>time>0?sin(f*time)*exp(-13*time):0
    const bend=.32*sin(14*u)+air*.55+.74*ease(.09,.4)*(1-ease(.419,.48))-.7*spring(u-.42,56)
    const lower=15+.32*sin(12*u)+.71*spring(u-.52,57)+.43*air
    const tip=5.45+bend
    at(w+2-min(w*.29,H*.84),.35*H,s)
    function spray(x,y,k,turn){
      at(x,y,k);c.rotate(turn)
      if(leaf){
        for(let i=-1;i<=1;i++){
          at(0,0,i?.87:1);c.rotate(i*.77)
          c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-1.62,-2.64,-5.12,-.48)
          c.quadraticCurveTo(-2.7,2.11,0,0);fill(i?fall?'#ad4334':'#245f56':tint)
          sliver(rim,0,0,-1.73,-.41,-4.96,-.49,.17);c.restore()
        }
      }else if(winter){
        cut(bark,0,0,-2.75,-2.8,-.81,.33,-3.12,1.22)
        for(const [a,b] of [[-1.24,-1.14],[-2.76,.53],[.32,-.45]]){
          oval(tint,a,b,.77,.96);oval(rim,a-.12,b-.43,.62,.35)
        }
      }else{
        for(let j=0;j<5;j++){
          at(0,0);c.rotate(2*PI*j/5)
          c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-2.53,-2.02,-1.17,-3.71,0,-2.89)
          c.bezierCurveTo(1.58,-3.67,2.06,-1.43,0,0);fill(j%2?rim:tint)
          strand('#bc5070',.12,0,0,-.29,-.93,-.09,-1.6);oval(gold,-.09,-1.57,.21);c.restore()
        }
        oval('#aa4561',0,0,.72);oval(gold,.08,-.12,.44)
      }
      c.restore()
    }
    function bead(x,y,r,stretch=0){
      at(x,y,r);c.scale(1,1+stretch)
      c.beginPath();c.moveTo(0,-1.32);c.bezierCurveTo(1.13,-.36,1.59,.88,.08,1.17)
      c.bezierCurveTo(-1.29,1.14,-1.27,-.08,0,-1.32);fill('#225476')
      oval(blue,0,.12,.87,.89);oval(foam,-.12,.21,.69,.66)
      sliver('#569abd',-.72,.13,.01,.79,.6,-.07,.35)
      oval(paper,-.33,-.22,.28);oval(paper,.42,.56,.13);c.restore()
    }
    strand(bark,.45,-3,1,-8,lower-1.71,-16,lower)
    strand(bark,.67,0,0,-8,1.55,-16,tip)
    strand(winter?foam:'#d99585',.16,0,-.22,-8,1.24,-16,tip-.29)
    spray(-7,1.82+.19*bend,.71,-.22);spray(-16,tip,1.03,.04*bend)
    spray(-16,lower,.88,-.51+.07*sin(18*u)+.16*spring(u-.52,57));spray(-10.7,lower-2.53,.62,.21)
    // A smaller bead catches up under the branch. Their combined weight
    // stretches the pendant, then the lower blossom catches it and tips.
    for(let j=0;j<2;j++){
      const p=ease(.014+j*.13,.376+j*.014)
      if(j&&p===1)continue
      const q=(j?.16:.5)+(j?.84:.5)*p
      if(u<.375||j)bead(-16*q,3.1*q*(1-q)+q*q*tip+.85+.61*p,j?.51:.82+.41*p)
    }
    if(u>=.375){
      const drop=ease(.426,.52)**2,roll=ease(.53,.735),falling=max(0,(u-.74)/.26)**2
      const a=-16-2.41*roll+air*(.57*sin(PI*drop)+5*falling)
      const b=(tip+1.46)*(1-drop)+(lower-.64)*drop+1.76*roll+24*falling
      bead(a,b,1.28-.29*roll,.58*sin(PI*ease(.386,.493))+.42*sin(PI*ease(.713,.866)))
      if(u<.52)flash(a-.44,b-.34,.55+.74*sin(PI*ease(.39,.52)))
    }
    if(u>.52&&u<.62)for(const side of [-1,1]){
      const p=(u-.52)*10
      bead(-16+side*3.3*p,lower-.67-10*p*(1-p),.35*(1-p))
    }
    const q=.11+.23*ease(.58,1)
    bead(-16*q,3.1*q*(1-q)+q*q*tip+.76,.46+.18*sin(17*u))
    c.restore()
  }else if(kind==='jeju'){
    // The squall runs over open water only. Its foot breaks round the top of
    // the sail, never sweeping across the tower, beam or an interactive light.
    const dir=air<0?-1:1,clear=ease(.12,.87),pass=.84*u+.16*ease(.08,.96)
    const x=w*(dir>0?.574+.289*pass:.793-.294*pass),span=w*(.146-.082*clear)
    const shear=(.027*dir+.031*air)*w,base=.635*H
    const top=.418*H+.64*s*sin(10*u)
    if(clear<1){
      c.save();c.globalAlpha*=(1-clear*clear)*.89
      for(let j=0;j<24;j++){
        const v=(j-11.5)/12,edge=1-v*v,X=x+span*v,Y=top+s*(.41*sin(j*2.1)+.8*edge)
        const cap=max(0,1-Math.abs((X+shear)/w-.733)/.091)
        const end=base-s*(.47+5.23*cap+.46*cos(3.1*j+14*u)),h=end-Y
        const d=span*(.044+.021*sin(2.45*j)),k=(u*(4.6+j%4)+j*.618)%1
        c.save();c.globalAlpha*=edge
        cut(j%3?'#43698768':'#4c779d90',X-d,Y,X+d,Y,X+shear+d*.42,end,X+shear-d,end-.41*s)
        const a=max(0,k*1.47-.47),b=min(1,k*1.47)
        strand(j%4?foam:'#bcdcec',s*(.12+.06*(j%3)),X+shear*a,Y+h*a,X+shear*(a+b)/2+.16*s,Y+h*(a+b)/2,X+shear*b,Y+h*b)
        if(j%3===1&&cap<.1)sliver(foam,X+shear-1.58*s,end,X+shear,end-.61*s,X+shear+1.78*s,end,.51*s)
        c.restore()
      }
      // A scalloped ink wash with a thin sun-facing paper edge.
      at(x,top);c.scale(span,s)
      c.beginPath();c.moveTo(-1.14,0);c.quadraticCurveTo(-.92,-2.38,-.73,-1.74)
      c.bezierCurveTo(-.56,-5.54,-.21,-4.67,-.13,-3.56);c.quadraticCurveTo(.18,-6.1,.55,-2.32)
      c.quadraticCurveTo(.93,-3.05,1.13,.08);c.quadraticCurveTo(.72,1.48,.34,.81)
      c.quadraticCurveTo(-.15,2.1,-.52,.49);c.quadraticCurveTo(-.87,1.24,-1.14,0);fill('#617c96d9')
      sliver('#c4d7df',-1.12,-.18,-.47,-2.07,.52,-.01,.88)
      sliver(paper,-1.11,-.07,-.88,-1.81,-.45,-.85,.52)
      c.restore();c.restore()
    }
    // Broken light crosses wet column faces *below* the turf of coast().
    for(let j=0;j<8;j++){
      const a=.103+.04*j,b=.706+.073*max(0,(a-.306)/.1)+.021*cos(j*3.7)+.017*sin(j)
      const t=u-.31-(dir>0?j:7-j)*.066,gleam=exp(-((t/.09)**2))+.49*exp(-(((t-.24)/.068)**2))
      const size=.85+.23*cos(j*5)
      at(a*w,b*H,s*size);c.globalAlpha*=.48+.47*gleam
      cut('#96c5c9',-1.42,.47,-.25,-.63,1.13,-.31,.48,.04,-.42,.03)
      cut('#527890',-.25,.16,.54,.07,.46,1.22,-.38,2.62)
      sliver(foam,-.96,.12,-.19,-.89,1.1,-.32,.23)
      flash(-.24,-.49,.27+1.6*gleam);c.restore()
    }
    for(let j=0;j<8;j++){
      const a=(j<4?.524:.832)+.034*(j%4),b=.642+.008*sin(1.9*j)
      const r=s*(.58+.41*cos(25*u+j*4))
      sliver(paper,a*w-r*2,b*H,a*w,b*H-.21*s,a*w+r*2,b*H,.34*r)
    }
  }else if(kind==='palace'){
    // Push off from two fixed toes, not from the moving centre of the bird.
    // The live pink lotus floats farther right; only the notched pads respond.
    const x=.434*w,y=.824*H,lift=ease(.335,1),fly=ease(.335,.62)
    const crouch=ease(.146,.27)*(1-ease(.27,.34)),wing=ease(.198,.341)
    const flap=wing*(.35+.65*cos(PI*10*(u-.45)))
    at(x,y,s)
    for(const side of [-1,1]){
      const age=u-(side<0?.307:.335)
      if(age>0&&age<.281){
        c.save();c.globalAlpha*=1-ease(.104,.281,age)
        const r=.23+age*34
        for(const [col,d] of [[ink+'98',.47],[side<0?paper:'#ffcc87',.24]]){
          c.beginPath();c.ellipse(side*1.36,0,r,r*.22,0,0,2*PI);stroke(col,d)
        }
        c.restore()
      }
      const t=age-(side<0?.12:.104),rock=t>0?exp(-7*t)*sin(t*57):0
      at(side*(side<0?7.84:7.19)+.25*air*u,.48+.42*rock,side<0?2.73:2.14)
      c.rotate(side*(.14*rock+.037*sin(13*u)))
      oval(ink+'8e',0,.13,1,.24)
      c.beginPath();c.moveTo(-.15,0);c.ellipse(0,0,1,.37+.09*rock,0,.38,2*PI-.33);fill(day?'#317866':'#276265')
      sliver('#a3c885',-.94,0,-.45,-.56,.86,-.19,.18)
      for(const a of [-1,0,1])strand('#87b387',.044,-.13,0,-.36,.07,-.77+.49*(a+1),.24+.06*a)
      oval(paper,-.28,.024,.12,.063);c.restore()
    }
    c.save();c.globalAlpha*=1-ease(.31,.47)
    for(let j=0;j<4;j++){
      const a=.46*cos(18*u+j),b=.41+.62*j
      sliver(j%2?paper:ink+'90',a-3+j*.72,b,a,b-.06,a+2.9,b,.42)
    }
    c.restore();c.restore()
    const reach=.326*w*lift,up=.494*H*lift+2.1*s*ease(.265,.356)
    at(x+reach,y-up+s*(1.01*crouch-4.97+.31*fly*sin(PI*10*u)),s)
    for(const side of [-1,1]){
      const push=ease(side<0?.307:.335,.538),X=side*1.36-(7.21+side*.82)*push
      const Y=(2.1*ease(.265,.356)+4.97-1.01*crouch)*(1-push)+push*(1.06+side*.24)
      strand(ink,.28,side*.6,.66,X*.37-.8-.69*crouch,Y*.54+.29,X,Y)
      cut('#db8649',X-.36,Y-.14,X+.69-1.56*push,Y+.08,X,Y+.16)
    }
    if(wing>0){
      at(.36,-.78);c.scale(wing,wing)
      const h=-2.4-5.2*flap
      cut('#778ca3',-1.3,.1,.34,h*.7,4.13,h-.92,3.68,h+.3,5.18,h-.06,3.9,h+1.16,5.2,h+1,1.1,.09)
      sliver('#c0ced8',-.21,0,.68,h*.64,4.28,h,.89);c.restore()
    }
    cut(ink,-1,-.61,-5.27,.49,-4.14,1.42,-1.31,1.15)
    oval(paper,-.52,0,3.52,1.59)
    // A long S pulls back into the shoulders as the legs trail out behind.
    const a=3.51-.86*fly,b=-5.26+2.5*fly+.28*crouch+.12*sin(22*u)
    for(const [col,d] of [[ink,1.41],[paper,1.07]]){
      c.beginPath();c.moveTo(1.74,.39);c.bezierCurveTo(5.89,-1.64,-.12,b+.24,a,b);stroke(col,d)
    }
    oval(paper,a,b,1.36,.81);sliver(ink,a-3.71,b+.37,a-1.12,b-1.32,a+.86,b-.38,.45)
    cut(gold,a+.97,b-.2,a+4.99,b+.11,a+.88,b+.36)
    oval('#e79535',a+.4,b-.1,.34);oval(ink,a+.43,b-.11,.19)
    // Spread primaries on the near wing; warm rim catches the last light.
    at(1.18,-.21);c.rotate(.98*flap)
    const d=3.16*wing
    c.beginPath();c.moveTo(.13,.5);c.quadraticCurveTo(.61,-2.58-d*.5,-2.96,-1.42-d*.64)
    c.lineTo(-5.83-d,-.26-d*.56);c.lineTo(-4.48-d*.62,-.14)
    c.lineTo(-5.82-d,.59);c.lineTo(-4.26-d*.58,.58);c.lineTo(-5.11-d,1.23+.46*d)
    c.quadraticCurveTo(-.97,1.1+.51*d,.13,.5);fill(ink)
    sliver('#829eb4',-5.23-d,.71,-2.62,-.18-d,.07,.4,1.15+.42*d)
    sliver(paper,-4.36,-.86-.43*d,-.95,-2.18-.8*d,.24,.47,1.17+.3*d)
    sliver('#ffd899',-4.67,-.76-.43*d,-2.17,-2.37-.7*d,-.03,-.43,.28)
    c.restore();c.restore()
  }
  c.restore()
}
