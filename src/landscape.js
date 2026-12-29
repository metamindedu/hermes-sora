// Saved scene indices are append-only. Native themes remain independent of the gallery.
const SCENES=[
  ['lake','호수',0,'자연'],['forest','솔숲',1,'자연'],['plum','자두빛',2,'자연'],
  ['seoul','서울 · 남산',0,'도시'],['busan','부산 · 광안대교',2,'도시'],['manhattan','뉴욕 · 맨해튼',0,'도시'],
  ['village','시골 · 들녘',1,'전원'],['mill','네덜란드 · 풍차',2,'전원'],['jeju','제주 · 등대',1,'전원'],
  ['palace','경복궁 · 경회루',1,'명소'],['paris','파리 · 에펠탑',2,'명소'],['fuji','후지산 · 오층탑',0,'명소']
]
function landscape(o){
  const {c,w,H,kind,rand,day,light,mid,haze,far,near,x,R,lamp,grad,bloom,disc,snow}=o
  if(['paris','fuji','mill'].includes(kind)){drawPostcard(o);return}
  const {sin,cos,PI}=Math,S=Math.min(w,H*1.65),L=.70*H,lit=mix('#ffcb83','#fff1be',light),frost=mix('#bed3e9','#fffaf0',light),ink=mix(near,'#0b1027',.31),wall=mix(near,haze,.35),mist=mix(far,haze,.55)
  const tone=(d,n)=>mix(n,d,light)
  // The live layer gets its own context. Unlit details stay in the static print.
  function halo(c,x,y,r,color){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function switchLight(x,y,w,h,delay,hit,draw){
    o.live({x,y,w,h,init:()=>({on:true}),interval:s=>s.on?delay:0,hit,
      click(x,y,s){s.on=!s.on},
      paint(c,s,t){if(s.on){c.save();draw(c,t);c.restore()}}
    })
  }
  const rect=(X,Y,W,B,col)=>{c.fillStyle=col;c.fillRect(X,Y,W,B)}
  function shape(col,points,fill=true,size=1){c.beginPath();c.moveTo(...points[0]);for(let i=1;i<points.length;i++)c.lineTo(...points[i]);if(fill){c.closePath();c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=size;c.stroke()}}
  const stroke=(col,pts,s=1)=>shape(col,pts,false,s)
  const oval=(X,Y,a,b,col)=>{c.beginPath();c.ellipse(X,Y,a,b,0,0,2*PI);c.fillStyle=col;c.fill()}
  function curve(col,size,draw){c.beginPath();draw();if(size){c.strokeStyle=col;c.lineWidth=size;c.stroke()}else{c.closePath();c.fillStyle=col;c.fill()}}
  function bank(fn,col,a=0,b=w){const pts=[[a,H]];for(let j=0;j<=76;j++){const X=a+(b-a)*j/76;pts.push([X,fn(X/w)])}shape(col,[...pts,[b,H]])}
  function peaks(strength=1){for(let j=0;j<3;j++)bank(u=>L-H*strength*((3-j)*.062+.052*sin(8*u+j*3)+.018*sin(u*23+j)+.009*cos(57*u+j)+rand()*.007),mix(haze,far,.32+.2*j))}
  function water(base){
    rect(0,base,w,H-base,grad(base,H,[[0,mix(mid,haze,.52)],[.34,far],[1,ink]]))
    const count=Math.min(212,Math.ceil(w*.35))
    for(let i=0;i<count;i++){
      const v=rand(),a=i%4===0?x+(rand()-.5)*R*o.band*(1+3*v):w*rand(),sz=rand(),th=rand()
      rect(a,base+v*(H-base),.75+S*.047*sz*(.45+v),.45+th*.87,Math.abs(a-x)<R*o.band*(.56+v)?o.glint(0x86):i%3?haze+'54':near+'36')
    }
  }
  // Broken horizontal paper slips rather than a second copy of the shoreline.
  function reflection(X,Y,B,col){for(let j=0;j<9;j++){
    const t=(j+rand()*.85)/9,A=X+(rand()-.5)*B*(.75+2.7*t),len=B*(.24+.89*rand())*(.87+.54*t)
    rect(A-len*.5,Y+(H-Y)*.55*t,len,.62+rand()*(.62+t),col+(j<3?(day?'6a':'b2'):(day?'32':'67')))
  }}
  function bird(X,Y,r){curve(near,Math.max(.7,r*.14),()=>{c.moveTo(X-r,Y-r*.4);c.quadraticCurveTo(X-r*.35,Y-r*.32,X,Y+r*.2);c.quadraticCurveTo(X+r*.3,Y-r*.45,X+r,Y-r*.5)})}
  function tree(X,Y,h,col){
    const branch=h*.048;stroke(ink,[[X,Y],[X+branch*.2,Y-h*.60],[X-branch,Y-h*.79]],Math.max(.7,branch))
    const print=mix(col,far,.34)
    for(let j=0;j<5;j++){
      const a=X+(rand()-.5)*h*.32,b=Y-h*(.46+.39*rand()),r=h*(.16+.06*rand())
      oval(a,b,r,r*.81,j%3?col:print);if(snow)oval(a,b-r*.52,r*.72,r*.22,frost)
    }
  }
  function skyline(base,scale,bright){
    const man=kind==='manhattan',seoul=kind==='seoul',count=Math.min(bright?39:55,Math.ceil(w/(bright?12:8))),step=w/count
    const brick=tone('#9c7270','#69425a'),glass=tone('#6bb2bb','#53688f'),warm=day?lit+'92':lit,blue=day?'#c8edf299':'#95dcfae8',dim=day?mist+'94':wall+'a8'
    for(let i=0;i<=count;i++){
      const X=(i-.38)*step,b=step*(.63+rand()*.64),u=X/w,r=rand(),type=Math.floor(rand()*5)
      const profile=man?.65+.27*cos((u-.34)*13)**2:seoul?.61+.36*cos((u-.09)*9)**2:.49+.42*cos((u-.77)*4)**2
      const h=H*scale*(.19+.8*r**1.4)*profile,t=base-h
      const color=mix(bright?near:far,bright?(type===1?brick:glass):haze,bright?.12+.27*rand():.24+.16*rand()),side=mix(color,ink,.34),edge=mix(color,haze,bright?.36:.18)
      rect(X,t,b,h+.4,color)
      if(type===1||type===3){
        const d=Math.min(b*.31,h*.16)
        rect(X+b*.13,t-d,b*.64,d+.45,color)
        if(type===3)rect(X+b*.24,t-d*1.56,b*.31,d*.72,color)
        rect(X+b*.13,t-d,b*.63,snow?1.1:.58,snow?frost:edge)
      }else if(type===2){shape(color,[[X,t],[X+b*.28,t-b*.24],[X+b*.83,t-b*.24],[X+b,t]]);if(snow)rect(X+b*.28,t-b*.24,b*.55,.9,frost)}
      else if(snow)rect(X,t,b,1.05,frost)
      if(!bright)continue
      rect(X+b*.76,t,b*.24,h,side);rect(X+b*.09,t,b*.045,h,edge)
      if(type===4){rect(X+b*.2,t-b*.22,b*.48,b*.24,side);rect(X+b*.48,t-b*.46,.8,b*.24,edge)}
      const rows=Math.max(1,Math.min(14,Math.floor(h/Math.max(4.6,S*.014)))),cols=b>18?3:2,dy=h/(rows+.62)
      if(type===1||type===2)for(let k=2;k<rows;k+=3)rect(X,t+dy*k,b,.62,edge+'a0')
      for(let k=0;k<rows;k++)for(let j=0;j<cols;j++){
        const z=rand();if(z>(day?.57:.67))continue
        rect(X+b*(.17+j*.62/cols),t+dy*(k+.52),b*(type===2?.31:.41)/cols,Math.max(.68,dy*(type===1?.47:.25)),z<(day?.08:.22)?warm:z<(day?.32:.46)?blue:dim)
      }
      if(i%3===0){rect(X,base-h*.13,b,h*.13,side);rect(X+b*.15,base-h*.086,b*.57,Math.min(1.7,h*.045),day?edge:lit+'b9')}
    }
  }
  // Empire State's wedding-cake setbacks and the slimmer Chrysler crown.
  function spire(X,Y,B,T){
    const chrysler=X>w*.5,face=tone(chrysler?'#738da3':'#8194a8',chrysler?'#334963':'#475571'),side=mix(face,ink,.44),edge=mix(face,haze,.48)
    if(chrysler){
      rect(X-B*.44,Y-T*.65,B*.88,T*.65,side);rect(X-B*.32,Y-T*.7,B*.59,T*.7,face)
      shape(face,[[X-B*.36,Y-T*.651],[X-B*.29,Y-T*.741],[X-B*.16,Y-T*.811],[X-B*.055,Y-T*.875],[X+B*.055,Y-T*.875],[X+B*.16,Y-T*.811],[X+B*.29,Y-T*.741],[X+B*.36,Y-T*.651]])
      for(let k=0;k<5;k++){
        const u=k/5,d=B*(.36-.325*u),yy=Y-T*(.68+.039*k)
        shape(snow&&k%2===0?frost:edge,[[X-d,yy],[X-d*.59,yy-T*.032],[X+d*.59,yy-T*.032],[X+d,yy]])
        shape(side,[[X-d*.38,yy-.35],[X,yy-T*.023],[X+d*.38,yy-.35]])
      }
    }else{
      const tiers=[[1,.48],[.78,.65],[.64,.74],[.42,.81],[.23,.875]]
      let base=Y
      for(const [b,h] of tiers){const xx=X-B*b*.5,yy=Y-T*h,d=B*b
        rect(xx,yy,d,base-yy+.5,face);rect(xx+d*.7,yy,d*.3,base-yy+.5,side)
        rect(xx,yy,d,Math.max(.9,T*.008),snow?frost:edge);base=yy
      }
    }
    if(o.busy&&chrysler)taskLight(c,X,Y-T*.50,Math.max(2.7,B*.083))
    const windows=o.live&&!chrysler?[]:null
    for(let i=0;i<5;i++){
      const xx=X+B*(i-2)*.133,yy=Y-T*(i%2?.57:.64)
      rect(xx,yy,Math.max(.68,B*.026),Y-yy,edge+'a2')
      for(let j=0;j<13;j++){
        const r=rand();if(r>=.53)continue
        const px=xx+B*.026,py=yy+(j+.55)*T*.045
        rect(px,py,Math.max(.62,B*.025),Math.max(.68,T*.009),windows?side:r<.24?(day?frost+'b4':lit):'#95d8eb86')
        // Keep the foreground Brooklyn Bridge in front of the lower floors.
        if(windows&&py<Y-T*.21)windows.push([px,py,r])
      }
    }
    rect(X-Math.max(.7,B*.025),Y-T,Math.max(1.2,B*.05),T*.134,side);disc(X,Y-T,Math.max(.75,B*.035),day?edge:'#ff856d')
    if(windows){
      const half=Math.max(10,B*.5),top=Y-T*.66
      switchLight(X-half,top,2*half,T*.48,220,
        (x,y)=>y>=top&&y<=Y-T*.18&&Math.abs(x-X)<=Math.max(10,y<Y-T*.48?B*.39:half),
        (c,t)=>{
          for(const [x,y,r] of windows){
            const pulse=sin(t/1900+r*31)
            c.globalAlpha=.32+.66*Math.min(1,Math.max(0,1+2*pulse))
            c.fillStyle=r<.32?lit:'#b8ebff'
            c.fillRect(x,y,Math.max(1,B*.044),Math.max(1,T*.014))
          }
        })
    }
  }
  function freedom(X,Y,B,T){
    const yy=Y-T*.82,steel=tone('#7fc0c7','#355472'),facet=tone('#42768d','#20334d')
    shape(steel,[[X-B*.56,Y],[X-B*.34,yy],[X+B*.28,yy],[X+B*.58,Y]])
    shape(facet,[[X-B*.34,yy],[X+B*.37,yy+T*.49],[X+B*.02,Y],[X-B*.56,Y]])
    shape(mix(steel,haze,.45),[[X-B*.34,yy],[X+B*.28,yy],[X+B*.37,yy+T*.49]])
    for(let j=1;j<=15;j++){
      const v=j/16,yy0=yy+T*.82*v,d=B*(.3+.24*v)
      rect(X-d*.8,yy0,d*(.5+.92*v),.65,j%3===0?(day?frost+'9c':lit+'99'):mist+'8e')
    }
    rect(X-B*.027,Y-T,Math.max(1,B*.054),T*.18,ink);disc(X,Y-T,.96,'#ff9572')
    if(snow)rect(X-B*.34,yy,B*.62,.9,frost)
  }
  // Gwangan: twin H-frames, two deck levels, and separate main/side cable curves.
  function suspension(base){
    const t=Math.min(H,w*.91),deck=base-t*.071,tower=deck-t*.234,a=w*.26,b=w*.754,span=b-a,d=Math.max(1.15,t*.007)
    const steel=tone('#706a8c','#313151'),rail=tone('#ded2de','#b9b0dd'),lightline=tone('#ddd3dc','#ffd49e'),cable=tone('#71698d','#a9a7dc')
    for(const X of [a,b]){
      for(const dx of [-1,1]){
        const px=X+dx*d*1.25
        shape(steel,[[px-d*.78,base+2],[px-d*.54,tower],[px+d*.50,tower],[px+d*.75,base+2]])
        rect(px-d*.48,tower,d*.36,base-tower,rail)
        rect(px-d*.68,tower,d*1.32,Math.max(.7,d*.37),snow?frost:rail)
      }
      for(const j of [.18,.47,.78]){const Y=tower+(deck-tower)*j;rect(X-d*1.53,Y,d*3.05,d*.77,steel);rect(X-d*1.36,Y,d*2.73,Math.max(.65,d*.21),rail)}
      rect(X-d*2.65,base-d*.26,d*5.3,d*.82,ink)
      if(!day)disc(X,tower-d*.35,Math.max(.91,d*.44),'#ffac93')
    }
    if(o.busy){
      taskLight(c,b,base,Math.max(2.5,d))
      for(let j=1;j<=8;j++)rect(b-d*(1+sin(j)),base+d*(1+j*1.25),d*(3-j*.21),1.4,j<4?'#ffdb85cf':'#ffc25a88')
    }
    for(const [l,r,side] of [[a-span,a,-1],[a,b,0],[b,b+span,1]]){
      const pts=[];for(let j=0;j<=30;j++){
        const u=j/30,X=l+(r-l)*u,v=side<0?1-u:u
        const Y=tower+(deck-tower)*(side?1.15*v*(2-v):3.63*u*(1-u));pts.push([X,Y]);if(X<0||X>w)continue
        if(j%2===0&&Y<deck)rect(X,Y,Math.max(.57,d*.22),deck-Y,steel)
        if(!day&&j%2===1&&Y<deck)disc(X,Y,Math.max(.64,d*.27),lightline)
      }
      stroke(cable,pts,Math.max(1.02,d*.43))
    }
    const depth=Math.max(4,t*.031),stride=Math.max(6,w/78)
    rect(0,deck,w,depth,ink);rect(0,deck+depth*.32,w,depth*.44,steel)
    rect(0,deck,w,Math.max(.8,d*.32),snow?frost:rail);rect(0,deck+depth*.78,w,Math.max(.76,d*.27),day?rail:'#f1b9e8')
    for(let X=0,i=0;X<w;X+=stride,i++){
      const xx=X+stride*.39
      stroke(rail+'aa',[[X,deck+depth*.74],[xx,deck+depth*.28],[X+stride*.75,deck+depth*.74]],.64)
      if(i%2===0)rect(xx,deck-1.15,Math.max(1,d*.44),1.15,day?rail:lightline)
    }
    for(let j=0;j<17;j++){
      const X=w*(j+.5)/17
      reflection(X,base+.018*H,(.012+rand()*.013)*S,j%3===1?rail:lightline)
    }
    if(o.live){
      const y=deck+depth*.43,pad=Math.max(9,depth*.64),r=Math.max(1,depth*.106)
      const count=Math.min(12,Math.max(3,Math.round(w/105)))
      o.live({x:0,y:y-pad,w,h:2*pad,init:()=>({dir:1,offset:0}),interval:()=>100,
        hit:(x,Y)=>x>=0&&x<=w&&Math.abs(Y-y)<=pad,
        click(x,y,s,t){
          // Reverse around the current position, not the start of the route.
          s.offset=(s.offset+2*s.dir*t/36000)%1;s.dir*=-1
        },
        paint(c,s,t){
          for(let i=0;i<count;i++){
            const u=(i+.34+.14*sin(i*4))/count+s.offset+s.dir*t/36000,X=w*(u-Math.floor(u))
            halo(c,X,y,r*4,'#ffd67a99')
            c.fillStyle='#ff9976';c.fillRect(X-s.dir*r*2.9-r,y-r*.62,2*r,1.24*r)
            c.fillStyle='#fff6c7';c.fillRect(X-r,y-r,2*r,2*r)
          }
        }
      })
    }
  }
  function tower(X,Y){
    const t=Math.min(H*.269,w*.247),a=t*.027,b=Y-t*.6,concrete=tone('#e1c4a7','#6a819b')
    shape(concrete,[[X-a,Y],[X-a*.46,b],[X+a*.46,b],[X+a,Y]])
    shape(wall,[[X+a*.22,Y],[X+a*.06,b],[X+a*.46,b],[X+a,Y]])
    rect(X-a*.20,Y-t,a*.4,t*.44,ink);rect(X-a*.44,Y-t*.84,a*.88,t*.20,near)
    for(let j=0;j<3;j++){
      const d=a*(j===2?2.4:3.05),yy=b-j*t*.046
      oval(X,yy,d,a*1.02,ink);rect(X-d*.88,yy-a*.58,d*1.76,Math.max(1,a*.61),j===1?(day?'#f6ad83':'#ff8e76'):lit)
      for(let k=-2;k<=2;k++)rect(X+d*k*.285,yy-a*.5,Math.max(.48,a*.15),a*.45,wall)
    }
    if(o.busy)taskLight(c,X,b-t*.043,Math.max(2.5,a))
    disc(X,Y-t,Math.max(1,a*.38),o.live?ink:'#ff8e6f');if(!day)bloom(X,b-a,a*6,'#ffb27a5c')
    if(o.live){
      const tip=Y-t,r=Math.max(10,a*4.3),bottom=b+a*1.5
      switchLight(X-r,tip-r,2*r,bottom-tip+r,120,
        (x,y)=>Math.abs(x-X)<=Math.max(10,a*3.1)&&y>=tip-r&&y<=bottom,
        (c,t)=>{
          const pulse=.5+.5*sin(t/590)
          halo(c,X,tip,r*(.55+.45*pulse),'#ff7256d9')
          c.fillStyle='#ff644d';c.beginPath();c.arc(X,tip,Math.max(1.4,a*.55)*(1+.55*pulse),0,2*PI);c.fill()
          c.globalAlpha=pulse;c.fillStyle=lamp;c.beginPath();c.arc(X,tip,Math.max(1,a*.47),0,2*PI);c.fill()
        })
    }
  }
  function hanBridge(base){
    const Y=base+H*.045,d=Math.min(H*.014,w*.016),step=w/Math.min(13,Math.ceil(w/53)),deep=tone('#667486','#293b54'),edge=tone('#a7bbbc','#9db5c8')
    rect(0,Y,w,d,ink);rect(0,Y,w,Math.max(.8,d*.19),snow?frost:edge)
    for(let X=step*.23;X<w;X+=step){
      shape(deep,[[X-d*.66,Y+d],[X+d*.56,Y+d],[X+d*.30,Y+3.5*d],[X-d*.33,Y+3.5*d]])
      stroke(edge,[[X-d*.52,Y+d],[X-d*.28,Y+3.25*d]],.73)
      curve(deep,Math.max(.84,d*.21),()=>{c.moveTo(X,Y+2.18*d);c.quadraticCurveTo(X+step*.5,Y-d*.55,X+step,Y+2.18*d)})
      reflection(X,Y+3.58*d,Math.max(2,step*.11),day?edge:lit)
      for(let j=0;j<4;j++)rect(X+step*j*.25,Y-d*.38,Math.max(.8,d*.24),Math.max(1,d*.45),day?wall:lit)
    }
  }
  function brooklyn(base){
    const t=Math.min(H,w*.82),a=w*.19,b=w*.51,deck=X=>base+t*(.111-X/w*.088),stone=tone('#a78b85','#515063'),trim=tone('#d4b8a2','#9296b1'),cable=tone('#8c7475','#7b869f')
    for(const [X,m] of [[a,1],[b,.72]]){
      const y=deck(X),d=t*.047*m,h=t*.177*m,yy=y-h
      for(const s of [-1,1])shape(stone,[[X+s*d*.58-d*.26,y+t*.034],[X+s*d*.58-d*.21,yy],[X+s*d*.58+d*.21,yy],[X+s*d*.58+d*.27,y+t*.034]])
      rect(X-d*.87,yy+h*.095,d*1.74,h*.17,stone)
      for(const s of [-1,1])rect(X+s*d*.58-d*.25,yy-d*.12,d*.5,d*.17,snow?frost:trim)
      curve(trim,Math.max(.66,d*.073),()=>{c.moveTo(X-d*.38,y-d*.2);c.quadraticCurveTo(X-d*.38,yy+h*.39,X,yy+h*.25);c.quadraticCurveTo(X+d*.38,yy+h*.39,X+d*.38,y-d*.2)})
      reflection(X,y+t*.034,d*.71,day?stone:lit)
    }
    // The far approach lands on a projecting quay. Carry the road past the cable anchor.
    const anchor=w*.79,quayX=w*.762,landing=deck(quayX),top=base-t*.003
    shape(stone,[[quayX,landing],[w*.842,top],[w,top],[w,deck(w)+t*.013],[quayX,landing+t*.013]])
    shape(ink,[[quayX,landing+t*.011],[w,deck(w)+t*.011],[w,deck(w)+t*.035],[quayX,landing+t*.035]])
    stroke(trim,[[quayX,landing+t*.033],[w,deck(w)+t*.033]],Math.max(.8,t*.002))
    for(let i=0;i<9;i++){
      const U=quayX+(w-quayX)*i/9
      rect(U,deck(U)+t*.008,Math.max(1,t*.009),t*.028,stone)
    }
    for(const u of [.626,.748]){
      const P=w*u,y=deck(P),d=Math.max(1,t*.009)
      rect(P-d,y,d*2,t*.046,stone);rect(P-d,y,d*.55,t*.044,trim)
      rect(P-d*1.52,y+t*.041,3.04*d,t*.008,ink)
    }
    for(const [L,R0] of [[0,a],[a,b],[b,anchor]]){
      const pts=[];for(let i=0;i<=24;i++){
        const u=i/24,X=L+(R0-L)*u,left=L===0,right=R0===anchor
        const sag=left?(.27+.73*u*u):right?.72*(1-u)**1.38:(1-.28*u)*(1-3.36*u*(1-u)),Y=deck(X)-t*.177*sag
        pts.push([X,Y]);if(i%2===0)rect(X,Y,.73,deck(X)-Y,cable)
      }
      stroke(cable,pts,Math.max(1,t*.0045))
    }
    shape(ink,[[0,deck(0)],[w,deck(w)],[w,deck(w)+t*.009],[0,deck(0)+t*.018]])
    stroke(snow?frost:trim,[[0,deck(0)],[w,deck(w)]],Math.max(.86,t*.0031))
    rect(anchor-t*.014,deck(anchor)-t*.015,t*.028,t*.028,stone)
    rect(anchor-t*.015,deck(anchor)-t*.016,t*.03,t*.004,snow?frost:trim)
    for(let i=0;i<38;i++){const X=w*i/38;rect(X,deck(X)-.75,1.2,1.1,day?trim:lit)}
  }
  function city(){
    const man=kind==='manhattan',seoul=kind==='seoul',base=L+(man?.01:.029)*H
    if(!man)peaks(.6)
    skyline(base,man?.35:.21,false)
    if(seoul){
      const summit=w<500?.418:.345,ridge=u=>base-H*Math.min(1,(.715-u)*12)*(.062+.183*Math.exp(-((u-summit)**2)/.021)+.01*sin(u*28))
      const slope=mix(far,near,.51)
      bank(ridge,slope,0,w*.71)
      bank(u=>ridge(u)+H*(.021+.012*sin(u*49)),mix(slope,near,.4),0,w*.69)
      for(let i=0;i<79;i++){
        const u=rand()*.68,yy=ridge(u)+H*(.024+rand()*.052),d=H*(.0027+rand()*.005)
        stroke(i%3?mist+'75':snow?frost+'bb':near,[[u*w-d*.63,yy+d*.4],[u*w,yy-d],[u*w+d*.66,yy+d*.3]],Math.max(.54,d*.24))
      }
      tower(w*summit,ridge(summit)+2)
    }
    skyline(base,man?.33:seoul?.12:.24,true)
    if(man){spire(w*.32,base,Math.min(S*.104,w*.122),H*.48);spire(w*.58,base,Math.min(S*.07,w*.092),H*.395);freedom(w*.842,base,Math.min(S*.069,w*.079),H*.414)}
    if(seoul){
      const X=.788*w,Y=base-H*.359,B=Math.min(S*.037,w*.048),face=tone('#8ebbc7','#394e71'),silver=tone('#b8dad9','#647b9b')
      curve(face,0,()=>{c.moveTo(X-1.22*B,base);c.quadraticCurveTo(X-.62*B,Y+B*.9,X-.15*B,Y);c.lineTo(X+.12*B,Y-B*.24);c.quadraticCurveTo(X+.61*B,Y+B*.56,X+1.17*B,base)})
      curve(silver,0,()=>{c.moveTo(X-.52*B,base);c.quadraticCurveTo(X-.47*B,Y+B*.78,X+.12*B,Y-B*.24);c.quadraticCurveTo(X+.05*B,Y+B*1.14,X+.36*B,base)})
      for(let j=1;j<=19;j++){const v=j/20,d=B*(.22+.69*v);rect(X-d,Y+(base-Y)*v,d*1.94,Math.max(.63,B*.055),day?silver+'ab':j%4===0?'#ffcd91':mist+'72')}
      if(snow)disc(X+.11*B,Y-B*.15,.86,frost)
    }
    if(!seoul&&!man){
      const glass=tone('#8bb6c6','#57547c'),shade=tone('#517d99','#343355')
      // Marine City's three waterfront glass blades sit behind the bridge.
      for(const [u,b,h,k] of [[.647,.059,.236,1],[.842,.071,.319,-1],[.941,.052,.259,1]]){
        const X=w*u,d=Math.min(w*b,S*.077),Y=base-H*h
        shape(glass,[[X-d*.52,base],[X-d*.45,Y+d*.4],[X+k*d*.3,Y],[X+d*.47,Y+d*.26],[X+d*.55,base]])
        shape(shade,[[X+k*d*.3,Y],[X+d*.47,Y+d*.26],[X+d*.55,base],[X+d*.2,base]])
        for(let j=1;j<5;j++){const xx=X+d*(j*.15-.42);rect(xx,Y+d*.47,d*.049,base-Y-d*.47,shade+'a8')}
        for(let j=1;j<=16;j++)rect(X-d*.40,Y+(base-Y)*j/17,d*.86,.69,j%4?(day?mist+'90':'#f3b5ac7c'):(snow?frost:day?glass:lit))
        if(snow)stroke(frost,[[X-d*.45,Y+d*.4],[X+k*d*.3,Y],[X+d*.47,Y+d*.26]],.82)
      }
    }
    water(base)
    const quay=tone('#5e8193','#41506c'),edge=tone('#b1c0c0','#8d94a9')
    rect(0,base-Math.max(2,H*.012),w,Math.max(2,H*.012),quay);rect(0,base-1,w,1,snow?frost:edge)
    const lamps=Math.min(28,Math.ceil(w/18))
    for(let i=0;i<lamps;i++){
      const X=w*(i+.15+rand()*.53)/lamps,col=i%5===0?'#f5aab1':i%3===0?'#a4e4f2':lit
      rect(X,base-4.1,.76,3.7,near);disc(X,base-4.25,day?.78:1.08,day?edge:col)
      reflection(X,base+1.5,Math.max(2,S*(.008+rand()*.017)),day?quay:col)
    }
    if(man)brooklyn(base);else if(seoul)hanBridge(base);else suspension(base)
    for(let i=0;i<2;i++){
      const X=w*(.41+i*.405),Y=base+H*(.155+i*.063),B=Math.max(9,S*(i?.03:.067)),stern=i?'#bb7e70':wall
      shape(ink,[[X-B*.53,Y],[X+B*.58,Y],[X+B*.34,Y+B*.10],[X-B*.38,Y+B*.10]])
      rect(X-B*.32,Y-B*.12,B*.54,B*.125,stern);rect(X-B*.20,Y-B*.23,B*.28,B*.12,frost)
      for(let j=0;j<3;j++)rect(X+B*(j*.13-.26),Y-B*.091,B*.075,Math.max(.72,B*.046),day?mist:lit)
      stroke(frost+'92',[[X+B*.42,Y+B*.063],[X+B*.86,Y+B*.12],[X+B*1.39,Y+B*.108]],.8)
      stroke(frost+'57',[[X-B*.35,Y+B*.16],[X-B*.69,Y+B*.22],[X-B*1.24,Y+B*.28]],.65)
    }
  }
  function fields(){
    peaks();const grass=tone('#9cb866','#3f6662'),straw=snow?frost:tone('#dfab5d','#8b826c'),clay=tone('#c58555','#6d625d'),pale=snow?frost:tone('#eac791','#9e996f')
    const shelf=(j,u)=>H*(.565+j*.076+(.027+j*.003)*sin(u*5.5+j*1.18)+.012*cos(u*10-j))
    for(let j=0;j<5;j++){
      const col=mix(j%2?grass:straw,near,.17+j*.068)
      bank(u=>shelf(j,u),col)
      for(let k=0;k<3;k++){
        c.beginPath()
        for(let i=0;i<=24;i++){
          const u=i/24,yy=shelf(j,u)+H*(.004+k*.008)
          if(i)c.lineTo(u*w,yy);else c.moveTo(0,yy)
        }
        c.lineWidth=Math.max(.65,H*.0025);c.strokeStyle=k===0?pale+'d5':k===1?ink+'58':pale+'69';c.stroke()
      }
    }
    // Two fan-shaped field lots flank the winding lane, with a separately engraved headland.
    for(const [left,tint] of [[true,clay],[false,grass]]){
      const edge=left?1:0,p=(u,v)=>[(edge+(left?-1:1)*u)*w,v*H],lot=[p(.62,.729),p(.91,.759),p(1,.831),p(1,1),p(.58,1),p(.65,.861)]
      c.save();shape(snow?mix(tint,frost,.38):tint,lot);c.clip()
      for(let i=0;i<23;i++){
        const u=.48+i*.027
        stroke(i%4===0?ink+'59':pale+'94',[p(.76+(u-.76)*.44,.726),p(.78+(u-.78)*.73,.815),p(u,.968),p(u-.025,1)],Math.max(.6,H*(i%4===0?.0035:.0021)))
      }
      c.restore()
      stroke(snow?frost:mix(tint,ink,.37),lot.slice(0,3),Math.max(.7,H*.004))
    }
    // The banks and both wheel tracks share one centreline and depth scale.
    const bend=t=>.49+.067*sin(2*PI*(t-.12))*(.42+.58*t)+.025*t
    const half=t=>.0025+.014*t+.044*t*t
    const lanePoint=(t,offset)=>[w*(bend(t)+offset*half(t)),H*(.566+.451*t)]
    const laneEdge=offset=>Array.from({length:49},(_,i)=>lanePoint(i/48,offset))
    const laneBand=(a,b,col)=>shape(col,[...laneEdge(a),...laneEdge(b).reverse()])
    laneBand(-1.14,1.14,mix(grass,ink,.37))
    laneBand(-1.055,1.055,snow?frost:mix(clay,straw,.45))
    laneBand(-.95,.95,snow?mix(mist,frost,.69):tone('#e3bf8c','#817a73'))
    for(const side of [-1,1]){
      laneBand(.43*side,.61*side,snow?mist+'a3':pale+'b2')
      laneBand(.61*side,.655*side,ink+'32')
    }
    for(let k=0;k<14;k++){
      const t=.28+k*.051,side=k%2?1:-1,[X,Y]=lanePoint(t,side*1.22),h=S*.012*t
      stroke(ink+'86',[[X-h*.5,Y-h*.48],[X,Y],[X+h*.37,Y-h]],.8)
    }
    for(let i=0;i<37;i++){const u=rand();tree(w*u,H*(.583+.027*sin(6*u)),H*(.035+rand()*.057),mix(near,grass,.24))}
    const roof=tone('#c56545','#79474e'),ochre=tone('#f6dbaf','#977e8d'),rake=tone('#f0af7e','#bd826b')
    for(const [a,b,size] of [[.14,.602,.058],[.243,.665,.138],[.36,.629,.077],[.683,.595,.071],[.813,.657,.121]]){
      const X=w*a,Y=H*b,B=Math.min(size*H,w*.114)
      rect(X-B*.50,Y-B*.47,B,B*.48,ochre);rect(X-B*.50,Y-B*.48,B*.31,B*.48,wall)
      rect(X+B*.26,Y-B*.79,B*.11,B*.39,wall);rect(X+B*.24,Y-B*.795,B*.15,Math.max(.8,B*.045),snow?frost:rake)
      shape(snow?frost:roof,[[X-B*.64,Y-B*.43],[X-B*.36,Y-B*.82],[X+B*.26,Y-B*.82],[X+B*.64,Y-B*.43]])
      shape(mix(roof,ink,.47),[[X-B*.64,Y-B*.43],[X-B*.36,Y-B*.82],[X-B*.07,Y-B*.43]])
      for(let j=1;j<=6;j++)stroke(snow?mist:rake,[[X+B*(j*.082-.32),Y-B*.801],[X+B*(j*.128-.25),Y-B*.45]],Math.max(.53,B*.014))
      stroke(ink,[[X-B*.64,Y-B*.43],[X+B*.64,Y-B*.43]],Math.max(.83,B*.043))
      rect(X-B*.365,Y-B*.292,B*.12,B*.295,ink);rect(X-B*.41,Y-B*.015,B*.23,B*.038,wall)
      const cottage=o.live&&a===.243
      for(let j=0;j<3;j++){
        const xx=X+B*(.17*j-.08),yy=Y-B*.315
        rect(xx-B*.018,yy-B*.03,B*.139,B*.196,wall);rect(xx,yy,B*.104,B*.142,cottage?ink:day?'#6e818a':lit)
        rect(xx+B*.047,yy,B*.016,B*.142,wall);rect(xx-B*.017,yy+B*.15,B*.138,Math.max(.63,B*.027),rake)
      }
      if(o.busy&&a===.813)taskLight(c,X+B*.144,Y-B*.244,Math.max(2.5,B*.075))
      if(cottage){
        const radius=Math.max(10,B*.62),cy=Y-B*.25
        switchLight(X-radius,cy-radius,2*radius,2*radius,150,
          (x,y)=>Math.abs(x-X)<=Math.max(10,B*.52)&&y>=Y-B*.82&&y<=Y,
          (c,t)=>{
            c.globalAlpha=.8+.13*sin(t/740)+.07*sin(t/281)
            halo(c,X,cy,B*.61,'#ffb04770')
            c.fillStyle=lit
            for(let j=0;j<3;j++){
              c.globalAlpha=.78+.14*sin(t/570+j)+.08*cos(t/237+j*4)
              const x=X+B*(.17*j-.08)
              c.fillRect(x,Y-B*.315,B*.047,B*.142);c.fillRect(x+B*.063,Y-B*.315,B*.041,B*.142)
            }
          })
      }else if(!day)bloom(X,Y-B*.25,B*.61,'#ffb04754')
      if(B>17)for(let j=1;j<4;j++)oval(X+B*(.33+.09*j),Y-B*(.86+j*.12),B*(.044+.024*j),B*.065,haze+'69')
    }
    tree(w*.075,H*.782,.29*H,near);tree(w*.925,H*.738,.225*H,near);tree(w*.87,H*.756,.144*H,ink)
    for(let j=0;j<71;j++){
      const X=rand()*w,Y=H*(.833+rand()*.146),s=S*(.009+rand()*.021)
      const depth=(Y/H-.566)/.451
      if(Math.abs(X/w-bend(depth))<half(depth)*1.24+s/w)continue
      stroke(ink+'ab',[[X,Y+s*.18],[X+s*.12,Y-s*.44],[X+s*.29,Y-s*.66]],.64)
      stroke(snow?frost:j%3?pale:'#f2b185',[[X+s*.29,Y-s*.66],[X+s*.53,Y-s*.75],[X+s*.72,Y-s*.69]],.88)
    }
    for(let j=0;j<3;j++)bird(w*.38-j*S*.052,H*(.338+.025*j),Math.max(2,H*.014))
  }
  function coast(){
    const base=.635*H;water(base)
    const basalt=tone('#45535d','#203248'),rock=tone('#354b55','#18263a'),glaze=tone('#78908a','#40576b'),moss=snow?frost:tone('#97a469','#455e66')
    // A level turf bench supports the entire footing, even in portrait tiles.
    // The continuous rock mass extends to the bottom; cut the facets to its outline.
    const bench=.584,lip=u=>H*(bench+1.32*Math.max(0,.128-u)+.87*Math.max(0,u-.31)+.27*Math.max(0,u-.415)+Math.min(1,Math.max(0,(u-.31)*19))*(.012*sin(52*u)+.006*cos(116*u)))
    const rim=u=>lip(u)+H*(.057+.009*sin(41*u)+.006*cos(97*u))
    const toe=u=>H*(.819+.077*sin(6*u+.46)+.013*cos(u*39)+.006*sin(u*111)+Math.max(0,u-.312)*.72)
    // Finish on a stepped sea stack, with bare basalt below the grass edge.
    const edge=fn=>Array.from({length:61},(_,j)=>[j*w*.01,fn(j*.01)])
    const X=w*.219,Y=bench*H+H*.009,B=Math.min(H*.33,w*.355),red=tone('#c74f43','#a64c57'),white=tone('#fff0cd','#cad9e2'),shade=tone('#b3b8a6','#778ba4')
    const stone=cl=>tone(cl,'#536176'),cliff=[...edge(lip).slice(0,56),[.556*w,.897*H],[.577*w,.904*H],[.587*w,.93*H],...edge(toe).slice(0,61).reverse()]
    c.save();shape(rock,cliff);c.clip()
    for(let j=0;j<30;j++){
      const u=j*.02,d=(.022+rand()*.011)*w,x0=w*u,y0=lip(u),bottom=toe(u),split=y0+(bottom-y0)*(.43+.32*rand())
      shape(j%4?basalt:mix(glaze,basalt,.62),[[x0,y0],[x0+d*.87,y0-H*.016],[x0+d,split],[x0+d*.84,bottom],[x0+d*.15,bottom]])
      shape(ink+'8c',[[x0+d*.79,y0],[x0+d,split],[x0+d*.84,bottom],[x0+d*.53,split]])
      stroke(glaze+'9e',[[x0+d*.13,split],[x0+d*.45,split-H*.009],[x0+d*.58,split-H*.007]],.74)
    }
    shape(mix(rock,moss,.32),[...edge(lip),...edge(u=>rim(u)+H*.014).reverse()])
    shape(moss,[...edge(lip).slice(0,54),...edge(rim).slice(0,52).reverse()]);c.restore()
    // The foot of the promontory breaks into rocks and foam, not a cut-out arch.
    for(let j=0;j<29;j++){
      const u=j*.019,xx=w*u,yy=toe(u),d=w*(.012+.015*rand())
      oval(xx,yy,d,d*.32,rock);oval(xx-d*.19,yy-d*.16,d*.61,d*.14,basalt)
      stroke(j%3?frost+'bc':haze+'80',[[xx-d*.82,yy+d*.3],[xx,yy+d*.45],[xx+d*.96,yy+d*.38]],Math.max(.72,H*.003))
    }
    for(let j=0;j<17;j++){
      const u=.013+j*.019,xx=w*u,yy=lip(u)+H*.018,d=Math.min(w*.018,H*.035)
      shape(j%3?basalt:rock,[[xx,yy],[xx+d*.11,yy-d*.48],[xx+d*.69,yy-d*.60],[xx+d,yy-d*.26],[xx+d*.91,yy]])
      stroke(snow?frost:glaze,[[xx+d*.14,yy-d*.46],[xx+d*.65,yy-d*.56]],.8)
    }
    oval(X,Y+B*.038,B*.303,B*.031,rock+'65')
    shape(rock,[[X-B*.24,Y+B*.037],[X-B*.21,Y-B*.042],[X+B*.20,Y-B*.042],[X+B*.24,Y+B*.038]])
    shape(white,[[X-B*.124,Y],[X-B*.074,Y-B*.76],[X+B*.074,Y-B*.76],[X+B*.124,Y]])
    shape(shade,[[X+B*.018,Y],[X+B*.034,Y-B*.76],[X+B*.074,Y-B*.76],[X+B*.124,Y]])
    for(let j=0;j<2;j++){
      const d=B*(.118-j*.021),b=Y-B*(.094+j*.315)
      shape(red,[[X-d,b],[X-d*.91,b-B*.157],[X+d*.90,b-B*.157],[X+d,b]])
      shape(mix(red,ink,.32),[[X+d*.22,b],[X+d*.22,b-B*.157],[X+d*.90,b-B*.157],[X+d,b]])
    }
    rect(X-B*.05,Y-B*.106,B*.068,B*.11,ink);rect(X-B*.05,Y-B*.349,B*.05,B*.081,rock)
    if(o.busy)taskLight(c,X-B*.025,Y-B*.309,Math.max(2.3,B*.035))
    rect(X-B*.159,Y-B*.774,B*.318,B*.044,ink);rect(X-B*.096,Y-B*.932,B*.192,B*.153,o.live?shade:day?stone('#b7c7bc'):lit)
    for(let j=-1;j<=1;j++)rect(X+B*.086*j-.5,Y-B*.931,Math.max(.92,B*.012),B*.15,ink)
    stroke(snow?frost:rock,[[X-B*.153,Y-B*.818],[X+B*.153,Y-B*.818]],Math.max(.65,B*.012))
    for(let j=-2;j<=2;j++)rect(X+j*B*.062,Y-B*.818,.72,B*.043,ink)
    shape(red,[[X-B*.135,Y-B*.927],[X-B*.053,Y-B*1.004],[X,Y-B*1.041],[X+B*.135,Y-B*.927]])
    if(snow)stroke(frost,[[X-B*.119,Y-B*.932],[X,Y-B*1.041],[X+B*.113,Y-B*.938]],1.1)
    if(o.live){
      const lens=Y-B*.857,reach=Math.min(w*.64,B*3.6),pad=Math.max(10,B*.36),left=Math.max(0,X-reach)
      switchLight(left,lens-pad,X+reach-left,2*pad,100,
        (x,y)=>Math.abs(x-X)<=Math.max(10,B*.16)&&Math.abs(y-lens)<=Math.max(10,B*.18),
        (c,t)=>{
          // Project a horizontal rotation into the print's shallow perspective.
          const angle=t/2050,dx=reach*cos(angle),dy=B*.14*sin(angle),d=B*.21*Math.abs(cos(angle))
          const ray=c.createLinearGradient(X,lens,X+dx,lens+dy)
          ray.addColorStop(0,day?'#fff7c45e':'#ffefb68a');ray.addColorStop(1,'#ffecae00')
          c.beginPath();c.moveTo(X,lens);c.lineTo(X+dx,lens+dy-d);c.lineTo(X+dx,lens+dy+d)
          c.closePath();c.fillStyle=ray;c.fill()
          c.fillStyle=lit
          for(const j of [-1,1])c.fillRect(X+B*(j*.043-.036),Y-B*.924,B*.072,B*.098)
          halo(c,X,lens,B*(.24+.07*sin(angle)),'#ffda6dae')
        })
    }else if(!day){const ray=c.createLinearGradient(X,0,w*.83,0);ray.addColorStop(0,'#ffefb66b');ray.addColorStop(1,'#ffecae00');shape(ray,[[X,Y-B*.857],[w*.86,Y-B*1.216],[w*.86,Y-B*.706]]);bloom(X,Y-B*.856,B*.32,'#ffda6dae')}
    for(let j=0;j<13;j++){
      const a=w*(.52+rand()*.48),b=base+H*rand()*.27
      stroke(frost+'90',[[a,b],[a+S*.036,b+.9],[a+S*.071,b-.65]],Math.max(.71,H*.0025))
    }
    const A=w*.733,D=H*.737,T=Math.min(H*.148,w*.127)
    rect(A,D-T,.95,T,ink);shape(white,[[A-1,D-T],[A-T*.56,D-T*.12],[A-1,D-T*.12]]);shape('#ec9e63',[[A+2,D-T*.79],[A+T*.39,D-T*.12],[A+2,D-T*.12]])
    shape(ink,[[A-T*.61,D-T*.05],[A+T*.48,D-T*.05],[A+T*.34,D+T*.1],[A-T*.44,D+T*.1]])
    reflection(A,D+3,T*.22,frost)
    for(let j=0;j<5;j++)bird(w*.59+j*S*.047,H*.321+sin(j)*H*.042,H*.015)
    bank(u=>H*(.923-.126*cos(u*6.4)+.012*cos(u*37)),rock,0,w*.42)
    for(let j=0;j<51;j++){
      const u=rand()*.35,Y=H*(.919-.13*cos(u*5.9)+.045*rand()),a=H*(.004+rand()*.012),X=u*w
      stroke(glaze,[[X,Y+a*.55],[X+a*.42,Y-a],[X+a*.95,Y-a*.08]],.71)
      if(j%3!==0)disc(X+a*.42,Y-a,Math.max(.77,a*.25),snow?frost:j%3===1?'#ecbb56':moss)
    }
  }
  function pavilion(){
    peaks(1.22)
    const base=.725*H,bankGreen=tone('#4c7a67','#214953')
    for(let j=0;j<45;j++){const u=rand();tree(w*u,base,H*(.102+rand()*.106),mix(bankGreen,far,rand()*.73))}
    water(base)
    const X=w*.48,B=Math.min(w*.84,H*1.08),Y=base-.007*H,red=tone('#c55d47','#864754'),jade=tone('#32857b','#276a73'),gold=tone('#e5bb77','#d4a478'),darkTile=tone('#293f53','#1e2e48'),tile=tone('#607581','#44536f'),stone=tone('#b6b3a2','#66788d'),wood=tone('#85464b','#563b54')
    const roofLine=()=>{c.moveTo(-.516,-.258);c.quadraticCurveTo(-.339,-.257,-.246,-.389);c.lineTo(-.208,-.431);c.quadraticCurveTo(0,-.417,.208,-.431);c.lineTo(.246,-.389);c.quadraticCurveTo(.339,-.257,.516,-.258);c.bezierCurveTo(.374,-.212,-.374,-.212,-.516,-.258)}
    const eave=u=>-.226-.034*Math.abs(u*2)**2.65
    // Approximate the reflection in interrupted bands of tinted water, without a buffer.
    function hall(mirror){
      c.save();c.translate(X,Y);c.scale(B,B*(mirror?-.61:1))
      if(mirror){
        c.beginPath()
        for(let j=0;j<15;j++){
          const yy=-.438+j*.029,dx=(rand()-.5)*.059,hh=.019+rand()*.008
          c.rect(-.548+dx,yy,1.097,hh)
        }
        c.clip();c.globalAlpha=.37
      }
      rect(-.455,-.018,.91,.042,stone);rect(-.466,.013,.932,.012,ink)
      rect(-.423,-.132,.846,.018,wood);rect(-.435,-.154,.87,.021,red)
      rect(-.389,-.234,.778,.084,wood)
      for(let j=-5;j<=5;j++){
        const p=j*.076
        shape(stone,[[p-.008,-.124],[p+.008,-.124],[p+.011,-.021],[p-.011,-.021]])
        rect(p+.004,-.124,.005,.103,wall);rect(p-.015,-.026,.029,.009,mist)
        rect(p-.009,-.228,.019,.085,red);rect(p-.009,-.226,.005,.081,gold)
        rect(p-.015,-.236,.03,.013,jade)
        if(j<5){
          const yy=-.218,ww=.051
          rect(p+.014,yy,ww,.056,mirror?gold:day?wall:lit)
          if(!mirror){
            for(let q=1;q<=4;q++)rect(p+.014+q*.010,yy,.0028,.056,q%2?wood:jade)
            rect(p+.014,yy+.018,ww,.003,wood);rect(p+.014,yy+.036,ww,.003,wood)
          }
        }
      }
      for(let j=-18;j<=18;j++)rect(j*.022,-.156,.0035,.022,wood)
      rect(-.437,-.163,.874,.007,gold);rect(-.434,-.149,.868,.005,wood)
      curve(darkTile,0,roofLine)
      if(!mirror){
        c.save();c.beginPath();roofLine();c.closePath();c.clip()
        for(let j=-21;j<=21;j++){
          const u=j/42
          curve(j%4===0?mist:tile,j%4===0?.0027:.0015,()=>{c.moveTo(u*.45,-.431);c.quadraticCurveTo(u*.62,-.327,u*1.05,-.224)})
        }
        for(let j=1;j<5;j++)curve(near+'a4',.0018,()=>{const yy=-.432+j*.035;c.moveTo(-.50,yy-.019);c.quadraticCurveTo(0,yy+.016,.5,yy-.019)})
        c.restore()
        for(const a of [-1,1]){
          curve(ink,.007,()=>{c.moveTo(a*.521,-.265);c.quadraticCurveTo(a*.352,-.256,a*.220,-.425)})
          curve(snow?frost:tile,.0045,()=>{c.moveTo(a*.517,-.267);c.quadraticCurveTo(a*.350,-.262,a*.224,-.427)})
          for(let j=0;j<3;j++)disc(a*(.411+j*.033),-.264-j*.003,.0036,tile)
        }
      }
      curve(snow?frost:ink,.011,()=>{c.moveTo(-.247,-.44);c.quadraticCurveTo(-.227,-.433,-.211,-.428);c.quadraticCurveTo(0,-.42,.211,-.428);c.quadraticCurveTo(.227,-.433,.247,-.44)})
      if(snow)curve(frost,.004,()=>{c.moveTo(-.488,-.251);c.bezierCurveTo(-.36,-.219,.36,-.219,.488,-.251)})
      // Green eave, red bracket blocks and small ochre floral stamps (dancheong).
      for(let j=-22;j<=22;j++){
        const p=j*.0198,yy=eave(p)
        rect(p-.010,yy,.020,.012,jade)
        if(j%2===0){
          shape(red,[[p-.008,yy+.008],[p+.008,yy+.008],[p+.004,yy+.025],[p-.004,yy+.025]])
          if(!mirror){disc(p,yy+.012,.0035,gold);rect(p-.003,yy+.017,.006,.003,frost)}
        }
      }
      for(const a of [-1,1]){rect(a*.36-.012,-.207,.024,.039,wood);rect(a*.36-.008,-.195,.016,.016,lit)}
      if(!mirror){
        for(let j=-11;j<=11;j++){const p=j*.039;rect(p,-.017,.0018,.026,wall+'94');rect(p-.012,.003,.035,.002,mist+'ab')}
        for(let j=0;j<4;j++)rect(-.107-j*.013,.018+j*.008,.214+j*.026,.006,j%2?stone:wall)
      }
      c.restore()
    }
    hall(true)
    for(let j=0;j<36;j++){
      const xx=X+(rand()-.5)*B*1.14,yy=base+rand()*Math.min(H*.225,B*.26)
      rect(xx,yy,rand()*B*.105+1,.57+rand()*.69,j%3?haze+'71':ink+'49')
    }
    hall(false)
    if(o.busy)taskLight(c,X-B*.36,Y-B*.187,Math.max(2.5,B*.012))
    for(const a of [.048,.95]){tree(w*a,H*.816,H*.34,tone('#6e535c','#372e45'));tree(w*(a+(a<.5?.078:-.061)),H*.846,H*.183,near)}
    for(let j=0;j<17;j++){
      const u=rand()*.244,xx=w*(j%2?u:1-u),yy=H*(.881+rand()*.087),d=S*(.014+rand()*.032)
      oval(xx,yy,d,d*.21,j%3?mix(jade,ink,.42):wall);if(snow)oval(xx,yy-d*.08,d*.72,d*.15,frost)
    }
    if(o.live){
      const r=Math.min(w*.032,H*.042),pad=Math.max(11,r*1.55),petal=tone('#f08a94','#d77390')
      // Reflect the drift at the banks so a drop at the edge never strands the flower.
      const drift=(p,lo,hi)=>p<lo?2*lo-p:p>hi?2*hi-p:p
      o.live({x:w*.28-pad,y:H*.81-pad,w:w*.44+2*pad,h:H*.13+2*pad,
        init:()=>({u:.61,v:.87,homeU:.61,homeV:.87,start:0,held:false}),interval:s=>s.held?0:140,
        hit:(x,y,s)=>Math.hypot(x-w*s.u,y-H*s.v)<=Math.max(11,r*1.13),
        down(x,y,s){s.held=true;s.dx=x/w-s.u;s.dy=y/H-s.v},
        move(x,y,s){
          if(!s.held)return
          s.u=Math.max(.28,Math.min(.72,x/w-s.dx));s.v=Math.max(.81,Math.min(.94,y/H-s.dy))
        },
        up(x,y,s,t){s.held=false;s.homeU=s.u;s.homeV=s.v;s.start=t},
        paint(c,s,t){
          if(!s.held){
            s.u=drift(s.homeU+.047*sin((t-s.start)/5300),.28,.72)
            s.v=drift(s.homeV+.009*sin((t-s.start)/1640),.81,.94)
          }
          const x=w*s.u,y=H*s.v
          function leaf(dx,dy,a,b,angle,col){
            c.fillStyle=col;c.beginPath();c.ellipse(x+r*dx,y+r*dy,r*a,r*b,angle,0,2*PI);c.fill()
          }
          leaf(0,.28,1.28+.18*sin(t/940),.18,0,frost+'76')
          leaf(0,.22,1,.23,0,ink);leaf(-.13,.15,.91,.21,-.06,jade)
          for(const j of [-1,1])leaf(.43*j,-.12,.47,.2,-j*.5,petal)
          leaf(0,-.35,.24,.47,0,'#ffced0')
          for(const j of [-1,1])leaf(.21*j,-.2,.18,.38,j*.69,'#ffa7b5')
          leaf(0,-.02,.2,.12,0,lit)
        }
      })
    }
  }
  c.save();c.lineJoin='round';c.lineCap='round';if(kind==='village')fields();else if(kind==='jeju')coast();else if(kind==='palace')pavilion();else city();c.restore()
}