// Ten-second weather inserts. The caller owns the tile, clock and end fades.
function paintWeatherLand(c,{w,H,kind,day,season,storm,wind,refill},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1)return
  if(!['forest','village','mill','fuji'].includes(kind))return
  const {min,max,sin,cos,exp,PI}=Math,s=min(w,H)/100
  const dir=wind<0?-1:1,force=Number.isFinite(wind)?min(1,Math.abs(wind)/40):.45
  const tone=(sun,moon)=>day?sun:moon,ink=tone('#293d4c','#15243c'),paper=tone('#fffbe9','#dfedff')
  const ice=tone('#f7fcff','#cde5f6'),blue=tone('#9bbad1','#7898bd'),jade=tone('#245c54','#204457')
  const green=tone('#59946b','#518681'),gold=tone('#ffc260','#e7b16f')
  function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
  function at(x,y,k=1,side=1){c.save();c.translate(x,y);c.scale(k*side,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  function cut(col,x,y,...p){
    c.beginPath();c.moveTo(x,y);for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(col)
  }
  function curve(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);c.lineWidth=d;c.strokeStyle=col;c.stroke()
  }
  function oval(col,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);fill(col)}
  function chip(x,y,r,col){cut(col,x-r,y,x+.25*r,y-.72*r,x+r,y-.12*r,x-.19*r,y+.8*r)}

  c.save();c.lineCap='round'
  if(kind==='forest'){
    // Last tuft of season-art.js pineBough. Keep the same socket when seasons
    // are off, supplying the missing length of wood back to the right edge.
    const X=w-.87*min(.201*w,.37*H),Y=.555*H+.14*min(.19*H,.284*w)
    const filling=refill===true,t=filling?0:max(0,u-.32),drop=t/.19,split=ease((t-.073)/.124)
    const load=filling?ease((u-.09)/.78):1-ease(t/.049)
    const spring=filling?0:2.25*exp(-10*t)*sin(40*t)
    const bend=1.94*load-spring+.16*sin(16*u)*(1-load)
    at(X,Y,s,-1)
    if(!['spring','summer','autumn','winter'].includes(season)){
      const edge=(X-w)/s
      cut(tone('#65434a','#352944'),edge,-2,edge*.51,-.55,0,-.3,0,.36,edge*.51,.65,edge,-.64)
    }
    // The stem and sprays share a hinge; the snow keeps its own momentum.
    c.save();c.rotate(Math.atan2(bend,10))
    curve(ink,.68,0,0,4.6,.89,11,-.12)
    curve(tone('#aa7361','#885a61'),.23,0,-.19,4.6,.55,10.7,-.23)
    for(let j=0;j<5;j++){
      const x=j*2.18,y=.39*sin(j*.76),r=1-.058*j
      at(x,y,r);c.rotate(.09*sin(j*3))
      cut(jade,0,0,1.18,-2.31,1.11,-.64,3.74,-2.12,2.56,-.54,5,-.84,2.94,.16,4.1,1.32,1.3,.55,1.64,1.85)
      cut(green,.22,.02,2.55,-1.69,1.83,-.43,4.2,-.38,1.6,.13,2.26,.96);c.restore()
    }
    c.restore()
    const mass=filling?load:1-split,slide=filling?0:ease((u-.21)/.13)
    const dx=8+2.18*slide+drop*(2.4-dir*force*2),dy=-1.05+(t?1.94:bend)+11*drop*drop
    if(mass>0){
      at(dx,dy);c.rotate(.15+.14*slide+.73*drop)
      c.scale(filling?.29+.71*mass:mass,mass)
      c.beginPath();c.moveTo(-4.58,0);c.quadraticCurveTo(-4.29,-1.66,-2.49,-1.52)
      c.bezierCurveTo(-1.85,-3.45,1.3,-3.09,1.91,-1.99);c.quadraticCurveTo(4.16,-2.07,4.54,-.15)
      c.quadraticCurveTo(2.55,1.18,.68,.57);c.quadraticCurveTo(-2.21,1.27,-4.58,0);fill(ice)
      cut(blue,-4.58,0,-1.26,.12,.32,-.55,1.9,-.08,4.54,-.15,2.37,.81,.62,.58,-1.26,.9)
      cut(paper,-2.47,-1.52,-.83,-2.37,1.57,-2,-.54,-1.91);c.restore()
    }
    for(let i=0;i<26;i++){
      const p=filling?(u-i*.027)/.28:(t-.057-.003*(i%13))/(.33+.12*(i%4)/3)
      if(p<=0||p>=1)continue
      const spread=sin(i*2.4),drift=dir*(2+force*5),r=.27+.13*(i%4)
      const x=filling?8+spread*3.97+(1-p)*(drift+1.2*sin(i+9*p)):
        11+spread*(1.1+9*p)-drift*p+1.27*sin(11*p+i)*p
      const y=filling?-1.32+bend-15*(1-p)-load*(1.5-.64*spread*spread):
        2.7+2*cos(3*i)+p*(7+6*sin(4*i))+9*p*p
      c.save();c.globalAlpha*=ease(8*p)*(1-ease((p-(filling?.87:.48))/(filling?.13:.52)))
      chip(x,y,r*(filling?1:1.3-.76*p),i%4?ice:blue);c.restore()
    }
    c.restore()
  }else if(kind==='village'){
    // Two depths on each sloping lot, with the lane left open. Propagation
    // follows world x, not the order in which the four rows are painted.
    const autumn=season==='autumn',summer=season==='summer',winter=season==='winter'
    const hull=winter?blue:autumn?tone('#d78235','#b76b42'):summer?green:tone('#c89a4f','#a07a57')
    const grain=winter?ice:summer?tone('#d8df78','#aec17c'):autumn?gold:tone('#ffe399','#efc986')
    const n=min(14,Math.round(6+w/(48*s)))
    for(let row=0;row<2;row++)for(let side=0;side<2;side++)for(let j=0;j<n;j++){
      const p=(j+.27*row+.14*sin(4*j+side))/n,f=.695+.218*p,x=side?f:1-f
      const y=(row?.846:.785)+.096*(f-.62),delay=dir>0?x:1-x,t=u-.025-.49*delay-.036*row
      const front=ease(t/.137)*(1-ease((t-.205)/.208)),tail=max(0,t-.353)
      const pulse=front-.29*sin(28*tail)*exp(-7*tail)
      const sway=.11*sin(16*u-5*delay)+.046*cos(26*u+4*j+row)
      const a=.085+sway+(1.06+.19*force+(storm?.12:0))*pulse
      const dx=4.35*sin(a),dy=-4.65*cos(.84*a)
      at(w*x,H*y,s*(.8+.34*row+.075*cos(j*5+side)),dir)
      curve(ink,.23,0,0,dx*.14,-2.88,dx,dy)
      cut(summer?jade:hull,0,0,-1.39,-2.74,.1,-1.17,1.46+dx*.45,-3.13,.47,-.68)
      at(dx,dy);c.rotate(.2+1.02*a)
      cut(hull,-.12,.14,-.77,-1.1,-.56,-2.33,0,-3.37,.64,-2.07,.74,-.83,.09,.21)
      for(const sign of [-1,1]){
        c.beginPath()
        for(let i=0;i<3;i++){
          const h=-.68*i+(sign>0?-.2:0)
          c.moveTo(0,h);c.quadraticCurveTo(sign*.74,h-.15,sign*.73,h-1.12);c.quadraticCurveTo(0,h-.86,0,h)
        }
        fill(sign>0?grain:paper+'c9')
      }
      cut(grain,-.14,-2.34,.12,-3.99,.14,-2.55);c.restore();c.restore()
    }
  }else if(kind==='mill'){
    // The mill cap is INSIDE the swept circle. Seat the bird on a slate
    // dormer over the .875 farm instead. Its eave overlaps the varying roof.
    const h=min(.056*H,.06*w),x=.875*w+.56*h,y=.676*H-1.05*h
    const slate=tone('#705d72','#4e4865'),clay=tone('#c38e77','#987789')
    at(x,y,h)
    cut(clay,-.49,.52,-.11,.04,.44,.52,.44,.72+.008*H/h,-.49,.72+.008*H/h)
    cut(slate,-.65,.59,-.17,0,.28,0,.74,.48,.38,.55,-.13,.19,-.5,.62)
    cut(ink,-.16,.02,.28,0,.74,.48,.38,.55)
    cut(season==='winter'?ice:gold,-.22,0,.3,0,.33,.045,-.27,.053)
    cut(slate,-.22,.59,-.22,.42,-.115,.34,-.02,.42,-.02,.59);c.restore()
    const fly=1-ease(u/.425),fold=ease((u-.375)/.133),beat=sin(21*PI*u)
    const settle=max(0,u-.425),bounce=.64*exp(-18*settle)*sin(42*settle)
    const lift=(1-fold)*(1.74+1.46*beat+1.09*ease((u-.31)/.09))
    at(x-(x-.685*w)*fly,y-.262*H*fly-s*(4*sin(PI*fly)+.67*beat*fly),s)
    // Feet extend just before contact. Only the body compresses on landing.
    const tuck=.92*(1-ease((u-.28)/.12))
    for(const a of [-.49,.49]){
      curve(ink,.19,a,-1.35,a-.25,-.61-tuck*.38,a,-tuck)
      curve(gold,.16,a-.17,-tuck,a,-.12-tuck,a+.39,-tuck)
    }
    c.translate(0,bounce+.054*sin(23*u));c.rotate(.19*fly)
    at(-.98,-1.89);c.rotate(.19*sin(19*u)-.23*fold)
    cut(ink,0,0,-3.67,-1.53,-3.18,-.62,-3.49,-.29,-.27,.74);c.restore()
    const rust=tone('#ce633c','#c77054'),wing=tone('#467884','#416783')
    oval(ink,0,-2,2.13,1.58);oval(paper,.22,-1.74,1.72,1.19);oval(rust,1.07,-2.24,1.04,1.13)
    at(1.09,-2.89)
    const nod=ease((u-.55)/.047)-ease((u-.637)/.088),look=ease((u-.76)/.045)-ease((u-.87)/.051)
    c.rotate(.54*nod-.38*look+.046*sin(27*u))
    oval(ink,.15,-.49,1.37,1.32);oval(rust,.57,-.02,.97,.89)
    cut(gold,1.26,-.67,2.41,-.36,1.28,-.14);oval(paper,.7,-.78,.376);oval(ink,.76,-.8,.213);c.restore()
    at(.18,-2.15);c.rotate(.16*lift-.23*fold)
    c.beginPath();c.moveTo(.18,0);c.quadraticCurveTo(-.61,-1.84-lift*.63,-3.89,-.86-lift*.65)
    c.lineTo(-3.03,-.34-lift*.38);c.lineTo(-3.49,-.3-lift*.37);c.quadraticCurveTo(-1.03,1.43,.18,0);fill(wing)
    cut(ice,-.32,-.21,-1.68,-.54-lift*.39,-2.82,-.62-lift*.53,-1.79,-.16-lift*.3)
    c.restore();c.restore()
  }else if(kind==='fuji'){
    // Asymmetric rim of the postcard snowcap, measured outwards from the
    // crater. Downwind ribbons lift away from this profile, not a flat cloud.
    const F=min(.357*H,.414*w)
    const rim=dir>0?[[.059,-.981],[.12,-.989],[.185,-.954],[.305,-.803],[.42,-.678],[.55,-.553],[.72,-.42]]:
      [[.044,-.996],[.104,-.968],[.177,-.974],[.268,-.934],[.385,-.811],[.541,-.676],[.72,-.55]]
    function crest(x){
      let i=1;while(i<rim.length-1&&x>rim[i][0])i++
      const [a,b]=rim[i-1],[d,e]=rim[i];return b+(e-b)*(x-a)/(d-a)
    }
    at(.392*w,.669*H,F,dir)
    for(let j=0;j<3;j++){
      const p=(u+.045-.14*j)/.813
      if(p<=0||p>=1)continue
      const tail=rim[0][0]+.39*ease((p-.41)/.59),nose=tail+(.14+.33*ease(p/.58))*(1-ease((p-.5)/.54))
      const high=(.091+.046*force)*(1-j*.29)*sin(PI*p)
      c.save();c.globalAlpha*=ease(6*p)*(1-ease((p-.51)/.49))
      for(let k=0;k<2;k++){
        c.beginPath()
        for(let i=0;i<=24;i++){
          const q=i<13?i/12:(24-i)/12,x=tail+(nose-tail)*q
          const roll=sin(PI*q),v=sin(11*q-9*p+j),y=crest(x)-high*(roll*(.77+.19*v)+q*.68)-j*.014*q
          const edge=(i<13?-.29:.14)+k*.28
          if(i)c.lineTo(x,y+edge*high*roll);else c.moveTo(x,y)
        }
        fill(k?blue+'aa':ice)
      }
      c.restore()
    }
    for(let i=0;i<38;i++){
      const p=(u-.014*i)/(.431+.037*(i%4))
      if(p<=0||p>=1)continue
      const x=rim[0][0]+p*(.42+.156*force+.039*cos(3*i)),r=(.008+.003*(i%4))*(1-.49*p)
      const y=crest(x)-sin(p*PI)*(.113+.091*sin(2.4*i))-.049*p+.025*p*sin(17*p+i)
      c.save();c.globalAlpha*=ease(7*p)*(1-ease((p-.56)/.44))
      chip(x,y,r,i%5?ice:blue);c.restore()
    }
    c.restore()
  }
  c.restore()
}
