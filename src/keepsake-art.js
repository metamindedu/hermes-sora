// Long-lived marks and a seekable gust share the same feet in print space.
// The caller supplies both the accumulated amounts and the episode fade.
;var [paintKeepsake,paintLeafWind]=(()=>{
  const {min,max,abs,sin,cos,PI}=Math
  const clamp=x=>Number.isFinite(x)?min(1,max(0,x)):0
  const ease=x=>{const t=clamp(x);return t*t*(3-2*t)}
  const seasonal=s=>['spring','summer','autumn','winter'].includes(s)

  // Two stretches of solid ground per print. x is a fraction of the whole
  // panorama, y is in CSS pixels. Narrow ledges take smaller, flatter marks.
  function ground({kind,w,H,season}){
    if(!Number.isFinite(w)||!Number.isFinite(H)||w<=0||H<=0)return
    const s=min(w,H),banks=seasonal(season)
    const strip=(lo,hi,y,k=1)=>({lo,hi,y,k})
    const shore=(a,b,v,rise)=>strip(a,b,x=>H*(v+rise*x))
    switch(kind){
      case 'lake':return [shore(.019,.196,.897,.066),shore(.854,.984,.969,-.079)]
      case 'forest':return [shore(.016,.178,.906,.032),shore(.846,.987,.947,-.046)]
      case 'plum':return [shore(.026,.206,.886,.112),shore(.867,.983,.991,-.105)]
      case 'seoul':{
        const deck=()=>H*.774
        return [banks?shore(.018,.173,.902,.33):strip(.037,.354,deck,.63),strip(.471,.941,deck,.63)]
      }
      case 'busan':{
        const deck=()=>H*.729-.071*min(H,w*.91)
        return [strip(.288,.722,deck,.65),banks?shore(.913,.978,1.445,-.55):strip(.788,.972,deck,.65)]
      }
      case 'manhattan':{
        const deck=x=>H*.71+min(H,w*.82)*(.111-.088*x)
        return [strip(.223,.48,deck,.67),banks?shore(.869,.982,1.394,-.515):strip(.549,.746,deck,.67)]
      }
      case 'village':{
        // Run out of the left furrows onto the lane, then up the opposite lot.
        const bend=t=>.49+.067*sin(2*PI*(t-.12))*(.42+.58*t)+.025*t
        return [shore(.089,bend(.78),.884,.033/bend(.78)),shore(bend(.63),.891,.882,-.033/bend(.63))]
      }
      case 'mill':{
        // Two sloping beds where they meet the splayed wheel tracks. Stop
        // before the near bend of the canal, even on the deeper row.
        const row=t=>x=>H*(.664+.336*t+.013*(.4+t)*x)
        return [strip(.056,.288,row(.673)),strip(.316,.556,row(.854))]
      }
      case 'jeju':return [strip(.021,.202,x=>H*(.976-.126*cos(x*6.4)+.012*cos(x*37))),strip(.136,.303,()=>.621*H,.74)]
      case 'palace':{
        const span=min(.84*w,1.08*H)/w,stone=()=>.718*H
        return [strip(.48-.417*span,.48-.119*span,stone,.8),strip(.48+.119*span,.48+.417*span,stone,.8)]
      }
      case 'paris':return [strip(.019,.226,x=>H*(.888+.076*(x/.24)**2)),
        strip(.559,.963,x=>.644*H-.079*s*(.29-.1*abs((x-.532)/.24-1)),.61)]
      case 'fuji':return [shore(.019,.211,.666,.025),shore(.864,.979,.618,.078)]
    }
  }

  // Transform the cut, never the caller's transform. The two local axes can
  // shear along a roof, or rotate and foreshorten independently in flight.
  function paper(c,day){
    const alpha=c.globalAlpha
    function stamp(x,y,a,b,d,e){
      return (color,opacity,...p)=>{
        c.beginPath();c.moveTo(x+a*p[0]+d*p[1],y+b*p[0]+e*p[1])
        for(let i=2;i<p.length;i+=2)c.lineTo(x+a*p[i]+d*p[i+1],y+b*p[i]+e*p[i+1])
        c.closePath();c.fillStyle=color;c.globalAlpha=alpha*opacity;c.fill()
      }
    }
    const ice=day?'#fffdf1':'#d6e9fa',shade=day?'#a8cce0':'#779abb',ink=day?'#24394b':'#101d35'
    const colors=day?['#e7552b','#ffba36','#b93840','#ec782e']:['#c14842','#eda052','#a53250','#d16239']
    function cap(x,y,r,h,amount,slope=0){
      const f=.28+.72*amount,cut=stamp(x,y,r*f,slope*f,0,h*(.19+.81*amount))
      cut(shade,.75*amount,-1,0,-.62,-.5,.65,-.41,1,0,.55,.24,.41,.14,.27,.33,-.23,.12,-.64,.23)
      cut(ice,.95*amount,-1,0,-.8,-.38,-.56,-.39,-.34,-.86,.04,-1,.28,-.74,.66,-.63,1,0,.52,-.11,.21,.08,-.16,-.19,-.63,.07)
    }
    function damp(x,y,r,h,amount,slope){
      // The dark stain outlasts the pool and the reflected sliver of sky.
      const f=.46+.54*amount,stain=stamp(x,y,r*f,slope*f,0,h*f)
      stain(ink,.46*amount,-1,-.05,-.57,-.68,-.23,-.54,.29,-.98,.73,-.6,.58,-.37,1,.06,.49,.76,-.32,.69,-.61,.32)
      const g=amount**.7,pool=stamp(x,y,r*g,slope*g,0,h*g)
      pool(shade,.68*amount,-.85,-.08,-.36,-.43,-.02,-.24,.28,-.64,.68,-.24,.45,-.04,.76,.11,.14,.48,-.45,.24)
      pool(ice,.82*amount,-.65,-.07,-.37,-.23,.12,-.13,-.23,.04)
      pool(day?'#ffebb3':'#f5b87a',.75*amount,.03,.29,.49,.08,.29,.29)
    }
    function leaf(i,x,y,r,angle,fold,amount){
      const a=r*cos(angle),b=r*sin(angle),cut=stamp(x,y,a,b,-b*fold,a*fold)
      const color=colors[i%4],rim=day?'#ffe084':'#ffbe68',rust=day?'#9e3e32':'#762c45'
      if(i%3===0){
        cut(color,.97*amount,-.87,0,-.68,-.73,-.34,-.47,-.17,-1,.15,-.46,1.04,-.16,.38,.21,.44,.76,-.12,.44,-.52,.78)
        cut(rust,.73*amount,-.87,0,.89,-.14,.38,.21,.44,.76,-.12,.44,-.52,.78)
      }else{
        cut(color,.97*amount,-.92,0,-.41,-.56,.21,-.74,1.1,-.32,.63,.27,.05,.6,-.53,.44)
        cut(rust,.66*amount,-.92,0,.05,.03,1.1,-.32,.63,.27,.05,.6,-.53,.44)
      }
      cut(rim,.83*amount,-1.28,.24,-.87,-.08,.63,-.16,-.77,.1)
    }
    return {stamp,cap,damp,leaf,ink}
  }

  // Upper surfaces not already covered by afterglow's short-lived patches.
  function ledges({kind,w,H,day,season},{cap,stamp},snow){
    const s=min(w,H)
    function roof(x,y,b){return (u,v,r,h,d=0)=>cap(x+b*u,y+b*v,b*r,b*h,snow,b*d)}
    if(['lake','forest','plum'].includes(kind)&&w>315&&H>140){
      const cabin=roof(w*.216,H*.866,min(H*.056,w*.101))
      cabin(.665,-1.09,.32,.126);cabin(1.038,-1.23,.092,.068);cabin(.108,-.862,.205,.079,-.211)
    }
    switch(kind){
      case 'forest':{
        // pineBough in season-art.js: three fans, leaving the outer end free
        // for the moving extension in weather-land.js. Supply wood if absent.
        const a=min(.201*w,.37*H),b=min(.19*H,.284*w),Y=.555*H
        if(!seasonal(season))stamp(w,Y,-a,0,0,b)(day?'#65434a':'#352944',snow,
          0,0,.34,.11,.71,.08,1,.16,.71,.125,.34,.19,0,.11)
        for(const [u,v] of [[.2,.11],[.52,.125],[.87,.14]]){
          const x=w-a*u,y=Y+b*v
          if(!seasonal(season))stamp(x,y,-a,0,0,b)(day?'#28615b':'#1a3a48',snow,
            -.172,0,-.09,-.224,0,-.11,.043,-.32,.08,-.09,.19,-.189,.12,-.02,.26,.08,.02,.07)
          cap(x-.012*a,y-.122*b,.157*a,.125*b,snow,-.018*b)
          cap(x-.071*a,y+.008*b,.105*a,.056*b,snow,.014*b)
        }
        break
      }
      case 'plum':
        for(const side of [0,1]){
          const reach=min(w*(side?.29:.39),H*.84)
          for(const t of [.213,.537,.781]){
            const x=-2+reach*(.82*t+.18*t*t),y=H*((side?.63:.49)-.28*t*(1.56-.56*t))
            const r=reach*(.82+.36*t)*.079
            if(x>r)cap(side?w-x:x,y-.005*H,r,s*.009,snow,(side?1:-1)*H*.28*(1.56-1.12*t)*.079)
          }
        }
        break
      case 'seoul':{
        const u=w<500?.418:.345,b=min(H*.269,w*.247),y=H*(.729-.245-.01*sin(28*u))+2
        cap(u*w,y-.718*b,.067*b,.022*b,snow);break
      }
      case 'busan':{
        const b=min(H,w*.91)
        for(const u of [.26,.754])for(const d of [-1,1])cap(w*u+d*b*.00875,H*.729-b*.305,.005*b,.004*b,snow)
        break
      }
      case 'manhattan':{
        const b=min(H,w*.82)
        for(const [u,k] of [[.19,1],[.51,.72]])for(const d of [-1,1])
          cap(w*u+d*b*k*.02726,H*.71+b*(.111-.088*u-.18264*k),.012*b*k,.006*b*k,snow)
        break
      }
      case 'village':
        for(const [u,v,k] of [[.14,.602,.058],[.243,.665,.138],[.36,.629,.077],[.683,.595,.071],[.813,.657,.121]]){
          const cottage=roof(w*u,H*v,min(k*H,w*.114))
          cottage(-.079,-.82,.275,.058);cottage(.235,-.464,.273,.053)
        }
        break
      case 'mill':{
        const mill=roof(.419*w,.679*H,min(H*.251,w*.27))
        mill(-.088,-.872,.062,.03,-.032);mill(.075,-.902,.068,.036,.042)
        mill(-.205,-.348,.091,.022);mill(.165,-.348,.119,.016);break
      }
      case 'jeju':{
        const lamp=roof(.219*w,.593*H,min(H*.33,w*.355))
        lamp(-.064,-.989,.061,.027,-.052);lamp(.047,-.997,.049,.024,.04)
        lamp(.11,-.818,.041,.012);break
      }
      case 'palace':{
        const hall=roof(.48*w,.718*H,min(w*.84,H*1.08))
        hall(-.147,-.428,.078,.009,.004);hall(.11,-.427,.087,.007,-.003)
        for(const d of [-1,1])hall(.355*d,-.245,.089,.009,-.01*d)
        break
      }
      case 'paris':{
        const lamp=roof(.048*w,.858*H,.15*s)
        for(const d of [-1,1])lamp(.055*d,-1.037,.052,.034,.047*d)
        for(let j=1;j<5;j++)cap(.048*j*w,H*(.85+.076*(j/5)**2)-.041*s,.006*s,.003*s,snow)
        break
      }
      case 'fuji':{
        const pagoda=roof(.791*w,.677*H,min(H*.269,w*.293)),limb=roof(0,.469*H,min(w*.273,H*.365))
        for(let j=0;j<5;j++)pagoda(0,-.241-j*.144,(.313-j*.043)*.55,.021)
        limb(.322,-.137,.094,.029,-.063);limb(.481,.184,.089,.024,-.029);break
      }
    }
  }

  function paintKeepsake(c,env,mark){
    if(!mark)return
    const snow=clamp(mark.snow),wet=clamp(mark.wet),leaves=clamp(mark.leaves)
    if(!snow&&!wet&&!leaves)return
    const strips=ground(env);if(!strips)return
    const {w,H,day}=env,s=min(w,H),art=paper(c,day)
    const shift=Number.isFinite(mark.shift)?max(-1,min(1,mark.shift)):0
    c.save()
    try{
      if(snow)ledges(env,art,snow)
      for(const [j,{lo,hi,y,k}] of strips.entries()){
        const span=hi-lo
        for(const [t,b] of [[.27+j*.08,.198],[.718-j*.06,.104]]){
          const x=lo+span*t,r=min(w*span*b,s*.064*k),slope=(y(x+r/w)-y(x-r/w))*.5
          const h=min(s*.013*k*k,r*.35)
          if(wet)art.damp(x*w,y(x),r,h,wet,slope)
          if(snow)art.cap(x*w,y(x),r*.84,h,snow,slope*.84)
        }
        if(!leaves)continue
        for(let i=0;i<6;i++){
          const n=i+j*6,t=.148+i*.135+.033*sin(4*n)+shift*(.073+.024*cos(5*n))
          const x=lo+span*t,r=min(s*.015*k,w*span*.087)*(.81+.21*cos(11*n))
          const Y=y(x)+s*.009*k*k*sin(7*n),angle=.26*sin(4*n)+(i%2?PI:0)
          const a=clamp(leaves*(1.48-.11*i))
          art.stamp(x*w,Y+r*.13,r,0,0,r)(art.ink,.42*a,-1,0,.1,-.23,1,0,.31,.26)
          art.leaf(n,x*w,Y,r,angle,.42,a)
        }
      }
    }finally{c.restore()}
  }

  function paintLeafWind(c,env,u){
    if(!Number.isFinite(u)||u<0||u>1)return
    const strips=ground(env);if(!strips)return
    const {kind,w,H,day,wind}=env,s=min(w,H),art=paper(c,day)
    const speed=Number.isFinite(wind)?max(-1,min(1,wind/40)):.45,dir=speed<0?-1:1,force=abs(speed)
    const crossing=['lake','forest','plum','fuji','village','mill','palace'].includes(kind)
    c.save()
    try{
      for(let i=0;i<12;i++){
        // A few travel all the way to the opposite spit. The rest tumble
        // along their original bank. Never plant a shadow in open water.
        const cross=crossing&&i%3===0,from=strips[cross?(dir>0?0:1):i%2],to=cross?strips[dir>0?1:0]:from
        const p=.098+.36*((i*7)%13)/13,q=.075+.202*((i*5)%11)/11
        const start=from.lo+(from.hi-from.lo)*(dir>0?p:1-p)
        const end=to.lo+(to.hi-to.lo)*(dir>0?1-q:q)
        const t=clamp((u-.014*(i%5)-.037*(i%3))/(.772+.034*(i%4)))
        const roll=ease(t/.24),fly=ease((t-.16+.058*force)/(.61+.036*force)),settle=ease((t-.76)/.24)
        const travel=cross?.045*roll+.91*fly+.045*settle:(.19*roll+.65*fly+.16*settle)*(.61+.39*force)
        const x=start+(end-start)*travel,level=cross?from.y(start)+(to.y(end)-from.y(start))*travel:from.y(x)
        const gust=sin(PI*fly),bump=sin(PI*roll)+.68*sin(PI*settle)
        const lift=s*((.068+.028*(i%5)+.088*force)*gust*(1+.19*sin(11*fly+i))+.021*bump)
        const angle=.27*sin(i*4)+dir*PI*(roll+fly*(2+i%4)+settle+.22*gust*sin(i+11*t))
        const fold=.43+.59*gust*cos(14*t+i)+.17*bump
        const r=s*(.011+.0021*(i%4))*(from.k+(to.k-from.k)*travel+.69*gust)
        const shadow=cross?1-ease(min(travel,1-travel)/.047):1-gust
        if(shadow>0)art.stamp(x*w,level+r*.15,r,0,0,r)(art.ink,.37*shadow,-1,0,0,-.19,1,0,.32,.22)
        art.leaf(i,x*w,level-lift,r,angle,fold,.98)
      }
    }finally{c.restore()}
  }
  return [paintKeepsake,paintLeafWind]
})()
