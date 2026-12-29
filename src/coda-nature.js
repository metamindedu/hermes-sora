// The caller supplies normalized time, the tile transform and the closing fade.
// Keep the world anchors from storyArt; animate only what the actors disturbed.
function paintNatureCoda(c,{w,H,kind,day,step,season,storm},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1||![0,1,2].includes(step))return
  const {min,max,sin,cos,exp,PI}=Math,s=min(w,H)/100,finale=step===2
  const autumn=season==='autumn',winter=season==='winter',summer=season==='summer'
  const ink=day?'#284453':'#182842',paper=day?'#fff9de':'#d9edff',frost=day?'#e1f5ff':'#b3dbef'
  const pale=winter?frost:paper,gold=day?'#ffbf58':'#ffdb8d',straw=autumn?'#ffac4b':winter?frost:gold
  const jade=day?'#397c66':'#306466',bud=day?'#c3df78':'#97c1a0',foam=day?'#d7f9f3':'#92d9ee'
  function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
  function at(x,y,k=s,dir=1){c.save();c.translate(x,y);c.scale(dir*k,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  // A tapered cut. Offset the two edges horizontally for upright blades.
  function curl(col,x,y,a,b,X,Y,d,dx=0){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a-dx,b-d,X,Y);c.quadraticCurveTo(a+dx,b+d,x,y);fill(col)
  }
  function stem(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);c.strokeStyle=col;c.lineWidth=d;c.stroke()
  }
  c.save();c.lineCap='round'
  if(kind==='forest'){
    // Walk order, not screen order: older slots close first, even on the way back.
    const n=min(10,max(4,Math.round(.065*w/(2.32*s))+1)),t=u*(storm?8:16)
    for(let i=0;i<=min(step,1);i++)for(let j=0;j<n;j++){
      const p=j/(n-1),x=w*(.896-.065*p)+i*6.75*s,y=.839*H+s*(.95*i+(j%2?.52:-.52))
      const rise=ease((u+.08-.49*p-.045*i)/.55),mark=1-ease((u+.04-.44*p-.04*i)/.57)
      at(finale?1.74*w-x:x,y,s*(i?.66:1),finale?1:-1)
      if(mark>0){
        c.save();c.globalAlpha*=mark*.9;c.scale(1-.28*rise,1-.45*rise)
        for(const side of [-1,1]){
          curl(pale,-.88,.08*side,.15,1.02*side,.91,.13*side,.61)
          curl(ink,-.84,.08*side,.16,.75*side,.86,.13*side,.46)
        }
        c.restore()
      }
      // A bent tuft comes back over the print, then moves in the breeze.
      const wave=.47*sin(t*2.5-p*5+i)+.19*sin(t*4+j),h=rise*(1.52+.42*cos(j*4))
      const lean=1.72*(1-rise)+wave*(.31+.69*rise)
      c.globalAlpha*=.64+.26*rise
      curl(autumn?straw:bud,-.79,.68,-.58,.33-h*.45,lean,.44-h,0,.38)
      curl(pale,-.67,.69,-.92,.51-h*.37,.62*lean-1,.17-h*.67,0,.25)
      c.restore()
    }
  }else if(kind==='plum'){
    // Just the flexible perch, not another copy of the permanent right bough.
    const q=.84,x=w+2-min(w*.29,H*.84)*q*(.82+.18*q),y=H*(.63-.28*q*(1.56-.56*q))
    const bend=(.62+.36*step)*exp(-3.9*u)*sin(40*u)+.22*sin(11*u)
    const leaf=summer||autumn||winter,col=summer?bud:autumn?'#f18b48':winter?frost:day?'#ff90ae':'#f8a5be'
    at(x,y)
    const mid=1.48+.27*bend,tip=.5+bend
    stem(ink,.32,0,0,-7,mid,-14,tip)
    for(let i=0;i<=min(step,1);i++){
      const a=i?-3:-9,t=-a/14,b=2*t*(1-t)*mid+t*t*tip,v=.33*sin(19*u+i)+bend*.35
      stem(jade,.19,a,b,a-.42,b-.59,a-.55+v,b-1.34)
      curl(winter?frost:bud,a-.5+v,b-1.2,a-.44+v,b-2.61,a-2.23+v,b-2.21,.67)
      curl(autumn?straw:bud,a-.4+v,b-1.19,a+.2+v,b-2.2,a+1.02+v,b-1.67,.45)
    }
    // Continue the last petal at (-8,16); later ones release on separate beats.
    for(let i=0;i<3+2*step;i++){
      const start=i?(i-1)*.095-(finale?.26:.06):-.42,p=(u-start)/(i?.82:.945)
      if(p<=0||p>=1)continue
      const v=sin(10*p+i*2.3),a=i?-13.36+(i%3)*3.6-6*p+v*2.41:-8+4*u+1.86*sin(13*u)
      const b=i?.56+bend*(1-p)+p*(28+i*1.62)+.8*v:16+36*u+.8*sin(10*u)
      at(a,b,.86);c.globalAlpha*=ease(p*7)*(1-ease((p-.71)/.29))
      c.rotate(i+6*p+1.1*v);c.scale(.67+.32*cos(14*p+i),1)
      if(leaf)curl(i%2?col:winter?paper:autumn?gold:jade,0,1.65,.25,-.23,-.34,-1.57,0,1.23)
      else{
        c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-1.67,-.28,-.55,-1.59,0,-.84)
        c.bezierCurveTo(.66,-1.44,1.15,-.19,0,1);fill(i%3?col:pale)
      }
      curl(leaf?paper:'#c15572',0,1,-.37,.24,0,-.6,0,.18);c.restore()
    }
    c.restore()
  }else if(kind==='village'){
    // A few husks in the basket slipstream. On descent the eddies fan out;
    // on ascent they drift downwind over the right-hand lot.
    const dir=finale?-1:1,home=finale?.24:.71
    for(let i=0;i<=min(step,1);i++){
      const k=s*(i?.69:1),x=w*home-i*11*s,y=H*(finale?.566:.26)-i*6*s+5.9*k
      for(let j=0;j<4;j++){
        const p=u*(1.12+j*.12)+i*.06,side=finale&&j%2?-dir:dir
        if(p>=1)continue
        const a=side*(1+j*.52+12*p+1.3*sin(9*p+j)),b=(j-2)*.74+sin(12*p+j)+p*p*15-4*sin(PI*p)
        at(x+a*k,y+b*k,k);c.globalAlpha*=.88*(1-ease((p-.5)*2));c.rotate(.8*sin(10*p+j)+side*p)
        curl(straw,-.89,.41,-.54,-.73,1,-.34,.68);curl(pale,-1.44,.52,-.53,-.13,.73,-.35,.19);c.restore()
      }
    }
    // Grain ripples along the two sloping furrows, never across the lane.
    for(let i=0;i<2;i++)for(let j=0;j<7;j++){
      const p=(j+.36*i)/7,f=.66+.226*p,x=finale?1-f:f
      const t=8*u-2.9*p-i*.49,wind=exp(-((t-.64)**2))+(step?.83*exp(-((t-3.72)**2)):0)
      const a=.48+1.74*wind+.59*sin(2.67*t)+.21*sin(4.3*t+j),b=-3.74+.19*a*a
      at(x*w,H*(.785+i*.055+.096*(f-.62)),s*(.86+i*.33+.11*cos(j*4)),dir)
      stem(ink,.21,0,0,.06,-2.63,a,b)
      curl(summer?bud:straw,0,0,-.28,-1.12,.6*a-1.09,-2.5,0,.37)
      at(a,b,1);c.rotate(.3+.28*a)
      curl(straw,0,.2,.32,-.98,-.12,-2.18,0,.68)
      for(let r=0;r<3;r++)curl(pale,0,-.54*r,.51,-.54*r-.14,.54,-.54*r-.77,.29)
      c.restore();c.restore()
    }
  }else if(kind==='mill'){
    // Outer V ranks. The return route ends at the *start* of the first flight.
    const dir=finale?-1:1
    for(let i=0;i<(step===1?3:2);i++){
      const rank=i+1,x=w*(finale?.217:.877)-rank*5.3*s
      const y=H*(.352-.15*exp(-(((x/w-.419)/.245)**2)))+(i%2?1:-1)*rank*1.52*s
      const v=sin(16*u+i*2.3),a=6*u+2.31*v*sin(PI*u),b=.75+u*(28-i*4)+.88*sin(16*u+i)
      at(x,y,s,dir);at(a,b,.83-.09*i);c.rotate(.77*v+.32*u)
      c.globalAlpha*=1-ease((u-.59-.08*i)/.34)
      c.beginPath();c.moveTo(-2.1,.62);c.quadraticCurveTo(-1.43,-1.83,2.76,-.93)
      c.lineTo(1.45,.12);c.lineTo(.64,.09);c.lineTo(.97,.39);c.lineTo(-.42,.8)
      c.lineTo(-.91,.47);c.lineTo(-.75,.84);c.lineTo(-2.1,.62);fill(i?gold:pale)
      curl(paper+'b5',-2.1,.62,-.73,-1.41,2.76,-.93,.43)
      curl(ink,-2.89,1.21,-1.04,-.17,2.22,-.73,.19);c.restore();c.restore()
    }
    // Follow the right bank below the timber crossing, opposite the two willows.
    for(let j=0;j<8;j++){
      const t=.455+.017*j,x=w*(.69+.18*sin(2.45*t)+.25*t*t)
      const a=dir*(.92+.86*sin(15*u-dir*j*.47)+.41*cos(22*u+j)),b=-4.54+.21*a*a
      at(x,H*(.664+.336*t),s*(.86+.16*sin(4*j)))
      stem(ink,.19,0,0,.03,-2.31,a,b)
      curl(winter?frost:bud,0,0,-.96,-1.54,.63*a-1.35,-3.2,0,.38)
      const tip=1.53*a+.26,top=-6.45+.26*a*a
      curl(straw,a,b+.16,a+.09,b-.93,tip,top,0,.57)
      curl(pale,a,b,a+.17,b-.9,tip,top,0,.21);c.restore()
    }
  }else if(kind==='palace'){
    for(let i=0;i<=min(step,1);i++){
      const dir=i?-1:1,k=s*(i?.81:1),x=.365*w+i*18*s,y=.814*H+i*2.3*s
      // Feeding ripples start at the beaks; take-off pushes off the feet.
      at(x+(finale?0:dir*7*k),y,k,dir)
      for(let j=0;j<2;j++){
        const p=(u+.097-.049*j-.026*i)/(finale?.54:.427)
        if(p>=1)continue
        const r=(finale?11:8)*p+.8
        c.save();c.globalAlpha*=.91*(1-p*p)
        c.beginPath();c.ellipse(0,0,r,.19*r,0,.24+p,PI*2-.24-1.4*p)
        c.strokeStyle=j?foam:paper;c.lineWidth=.27-.15*p;c.stroke();c.restore()
      }
      // A small notched pad rocks as the front arrives. No second lotus flower.
      const t=u-.12-.04*i,rock=sin(22*t)*exp(-2.48*max(0,t)),r=2.43-.39*i
      at(-4.38-1.3*u+.57*sin(8*u+i),.71+.35*rock+.18*sin(10*u),r)
      c.rotate(.12*rock+.061*sin(11*u+i))
      curl(ink+'99',-1,.11,.07,.54,1,.1,.22)
      c.beginPath();c.moveTo(-.05,0);c.ellipse(0,0,1,.36+.09*rock,0,.36,PI*2-.39);fill(winter?'#81a698':jade)
      curl(bud,-.94,0,-.32,-.53,.74,-.21,.16)
      curl(paper,-.68,.13,-.42,.09,-.13,.03,.069);c.restore();c.restore()
    }
  }else if(kind==='fuji'){
    // The third lens has already flattened and shed a tail at the hand-off.
    // Wind shears the lit upper strata faster than the blue underside.
    const F=min(H*.357,w*.414)
    for(let i=0;i<=min(step,1);i++){
      const x=w*.392+F*(finale?.31:.135+i*.09),y=H*.669-F*(1.16+i*.2+.017*sin(i))
      const drift=u*(.86+i*.63),split=ease((u+.09*i)/.91),thin=(finale?.23:1)*(1-.75*split)
      at(x,y,F*.4*(i?.63:1))
      c.translate(drift,-.02*sin(6*u+i)*u);c.globalAlpha*=.95-.32*u
      const r=(finale?1.11:1)*(1-.46*split)
      curl(day?'#abbdd5':'#7985a8',-r,0,-.12,.026,r,.01,.231*thin)
      curl(day?'#ffe9d3':'#adb9da',-.96*r,-.02,.07,-.08,.91*r,-.02,.19*thin)
      curl(paper,-.75*r,-.062*thin,-.1,-.11*thin-.14*split,.59*r,-.052*thin,.16*thin)
      for(let j=0;j<4;j++){
        const a=(finale?-1.64:-.97)+j*.39+u*(.31*j-.73),b=.054*sin(j*2+7*u)*(split+.25)+.043*(j-2)*split
        const length=.47+.34*split+.13*sin(4*u+j)
        c.save();c.globalAlpha*=finale?.86:.12+.85*split
        curl(j%2?pale:foam,a,b,a+length*.55,b-.057,a+length,b-.02,.035+.025*split);c.restore()
      }
      c.restore()
    }
  }
  c.restore()
}
