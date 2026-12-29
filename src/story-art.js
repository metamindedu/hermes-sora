// Small paper theatres. The caller owns the world transform, fade and clock.
function storyTitle(kind,step){
  const titles={
    lake:['물고기의 도약','나란히 풍덩'],forest:['솔숲의 사슴','아기 사슴의 걸음'],plum:['꽃가지에 앉은 새','꽃가지의 두 친구'],
    seoul:['남산 오르는 길','남산 내려오는 길'],busan:['광안대교 유람선','돌아오는 유람선'],manhattan:['항구의 예인선','바지선을 끌고'],
    village:['들녘의 열기구','두둥실 두 풍선'],mill:['풍차를 넘는 기러기','뒤따르는 기러기'],jeju:['제주 돌고래','돌고래 가족'],
    palace:['경회루 왜가리','연못의 두 왜가리'],paris:['센강의 작은 배','건너편 선착장으로'],fuji:['정상 위 렌즈구름','두 겹의 렌즈구름']
  }
  if(step===2)return ({lake:'물살을 따라',forest:'숲으로 돌아가는 길',plum:'꽃비 속 첫 비행',seoul:'공중에서 만난 두 차',busan:'갑판의 작은 축제',manhattan:'빈 배의 귀항',village:'초원에 내리는 풍선',mill:'돌아오는 기러기',jeju:'세 번째 물보라',palace:'왜가리의 비상',paris:'다리 밑으로',fuji:'바람에 풀린 모자'})[kind]??''
  return titles[kind]?.[step?1:0]??''
}
// The dive is timed from each animal’s own splash, NOT from the end of the
// chapter. Its first few seconds are already visible during the ten-second shot.
// Keep the launch geometry shared with the jump, including the mirrored finale.
function swimLane(kind,w,H,shoal,i){
  const sea=kind==='jeju',s=Math.min(w,H)/100
  return {x:w*(sea?.845:.47)-i*(shoal?4.4:6.5)*s,y:H*(sea?.813:.787)+i*(shoal?2:2.7)*s,
    k:s*(i===2?.52:i?.72:1),span:Math.min(w*(sea?.15:.19),22*s),entry:5900+i*1150}
}
function swimOn(c,{kind,w,H,day,step},ms){
  const sea=kind==='jeju',shoal=step===2,{min,max,sin,cos,PI}=Math,s=min(w,H)/100
  const back=day?'#234761':'#8cbcd1',rim=day?'#9ed4df':'#eaf9fc',foam=day?'#e6fffa':'#b6e6f6'
  const ease=v=>{v=min(1,max(0,v));return v*v*(3-2*v)}
  function solid(col){c.closePath();c.fillStyle=col;c.fill()}
  function ripple(x,y,r,opacity){
    if(opacity<=0)return
    c.save();c.globalAlpha*=opacity;c.strokeStyle=foam;c.lineWidth=.17
    for(const a of [.14,3.32]){
      c.beginPath();c.ellipse(x,y,r,r*.146,0,a,a+2.26);c.stroke()
    }
    c.restore()
  }
  for(let i=0;i<=step;i++){
    const lane=swimLane(kind,w,H,shoal,i),t=(ms-lane.entry)/1000
    if(t<=.32||t>=(sea?12:6.6))continue
    const dir=shoal?-1:1,hit=lane.x+lane.span/2,origin=shoal?2*(sea?.79:.43)*w-hit:hit
    // Turn below the surface, where the little arc of the headland leaves room.
    // In the third chapter the mirrored landing is already near the basalt.
    // Reserve room for the lead flukes. Use one travel budget for all three
    // swimmers so the trailing pair cannot catch up at the edge of the cliff.
    const clearance=shoal?.735*w-lane.span/2-.58*w:Infinity
    const shift=sea?min(w*.178,s*29,clearance):min(w*.18,s*24),v=ease((t-.37)/(sea?11:6.3))
    const dx=sea?(-shift*v+dir*s*1.15*sin(PI*ease(t/2.8))):dir*shift*(v*.64+t*.36/6.6)
    const rise=sea?ease(t/10):0,scale=lane.k*(1-(shoal?.33:.14)*rise)
    const x=origin+dx,y=lane.y+(sea?-(shoal?3.4:1.5)*s*rise:1.28*lane.k*v)
    c.save();c.translate(x,y);c.scale(sea?-scale:dir*scale,scale)
    c.lineCap='round'
    if(t<(sea?9.7:6.6)){
      const flick=sin(t*4.4+i),depth=sea?sin(PI*ease((t-.4)/4)):ease(t/6.6)
      c.save();c.globalAlpha*=ease((t-.32)/.58)*(sea?.58*(1-ease((t-6.8)/2.9)):.65*(1-ease((t-2.25)/4.35)))
      c.translate(0,.66+depth*(sea?1.4:1.32)+.18*flick);c.scale(1-.19*depth,1-.27*depth)
      if(sea&&!shoal)c.scale(2*ease((t-1)/1.2)-1,1)
      c.beginPath();c.moveTo(-3.75,.29*flick);c.bezierCurveTo(-2,-1.17,2.2,-1.22,sea?3.95:2.5,0)
      c.quadraticCurveTo(.25,1.64,-3.75,.29*flick);c.lineTo(-4.89,-.7+flick*.56);c.lineTo(-4.63,.88+flick*.56);solid(day?'#143b50':'#102238')
      if(!sea){
        c.beginPath();c.moveTo(-2,-.41);c.quadraticCurveTo(.14,-.92,1.6,-.22);c.quadraticCurveTo(.05,-.51,-2,-.41);solid(day?'#efad54':'#e3c790')
      }
      c.restore()
    }
    if(sea){
      // A dorsal fin cuts a little moving seam. As the back arches the fin
      // slips under first, followed by a notched pair of flukes, then silence.
      const show=ease((t-3.45)/1.04)*(1-ease((t-7.16)/1.24))
      const arch=t>=9.23?0:sin(PI*ease((t-6.54)/2.69))
      if(show>0||arch>0){
        const high=show*(1.83+.14*sin(3*t))+arch*.46
        c.beginPath();c.moveTo(-3.65*arch-1.24*show,0)
        c.quadraticCurveTo(-1.1,-arch*1.74-.21*show,-.7,-arch*1.54-.18*show)
        c.quadraticCurveTo(-.42,-arch*1.4-high*.51,-1.5*show,-arch*1.27-high)
        c.quadraticCurveTo(.19,-arch*1.21-high*.94,1.01*show,-arch*1.21-show*.21)
        c.quadraticCurveTo(1.65,-arch-.15*show,3.75*arch+1.95*show,0);solid(back)
        if(show>.35){c.beginPath();c.moveTo(-1.34*show,-arch*1.27-high+.1);c.quadraticCurveTo(-.03,-arch*1.21-high*.78,.88*show,-arch*1.21-show*.32);c.strokeStyle=rim;c.lineWidth=.12;c.stroke()}
        const wake=max(arch,show);c.save();c.globalAlpha*=wake*.79
        for(const side of [-1,1]){c.beginPath();c.moveTo(1.18*wake,0);c.quadraticCurveTo(-1.3,side*.24,-(4.85+.32*sin(4*t))*wake,side*.67*wake);c.strokeStyle=foam;c.lineWidth=.16;c.stroke()}
        c.restore()
      }
      const lift=sin(PI*ease((t-8.48)/1.69))
      if(lift>.015){
        c.save();c.translate(-2.22+.64*(t-8.48),0);c.scale(.4+.6*lift,lift)
        c.beginPath();c.moveTo(-.39,0);c.lineTo(-.58,-.77)
        c.bezierCurveTo(-1.1,-.91,-2.25,-1.21,-2.97,-2.34);c.quadraticCurveTo(-1.33,-2.57,0,-1.8)
        c.quadraticCurveTo(1.04,-2.64,2.43,-2.29);c.quadraticCurveTo(1.72,-1.08,.49,-.8);c.lineTo(.31,0);solid(back)
        c.beginPath();c.moveTo(-2.71,-2.24);c.quadraticCurveTo(-1.55,-2.39,-.15,-1.7);c.strokeStyle=rim;c.lineWidth=.12;c.stroke();c.restore()
      }
      if(t>9.79){const f=(t-9.79)/2.21;ripple(-1.38-1.66*f,0,.63+3.72*f,(1-f)*ease(f*7))}
    }
    c.restore()
  }
}
function storyArt(c,{kind,w,H,day,step,shoal=false},u){
  if(!shoal&&(kind==='lake'||kind==='jeju'))swimOn(c,{kind,w,H,day,step},u*10000)
  const finale=step===2
  // Preserve the two existing chapters. The last visit changes the action, not
  // the clock, the saved decoration state or the interaction hit boxes.
  if(finale&&['lake','jeju','forest','manhattan','paris','mill'].includes(kind)){
    c.save()
    const mid={lake:.43,jeju:.79,forest:.87,manhattan:.713,paris:.772,mill:.50}[kind]
    if(kind==='paris'){
      storyArt(c,{kind,w,H,day,step:1},1-u)
      const v=Math.sin(Math.PI*u),x=.772*w,y=.708*H
      for(let j=1;j<=4;j++){
        c.beginPath();c.ellipse(x,y+j*.009*H,(.007+.037*v)*w,.003*H,0,0,Math.PI*2)
        c.strokeStyle=day?'#fff1bd':'#bbdfff';c.lineWidth=.7;c.stroke()
      }
    }else if(kind==='mill'){
      // Reverse the route and wing direction, keeping the swept hub clearance.
      storyArt(c,{kind,w,H,day,step:0},1-u)
    }else{
      c.translate(2*mid*w,0);c.scale(-1,1)
      if(kind==='forest')storyArt(c,{kind,w,H,day,step:1},u)
      else if(kind==='manhattan')storyArt(c,{kind,w,H,day,step:0},u)
      else storyArt(c,{kind,w,H,day,step:1,shoal:true},u)
    }
    c.restore();return
  }
  const {min,max,sin,cos,PI}=Math,s=min(w,H)/100,turn=2*PI*u
  const ink=day?'#263c51':'#192944',paper=day?'#fff5d9':'#d4e5f1',gold=day?'#f7b453':'#ffcf80'
  const red=day?'#cd5846':'#b9535b',blue=day?'#397d91':'#5489a9',glass=day?'#416377':'#ffe6a1'
  const clamp=t=>min(1,max(0,t)),ease=t=>{t=clamp(t);return t*t*(3-2*t)}
  if(finale)step=1
  function at(x,y,k=s,flip=false){c.save();c.translate(x,y);c.scale(flip?-k:k,k)}
  function path(xy){c.beginPath();c.moveTo(xy[0],xy[1]);for(let j=2;j<xy.length;j+=2)c.lineTo(xy[j],xy[j+1])}
  function cut(col,...xy){path(xy);c.closePath();c.fillStyle=col;c.fill()}
  function line(col,d,...xy){path(xy);c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function box(col,x,y,a,b){c.fillStyle=col;c.fillRect(x,y,a,b)}
  function oval(col,x,y,a,b=a,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,2*PI);c.fillStyle=col;c.fill()}
  function ring(t,r){
    if(t<0||t>=1)return
    c.save();c.globalAlpha*=1-t
    c.beginPath();c.ellipse(0,0,r*(.16+.84*t),r*(.03+.13*t),0,0,2*PI)
    c.lineWidth=.19;c.strokeStyle=paper;c.stroke();c.restore()
  }
  c.lineCap='round';c.lineJoin='round'
  if(kind==='lake'||kind==='jeju'){
    // Keep the arc clear of the lake pier and the sail off Jeju's headland.
    const sea=kind==='jeju'
    for(let i=0;i<=(shoal?2:step);i++){
      const {k,x,y,span,entry}=swimLane(kind,w,H,shoal,i),t=1+(u*10000-entry)/4000
      for(const end of [0,1]){
        const a=t-end
        at(x+(end-.5)*span,y,k)
        if(!end)ring((a+.5)/.95,4.6)
        ring(a/.31,4.55);ring((a-.052)/.28,3.26)
        if(a>0&&a<.2)for(const j of [-2,-1,1,2]){
          const f=a/.2
          oval(paper,j*(.5+f),-(3.8-Math.abs(j))*4*f*(1-f),.13,.32,j*.3)
        }
        c.restore()
      }
      if(t<-.16||t>1.16)continue
      c.save();c.beginPath();c.rect(0,0,w,y);c.clip()
      at(x+(t-.5)*span,y-4*t*(1-t)*k*(sea?10:8),k)
      c.rotate((t-.5)*2.35)
      const back=sea?(day?'#335b72':'#729ab6'):i?red:'#e57d37'
      if(sea){
        cut(back,-1.7,-.9,-2.1,-2.6,-.55,-2,.28,-1,-.2,0)
        c.beginPath();c.moveTo(-4,1);c.bezierCurveTo(-2.7,-2,1.7,-2.35,2.6,-.42)
        c.lineTo(3.8,-.27);c.quadraticCurveTo(3.5,.52,1.5,.55);c.quadraticCurveTo(-1,.95,-4,1);c.fillStyle=back;c.fill()
        cut(paper,-2,.52,1,.1,3.45,.04,2,.52,-3.6,.96)
        cut(back,-3.6,.45,-5.4,.15,-4.2,1.08,-4.35,2.16,-3.2,.8)
        cut(back,-.4,.35,-1.45,1.97,.54,.58)
      }else{
        cut(back,-1.65,0,-3.7,-1.42,-3.23,0,-3.7,1.28)
        oval(back,0,0,2.52,1.34);cut(gold,-2,.49,.72,.22,2.37,.24,.74,1.32,-.75,1.24)
        cut(red,-.96,-.87,-1.16,-1.92,.88,-1.16);cut(paper,-.92,.7,.46,.12,-.76,-.13)
      }
      oval(paper,1.59,-.41,.30);oval(ink,1.66,-.43,.17)
      c.restore();c.restore()
    }
  }else if(kind==='forest'){
    const walk=ease(u/.55),bow=sin(PI*clamp((u-.55)/.4))
    for(let i=0;i<=step;i++){
      const fur=i?'#e5aa69':day?'#b46940':'#c1855f',stride=sin(walk*PI*8-i)*.75*(1-walk**6)
      at(w*(.896-.065*walk)+i*s*6.75,H*.839+i*s*.95,s*(i?.66:1),true)
      oval(ink+'77',0,.1,3.25,.43)
      for(const a of [-1,1])for(const b of [-1,1]){
        const X=a*1.53+b*.39
        line(b<0?'#854b37':fur,.37,X,-3.25,X-a*.24,-1.6,X+stride*a*b,-.22)
      }
      oval(paper,-2.36,-3.93,.38,.8,-.89);oval(fur,0,-3.42,2.64,1.42)
      for(let j=-1;j<2;j++)oval(paper,j-.45,-3.93+.25*(j%2),.16)
      at(1.58,-3.49,1);c.rotate(.18+bow*(i?.6:1.38))
      cut(fur,-.7,.2,.1,-2.93,.96,-3.34,1,.12)
      oval(fur,.98,-3.03,1.32,.71,.25);oval(ink,2.14,-2.7,.3);oval(ink,1.2,-3.25,.16)
      oval(fur,-.03,-3.81,.36,.93,-.88)
      if(!i)for(const a of [-1,1]){
        line(gold,.22,.58,-3.55,.55+a*.9,-4.77,.56+a*1.11,-5.89)
        line(gold,.18,.55+a*.9,-4.77,.57+a*.43,-5.51)
      }
      c.restore();c.restore()
    }
  }else if(kind==='plum'){
    // Attach a flowering spur to the right quadratic branch in paintSky.
    const q=.84,x=w+2-min(w*.29,H*.84)*q*(.82+.18*q),y=H*(.63-.28*q*(1.56-.56*q))
    at(x,y)
    line(ink,.32,0,0,-4,.76,-12,.94,-14,.5)
    for(let j=0;j<5;j++)oval('#ffafbd',-13.36+.63*sin(j*1.257),.56+.63*cos(j*1.257),.5)
    oval(gold,-13.36,.56,.29);c.restore()
    for(let i=0;i<=step;i++){
      const t=finale?1-ease((u-.18-i*.13)/.60):ease((u-.04-i*.19)/.47),flap=sin(8*turn+i)*(1-t)
      const from=i?min(.12*w,.34*H):-.29*w
      at(x-s*(9-i*6)+(1-t)*from,y+.86*s-H*(.115*(1-t)+.06*sin(PI*t)),s*(i?.85:1),!!i)
      line(ink,.18,-.48,0,-.32,-.76,.39,-.72,.61,0)
      c.rotate(-.1*t+.13*sin(turn*3)*t)
      cut(ink,-1,-1.92,-3.93,-2.62,-3.39,-1.49,-.46,-.89)
      oval(i?red:blue,0,-1.55,1.9,1.36,-.24);oval(paper,.54,-1.14,1.23,.78,-.37)
      oval(ink,1.1,-2.68,1.14);cut(gold,2,-2.86,3,-2.51,2,-2.3);oval(paper,1.46,-2.89,.22)
      oval(i?gold:'#74adab',-.73,-1.83-flap,1.48,.72,.97*flap-.24);c.restore()
    }
    if(finale)for(let j=0;j<13;j++){
      const q=(u*1.3+j*.216)%1
      oval(j%2?paper:'#f793b3',x-s*(10+q*9+4*sin(j+q*6)),y+s*(q*22-2),.42*s,.77*s,j+turn)
    }
    const fall=ease((u-.49)/.51)
    oval('#ffadc1',x+s*(-13+5*fall+sin(turn*3)*fall),y+16*s*fall,.39*s,.79*s,turn*2)
  }else if(kind==='seoul'){
    // Cable and hanger share the same sag; the station follows the responsive summit.
    const peak=w<500?.418:.345,X=w*peak+3.1*s,Y=H*(.484-.01*sin(peak*28))-2*s
    const dx=.684*w-X,dy=.595*H-Y,t=step?ease(u):1-ease(u)
    line(ink,.32*s,X,Y,X,Y+2.65*s);line(ink,.32*s,X+dx,Y+dy,X+dx,Y+dy+2.1*s)
    c.beginPath();c.moveTo(X,Y);c.quadraticCurveTo(X+dx/2,Y+dy/2+2*s,X+dx,Y+dy);c.lineWidth=.17*s;c.strokeStyle=ink;c.stroke()
    if(finale){
      c.save();c.translate(0,-.068*H);storyArt(c,{kind,w,H,day,step:0},u);c.restore()
    }
    at(X+dx*t,Y+dy*t+4*s*t*(1-t));c.rotate(.055*sin(3*turn))
    line(ink,.32,-.62,0,.62,0,0,1.39)
    cut(step?blue:red,-2.7,1.24,2.7,1.24,3,3.9,2.25,4.94,-2.25,4.94,-3,3.9)
    box(ink,-2.93,1.05,5.86,.45);for(let j=-1;j<=1;j++)box(day?paper:gold,j*1.73-.71,1.84,1.42,1.64)
    box(paper,-2.55,3.84,5.1,.23);c.restore()
  }else if(kind==='busan'||kind==='manhattan'||kind==='paris'){
    const tug=kind==='manhattan',river=kind==='paris',west=river?!step:!tug&&step
    // The launch comes out of the middle arch, away from the moored boat at .546w.
    const x=river?.772+(west?-.101:.101)*u:tug?.59+.27*u:.323+.35*(west?1-u:u)
    const y=river?.708+.105*u:tug?.853:.796,k=river?.56+.36*u:tug?.8:1
    at(w*x,H*y+s*.17*sin(3*turn),k*s,west)
    for(let j=0;j<3;j++){
      const a=(u*5+j/3)%1
      line(paper+'98',.17,-3-a*5,.14+a,-3-a*5-2.5*sin(PI*a),.14+a+.19*sin(PI*a))
      box((j===1?gold:paper)+'8a',-1.6+sin(turn*3+j),.48+j*.52,3.4-j*.63,.21)
    }
    if(tug&&step){
      line(ink,.14,-3,-.61,-8,-.4,-10,-.87);box(red,-16,-2,3.2,1.39);box(blue,-12.55,-1.87,2.1,1.3)
      cut(ink,-17,-.97,-9,-.97,-10,0,-16.6,0)
    }
    const hull=tug?3.72:5.7,span=tug?1.9:4.1
    cut(ink,-hull,-1.28,hull,-1.6,hull-1.32,0,1-hull,0)
    line(red,.37,.77-hull,-.5,hull-.94,-.72)
    box(paper,-span,-2.94,span*2,1.59);box(river?red:blue,-span-.26,-3.13,2*span+.52,.38)
    const bays=tug?3:8
    for(let j=0;j<bays;j++)box(glass,-span+.21+j*2*span/bays,-2.58,2*span/bays-.39,.83)
    if(tug){
      box(red,-2.37,-4.93,1.18,2);box(ink,-2.5,-5.04,1.42,.56)
      for(let j=-1;j<=1;j++){oval(ink,j*1.77,-1,.65);oval(paper,j*1.77,-1,.28)}
      for(let j=0;j<3;j++){
        const f=(u*3+j/3)%1
        oval(paper+'88',-1.86-4*f,-5.37-2.52*f,.83*sin(PI*f),.58*sin(PI*f))
      }
    }else if(!river){
      box(paper,-2.25,-4.4,4.54,1.33);box(glass,-1.96,-4.14,3.92,.68);box(step?gold:red,-2.52,-4.67,5.1,.36)
    }
    if(finale&&kind==='busan'){
      line(ink,.13,-4,-5.14,0,-6.85,4,-5.14)
      for(let i=-4;i<=4;i++){
        const h=-6.85+Math.abs(i)*.422
        cut([gold,red,paper][(i+4)%3],i-.4,h,i+.4,h,i+.19*sin(turn*3+i),h+.93)
      }
    }
    if(!tug){line(ink,.15,-3.64,-3,-3.64,-4.81);cut(red,-3.6,-4.89,-5.21,-4.46,-3.6,-4.02)}
    c.restore()
  }else if(kind==='village'){
    for(let i=step;i>=0;i--){
      const v=finale?1-ease(u):u
      at(w*(.24+.47*v)-i*11*s,H*(.43-.17*ease(v)+(finale?.136*(1-v):0))-.018*H*sin(turn)-i*6*s,s*(i?.69:1))
      c.rotate(.065*sin(turn*2+i))
      line(ink,.18,-1.52,3.2,-.85,5.53,.85,5.53,1.52,3.2)
      box(ink,-1,5.21,2,1.43);box(gold,-.92,5.33,1.84,.48)
      const col=step&&!i?blue:red
      for(const a of [1,.64,.3]){
        c.beginPath();c.moveTo(-1.08*a,4.1);c.bezierCurveTo(-10*a,-7.6,10*a,-7.6,1.08*a,4.1)
        c.closePath();c.fillStyle=a===.64?paper:col;c.fill()
      }
      box(ink,-1.28,3.78,2.56,.5);c.restore()
    }
  }else if(kind==='mill'){
    // Each bird climbs before the full swept circle of the rotating sails.
    for(let i=0;i<(step?7:5);i++){
      const rank=Math.ceil(i/2),x=w*(.217+.66*u)-rank*5.3*s
      const y=H*(.352-.15*Math.exp(-(((x/w-.419)/.245)**2)))+(i%2?1:-1)*rank*1.52*s
      const wing=sin(7*turn-i)*1.38,col=day?ink:paper
      at(x,y,s*(1-.053*rank))
      cut(col,-1.72,.34,-.93,-.21,.84,-.08,1.75,-.51,1.85,-.22,.43,.35)
      cut(col,.31,0,-.77,wing,-2.27,wing*1.21,-.8,wing*.58,-.62,.24)
      line(col,.29,-.51,0,.27,wing*.73,1.15,wing*.84);oval(gold,1.93,-.38,.26,.13);c.restore()
    }
  }else if(kind==='palace'){
    for(let i=0;i<=step;i++){
      const t=u-.18*i,dip=ease((t-.28)/.19)*(1-ease((t-.5)/.14))
      const lift=finale?ease((t-.19)/.60):0
      if(lift){at(w*.365+i*s*18,H*.814+i*s*2.3);ring(lift,5);c.restore()}
      at(w*.365+i*s*18+(i?1:-1)*w*.207*lift,H*(.814-.46*lift)+i*s*2.3,s*(i?.81:1),!!i)
      if(lift)for(const a of [-1,1]){
        const y=-4.2-4.8*lift*sin(6*turn+i)
        cut(paper,0,-3,4*a,y,6.8*a,y+.6,2*a,-2.8)
        line(ink,.14,0,-3,4*a,y,6.8*a,y+.6)
      }
      oval(paper+'78',0,.22,2.41,.26)
      for(const j of [-1,1])line(ink,.26,j*.5,-3.8,j*.59,-2,j*.81,0)
      cut(ink,-3.45,-2.6,-1,-4.83,1.3,-3.91);oval(paper,-.15,-3.8,2.63,1.23,-.22)
      oval('#819caf',-.89,-4,1.98,.8,-.31)
      const x=2.76+1.84*dip,y=-7.56+5.84*dip+.17*sin(turn*2)
      c.beginPath();c.moveTo(1.73,-3.67);c.bezierCurveTo(3.71,-5.9,.37,y+.5,x,y);c.strokeStyle=paper;c.lineWidth=.74;c.stroke()
      oval(paper,x,y,.95,.62);line(ink,.25,x+.24,y-.36,x-.7,y-.47,x-1.56,y-.18)
      oval(ink,x+.32,y-.1,.15);cut(gold,x+.75,y-.2,x+3.48-dip,y+.4+1.59*dip,x+.71,y+.27)
      c.translate(7,0);ring((t-.46)/.42,3.24);c.restore()
    }
  }else if(kind==='fuji'){
    const F=min(H*.357,w*.414)
    for(let i=0;i<=step;i++){
      const r=F*(.4+.12*sin(PI*u))*(i?.63:1)
      at(w*.392+F*(u-.5)*(finale?.62:.27+i*.18),H*.669-F*(1.16+i*.2+.017*sin(turn+i)),r)
      if(finale){
        c.scale(.72+u*.39,1-.81*u)
        for(let j=1;j<5;j++)oval(j%2?paper:blue,-.7-u*j*.19,.12*sin(turn+j),.19+.035*j,.052)
      }
      oval(day?'#abbdd5':'#7985a8',0,.01,1,.121)
      oval(day?'#ffe9d3':'#adb9da',-.046,-.028,.92,.112)
      oval(paper,-.08,-.086,.66,.087);oval(paper+'bb',.16,.18,.59,.017);c.restore()
    }
  }
}
