// One short-lived response per print, never an idle animation. World coordinates are CSS pixels.
// The owner supplies the actual visible tile cuts; no lookup of chat DOM or pointer listeners here.
function printEcho(env,part,sky,preview,group){
  const {w,H,kind}=env, pi=Math.PI, tau=pi*2
  const unit=Math.max(12,Math.min(78,w*.071,H*.084))
  const marks=[]
  let layer=null,c=null
  let timer=null, frame=null, last=-Infinity, lastX=0, lastY=0
  const drag=['lake','palace','fuji','mill'].includes(kind)
  const span=kind==='jeju'?1660:drag?880:1200
  const mill=kind==='mill',water=kind==='lake'||kind==='palace'
  const rx=Math.ceil(unit*(mill?2.12:kind==='forest'?.7:water?1.66:1.46)+5)
  const ry=Math.ceil(kind==='jeju'?Math.min(H*.148,w*.127)+unit*.3:unit*(water?.48:kind==='busan'?.36:mill?1.05:1.44)+5)
  const width=Math.min(2*rx,w),height=Math.min(2*ry,H)
  function stop(){
    if(timer!==null)window.clearTimeout(timer)
    if(frame!==null)window.cancelAnimationFrame(frame)
    frame=timer=null;last=-Infinity;marks.length=0
    if(layer){layer.remove();group?.clearEcho();layer=c=null}
  }
  function trigger(x,y,state,moving,dx,final=false){
    if(moving!==drag||!part)return
    const t=performance.now()
    let a=x,b=y,dir=1
    if(kind==='lake'||kind==='palace'){
      a=state.u*w;b=state.v*H+unit*.047
      dir=Math.sign(dx)||1
    }else if(kind==='mill'){
      // Only a real change of rotor angle throws petals, not a radial drag.
      if(!dx)return
      dir=Math.sign(dx);a=part.x+part.w*.5;b=part.y+part.h*.5
    }else if(kind==='fuji'){
      if(!part.hit(x,y,state))return
      dir=Math.sign(dx)||1
    }else if(kind==='plum'){
      a=part.x+part.w/2;b=part.y+part.h*.79
    }else if(kind==='jeju'){
      a=w*.733;b=H*.737
    }else if(kind==='forest'){
      const k=Math.min(H*.056,w*.101);a=.216*w+.58*k;b=.866*H+.17*k
    }else if(kind==='village'){
      a=.243*w;b=.665*H
    }else if(kind==='seoul'||kind==='paris'){
      a=part.x+part.w*.5;b=part.y+part.w*.5
    }else if(kind==='manhattan'){
      a=part.x+part.w*.5;b=part.y+part.h*.50
    }else if(kind==='busan'){
      a=Math.min(w-unit,Math.max(unit,x));b=part.y+part.h*.5;dir=state.dir
    }else return
    if(moving){
      if(!final&&t-last<(kind==='mill'?155:88))return
      if(kind!=='mill'&&(final||t-last<300)&&Math.hypot(a-lastX,b-lastY)<unit*(final?.12:.30))return
      if(t-last>300||Math.hypot(a-lastX,b-lastY)>unit)marks.length=0
    }else marks.length=0
    last=t;lastX=a;lastY=b
    if(marks.length===3)marks.shift()
    marks.push({x:a,y:b,t,dir,on:state.on??state.sparkle??true})
    if(frame===null&&timer===null)frame=window.requestAnimationFrame(draw)
  }
  function paint(c,m,u){
    const s=unit,x=m.x,y=m.y,dir=m.dir
    const warm='#ffdc8b',cool='#b8edff',paper='#fff5de'
    function ring(a,b,r,ratio,alpha,color){
      if(alpha<=0||r<=0)return
      c.globalAlpha=alpha;c.strokeStyle=color;c.lineWidth=Math.max(1,s*.024)
      c.beginPath();c.ellipse(a,b,r,r*ratio,0,0,tau);c.stroke()
    }
    function gleam(a,b,r,alpha,color){
      if(alpha<=0||r<=0)return
      c.globalAlpha=alpha;c.fillStyle=color;c.beginPath()
      c.moveTo(a,b-r);c.lineTo(a+.18*r,b-.16*r);c.lineTo(a+.82*r,b);c.lineTo(a+.18*r,b+.16*r)
      c.lineTo(a,b+r);c.lineTo(a-.18*r,b+.16*r);c.lineTo(a-.82*r,b);c.lineTo(a-.18*r,b-.16*r);c.fill()
    }
    if(kind==='lake'||kind==='palace'){
      const boat=kind==='lake'
      for(let i=0;i<3;i++){
        const p=(u-i*.13)/.74
        if(p<0||p>=1)continue
        const r=s*((boat?.22:.10)+(boat?.91:.71)*Math.sqrt(p))
        ring(x-(boat?dir*s*.19*p:0),y,r,boat?.16:.24,.88*(1-p)**1.5,i===1?cool:paper)
      }
      return
    }
    if(kind==='mill'||kind==='fuji'){
      const snow=kind==='fuji',n=snow?5:4
      for(let j=0;j<n;j++){
        const p=(u-j*.045)/.8;if(p<0||p>1)continue
        const z=pi*p,fall=p*p,spin=j*2.31+dir*z*1.42
        const a=x+s*(snow?dir*(.18+j*.135)*p:dir*(.26+1.55*p)+.15*Math.sin(6*p+j))
        const b=y+s*(snow?(.56+j*.08)*fall-.27*Math.sin(z):.54*fall+.19*j-.58*Math.sin(z)+.14*Math.sin(7*p+j))
        const r=Math.max(1.45,s*(snow?.047:.104))
        c.globalAlpha=Math.min(1,p*10,(1-p)*3);c.fillStyle=snow?'#f5fcff':['#ff91a4','#ffe4a2','#f67579','#ffdee2'][j]
        c.beginPath();c.ellipse(a,b,r,r*(snow?.91:.28+.36*Math.abs(Math.cos(spin))),spin,0,tau);c.fill()
      }
      return
    }
    if(kind==='jeju'||kind==='forest'||kind==='village'){
      const ship=kind==='jeju',village=kind==='village'
      const k=ship?Math.min(H*.148,w*.127):village?Math.min(.138*H,w*.114):Math.min(H*.056,w*.101)
      const p=Math.max(0,(u-(ship?.23:.08))/(ship?.77:.92)),power=Math.sin(pi*p)
      const tint=m.on?warm:cool
      if(ship){
        gleam(x,y-k*.99,Math.max(4,s*.24),Math.sin(pi*Math.min(1,u*1.6)),tint)
        if(p>0)ring(x,y+k*.115,s*(.2+1.02*p),.16,.72*power,tint)
      }
      if(p<=0)return
      if(village){
        c.globalAlpha=power*.52;c.fillStyle=tint;c.beginPath();c.moveTo(x-.08*k,y-.04*k)
        c.lineTo(x+.37*k,y-.04*k);c.lineTo(x+.77*k,y+.49*k);c.lineTo(x-.29*k,y+.49*k);c.closePath();c.fill()
      }
      for(let i=0;i<9;i++){
        const v=(p-i*.036)/.712;if(v<=0||v>=1)continue
        const yy=y+(ship?.15*k:0)+s*(.035+i*(village?.045:.069))
        const xx=x+s*.22*Math.sin(i*2.39+v*3)
        if(village)gleam(xx,yy,Math.max(2,s*.065),Math.sin(pi*v),paper)
        else {c.globalAlpha=.85*Math.sin(pi*v);c.fillStyle=i%3?tint:paper;c.fillRect(xx-s*.22,yy,s*(.57-.037*i),Math.max(1,s*.028))}
      }
      return
    }
    if(kind==='plum'){
      for(let i=0;i<5;i++){
        const v=(u-i*.09)/.64;if(v<=0||v>=1)continue
        gleam(x+s*(i-2)*.36,y+s*(v*.66+.16*Math.cos(i)),s*.12,Math.sin(pi*v),'#fff1b8')
      }
      return
    }
    // City lights: a wave runs along the deck, climbs the facade, or leaves the beacon.
    if(kind==='seoul'||kind==='paris'){
      for(let i=0;i<3;i++){
        const v=(u-i*.15)/.70
        if(v>0&&v<1)ring(x,y,s*(.12+v*.89),1,.8*(1-v),m.on?warm:cool)
      }
      return
    }
    for(let j=0;j<9;j++){
      const p=(u-j*.06)/.52;if(p<=0||p>=1)continue
      const power=Math.sin(pi*p),r=Math.max(2,s*.11)*power
      if(kind==='busan')gleam(x+dir*(j-4)*s*.32,y-s*.05,r,power,j%2?cool:warm)
      else if(kind==='manhattan')gleam(x+part.w*(j%2?.21:-.21),y+part.h*(.4-j*.099),r,power,j%2?paper:warm)
    }
  }
  function draw(){
    frame=null
    if(document.hidden||!document.hasFocus()||(!group&&!sky.isConnected))return stop()
    const t=performance.now()
    while(marks.length&&t-marks[0].t>=span)marks.shift()
    if(!marks.length)return stop()
    try{
      // Keep a single bounded bitmap, even when a wake crosses a splitter.
      const lastMark=marks[marks.length-1]
      const box={x:Math.max(0,Math.min(w-width,Math.floor(lastMark.x-rx))),
        y:Math.max(0,Math.min(H-height,Math.floor(lastMark.y-ry))),w:width,h:height}
      if(!layer){
        layer=document.createElement('canvas');layer.dataset.soraEcho=kind;layer.setAttribute('aria-hidden','true')
        c=fitCanvas(layer,box.w,box.h,mill?35000:56000);if(!c)return stop()
        if(!group){
          Object.assign(layer.style,{position:preview?'fixed':'absolute',pointerEvents:'none',inset:'auto',zIndex:preview?'0':'-1',opacity:preview?'1':env.empty?'.91':'.32',width:box.w+'px',height:box.h+'px'})
          sky.after(layer)
        }
      }
      c.clearRect(0,0,box.w,box.h);c.save();c.translate(-box.x,-box.y)
      c.beginPath();c.rect(0,0,w,H);c.clip()
      for(const mark of marks){
        // Drop old wake samples near the moving crop instead of cutting through an arc.
        const margin=Math.min(mark.x-box.x,box.x+width-mark.x)
        if(mark!==lastMark&&(kind==='lake'||kind==='palace')&&margin<unit*1.34)continue
        paint(c,mark,(t-mark.t)/span)
      }
      c.restore()
      if(group)group.projectEcho(layer,box)
      else {layer.style.left=box.x+'px';layer.style.top=box.y+'px'}
      // During rapid rotation a single cadence suffices for a whole cluster of petals.
      timer=window.setTimeout(()=>{timer=null;frame=window.requestAnimationFrame(draw)},mill?92:72)
    }catch{stop()}
  }
  return {trigger,stop}
}
