// Companion fleet · one world in a panorama. The artwork is cached with the
// landscape; counts in the HUD are never capped by the space available to draw.
function companionPlan(w,H,kind,count){
  if(!Number.isSafeInteger(count)||count<1||!(w>0&&H>0))return []
  const {min,max,floor,sin,PI}=Math,unit=min(w,H),list=[]
  const water=['lake','jeju','fuji','forest'].includes(kind)
  const span={plum:min(w*.62,H*1.44),palace:min(w*.84,H*1.08)*.76,busan:w*.46,paris:w*.425,
    village:min(w*.82,H*.52),mill:min(w*.58,H*.41),lake:w*.44,jeju:w*.36,forest:w*.49,fuji:w*.5}[kind]??w*.74
  const layers=water&&H>255?2:1
  const room=max(1,floor(span/(water?22:kind==='plum'?24:16)))*layers
  const n=min(count,room),rows=water&&span/n<37?layers:1
  const radius=min(10,max(3.2,unit*.0125),span/Math.ceil(n/rows)*(water?.146:.29))
  const step=min(span/n,max(radius*(water?9.2:6),span*.136))
  const add=(x,y,size,form,top=0,reflect=0)=>list.push({x,y,size,form,top,reflect})
  for(let i=0;i<n;i++){
    const dx=step*(i-(n-1)/2),r=radius,j=i%2?1:-1
    switch(kind){
      case 'jeju':case 'lake':case 'fuji':case 'forest':{
        // Keep the Jeju fleet clear of the headland and the moving sailboat.
        const sea=kind==='jeju',forest=kind==='forest',lake=kind==='lake'
        const row=i%rows,len=Math.ceil((n-row)/rows),slot=floor(i/rows)-(len-1)/2
        const width=min(span/len,max(r*9.2,span*.136))
        // Moor in two coves either side of Jeju's tall sail, above the docked HUD.
        const column=floor(i/rows),left=Math.ceil(len/2),off=column<left
        const mooring=off?.468+.178*(column+.5)/left:.809+.174*(column-left+.5)/(len-left)
        const x=sea?w*mooring:w*(forest?.542:lake?.535:.413)+width*(slot+(rows===2?j*.105:0)+sin(i*2.843)*.056)
        const depth=rows===2?.18+row*.67+.09*sin(5*i):.5+.36*sin(i*2.4+1)+j*.12
        const y=H*((sea?.676:forest?.74:lake?.737:.727)+depth*(sea?.078:.051))
        add(x,y,r*(.78+.29*depth),sea?'cutter':forest?'lotus':lake?'paper':'float',0,y)
        break
      }
      case 'plum':{
        // Match the original branch Bezier rather than drawing a floating string.
        const side=i%2,sideCount=side?floor(n/2):Math.ceil(n/2),t=.16+.71*(floor(i/2)+.5)/sideCount
        const reach=min(w*(side?.29:.39),H*.84),x=(1-t)**2*(-2)+2*(1-t)*t*reach*.41+t*t*reach
        const top=H*((side?.63:.49)-.28*(1.56*t-.56*t*t))
        add(side?w-x:x,top+min(H*.19,r*(6.9+2.1*sin(i*1.74))),r,'silk',top)
        break
      }
      case 'palace':{
        const b=min(w*.84,H*1.08),x=.48*w+dx,p=dx/b,top=.718*H-b*(.226+.034*Math.abs(p*2)**2.65)
        add(x,top+min(b*.061,3.4*r),min(r,b*.018),'royal',top,H*.718+b*.113);break
      }
      case 'busan':{
        const t=min(H,w*.91),deck=H*.729-t*.071,x=.507*w+dx,p=(x/w-.26)/.494,top=deck-t*.234*(1-3.63*p*(1-p))
        add(x,top,min(r,t*.013),'beacon',0,H*.755);break
      }
      case 'village':{
        const t=.685-(floor(i/2)+.5)/Math.ceil(n/2)*.537
        const y=H*(.566+.451*t),bend=.49+.067*sin(2*PI*(t-.12))*(.42+.58*t)+.025*t
        const offset=w*(.0025+.014*t+.044*t*t)*1.24+r*(1.7+t)
        add(w*bend+(i%2?1:-1)*offset,y,r*(.45+.77*t),'country');break
      }
      case 'mill':{
        const t=.665-(floor(i/2)+.5)/Math.ceil(n/2)*.55
        const bend=.18*sin(t*2.45),x=w*(i%2?.69+bend+.25*t*t:.67+bend-.27*t*t)
        add(min(x+j*r*1.88,w-r*2),H*(.664+.336*t),r*(.54+.73*t),'tulip');break
      }
      case 'paris':{
        const x=w*.771+dx,t=(x/w-.532)/.48,deck=min(unit*.079,w*.0816)
        add(x,H*.644-deck*(.19+.10*(1-Math.abs(t*2-1))),min(r,deck*.16),'gas',0,H*.737);break
      }
      case 'manhattan':{
        const x=w*.49+dx,t=min(H,w*.82)
        add(x,H*.710+t*(.111-x/w*.088),r*.86,'pier',0,H*.710+t*(.147-x/w*.088));break
      }
      default:add(w*.50+dx,H*.774,r*.82,'river',0,H*.835)
    }
    // Group only when the picture is too narrow to separate individual objects.
    list[i].amount=floor(count/n)+(i<count%n?1:0)
  }
  return list
}

function helperLights(c,w,H,kind,count,day){
  const plan=companionPlan(w,H,kind,count),night=!day
  const ink=day?'#34364a':'#171f39',brass=day?'#995326':'#d68b42',ivory='#fffbd7'
  const colors={
    harbor:[['#b75c36','#ffbf66'],['#be7932','#fff1b4'],['#488781','#a2ebe0'],['#9e5233','#ffb279']],
    blossom:[['#ac374f','#ff9690'],['#ce664e','#ffd394'],['#ba445a','#ffb795'],['#ad5e79','#ffdfc1']],
    city:[['#c97e37','#ffdf97'],['#af6923','#ffbb61'],['#db973a','#ffefba'],['#a8682c','#ffcd88']],
    sea:[['#397a8a','#97e6ef'],['#657fa4','#c5d2ff'],['#339194','#92ffec'],['#517e9a','#ccefff']]
  }
  const palette=colors[['plum','forest','mill','palace'].includes(kind)?'blossom':['jeju','lake','fuji'].includes(kind)?'harbor':kind==='busan'?'sea':'city']
  const line=(col,d,...xy)=>{c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  const cut=(col,...xy)=>{c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.closePath();c.fillStyle=col;c.fill()}
  const oval=(col,x,y,a,b,rot=0)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,Math.PI*2);c.fillStyle=col;c.fill()}
  function halo(x,y,r,col){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,ivory+'f9');g.addColorStop(.16,col+(day?'d9':'fa'));g.addColorStop(.46,col+(day?'47':'70'));g.addColorStop(1,col+'00')
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  function reflection(y,col,i){
    c.save();c.translate(0,y);c.scale(1,.35);halo(0,1,3,col);c.restore()
    for(let k=0;k<8;k++){
      const d=k*.46+.16,x=Math.sin(i*17+k*4.1)*.66,l=(1.21-k*.104)*(.94+.18*Math.sin(k*3.75+i))
      line((k%3?col:ivory)+(k<3?'c5':k<6?'85':'49'),.16,x-l,d,x+l,d)
    }
  }
  for(const [i,p] of plan.entries()){
    const {x,y,size:r,form:f,top,reflect}=p,[rim,lit]=palette[i%4]
    c.save();c.translate(x,y);c.scale(r,r);c.lineJoin='round';c.lineCap='round'
    if(reflect)reflection((reflect-y)/r,lit,i)
    if(f==='cutter'){
      // Low fishing launch, enamel gunwale, wheelhouse, mast, pennant and wake.
      oval('#13263d75',0,0,2.48,.21);line('#fff5d89e',.108,-2.6,.01,-3.14,.09,-3.65,.04)
      cut(ink,-2.36,-.73,1.03,-.66,2.71,-1,2.02,-.07,-1.82,-.07)
      cut(rim,-2.22,-.6,.98,-.56,2.5,-.86,2.26,-.51,1.2,-.31,-2,-.31)
      line(ivory,.12,-2.35,-.73,1.05,-.66,2.72,-1)
      cut('#efdec0',-1.35,-.82,-1.29,-1.65,.18,-1.65,.44,-.78)
      line(ink,.22,-1.51,-1.67,.36,-1.67);line(ink,.14,.88,-.82,.88,-2.94)
      line(ink,.077,.85,-2.55,-1.25,-1.69)
      for(const a of [-1.11,-.56]){c.fillStyle=ink;c.fillRect(a,-1.48,.43,.49)}
      halo(.87,-2.12,night?3.1:2.1,lit)
      line(ink,.1,.87,-2.73,.87,-2.33);line(ivory,.54,.87,-2.26,.87,-1.99)
      line(ink,.11,.86,-2.76,1.94,-2.58);cut(rim,.86,-2.91,1.98,-2.73,.86,-2.4)
    }else if(f==='float'||f==='paper'||f==='lotus'){
      oval('#19294383',0,0,1.8,.18);halo(0,-1,night?4.6:2.8,lit)
      if(f==='lotus'){
        for(let j=-2;j<=2;j++)oval(j%2?lit:rim,j*.53,-.52+Math.abs(j)*.105,.4,.99,j*.6)
        oval(ivory,0,-.97,.36,.7)
      }else{
        cut(ink,-1.33,-.4,1.38,-.4,.9,0,-.96,0);cut(rim,-.92,-.38,-.73,-2.07,.69,-2.07,.88,-.38)
        cut(lit,-.72,-.49,-.58,-1.91,.20,-1.91,.22,-.49);line(ivory,.18,-.23,-.75,-.19,-1.65)
        line(ink,.12,-.8,-2.05,.73,-2.05)
        if(f==='paper')cut('#fff3c6',-.84,-.44,-1.76,-1.1,-1.28,-.39,0,-.20)
      }
    }else if(f==='royal'||f==='silk'){
      line(ink,.115,0,(top-y)/r,0,-.98);halo(0,0,night?4.5:3,lit)
      for(const j of [-1,0,1])line(j?rim:brass,.14,0,.88,.16*j,1.77-.2*Math.abs(j))
      if(f==='royal'){
        cut('#213b64',-1,-.91,1,-.91,.9,1.03,-.9,1.03);cut('#f56046',-1,-.91,1,-.91,.92,.1,-.92,.1)
        cut('#ffd985',-.73,-.75,.64,-.75,.62,.73,-.68,.73);line('#f15d33',.16,-.74,.01,.68,.01)
      }else{
        oval(rim,0,0,1.07,1.18);oval(lit,0,0,.81,1.14);oval(ivory,0,0,.35,1.02)
        for(const b of [-.55,.52])line(rim+'aa',.085,-.88,b,.88,b)
      }
      line(ink,.23,-.5,-1.12,.5,-1.12);line(ink,.19,-.46,1.04,.46,1.04)
    }else if(f==='beacon'){
      halo(0,0,night?4:2.9,lit);line(ink,.24,-1.08,0,1.08,0)
      cut(ink,0,-1.39,.91,0,0,1.39,-.91,0);cut(lit,0,-1.17,.71,0,0,1.17,-.71,0);oval(ivory,0,0,.33,.69)
    }else if(f==='tulip'){
      line(ink,.25,0,0,0,-2.1);oval('#347866',-.49,-.65,.29,.88,-.75);oval('#89ac66',.46,-1.07,.28,.88,.78)
      halo(0,-2.47,3.3,lit);oval(rim,0,-2.39,1.05,.95);oval(lit,0,-2.68,.61,.92)
      cut(rim,-1.01,-2.5,-1.03,-3.51,.07,-2.25,1.03,-3.51,.94,-2.18,0,-1.54)
    }else{
      const gas=f==='gas',rural=f==='country',y0=gas?-4.3:rural?-2.96:-3.61
      if(rural){oval('#22273570',.34,.09,1.58,.26);oval('#ffcf7477',0,-.1,2,.51)}
      line(ink,.32,0,0,0,y0);line(ink,.45,-.41,0,.41,0);line(brass,.10,.09,-.49,.09,y0)
      halo(0,y0,night?3.9:2.9,lit)
      if(f==='river'){
        line(ink,.17,0,y0,0,y0-1,.46,y0-1.3,1.19,y0-1.3);line(ink,.19,.7,y0-1.25,1.62,y0-1.25)
        oval(lit,1.12,y0-.95,.65,.38);oval(ivory,1.09,y0-.88,.39,.24)
      }else{
        cut(ink,-.88,y0-1,.88,y0-1,.56,y0+.7,-.56,y0+.7)
        cut(lit,-.67,y0-.82,.67,y0-.82,.4,y0+.49,-.4,y0+.49)
        cut(ink,-1,y0-.97,0,y0-1.66,1,y0-.97);line(ivory,.26,-.14,y0-.56,-.14,y0+.16)
        if(gas)line(ink,.16,0,y0-1.5,0,y0-2.05)
      }
    }
    c.restore()
  }
}
