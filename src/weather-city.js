// One ten-second cut in the print's CSS coordinates. Observation selection,
// the clock and the two end fades belong to the caller, including on a seek.
function paintWeatherCity(c,{w,H,kind,day,season,storm,wind,fogIn},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1)return
  if(!['seoul','busan','manhattan','paris'].includes(kind))return
  const {min,max,abs,sin,exp,PI}=Math,s=min(w,H)/100,alpha=c.globalAlpha
  const breeze=Number.isFinite(wind)?max(-1,min(1,wind/40)):0
  const ink=day?'#294158':'#192943',paper=day?'#fff6df':'#dce8f2',gold=day?'#f7ae53':'#ffca80'
  const ivory='#fffbd9',rose=day?'#c85741':'#f0806c',foam=season==='winter'?'#e3f4ff':day?'#daf9f1':'#a3dff1'
  function ease(v){v=max(0,min(1,v));return v*v*(3-2*v)}
  function place(x,y,k=s){c.translate(x,y);c.scale(k,k)}
  function fill(color,a){c.closePath();c.fillStyle=color;c.globalAlpha=alpha*a;c.fill()}
  function cut(color,a,x,y,...p){
    c.beginPath();c.moveTo(x,y);for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(color,a)
  }
  function oval(color,a,x,y,r,h=r){
    c.beginPath();c.ellipse(x,y,r,h,0,0,2*PI);fill(color,a)
  }
  function slip(color,a,x,y,r,h){
    cut(color,a,x-r,y,x-.2*r,y-h,x+r,y-.18*h,x+.34*r,y+h)
  }
  // Namsan. Trace the same two 76-segment banks as landscape(), not a
  // symmetrical mountain. The high saddle clears before the folds below it.
  function namsan(){
    const peak=w<500?.418:.345,clear=fogIn===true?1-u:u
    const mist=day?(season==='winter'?'#dfedf6':'#e8eee6'):'#98afc7',shade=day?'#b0cbd4':'#627d9c'
    const front=.395+.304*clear
    for(const near of [false,true]){
      let last
      for(let j=10;j<=68;j++){
        const q=(near?.69:.71)*j/76
        const ridge=.729-min(1,(.715-q)*12)*(.062+.183*exp(-((q-peak)**2)/.021)+.01*sin(q*28))
        const v=ridge+(near?.021+.012*sin(q*49):0),x=q*w,y=v*H
        const seen=ease((front-v+.012)/.043)
        if(last&&seen&&abs(q-peak)>.009){
          const [a,b]=last,depth=s*(near?.68:.4)*(.68+.32*sin(j*1.7))
          cut(near?shade:paper,seen*(near?.48:.64),a,b,x,y,x,y+depth,a,b+depth*.71)
        }
        last=[x,y]
      }
    }
    // Long, overlapping cuts of valley fog, thinning from the top down.
    // Keep advection tied to elapsed time even when the fog is rolling in.
    for(let j=0;j<5;j++){
      const level=.466+.045*j,drift=u*breeze*(.055+.009*j)
      for(let i=-1;i<=1;i++){
        const phase=j*3.3+i*2.6+u*5,flutter=sin(phase)
        const q=peak+i*.144+drift+.012*flutter+(j%2?-.014:.005)
        const cover=1-ease((front-level+.043+.016*i+.009*flutter)/.095)
        const r=w*(.112+.018*sin(phase*.73)+.025*cover),h=H*(.006+.044*cover)
        const x=max(r,min(.71*w-r,q*w)),y=(level+.006*flutter+.024*(1-cover))*H
        const a=(.08+.92*cover)*(i?.74:1)
        c.beginPath();c.moveTo(x-r,y);c.quadraticCurveTo(x-r*.44,y-h*1.48,x+r*.12,y-h*.64)
        c.quadraticCurveTo(x+r*.62,y-h*.7,x+r,y+h*.08)
        c.quadraticCurveTo(x+r*.13,y+h*1.1,x-r,y);fill(j%2?shade:mist,a*.69)
        slip(mist,a*.64,x-.12*r,y+.18*h,r*.85,h*.4)
        slip(paper,a*.52,x+.22*r,y-.39*h,r*(.38+.14*flutter),h*.073)
      }
    }
  }
  // Gwangan's single last run is illustrative, not a transport feed. Its
  // windows and trailing exposure sit on the moving lane, not the cable.
  function gwangan(){
    const t=min(H,.91*w),deck=.729*H-.071*t,depth=max(4,.031*t)
    const head=(.167+.774*u)*w,lane=deck+.43*depth,tail=.129*w
    const beat=sin(19*u),r=depth*.165
    cut(rose,.53,head-tail,lane,head,lane-r*1.39,head,lane+r*1.39)
    cut(gold,.88,head-tail*.79,lane,head,lane-.86*r,head,lane+.86*r)
    for(let i=0;i<6;i++){
      const x=head-r*(1.5+i*1.47)
      cut(i===5?rose:ivory,.96,x-r*.61,lane-r*.65,x+r*.54,lane-r*.65,x+r*.54,lane+r*.65,x-r*.61,lane+r*.65)
    }
    oval(gold,.19,head,lane,7*r,4.2*r);oval(gold,.4,head,lane,3.6*r,2.3*r)
    slip(ivory,.82,head,lane,6*r,r*.5);oval(ivory,1,head,lane,r*(1.18+.08*beat))
    // A single broken column of bounced light travels under the crossing.
    for(let j=0;j<9;j++){
      const v=j/9,wave=sin(27*u-j*2.41),chop=storm?.83:.46
      const x=head+s*(wave*chop*(1+v)+breeze*v*1.6)-tail*(.14+.18*v)
      slip(j%3?gold:ivory,(.87-.57*v)*(.87+.13*wave),x,H*(.747+.056*v),s*(1.89-.72*v+.48*wave),s*(.24-.09*v))
    }
  }
  function eastRiver(){
    // The timber landing hangs from the Brooklyn approach's lower lip.
    const t=min(H,w*.82),lip=q=>H*.71+t*(.146-.088*q)
    const left=.762*w,right=.842*w,y=.71*H+.119*t,leave=u*u*(2-u)
    const blue=day?'#347c88':'#538aa1',wood=day?'#92665f':'#655065'
    cut(wood,.98,left,lip(.762),right,lip(.842),right,y,left,y)
    cut(ink,.86,left,y-1.3*s,right,y-1.3*s,right,y,left,y)
    for(let j=0;j<4;j++){
      const x=left+s*.48+(right-left-.96*s)*j/3
      cut(ink,.96,x-.35*s,y-2.2*s,x+.35*s,y-2.2*s,x+.29*s,y+.74*s,x-.31*s,y+.74*s)
      slip(paper,.84,x,y-2.17*s,.52*s,.15*s)
    }
    const lit=1-ease((u-.46)/.24),lamp=left+.48*s
    oval(gold,.22*lit,lamp,y-2.57*s,1.93*s);oval(ivory,lit,lamp,y-2.57*s,.42*s)
    for(let j=0;j<4;j++)slip(gold,lit*(.68-.11*j),lamp+.51*s*sin(20*u+j),y+(1.1+.6*j)*s,1.1*s,.16*s)
    // Cast off stern first against the pier, then swing out into the channel.
    const start=left-4.65*s,x=start+(.519*w-start)*leave,phase=u*6*PI
    const bob=(storm?.29:.15)*sin(phase),water=y+(.852*H-y)*ease(u*1.4)+s*bob
    place(x,water)
    const power=ease(u/.46)
    for(let j=0;j<6;j++){
      const f=(j+u*4)%6/6,crest=sin(f*PI),reach=3.39+f*(1.5+8*power)
      for(const side of [-1,1]){
        const v=side*(.18+1.54*power)*f+.13*sin(phase+j)
        slip(side<0?foam:ivory,.88*power*crest,reach,v,.88+.85*crest,.23)
      }
      slip(j%2?rose:gold,.76-.08*j,-.69+sin(phase+j),.39+j*.42,2.64-j*.29,.17)
    }
    // Wind carries the warm underside of each steam curl; the tug's own
    // motion leaves the older curls behind even in still air.
    for(let j=0;j<5;j++){
      const f=(u*3+j/5)%1,a=sin(PI*f),dx=f*(4.2*power+6*breeze)
      const px=1.76+dx+.35*sin(f*9),py=-5.38-f*3.37
      oval(foam,.68*a,px,py,.47+1.54*f,.36+.61*f)
      slip(gold,.55*a,px+.18,py+.36+.25*f,.56+.88*f,.16)
    }
    cut(rose,1,1.1,-5.11,2.29,-5.11,2.62,-2.1,1.02,-2.1)
    cut(ink,1,.97,-5.35,2.42,-5.35,2.4,-4.73,1,-4.73)
    cut(paper,1,-3.07,-1.52,-2.14,-3.85,.72,-3.85,1.3,-2.36,3.32,-2.36,3.49,-1.37)
    cut(blue,1,-2.52,-4.14,.97,-4.14,1.12,-3.68,-2.62,-3.68)
    cut(blue,1,-2.02,-3.43,-.84,-3.43,-.84,-2.47,-2.37,-2.47)
    cut(ink,1,-.56,-3.43,.57,-3.43,.86,-2.47,-.56,-2.47)
    cut(gold,.94,-2.31,-2.65,-1.13,-3.39,-.87,-3.39,-.87,-2.48,-2.35,-2.48)
    cut(ink,1,-5.05,-2.21,-1.15,-1.78,4.65,-1.81,3.57,0,-3.72,0)
    cut(rose,1,-4.76,-1.58,-1.3,-1.23,4.31,-1.29,3.86,-.55,-4.15,-.55)
    for(const dx of [-2.95,-1.43,2.72]){
      oval(ink,1,dx,-1.13,.66);oval(blue,1,dx,-1.13,.37);oval(ink,1,dx,-1.13,.19)
    }
    slip(ivory,.96,-3.74,.02,1.1+power,.23)
  }
  function seine(){
    // The single foreground gas lantern in postcards.js: its glass is .896
    // lamp units above the foot. Keep every wet stone on the near (left) quay.
    const base=.858*H,x=.048*w,lamp=.15*min(w,H),glass=base-.896*lamp
    const flicker=.91+.09*sin(16*u),sway=storm?.83:.49
    oval(gold,.17*flicker,x,glass,.29*lamp);oval(gold,.29*flicker,x,glass,.155*lamp)
    oval(ivory,.84*flicker,x-.025*lamp,glass,.029*lamp,.069*lamp)
    const reach=.123*H,shine=.19+.79*ease(u/.86)
    for(let j=0;j<15;j++){
      const v=j/15,dy=reach*v,at=base+.009*H+dy
      const wave=sin(18*u-9*v)+.41*sin(33*u+2.71*j)
      const stone=x+s*3.59*v,center=stone+s*(sway*wave*(.5+v)+breeze*v*.74)
      const half=s*(.64+1.23*v+.25*sin(j*2.1)),h=reach/15
      const gleam=ease((shine-v)*9),pool=s*(2.6+1.05*sin(j*1.77)+.7*v)
      cut(ink,.38,stone-pool,at,stone+pool*.78,at,stone+pool,at+h*.84,stone-pool*.73,at+h*.92)
      if(!gleam)continue
      cut(gold,.34*gleam,center-half*1.51,at,center+half,at,center+half*1.36,at+h*.86,center-half,at+h)
      cut(j%3?gold:ivory,.93*gleam,center-half*.56,at,center+half*.77,at,center+half*.57,at+h*.79,center-half*.34,at+h*.87)
      slip(ivory,.78*gleam,center+.36*s*wave,at+h*.53,half*(.88+.24*wave),h*.14)
    }
    // The last drops break the reflected panes, not the river behind them.
    for(const [delay,dx,v] of [[.03,-.52,.13],[.34,2.16,.36],[.63,1.41,.61]]){
      const f=(u-delay)/.29
      if(f<=0||f>=1)continue
      const r=s*(.25+3.12*f),y=base+H*(.009+.123*v)
      c.beginPath();c.ellipse(x+dx*s,y,r,r*.29,0,.13,PI*1.74)
      c.strokeStyle=ivory;c.globalAlpha=alpha*(1-f)*.93;c.lineWidth=.2*s;c.stroke()
    }
  }
  c.save()
  try{
    if(kind==='seoul')namsan()
    else if(kind==='busan')gwangan()
    else if(kind==='manhattan')eastRiver()
    else seine()
  }finally{c.restore()}
}
