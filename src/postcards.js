// Sora · three paper-cut travel prints. Geometry is in CSS pixels.
function drawPostcard(o){
  const {c,w,H,kind,rand,day,light,glow,mid,haze,far,near,x,R,lamp,grad,disc,snow,live}=o
  if(w<1||H<1||!['paris','fuji','mill'].includes(kind))return
  const season=o.season,transition=o.blend
  const bloom=transition?(transition.from==='spring'?1-transition.amount:transition.to==='spring'?transition.amount:0):
    (!season||season==='off'||season==='spring'?1:0)
  const flowering=bloom>0
  const wet=.669*H, unit=Math.min(H,w), winter=snow>0
  const tone=(d,n)=>mix(n,d,minmax(light*.88+glow*.25))
  const lit=tone('#fff0b5','#ffd28e'), frost=tone('#fff2e0','#b5c7d8')
  const paper=mix(haze,'#fff5de',.48)
  const box=(col,a,b,ww,hh)=>{c.fillStyle=col;c.fillRect(a,b,ww,hh)}
  const {shape,lines,silhouette}=ink(c)
  function ink(c){
    function shape(col,...xy){
      c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.closePath();c.fillStyle=col;c.fill()
    }
    function lines(col,width,...xy){
      c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.strokeStyle=col;c.lineWidth=width;c.stroke()
    }
    function silhouette(col,draw){c.beginPath();draw();c.closePath();c.fillStyle=col;c.fill()}
    function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
    return {shape,lines,silhouette,dot}
  }
  function liveRect(left,top,right,bottom,layer){
    const x=Math.max(0,Math.floor(left-1)), y=Math.max(0,Math.floor(top-1))
    live({x,y,w:Math.min(w,Math.ceil(right+1))-x,h:Math.min(H,Math.ceil(bottom+1))-y,...layer})
  }
  function stroke(col,width,draw){c.beginPath();draw();c.strokeStyle=col;c.lineWidth=width;c.stroke()}
  function surface(at){
    box(grad(at,H,[[0,mix(haze,far,.47)],[.43,mix(mid,far,.70)],[1,mix(near,far,.28)]]),0,at,w,H-at)
  }
  // Flat, staggered cuts across the reflected silhouettes, without a mirrored buffer.
  function flecks(cx,at,width,depth,col,n){
    c.beginPath()
    for(let i=0;i<n;i++){
      const t=(i+.5)/n, u=((i*7)%13)/13-.5
      c.rect(cx+width*(u*(.6+t)-.13),at+t*depth,width*(.10+(i%4)*.074),Math.max(.55,depth*.012))
    }
    c.fillStyle=col;c.fill()
  }
  function ripples(at,glints){
    const count=Math.min(175,Math.ceil(w*.23))
    for(let i=0;i<count;i++){
      const dep=rand(), yy=at+(H-at)*dep, loc=rand(), sz=rand()
      const a=glints[Math.floor(i/3)%glints.length], band=a[1]*(.55+dep*2.2)
      const xx=i%3?w*loc:a[0]+band*(loc-.5)
      const warm=i%3===0
      box(warm?a[2]:i%2?haze+'45':near+'32',xx,yy,(.5+unit*.034*sz)*(.52+dep*.93),.55+dep*.68)
    }
  }
  c.save()
  try{
    c.lineJoin='round';c.lineCap='round'
    if(kind==='paris')paris()
    else if(kind==='fuji')fuji()
    else mill()
  }finally{c.restore()}

  function paris(){
    const quay=wet+.021*H, iron=tone('#574851','#302b45'), rail=tone('#98818a','#ac8093')
    const slate=tone('#68647c','#3c3f60'), bank=tone('#ac8d86','#63536e')
    const pale=tone('#e7c4a5','#8e7486'), stone=tone('#c39d87','#785f77')
    const front=tone('#d8b59a','#a88a94'), dark=tone('#706476','#49445f')
    const T=Math.min(H*.366,w*.44), X=w*.336, ground=wet+.002*H
    surface(quay)
    // The reflection narrows with the tower. Leave a patch of water under its arch.
    c.save();c.translate(X,quay);c.scale(T,T*.59)
    const shadow=iron+'55'
    for(const side of [-1,1]){
      shape(shadow,side*.25,0,side*.13,.23,0,.41,side*.035,.22,side*.16,0)
      shape(rail+'60',side*.16,.08,side*.064,.24,side*.145,.14)
    }
    shape(shadow,-.123,.23,.132,.23,.047,.54,.012,.93,-.012,.88,-.037,.57)
    for(const [yy,r] of [[.22,.15],[.43,.09],[.64,.046]])box(day?iron+'40':lit+'8a',-r,yy,2*r,.017)
    c.restore()
    flecks(X,quay,T*.42,T*.47,haze+'77',20)
    ripples(quay,[[x,R*1.9*o.band,o.glint(0x4a)],[X,T*.40,rail+'55'],[w*.75,T*.48,lit+'44']])

    // Distant lantern dome and low wings, softened by the haze behind the mansards.
    const skyline=mix(far,haze,.42), dome=mix(slate,haze,.37)
    c.save();c.translate(w*.73,ground);c.scale(unit,unit)
    box(skyline,-.146,-.112,.292,.112)
    box(skyline,-.050,-.156,.1,.09)
    silhouette(dome,()=>{c.moveTo(-.051,-.153);c.bezierCurveTo(-.04,-.176,-.049,-.196,0,-.228);c.bezierCurveTo(.049,-.196,.04,-.176,.051,-.153)})
    stroke(skyline,.004,()=>{c.moveTo(-.026,-.154);c.quadraticCurveTo(-.025,-.211,0,-.224)})
    box(skyline,-.009,-.243,.018,.024);lines(dome,.004,0,-.234,0,-.262)
    box(dome,-.054,-.156,.108,.006)
    for(let j=-2;j<=2;j++)box(dome,j*.018-.004,-.147,.008,.021)
    c.restore()

    // Long quay and rows of mansards; the open iron legs read against roofs and sky.
    const step=Math.max(unit*.091,w/37)
    for(let a=-step*.35;a<w;){
      const bw=step*(.75+rand()*.65), at=a+bw*.5, quiet=Math.max(0,1-Math.abs(at-X)/(T*.37))
      const bh=step*(.46+rand()*.36-.23*quiet), by=ground-bh
      shape(mix(far,haze,.28),a,by-bw*.28,a+bw*.27,by-bw*.44,a+bw*.79,by-bw*.40,a+bw*1.02,by-bw*.17,a+bw*1.02,ground,a,ground)
      const wall=mix(pale,stone,rand()*.66), roofH=bw*(.19+rand()*.19)
      const left=a+bw*.037, right=a+bw*.987, ww=right-left, roofY=by-roofH
      box(wall,left,by,ww,bh+.9)
      box(mix(wall,dark,.28),right-ww*.16,by,ww*.16,bh)
      shape(mix(slate,dark,rand()*.42),left-ww*.06,by,left+ww*.14,roofY,left+ww*.77,roofY,right+ww*.06,by)
      shape(mix(slate,wall,.21),left+ww*.14,roofY,left+ww*.77,roofY,right-ww*.11,roofY+roofH*.30,left+ww*.09,roofY+roofH*.30)
      const ch=left+ww*(.16+rand()*.49)
      box(dark,ch,roofY-ww*.13,ww*.094,ww*.18)
      box(stone,ch-ww*.017,roofY-ww*.132,ww*.13,Math.max(.8,ww*.036))
      if(winter)lines(frost,Math.max(.55,ww*.039),left+ww*.15,roofY,left+ww*.62,roofY)
      const bays=ww>23?4:3
      for(let j=0;j<bays;j++){
        const px=left+ww*(j+.56)/bays, aw=ww*.108, yy=by-roofH*.59
        shape(dark,px-aw*.76,yy+roofH*.11,px,yy-roofH*.28,px+aw*.76,yy+roofH*.11,px+aw*.60,by-1,px-aw*.60,by-1)
        box(rand()<(day?.39:.81)?lit:slate,px-aw*.32,yy+roofH*.11,aw*.64,roofH*.29)
        for(let k=0;k<2;k++){
          const wy=by+bh*(.20+.43*k), wh=bh*.225
          box(mix(wall,front,.62),px-aw*.67,wy-aw*.11,aw*1.34,wh+aw*.19)
          box(rand()<(day?.10:.38)?lit:mix(slate,wall,.17),px-aw*.44,wy,aw*.88,wh)
          if(ww>25)box(wall,px-aw*.06,wy,aw*.12,wh)
        }
      }
      box(front,left-ww*.034,by-.44,ww*1.063,Math.max(.65,ww*.036))
      box(mix(wall,dark,.20),left,by+bh*.50,ww,Math.max(.55,ww*.026))
      if(ww>36){
        const bal=by+bh*.47
        box(dark,left+ww*.04,bal,ww*.90,ww*.016)
        stroke(dark,ww*.011,()=>{for(let j=1;j<13;j++){
          const post=left+ww*(.04+.069*j);c.moveTo(post,bal);c.lineTo(post,bal-bh*.10)
        }})
        box(dark,left+ww*.04,bal-bh*.10,ww*.90,ww*.012)
      }
      a+=bw
    }
    box(bank,0,ground,w,quay-ground)
    lines(front,Math.max(.7,unit*.003),0,ground+.14,w,ground+.14)
    lines(mix(bank,near,.39),.75,0,quay-.65,w,quay-.65)
    for(let j=0;j<w/step;j++){
      const xx=(j+.48)*step
      lines(mix(bank,dark,.45),.55,xx,ground+2,xx,quay-1)
      if(j%2===0){
        const pole=unit*.025;lines(dark,Math.max(.65,unit*.002),xx,ground,xx,ground-pole)
        disc(xx,ground-pole,Math.max(.85,unit*.0037),lit)
        if(!day)box(lit+'55',xx-pole*.25,quay+1,pole*.50,.9)
      }
    }

    // Pollarded plane trees break up the regular windows without obscuring the tower.
    const leaf=tone('#747561','#494159'), crown=mix(leaf,bank,.46)
    for(const p of [.028,.081,.175,.449,.498,.63,.685,.925]){
      const xx=w*p, h=unit*(.047+.016*Math.sin(p*27))
      if(Math.abs(xx-X)<T*.28)continue
      lines(iron,h*.076,xx,ground,xx,ground-h*.7)
      lines(iron,h*.045,xx-h*.21,ground-h*.70,xx,ground-h*.36,xx+h*.23,ground-h*.73)
      disc(xx,ground-h*.72,h*.36,leaf)
      disc(xx-h*.21,ground-h*.67,h*.23,crown)
      disc(xx-h*.044,ground-h*.87,h*.24,crown)
      if(winter)lines(frost,h*.075,xx-h*.27,ground-h*.93,xx-h*.09,ground-h*1.08,xx+h*.12,ground-h*1.01)
    }

    // Eiffel Tower: two tapered legs, lower arcade, decks, and open cross-bracing.
    c.save();c.translate(X,ground);c.scale(T,T)
    const rows=[[0,.246,.162],[-.115,.181,.116],[-.228,.129,.078],[-.338,.093,.054],[-.432,.070,.036],[-.523,.054,.026],[-.620,.044,.020],[-.707,.034,.015],[-.784,.026,.011],[-.851,.018,.007],[-.894,.014,.005]]
    for(let s of [-1,1]){
      for(let j=0;j<rows.length-1;j++){
        const [yb,ob,ib]=rows[j],[yt,ot,it]=rows[j+1]
        const L=j<3?ib:0, U=j<3?it:0
        if(j>=3&&s===-1){
          lines(iron,.0059,-ob,yb,ot,yt)
          lines(iron,.0059,ob,yb,-ot,yt)
        }
        if(j<3){
          lines(iron,.007,s*ob,yb,s*U,yt)
          lines(iron,.006,s*L,yb,s*ot,yt)
        }
        if(j<3||s===1)lines(iron,.005,j<3?s*L:-ob,yb,s*ob,yb)
      }
      stroke(iron,.018,()=>{c.moveTo(s*.246,0);c.bezierCurveTo(s*.129,-.184,s*.074,-.285,s*.053,-.516);c.bezierCurveTo(s*.037,-.670,s*.027,-.802,s*.014,-.895)})
      stroke(day?rail:lit,.0046,()=>{c.moveTo(s*.246,-.005);c.bezierCurveTo(s*.131,-.188,s*.077,-.286,s*.055,-.514);c.bezierCurveTo(s*.039,-.671,s*.029,-.803,s*.015,-.891)})
      stroke(iron,.012,()=>{c.moveTo(s*.161,0);c.quadraticCurveTo(s*.082,-.161,s*.054,-.332)})
      box(iron,s*.205-.056,-.025,.112,.026)
      box(bank,s*.205-.062,-.003,.124,.016)
    }
    stroke(iron,.015,()=>{c.moveTo(-.174,-.028);c.bezierCurveTo(-.117,-.261,.117,-.261,.174,-.028)})
    stroke(rail,.0048,()=>{c.moveTo(-.167,-.043);c.bezierCurveTo(-.106,-.246,.106,-.246,.167,-.043)})
    lines(iron,.005,-.082,-.333,0,-.236,.082,-.333)
    lines(iron,.005,-.093,-.234,0,-.333,.093,-.234)
    // Lattice over the arch and cast-iron balcony rims.
    stroke(iron,.005,()=>{for(let j=-4;j<=4;j++){
      const xx=j*.027;c.moveTo(xx,-.219);c.lineTo(xx,-.202+xx*xx*3.8)
    }})
    for(const [yy,ww] of [[-.235,.277],[-.431,.154],[-.892,.041]]){
      box(iron,-ww*.5,yy,ww,.020)
      if(ww>.1){
        lines(iron,.004,-ww*.48,yy-.014,ww*.48,yy-.014)
        for(let j=-3;j<=3;j++)box(iron,j*ww*.15-.002,yy-.015,.004,.016)
      }
      box(winter?frost:rail,-ww*.52,yy-.001,ww*1.04,.004)
      if(!day)for(let i=1;i<8;i++)box(lit,-ww*.5+ww*i/8-.002,yy+.007,.004,.005)
    }
    shape(iron,-.015,-.89,-.013,-.934,0,-.950,.013,-.934,.015,-.89)
    lines(iron,.005,0,-.932,0,-1)
    disc(0,-.966,.006,lit)
    c.restore()
    if(live){
      const Y=ground-T*.966, reach=T*.86, target=Math.max(9,T*.035)
      liveRect(X-reach-target,Y-reach-target,X+reach+target,ground+target,{
        init:()=>({sparkle:false}),
        interval:s=>s.sparkle?100:150,
        hit(x,y){
          const height=(ground-y)/T
          return y>=Y-target&&y<=ground+target*.5&&Math.abs(x-X)<=Math.max(target,T*.26*(1-height)**2)
        },
        click(x,y,s){s.sparkle=!s.sparkle},
        paint(c,s,t){
          const {shape}=ink(c)
          const angle=1.36*Math.sin(t*Math.PI*2/12400), dx=Math.sin(angle), dy=-Math.cos(angle)
          const endX=X+reach*dx, endY=Y+reach*dy, wide=T*.063
          const beam=c.createLinearGradient(X,Y,endX,endY)
          beam.addColorStop(0,lit+(day?'96':'d0'))
          beam.addColorStop(.23,lit+(day?'4c':'81'))
          beam.addColorStop(1,lit+'00')
          shape(beam,X,Y,endX-wide*dy,endY+wide*dx,endX+wide*dy,endY-wide*dx)
          if(!s.sparkle)return
          for(let i=0;i<24;i++){
            const level=.055+(i%12)*.076, side=i<12?-1:1, phase=(t/2400+i*.38197)%1
            const shine=Math.max(0,1-Math.abs(phase-.5)*3.6)
            if(shine===0)continue
            const px=X+side*T*(.019+.217*(1-level)**2), py=ground-T*level
            const r=Math.max(1.2,T*(.007+.015*shine)), n=r*.27
            const color=lit+Math.round(85+170*shine).toString(16).padStart(2,'0')
            shape(color,px,py-r,px+n,py-n,px+r*.7,py,px+n,py+n,px,py+r,px-n,py+n,px-r*.7,py,px-n,py-n)
          }
        }
      })
    }

    // Five cut-out bridge arches allow water and broken light to show through.
    const bx=w*.532, span=w*.48, bridgeY=H*.644, deck=Math.min(unit*.079,span*.17)
    const arches=5, gap=span/arches, end=Math.max(quay+unit*.014,bridgeY+deck*.83), rise=deck*.59
    const camber=q=>bridgeY-deck*.10*(1-Math.abs(q*2-1))
    // Inverted arch shadows, with slivers of light passing through each opening.
    for(let j=0;j<arches;j++){
      const a=bx+gap*j
      silhouette(iron+'40',()=>{
        c.moveTo(a-gap*.1,end);c.lineTo(a+gap*.1,end)
        c.bezierCurveTo(a+gap*.12,end+rise*.91,a+gap*.88,end+rise*.91,a+gap*.9,end)
        c.lineTo(a+gap*.9,end+rise*.83);c.lineTo(a+gap*.38,end+rise*.8)
        c.lineTo(a+gap*.22,end+rise*.88);c.lineTo(a-gap*.1,end+rise*.83)
      })
      box(haze+'54',a+gap*.13,end+rise*.74,gap*.42,unit*.0018)
      flecks(a,end,gap*.6,rise*1.64,day?haze+'78':lit+'96',6)
    }
    silhouette(stone,()=>{
      c.moveTo(bx,camber(0));c.lineTo(bx+span*.5,camber(.5));c.lineTo(bx+span,camber(1));c.lineTo(bx+span,end)
      for(let j=arches-1;j>=0;j--){
        const a=bx+gap*(j+.5), v=gap*.386
        c.lineTo(a+v,end);c.lineTo(a+v,end-rise*.25)
        c.bezierCurveTo(a+v,end-rise*1.16,a-v,end-rise*1.16,a-v,end-rise*.25)
        c.lineTo(a-v,end)
      }
      c.lineTo(bx,end)
    })
    for(let j=0;j<arches;j++){
      const a=bx+gap*(j+.5), v=gap*.408
      stroke(mix(front,stone,.30),Math.max(.8,deck*.067),()=>{c.moveTo(a-v,end-.5);c.lineTo(a-v,end-rise*.25);c.bezierCurveTo(a-v,end-rise*1.24,a+v,end-rise*1.24,a+v,end-rise*.25);c.lineTo(a+v,end-.5)})
      for(const q of [.22,.78]){
        const fx=a+gap*(q-.5), fy=bridgeY+deck*.13
        lines(mix(front,stone,.50),.65,fx-gap*.07,fy,fx+gap*.09,fy)
      }
      const pier=a-gap*.5
      shape(bank,pier-gap*.089,end,pier-gap*.077,end-rise*.63,pier+gap*.035,end-rise*.69,pier+gap*.079,end)
      box(front,pier-gap*.082,end-rise*.66,gap*.139,deck*.066)
      shape(front,a-gap*.044,end-rise*1.08,a+gap*.044,end-rise*1.08,a+gap*.026,end-rise*.89,a-gap*.026,end-rise*.89)
      box(mix(bank,near,.25),pier-gap*.108,end-.7,gap*.216,deck*.065)
    }
    lines(dark,Math.max(.8,deck*.09),bx,camber(0),bx+span*.5,camber(.5),bx+span,camber(1))
    const parapet=deck*.19
    lines(winter?frost:front,Math.max(.8,deck*.058),bx,camber(0)-parapet,bx+span*.5,camber(.5)-parapet,bx+span,camber(1)-parapet)
    for(let j=0;j<29;j++){
      const q=j/28, xx=bx+q*span, yy=camber(q)
      lines(dark,Math.max(.6,deck*.039),xx,yy,xx,yy-parapet)
      if(j%7===0){
        lines(iron,Math.max(.75,deck*.05),xx,yy,xx,yy-deck*.64)
        disc(xx,yy-deck*.64,Math.max(.95,deck*.087),lit)
        if(o.busy&&j===14)taskLight(c,xx,yy-deck*.64,Math.max(2.6,deck*.117))
      }
    }
    // A low river launch and its wake, then a much nearer embankment railing.
    const boat=Math.min(unit*.16,w*.187), hull=tone('#733e50','#402c4a')
    c.save();c.translate(w*.546,H*.792);c.scale(boat,boat)
    shape(paper+'85',-.2,0,-1.18,.072,-.28,.038,.69,.012)
    shape(hull+'77',-.42,.012,.44,.012,.22,.069,-.22,.04)
    box(front,-.36,-.156,.656,.108);box(iron,-.4,-.171,.76,.022)
    for(let j=0;j<7;j++)box(day?slate:lit,-.335+j*.091,-.143,.068,.064)
    box(iron,.23,-.217,.065,.05);lines(iron,.012,-.37,-.085,-.37,-.273)
    shape('#dc7860',-.37,-.265,-.52,-.223,-.37,-.19)
    shape(hull,-.49,-.084,.51,-.104,.387,0,-.41,0)
    lines(frost,.013,-.46,-.061,.48,-.078);c.restore()
    silhouette(mix(near,bank,.20),()=>{c.moveTo(0,H*.850);c.quadraticCurveTo(w*.08,H*.845,w*.24,H*.926);c.lineTo(w*.31,H);c.lineTo(0,H)})
    stroke(mix(haze,bank,.70),Math.max(.7,unit*.004),()=>{c.moveTo(0,H*.850);c.quadraticCurveTo(w*.08,H*.845,w*.24,H*.926)})
    const fence=mix(iron,near,.58), post=unit*.041
    for(let j=0;j<=5;j++){
      const u=j/5, a=w*.24*u, b=H*(.85+.076*u*u)
      box(fence,a-post*.05,b-post,post*.1,post*1.08)
      if(j)lines(fence,post*.076,a-w*.048,H*(.85+.076*(u-.2)**2)-post*.87,a,b-post*.87)
    }
    c.save();c.translate(w*.048,H*.858);c.scale(unit*.15,unit*.15)
    box(fence,-.021,-.80,.042,.8);box(fence,-.049,-.23,.098,.236)
    shape(fence,-.07,-.77,-.11,-.99,0,-1.09,.11,-.99,.07,-.77)
    shape(lit,-.081,-.981,.081,-.981,.049,-.811,-.049,-.811)
    lines(fence,.014,.016,-.99,.016,-.8);disc(0,-1.09,.024,fence)
    if(winter)lines(frost,.02,-.11,-.99,0,-1.09,.11,-.99)
    c.restore()
  }

  function fuji(){
    const F=Math.min(H*.357,w*.414), fx=w*.392
    const rock=tone('#68758c','#535776'), shade=tone('#556881','#3a4468')
    const ice=tone('#fff3e4','#d8cee0'), iceSide=tone('#dedbe0','#a3a9c8')
    const green=tone('#415e60','#304558'), coast=tone('#697b7d','#535f73')
    surface(wet)
    c.save();c.translate(fx,wet);c.scale(F,F)
    // Profile, ash-blue facet and torn spring snow following the lava gullies.
    silhouette(grad(-1,0,[[0,rock],[.70,mix(rock,haze,.28)],[1,mix(rock,haze,.63)]]),()=>{
      c.moveTo(-2.78,0);c.bezierCurveTo(-1.38,-.126,-.841,-.402,-.385,-.811)
      c.lineTo(-.268,-.934);c.lineTo(-.177,-.974);c.lineTo(-.104,-.968);c.lineTo(-.044,-.996);c.lineTo(.059,-.981);c.lineTo(.120,-.989);c.lineTo(.185,-.954)
      c.bezierCurveTo(.45,-.630,.68,-.339,1.60,-.138);c.quadraticCurveTo(2.02,-.050,2.71,0)
    })
    silhouette(grad(-.956,0,[[0,shade],[1,mix(rock,haze,.53)]]),()=>{
      c.moveTo(.054,-.98);c.lineTo(.120,-.989);c.lineTo(.185,-.954);c.bezierCurveTo(.45,-.630,.68,-.339,1.60,-.138);c.quadraticCurveTo(2.18,-.018,2.71,0)
      c.lineTo(.91,-.044);c.bezierCurveTo(.503,-.211,.382,-.385,.265,-.574);c.quadraticCurveTo(.178,-.731,.054,-.98)
    })
    // Broken gullies fan out towards the lake. Broad facets first, hairline ice last.
    shape(shade+'78',-.19,-.8,-.34,-.46,-.69,-.24,-.41,-.47,-.47,-.45)
    shape(shade+'91',-.035,-.78,-.046,-.54,-.235,-.22,-.139,-.47,-.157,-.43)
    shape(shade+'58',.102,-.76,.248,-.443,.29,-.421,.489,-.176,.245,-.369)
    shape(rock+'af',.328,-.747,.568,-.47,.499,-.498,.9,-.262,.641,-.375)
    function snowcap(c){
      const {shape,silhouette}=ink(c)
      shape(iceSide+'48',-.313,-.77,-.547,-.478,-.47,-.532,-.825,-.303,-.645,-.452)
      shape(iceSide+'52',.008,-.759,.068,-.55,.058,-.614,.202,-.35,.074,-.528)
      silhouette(ice,()=>{
        c.moveTo(-.541,-.676);c.quadraticCurveTo(-.430,-.773,-.385,-.811)
        c.lineTo(-.268,-.934);c.lineTo(-.177,-.974);c.lineTo(-.104,-.968);c.lineTo(-.044,-.996);c.lineTo(.059,-.981);c.lineTo(.120,-.989);c.lineTo(.185,-.954)
        c.quadraticCurveTo(.305,-.803,.420,-.678);c.lineTo(.481,-.606);c.lineTo(.363,-.669);c.lineTo(.382,-.595);c.lineTo(.300,-.654);c.lineTo(.269,-.707);c.lineTo(.250,-.673);c.lineTo(.169,-.742);c.lineTo(.174,-.693)
        c.lineTo(.113,-.704);c.lineTo(.061,-.772);c.lineTo(.031,-.734);c.lineTo(-.012,-.781);c.lineTo(-.101,-.713);c.lineTo(-.098,-.770);c.lineTo(-.207,-.709);c.lineTo(-.260,-.740);c.lineTo(-.315,-.691);c.lineTo(-.382,-.671);c.lineTo(-.347,-.745);c.lineTo(-.436,-.695);c.lineTo(-.514,-.623)
      })
      shape(iceSide,.022,-.981,.120,-.989,.185,-.954,.310,-.803,.420,-.678,.481,-.606,.363,-.669,.382,-.595,.300,-.654,.269,-.707,.250,-.673,.169,-.742,.174,-.693,.113,-.704,.061,-.772,.031,-.734,.038,-.816,-.011,-.871)
      const cuts=[[-.347,-.776,-.528,-.582,-.450,-.629],[-.184,-.781,-.386,-.554,-.267,-.641],[-.071,-.765,-.183,-.564,-.153,-.665],[.015,-.774,.105,-.573,.059,-.622],[.114,-.748,.230,-.535,.154,-.616],[.253,-.726,.463,-.508,.356,-.575],[.367,-.679,.534,-.534,.477,-.558]]
      for(let i=0;i<cuts.length;i++)shape(i<3?ice:iceSide,...cuts[i])
      shape(iceSide,-.07,-.975,-.198,-.845,-.138,-.881,-.272,-.732,-.19,-.864)
      shape(iceSide,-.012,-.903,-.046,-.817,-.125,-.754)
      shape(ice,.118,-.964,.173,-.839,.157,-.861,.246,-.767,.166,-.914)
      shape(iceSide,-.234,-.927,-.17,-.965,-.104,-.958,-.042,-.98,-.11,-.935,-.169,-.944)
      if(winter)shape(ice,-.411,-.672,-.644,-.462,-.51,-.546,-.542,-.49,-.332,-.71)
    }
    if(!live)snowcap(c)
    c.restore()
    if(live){
      const point=(x,y)=>[(x-fx)/F,(y-wet)/F], recover=4600
      liveRect(fx-.825*F,wet-.996*F,fx+.534*F,wet-.303*F,{
        init:()=>({last:null,marks:[]}),
        interval:s=>s.marks.length?120:0,
        hit(x,y){
          const [a,b]=point(x,y), depth=b+1
          return b>=-1.025&&b<=-.49&&a>=-.24-1.15*depth&&a<=.19+.94*depth
        },
        down(x,y,s,t){
          const at=point(x,y)
          s.last=at;s.marks.push([at,at,t])
        },
        move(x,y,s,t){
          if(!s.last)return
          const a=s.last,b=point(x,y)
          if(Math.hypot(b[0]-a[0],b[1]-a[1])<.025)return
          s.last=b
          // Captured drags can leave the snow; retain only segments near its footprint.
          if(Math.max(a[0],b[0])<-.93||Math.min(a[0],b[0])>.64||Math.max(a[1],b[1])<-1.10||Math.min(a[1],b[1])>-.20)return
          s.marks.push([a,b,t])
        },
        up(x,y,s){s.last=null},
        paint(c,s,t){
          s.marks=s.marks.filter(([, ,at])=>t-at<recover).slice(-120)
          c.save();c.translate(fx,wet);c.scale(F,F)
          snowcap(c)
          if(s.marks.length){
            // Erase only the live snow layer; the painted mountain below supplies the rock.
            const {lines,dot}=ink(c), radius=.104
            c.globalCompositeOperation='destination-out';c.lineCap='round'
            for(const [a,b,at] of s.marks){
              c.globalAlpha=minmax((recover-(t-at))/3800)
              if(a===b)dot(...a,radius,'#000')
              else lines('#000',radius*2,...a,...b)
            }
          }
          c.restore()
        }
      })
    }
    // Compressed mountain and snowcap, cut across by long bands of still water.
    c.save();c.translate(fx,wet);c.scale(F,F*.52)
    silhouette(shade+'59',()=>{c.moveTo(-1.98,0);c.quadraticCurveTo(-.96,.15,-.202,.91);c.lineTo(.16,.94);c.bezierCurveTo(.5,.63,.77,.26,1.94,0)})
    shape(ice+'57',-.465,.648,-.363,.681,-.307,.605,-.224,.724,-.112,.674,-.057,.752,.037,.689,.143,.736,.274,.584,.29,.689,.428,.626,.15,.935,-.197,.92)
    shape(iceSide+'43',-.176,.913,.138,.931,.224,.839,-.26,.854)
    for(let j=0;j<9;j++){
      const yy=.135+j*.099, r=1-yy*.71, a=(j%3-1)*.19
      box(j%2?far+'8c':haze+'42',a-r,yy,r*(j%3===0?1.02:1.41),.012+j*.001)
      box(j%2?haze+'38':far+'a0',a+r*.51,yy+.021,r*.64,.011)
    }
    c.restore()
    // Haze lies in the foothills, not over the summit; the near shore cuts across it.
    for(let j=0;j<8;j++){
      const airy=(.033+rand()*.041)*w, a=rand()*w, b=H*(.615+rand()*.052)
      silhouette(paper+(j%2?'24':'32'),()=>{c.moveTo(a-airy,b);c.quadraticCurveTo(a,b-unit*.015,a+airy*1.66,b);c.quadraticCurveTo(a,b+unit*.008,a-airy,b)})
    }
    silhouette(mix(coast,haze,.43),()=>{
      c.moveTo(0,wet-H*.071);c.bezierCurveTo(w*.078,wet-H*.069,w*.125,wet-H*.008,w*.309,wet-H*.006)
      c.bezierCurveTo(w*.47,wet-H*.004,w*.655,wet-H*.037,w*.755,wet-H*.047);c.quadraticCurveTo(w*.87,wet-H*.073,w,wet-H*.071);c.lineTo(w,wet+.9);c.lineTo(0,wet+.9)
    })
    silhouette(coast,()=>{c.moveTo(0,wet-H*.025);c.bezierCurveTo(w*.13,wet-H*.028,w*.18,wet,w*.312,wet+H*.003);c.quadraticCurveTo(w*.12,wet+H*.013,0,wet+H*.019)})
    flecks(fx,wet,F*1.28,F*.51,ice+'63',18)
    ripples(wet,[[x,R*2.1*o.band,o.glint(0x49)],[fx,F*.82,ice+'41'],[w*.78,F*.29,'#ffc9954e']])

    const A=Math.min(H*.269,w*.293), px=w*.791, py=wet+.008*H
    const lacquer=tone('#bd5646','#913f48'), lacquerEdge=tone('#ec946c','#d27965')
    const tile=tone('#515264','#333b55'), tileLight=tone('#8b858e','#686d8c'), recess=tone('#623d4a','#472b43')
    c.save();c.translate(px,wet+H*.035);c.scale(A,A*.58)
    shape(lacquer+'70',-.19,0,.19,0,.06,.75,-.08,.735)
    for(let j=0;j<5;j++){
      const yy=.09+j*.14,e=.308-j*.044
      shape(tile+'85',-e,yy+.04,-.011,yy,e,yy+.043,.53*e,yy+.074,-.61*e,yy+.064)
      box(day?lacquerEdge+'80':lit+'99',-.42*e,yy-.028,.69*e,.015)
    }
    c.restore()
    flecks(px,wet+.038*H,A*.65,A*.47,haze+'65',11)
    silhouette(green,()=>{
      c.moveTo(w,wet-H*.047);c.bezierCurveTo(w*.912,wet-H*.055,w*.819,wet-H*.020,px-A*.30,py-A*.010)
      c.quadraticCurveTo(w*.655,wet+H*.020,w*.650,wet+H*.027);c.bezierCurveTo(w*.736,wet+H*.031,w*.87,wet+H*.044,w,wet+H*.056)
    })
    stroke(mix(coast,haze,.50),Math.max(.65,unit*.003),()=>{c.moveTo(w*.653,wet+H*.027);c.bezierCurveTo(w*.748,wet+H*.031,w*.87,wet+H*.044,w,wet+H*.056)})
    for(let j=0;j<15;j++){
      const xx=px+(rand()-.44)*Math.min(w*.26,A*2.24), h=A*(.07+rand()*.15), yy=py+A*(.015+rand()*.033)
      if(Math.abs(xx-px)<A*.24)continue
      shape(mix(green,near,.36),xx-h*.33,yy,xx-h*.16,yy-h*.34,xx-h*.23,yy-h*.33,xx,yy-h,xx+h*.25,yy-h*.32,xx+h*.13,yy-h*.36,xx+h*.33,yy)
    }
    // Layered, wind-pruned pines anchor the temple on its rocky spit.
    const pine=mix(green,near,.64), needles=mix(green,coast,.6)
    for(const [pos,size] of [[.954,.38],[.901,.23],[.988,.49],[.706,.19]]){
      const a=w*pos,b=wet+H*(pos<.8?.015:.022), h=A*size
      if(Math.abs(a-px)<A*.33)continue
      c.save();c.translate(a,b);c.scale(h,h)
      lines(pine,.068,0,0,.08,-.31,-.04,-.61,.04,-.83)
      for(const [u,v,r] of [[-.22,-.44,.33],[.24,-.55,.34],[-.16,-.71,.29],[.07,-.88,.26]]){
        lines(pine,.036,0,v+.15,u,v)
        silhouette(pine,()=>{c.moveTo(u-r,v);c.quadraticCurveTo(u-r*.3,v-r*.75,u+r,v);c.quadraticCurveTo(u,v+r*.32,u-r,v)})
        shape(winter?frost:needles,u-r,v,u-r*.28,v-r*.37,u+r*.59,v-r*.19,u,v-r*.16)
      }
      c.restore()
    }
    c.save();c.translate(px,py);c.scale(A,A)
    box(tone('#9a867e','#6e657a'),-.294,-.022,.588,.058)
    box(tone('#c0a493','#978293'),-.322,.019,.644,.019)
    for(let j=0;j<5;j++){
      const yy=-.155-j*.144, e=.313-j*.043, a=e*.656
      box(recess,-a,yy-.069,a*2,j?.147:.193)
      box(lacquer,-a,yy+.036,a*2,j?.053:.084)
      box(mix(recess,lacquer,.65),a*.46,yy+.036,a*.54,j?.053:.084)
      for(let i=0;i<5;i++){
        const edge=-a+(a*2)*i/4
        box(i%2?lacquerEdge:lacquer,edge-.008,yy+.030,.016,j?.063:.089)
        if(i<4)box(day?mix(lit,recess,.42):lit,edge+a*.154,yy+.057,a*.15,.025)
      }
      if(o.busy&&!j)taskLight(c,-a*.27,yy+.069,.032)
      const balcony=j?.098:.122
      box(recess,-a*1.16,yy+balcony,a*2.32,.012)
      box(lacquerEdge,-a*1.18,yy+balcony-.015,a*2.36,.007)
      if(A>74)stroke(lacquerEdge,.006,()=>{
        for(let k=-4;k<=4;k++){c.moveTo(a*k*.28,yy+balcony-.017);c.lineTo(a*k*.28,yy+balcony+.003)}
      })
      silhouette(recess,()=>{c.moveTo(-e,yy-.019);c.quadraticCurveTo(-e*.75,yy+.018,0,yy+.013);c.quadraticCurveTo(e*.75,yy+.018,e,yy-.019);c.quadraticCurveTo(e*.9,yy+.048,0,yy+.053);c.quadraticCurveTo(-e*.9,yy+.048,-e,yy-.019)})
      silhouette(tile,()=>{c.moveTo(-e,yy-.028);c.quadraticCurveTo(-e*.79,yy+.011,-a*.87,yy-.080);c.quadraticCurveTo(0,yy-.094,a*.87,yy-.080);c.quadraticCurveTo(e*.79,yy+.011,e,yy-.028);c.quadraticCurveTo(e*.94,yy+.024,0,yy+.025);c.quadraticCurveTo(-e*.94,yy+.024,-e,yy-.028)})
      stroke(winter?frost:tileLight,.007,()=>{c.moveTo(-e,yy-.028);c.quadraticCurveTo(-e*.79,yy+.011,-a*.87,yy-.080);c.quadraticCurveTo(0,yy-.094,a*.87,yy-.080);c.quadraticCurveTo(e*.79,yy+.011,e,yy-.028)})
      shape(mix(tile,tileLight,.49),-a*.85,yy-.08,-a*.31,yy-.084,-a*.65,yy+.012,-e*.7,yy)
      stroke(tileLight,.0036,()=>{for(let k=-3;k<=3;k++){
        c.moveTo(k*e*.16,yy-.069);c.lineTo(k*e*.22,yy+.012)
      }})
      for(const sign of [-1,1]){
        lines(recess,.007,sign*e*.886,yy+.012,sign*e*.886,yy+.052)
        disc(sign*e*.886,yy+.055,.009,day?lacquerEdge:lit)
      }
      lines(lacquerEdge,.006,-e*.91,yy+.033,0,yy+.051,e*.91,yy+.033)
    }
    box(recess,-.036,-.097,.072,.076)
    box(lacquerEdge,-.043,-.104,.086,.009)
    box(lacquerEdge,-.003,-.094,.006,.073)
    for(const side of [-1,1])box(lit,side*.018-.008,-.087,.016,.025)
    for(let j=0;j<3;j++)box(tileLight,-.056-j*.013,-.016+j*.019,.112+j*.026,.01)
    shape(tile,-.076,-.816,-.023,-.855,0,-.885,.025,-.854,.076,-.816)
    box(lacquerEdge,-.032,-.863,.064,.012)
    lines(lacquerEdge,.009,0,-.860,0,-1)
    for(let j=0;j<4;j++){
      const a=.022-j*.004;lines(lit,.005,-a,-.875-j*.026,a,-.875-j*.026)
    }
    disc(0,-.986,.008,lit)
    c.restore()

    // Side-lit cherry blossoms and twisting foreground cut-paper branches.
    const B=Math.min(w*.273,H*.365), by=H*.469
    const bark=tone('#61445b','#48344f'), rose=tone('#e296a0','#a35f86'), blush=tone('#ffd4c5','#d9a0b1')
    c.save();c.translate(0,by);c.scale(B,B)
    silhouette(bark,()=>{
      c.moveTo(-.125,.172);c.bezierCurveTo(.163,.096,.175,-.111,.436,-.206);c.bezierCurveTo(.607,-.232,.775,-.391,1.064,-.383)
      c.bezierCurveTo(.775,-.355,.649,-.166,.468,-.159);c.bezierCurveTo(.270,-.099,.184,.142,-.125,.283)
    })
    silhouette(bark,()=>{c.moveTo(-.057,.195);c.bezierCurveTo(.175,.174,.337,.275,.614,.136);c.bezierCurveTo(.477,.285,.276,.262,.152,.260);c.lineTo(-.079,.307)})
    stroke(bark,.022,()=>{c.moveTo(.326,-.122);c.quadraticCurveTo(.338,-.256,.257,-.374)})
    stroke(bark,.018,()=>{c.moveTo(.671,-.259);c.quadraticCurveTo(.859,-.182,.925,-.237)})
    if(!flowering){c.restore();return}
    c.globalAlpha*=bloom
    const blooms=[[.088,.087,.15],[.242,-.075,.13],[.266,-.337,.11],[.438,-.189,.15],[.596,-.243,.15],[.772,-.332,.14],[.930,-.380,.113],[.887,-.228,.105],[.299,.233,.108],[.515,.191,.14]]
    for(const [xx,yy,r] of blooms){
      stroke(bark,.009,()=>{c.moveTo(xx-r*.48,yy+.036);c.lineTo(xx,yy);c.lineTo(xx+r*.78,yy-r*.31);c.moveTo(xx,yy);c.lineTo(xx+r*.32,yy+r*.42)})
      for(let j=0;j<10;j++){
        const theta=rand()*Math.PI*2, f=rand()**.68*r, a=xx+Math.cos(theta)*f, b=yy+Math.sin(theta)*f*.65
        const petal=(.012+rand()*.026)
        disc(a+.012,b+.012,petal*1.15,rose)
        disc(a,b,petal,mix(rose,blush,.32+rand()*.67))
        if(j%3===0)disc(a-.004,b+.003,petal*.24,winter?frost:lit)
      }
      // One open, five-lobed blossom set among the round buds of each spray.
      const a=xx+r*.37,b=yy-r*.25
      silhouette(winter?frost:blush,()=>{for(let k=0;k<5;k++){
        const angle=k*Math.PI*.4, dx=Math.cos(angle), dy=Math.sin(angle)
        c.moveTo(a,b);c.bezierCurveTo(a+dx*.055-dy*.037,b+dy*.055+dx*.037,a+dx*.055+dy*.037,b+dy*.055-dx*.037,a,b)
      }})
      disc(a,b,.012,rose);disc(a,b,.005,lit)
    }
    for(let j=0;j<13;j++){
      const a=.26+rand()*.95,b=-.104+rand()*.75
      shape(blush+'a7',a,b,a+.016,b-.007,a+.032,b,a+.016,b+.010)
    }
    c.restore()
  }

  function mill(){
    const grass=tone('#778778','#4f636e'), green=tone('#536d62','#374e59')
    const dike=tone('#a4a18b','#687482'), dikeDark=tone('#686f69','#4b5669')
    const foliage=tone('#5b7364','#45566a'), horizon=wet-.005*H
    const F=Math.min(H*.251,w*.27), fx=w*.419, fy=wet+.010*H
    const banks=(t)=>{
      const bend=Math.sin(t*2.45)
      return [w*(.67+.18*bend-.27*t*t),w*(.69+.18*bend+.25*t*t)]
    }
    const rowEnd=H-horizon, at=(t)=>horizon+rowEnd*t
    surface(horizon)
    // Far meadows and hedgerows. The field edges bend towards a common sluice.
    silhouette(mix(grass,haze,.37),()=>{c.moveTo(0,horizon-H*.019);c.bezierCurveTo(w*.25,horizon-H*.040,w*.52,horizon-H*.007,w*.71,horizon-H*.014);c.quadraticCurveTo(w*.86,horizon-H*.029,w,horizon-H*.017);c.lineTo(w,horizon+.9);c.lineTo(0,horizon+.9)})
    const shrubs=Math.min(55,Math.ceil(w/(unit*.064)))
    for(let i=0;i<shrubs;i++){
      const a=w*(i+.2+rand()*.7)/shrubs, r=unit*(.004+rand()*.013), b=horizon-H*(.012+rand()*.007)
      disc(a,b,r,mix(foliage,haze,.27+rand()*.22))
      box(mix(foliage,grass,.45),a-r,b,r*2,r*.75)
      lines(mix(green,foliage,.5),Math.max(.5,r*.29),a,b+r*.46,a,horizon)
    }
    function bankEdge(s,a,b){
      const inc=(b-a)/12
      for(let j=1;j<=12;j++){const t=a+inc*j;c.lineTo(banks(t)[s],at(t))}
    }
    ripples(horizon,[[x,R*1.7*o.band,o.glint(0x42)],[w*.79,unit*.25,haze+'47']])
    // Reed shadows cling to the inside bends of the canal.
    for(let side=0;side<2;side++){
      const sign=side?-1:1
      silhouette(near+'50',()=>{
        c.moveTo(banks(0)[side],horizon);bankEdge(side,0,1)
        for(let j=12;j>=0;j--){
          const t=j/12;c.lineTo(banks(t)[side]+sign*unit*t*(j%3?.049:.029),at(t))
        }
      })
    }
    for(let s=0;s<2;s++){
      const edge=s?w:0
      const bank=()=>{c.moveTo(edge,horizon);c.lineTo(banks(0)[s],horizon);bankEdge(s,0,1);c.lineTo(edge,H)}
      c.save();c.beginPath();bank();c.closePath();c.clip()
      box(grad(horizon,H,[[0,mix(grass,haze,.23)],[.30,grass],[1,green]]),0,horizon,w,H-horizon)
      // Cut strips are staggered in depth, with tracks exposing wet soil between colours.
      const paletteOf=season=>season==='summer'?[grass,green,tone('#95a951','#748857')]:
        season==='autumn'?[tone('#be894c','#90603f'),tone('#d5ad59','#a2784d'),dike]:
        season==='winter'?[mix(dike,frost,.46),mix(dikeDark,frost,.29),mix(grass,frost,.43)]:
        [tone('#b65364','#80475f'),tone('#e3a67b','#aa746d'),tone('#b779a0','#88658f'),tone('#d5807e','#9d5873'),tone('#77688b','#645b86'),tone('#bb637e','#985873')]
      const palettes=paletteOf(season)
      const start=transition&&paletteOf(transition.from),end=transition&&paletteOf(transition.to)
      const fieldColor=n=>transition?mix(start[n%start.length],end[n%end.length],transition.amount):palettes[n%palettes.length]
      const dirt=tone('#a28b7d','#615a70')
      const beds=[0,.042,.093,.163,.243,.35,.48,.635,.813,1.032]
      for(let i=0;i<beds.length-1;i++){
        const lo=beds[i], hi=beds[i+1], Dy=hi-lo
        const yy=at(lo), ny=at(hi), yaw=(s?-.012:.013)*H*(.4+lo)
        const col=fieldColor(i+(s?2:0)), edgeCol=mix(col,paper,.40)
        shape(dirt,0,yy,w,yy+yaw,w,ny+yaw,0,ny)
        const y1=yy+(ny-yy)*.11, y2=ny-(ny-yy)*.19
        shape(col,0,y1,w,y1+yaw,w,y2+yaw,0,y2)
        shape(mix(col,green,.36),0,y2-(ny-yy)*.15,w,y2+yaw-(ny-yy)*.15,w,y2+yaw,0,y2)
        lines(winter?mix(edgeCol,frost,.45):edgeCol,Math.max(.65,unit*.0028),0,y1,w,y1+yaw)
        const n=Math.min(49,Math.ceil(w/(unit*(.038+lo*.043))))
        if(lo>.14){
          // One stroke per bed; tufts lean away from the furrow rather than floating.
          stroke(green+'9a',Math.max(.58,unit*lo*.005),()=>{
            for(let k=0;k<24;k++){
              const frac=(k+.34*Math.sin(k*7+i))/24, a=frac*w, b=y2+yaw*frac
              const r=(y2-y1)*(.14+.08*(k%4))
              c.moveTo(a-r*.6,b-r);c.lineTo(a,b);c.lineTo(a+r*.48,b-r*.69)
            }
          })
        }
        c.save();c.globalAlpha*=bloom
        for(let j=0;j<n;j++){
          const frac=(j+rand())/n, a=frac*w, b=at(lo+Dy*(.25+rand()*.26))+yaw*frac
          const fwid=unit*(.002+rand()*.006)*(.6+lo*1.26)
          if(s===0?a>banks(lo)[0]+w*.023:a<banks(lo)[1]-w*.023)continue
          if(!flowering)continue
          const bud=j%3?edgeCol:mix(col,lit,.55)
          if(lo<.2||fwid<1.6)shape(bud,a-fwid,b,a+fwid*.65,b-fwid*.20,a+fwid,b+fwid*.43,a-fwid*.55,b+fwid*.52)
          else{
            const r=fwid*.78
            shape(bud,a-r,b-r*.74,a-r*.37,b-r*.32,a,b-r*.9,a+r*.45,b-r*.27,a+r,b-r*.6,a+r*.68,b+r*.52,a,b+r*.88,a-r*.7,b+r*.47)
          }
        }
        c.restore()
      }
      // Dirt wheel tracks pull the foreground back towards the dike.
      const center=s?.91:.31
      for(const offset of [-.038,.032]){
        const a=center+offset
        shape(mix(dirt,green,.23),w*(a-.008),horizon,w*(a+.004),horizon,w*(a+offset*3+.012),H,w*(a+offset*3-.025),H)
        lines(mix(dirt,paper,.32),Math.max(.60,unit*.0025),w*(a+.004),horizon,w*(a+offset*3+.012),H)
      }
      c.restore()
      stroke(dikeDark,Math.max(1,unit*.016),()=>{c.moveTo(banks(0)[s],horizon);bankEdge(s,0,1)})
      stroke(winter?frost:dike,Math.max(.65,unit*.005),()=>{c.moveTo(banks(0)[s],horizon);bankEdge(s,0,1)})
    }
    // A narrow timber crossing. Its reflected beam breaks at the waterline.
    const timber=tone('#685b60','#49435c'), timberLit=tone('#8b756a','#665671'), deep=tone('#4a4354','#38344c')
    const t=.325, [left,right]=banks(t), len=right-left, by=at(t), h=Math.min(unit*.032,len*.46)
    c.save();c.translate(left,by);c.scale(len,h)
    shape(deep+'5a',0,0,.36,.48,.67,.48,1,0,.73,.82,.23,.71)
    box(haze+'88',.11,.59,.62,.047)
    shape(deep,-.18,0,.19,-.58,.77,-.58,1.16,0,1,.035,.69,-.34,.31,-.34,.01,.09)
    for(let j=0;j<=6;j++){
      const xx=-.11+j*.204, yy=j===0||j===6?-.10:j===1||j===5?-.45:-.58
      box(timber,xx-.019,yy-.65,.038,.79)
    }
    c.restore()
    lines(winter?frost:dike,Math.max(.8,h*.103),left-.16*len,by-.64*h,left+.11*len,by-1.16*h,right-.11*len,by-1.16*h,right+.16*len,by-.64*h)
    // Two clipped willows and their broken reflections on the near bend.
    for(const [p,k] of [[.51,.075],[.664,.124]]){
      const a=banks(p)[0], b=at(p), size=unit*k, tree=mix(green,near,.49)
      c.save();c.translate(a,b);c.scale(size,size)
      shape(tree+'77',0,0,.11,.215,.36,.27,.28,.43,.1,.38,.01,.15)
      box(haze+'8a',.03,.31,.24,.014)
      shape(tree,-.19,0,-.10,-.3,-.18,-.54,-.07,-.49,-.033,-.71,.02,-.49,0,-.28,-.05,0)
      silhouette(tree,()=>{c.moveTo(-.44,-.34);c.bezierCurveTo(-.53,-1.22,.25,-1.19,.34,-.39);c.lineTo(.22,-.53);c.lineTo(.20,-.299);c.quadraticCurveTo(0,-.69,-.2,-.39);c.lineTo(-.31,-.55)})
      silhouette(green,()=>{c.moveTo(-.43,-.48);c.quadraticCurveTo(-.47,-1.05,-.06,-.98);c.quadraticCurveTo(-.2,-.87,-.24,-.55);c.lineTo(-.3,-.69)})
      for(let j=0;j<5;j++){
        const dx=-.41+j*.17
        lines(winter?frost:grass,.016,dx,-.52,dx+.04,-.73,dx+.09,-.8)
      }
      c.restore()
    }
    function farm(a,b,h){
      const brick=tone('#c38e77','#987789'), roof=tone('#705d72','#4e4865')
      shape(brick,a,b,a,b-h*.61,a+h*.46,b-h*.91,a+h*1.17,b-h*.56,a+h*1.17,b)
      shape(roof,a-h*.10,b-h*.52,a+h*.43,b-h*1.05,a+h*1.35,b-h*.63,a+h*.61,b-h*.56,a+h*.44,b-h*.82)
      shape(mix(roof,brick,.30),a+h*.43,b-h*1.05,a+h*.99,b-h*1.01,a+h*1.35,b-h*.63,a+h*.62,b-h*.58)
      if(winter)lines(frost,Math.max(.60,h*.045),a+h*.43,b-h*1.05,a+h*.99,b-h*1.01)
      box(roof,a+h*.77,b-h*1.12,h*.12,h*.24)
      shape(mix(roof,brick,.45),a+h*.61,b-h*.56,a+h*1.17,b-h*.60,a+h*1.17,b,a+h*.61,b)
      box(roof,a+h*.19,b-h*.42,h*.21,h*.42)
      box(lit,a+h*.25,b-h*.66,h*.113,h*.116)
      for(let j=0;j<2;j++)box(lit,a+h*(.68+.267*j),b-h*.39,h*.128,h*.18)
    }
    for(const p of [.108,.212,.875,.943]){
      const a=w*p,b=horizon+H*(.012+rand()*.008),h=Math.min(H*.056,w*.06)*(.52+rand()*.42)
      if(p===.108||p===.875)farm(a-h*.82,b-.12*h,h*.64)
      farm(a,b,h)
    }
    silhouette(green,()=>{c.moveTo(fx-F*.58,fy+F*.057);c.quadraticCurveTo(fx-F*.16,fy-F*.064,fx+F*.43,fy-F*.009);c.quadraticCurveTo(fx+F*.63,fy+F*.005,fx+F*.70,fy+F*.067);c.quadraticCurveTo(fx,fy+F*.085,fx-F*.58,fy+F*.057)})
    lines(winter?frost:dike,Math.max(.65,unit*.004),fx-F*.44,fy+F*.052,fx-F*.10,fy+F*.029,fx+F*.24,fy+F*.025,fx+F*.56,fy+F*.056)

    // Dutch smock mill: brick foot, weatherboard body, cap, gallery and four lattice sails.
    const brick=tone('#ae785f','#8a5f72'), trim=tone('#dfb899','#ba9a9e')
    c.save();c.translate(fx,fy);c.scale(F,F)
    // Tail pole and braces behind the cap; the gallery overhangs the masonry.
    lines(deep,.032,.11,-.815,.457,-.032)
    lines(timberLit,.014,.118,-.815,.466,-.032)
    lines(deep,.015,.117,-.666,.411,-.178,.201,-.306)
    box(deep,.383,-.074,.15,.057)
    shape(brick,-.276,0,-.224,-.304,.215,-.304,.256,0)
    shape(mix(brick,deep,.29),.042,0,.047,-.304,.215,-.304,.256,0)
    shape(deep+'70',-.224,-.264,.215,-.264,.221,-.208,-.233,-.23)
    for(let j=0;j<5;j++){
      const b=-.043-j*.049, a=.234+j*.002
      lines(mix(brick,trim,.48),.005,-a+j*.011,b,a-j*.008,b)
      for(let k=-1;k<2;k++){
        const px=k*.115+((j%2)*.051);lines(mix(brick,trim,.42),.004,px,b,px,b-.037)
      }
    }
    silhouette(deep,()=>{c.moveTo(-.041,0);c.lineTo(-.041,-.112);c.quadraticCurveTo(.014,-.179,.068,-.112);c.lineTo(.068,0)})
    lines(trim,.008,-.041,-.109,-.041,0,.068,0,.068,-.109)
    stroke(trim,.011,()=>{c.moveTo(-.045,-.11);c.quadraticCurveTo(.012,-.184,.073,-.11)})
    box(timber,.009,-.132,.008,.132);disc(.027,-.067,.007,lit)
    for(const u of [-.158,.147]){box(deep,u-.026,-.209,.052,.080);box(lit,u-.018,-.202,.036,.048);box(deep,u-.003,-.202,.006,.052)}
    shape(timber,-.209,-.295,-.134,-.814,.139,-.814,.208,-.295)
    shape(timberLit,-.209,-.295,-.134,-.814,-.033,-.804,-.052,-.295)
    shape(deep,.087,-.783,.139,-.798,.208,-.295,.108,-.295)
    lines(trim,.009,-.197,-.295,-.126,-.788,.129,-.788,.197,-.295)
    lines(timberLit,.013,.087,-.783,.108,-.295)
    for(let j=0;j<10;j++){
      const yy=-.316-j*.046, edge=.204-j*.0067
      lines(mix(timber,trim,.32),.005,-edge,yy,edge,yy)
    }
    box(deep,-.034,-.573,.068,.110);box(trim,-.030,-.572,.060,.081);box(lit,-.019,-.559,.038,.050);box(deep,-.003,-.561,.006,.055)
    silhouette(deep,()=>{c.moveTo(-.189,-.784);c.bezierCurveTo(-.150,-.880,-.029,-.866,-.012,-.957);c.bezierCurveTo(.042,-.956,.112,-.876,.177,-.840);c.lineTo(.194,-.784)})
    stroke(winter?frost:timberLit,.012,()=>{c.moveTo(-.173,-.804);c.bezierCurveTo(-.127,-.873,-.032,-.876,-.013,-.945);c.bezierCurveTo(.042,-.948,.112,-.869,.155,-.852)})
    for(let j=-3;j<=3;j++){
      const u=j*.077
      lines(deep,.010,u,-.341,u,-.271,u*.71,-.232)
    }
    for(const sign of [-1,1]){
      lines(deep,.014,sign*.286,-.344,sign*.286,-.263,sign*.195,-.177)
      lines(trim,.006,sign*.207,-.328,sign*.286,-.287,sign*.207,-.287,sign*.286,-.328)
    }
    box(deep,-.296,-.284,.592,.025)
    box(winter?frost:trim,-.299,-.348,.598,.013)
    box(trim,-.294,-.281,.588,.007)
    const canvas=tone('#e8c8a3','#b9a4ad'), weave=tone('#9f786a','#82657c')
    function sails(c,angle){
      const {shape,lines,dot}=ink(c)
      c.save();c.rotate(angle)
      for(let j=0;j<4;j++){
        const E=.662
        shape(canvas,.024,-E,.171,-E+.047,.116,-.253,.027,-.209)
        shape(mix(canvas,weave,.23),.024,-E,.066,-E+.013,.056,-.24,.027,-.209)
        lines(deep,.010,.024,-E,.171,-E+.047,.116,-.253,.027,-.209)
        for(let k=0;k<8;k++){
          const p=k/8,Y=-E+.042+p*.374, ww=.167-p*.052
          lines(weave,.0065,.027,Y-.024,ww,Y)
        }
        lines(weave,.007,.095,-E+.024,.073,-.233)
        for(const [yy,xx,dy] of [[-.665,.168,.049],[-.456,.14,.011],[-.209,.115,-.044]]){
          lines(deep,.012,-.022,yy,.026,yy,xx,yy+dy)
        }
        lines(deep,.024,0,.025,0,-E-.019)
        lines(trim,.006,.004,-.083,.004,-E-.013)
        c.rotate(Math.PI/2)
      }
      dot(0,0,.058,deep);dot(0,0,.039,trim);dot(0,0,.020,weave)
      c.restore()
    }
    if(o.busy)taskLight(c,0,-.534,.043)
    if(!live){c.translate(-.013,-.809);sails(c,-.50)}
    c.restore()
    if(live){
      const cx=fx-F*.013, cy=fy-F*.809, r=F*.70, turn=Math.PI*2
      const angleAt=(s,t)=>(s.angle+(s.dragging?0:(t-s.at)*turn/7000))%turn
      const pointer=(x,y)=>Math.hypot(x-cx,y-cy)<F*.094?null:Math.atan2(y-cy,x-cx)
      liveRect(cx-r,cy-r,cx+r,cy+r,{
        init:()=>({angle:-.50,at:0,dragging:false,pointer:null}),
        interval:s=>s.dragging?0:100,
        hit:(x,y)=>Math.hypot(x-cx,y-cy)<=r,
        down(x,y,s,t){
          s.angle=angleAt(s,t);s.dragging=true;s.pointer=pointer(x,y)
        },
        move(x,y,s){
          if(!s.dragging)return
          const next=pointer(x,y)
          if(next!==null&&s.pointer!==null){
            const delta=next-s.pointer
            s.angle=(s.angle+Math.atan2(Math.sin(delta),Math.cos(delta)))%turn
          }
          s.pointer=next
        },
        up(x,y,s,t){s.at=t;s.dragging=false;s.pointer=null},
        paint(c,s,t){
          c.save();c.translate(cx,cy);c.scale(F,F);sails(c,angleAt(s,t));c.restore()
        }
      })
    }

    if(!flowering)return
    c.globalAlpha*=bloom
    // Larger tulips in front of the field strips, in two clusters beside the tracks.
    const stalk=mix(green,near,.54), leaf=mix(grass,dike,.37)
    const tulips=[tone('#ba425c','#983658'),tone('#e68e54','#c57565'),tone('#de6882','#a1537d')]
    for(const [p,count] of [[.006,5],[.459,4]]){
      for(let i=0;i<count;i++){
        const h=unit*(.075+.064*rand()), a=w*p+i*unit*.034, b=H*(.913+rand()*.019)
        shape(stalk+'8f',a-h*.39,b,a-h*.04,b-h*.044,a+h*.27,b,a-h*.04,b+h*.034)
        c.save();c.translate(a,b);c.scale(h,h);c.rotate((rand()-.5)*.49)
        lines(stalk,.031,0,0,0,-.76)
        silhouette(stalk,()=>{c.moveTo(0,0);c.quadraticCurveTo(-.217,-.17,-.24,-.64);c.quadraticCurveTo(-.05,-.46,0,0)})
        silhouette(leaf,()=>{c.moveTo(0,-.1);c.quadraticCurveTo(.011,-.56,.282,-.73);c.quadraticCurveTo(.225,-.29,0,-.1)})
        const petal=tulips[(i+count)%3]
        silhouette(petal,()=>{c.moveTo(-.158,-1);c.lineTo(-.078,-.933);c.lineTo(0,-1.047);c.lineTo(.072,-.935);c.lineTo(.153,-1.012);c.bezierCurveTo(.202,-.61,-.19,-.61,-.158,-1)})
        silhouette(mix(petal,paper,.41),()=>{c.moveTo(-.158,-1);c.quadraticCurveTo(-.035,-.89,0,-.717);c.quadraticCurveTo(-.168,-.72,-.158,-1)})
        if(winter)lines(frost,.029,-.158,-1,-.08,-.946,0,-1.04,.07,-.95)
        c.restore()
      }
    }
  }
}