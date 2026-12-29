// Seasonal paper cuts, in the same CSS-pixel world as the static print. No
// backing store or clock: tiled views of the same landscape must register.
function paintSeason(c,{kind,w,H,day,season}){
  if(!Number.isFinite(w)||!Number.isFinite(H)||w<=0||H<=0)return
  const spring=season==='spring',summer=season==='summer',fall=season==='autumn',winter=season==='winter'
  if(!spring&&!summer&&!fall&&!winter)return
  const {min,max,sin,cos,PI}=Math,unit=min(w,H),tone=(sun,moon)=>day?sun:moon
  const ink=tone('#343344','#151e37'),bark=tone('#65434a','#352944'),rim=tone('#c68868','#966886')
  const straw=tone('#ffe098','#ddaf80'),cream=tone('#fff2d1','#eed6b5'),red=tone('#c0354c','#b82e58')
  const jade=tone('#28615b','#1a3a48'),green=tone('#529366','#316565'),bud=tone('#b7d568','#86a878')
  const [shade,body,light,edge]=spring
    ?tone(['#ab5269','#ee8e9a','#ffc4ba','#fff0d9'],['#723e60','#b55d84','#e792aa','#ffcccb'])
    :summer?tone(['#1a504d','#32785c','#76ae56','#c6d96a'],['#193648','#245760','#478673','#89b47b'])
    :fall?tone(['#8b3541','#d34a2c','#f38732','#ffcb52'],['#692944','#aa3947','#d56843','#f5aa55'])
    :tone(['#593841','#a74845','#ed4553','#ff9c76'],['#402841','#873453','#da335b','#ff897a'])

  function at(x,y,a,b=a){c.save();c.translate(x,y);c.scale(a,b)}
  function path(p){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1])}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  function cut(col,...p){path(p);fill(col)}
  function line(col,d,...p){path(p);c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function oval(col,x,y,a,b=a,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,2*PI);fill(col)}
  // One folded leaf, with its heel exactly on a twig or stalk.
  function leaf(col,x,y,dx,dy,k=.26){
    const a=x+dx*.48,b=y+dy*.48
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a+dy*k,b-dx*k,x+dx,y+dy)
    c.quadraticCurveTo(a-dy*k*1.4,b+dx*k*1.4,x,y);fill(col)
  }
  function bloom(col,x,y,r,heart,n=5){
    c.beginPath()
    for(let i=0;i<n;i++){
      const t=i*2*PI/n-.32,a=cos(t)*r,b=sin(t)*r
      c.moveTo(x,y);c.bezierCurveTo(x+a*1.32-b*.8,y+b*1.32+a*.8,x+a*1.32+b*.8,y+b*1.32-a*.8,x,y)
    }
    fill(col);oval(heart,x,y,r*.27)
  }
  function berries(x,y,r){
    oval(red,x+r*.5,y+r*1.18,r);oval(light,x-r*.84,y,r);oval(light,x+r*1.12,y-r*.37,r*.85)
    oval(edge,x-r*1.1,y-r*.28,r*.31);oval(edge,x+r*.87,y-r*.64,r*.26)
  }
  function maple(x,y,r,col){
    at(x,y,r)
    cut(col,0,.48,-.95,.16,-.56,.04,-1,-.6,-.34,-.33,0,-1.19,.24,-.38,.94,-.73,.61,-.09,1,.11,.1,.48)
    cut(body,0,.48,-.43,.15,-.12,.23,0,-.86);c.restore()
  }
  // The same woodcut skeleton carries flowers, layers of summer leaves, maple
  // fans or bare fruiting spurs. Alternate the lit side and vary the profile.
  function spray(x,y,r,flip,accent){
    at(x,y,flip?-r:r,r)
    if(winter){
      line(ink,.094,-.11,.23,.32,-.12,.5,-.58,.95,-.9)
      line(bark,.069,.32,-.12,.87,-.23,1.17,-.53)
      line(bark,.078,0,.14,-.39,-.28,-.54,-.85)
      line(rim,.041,-.39,-.28,-.91,-.51,-1,-.72)
      line(rim,.04,.5,-.58,.46,-.98)
      if(accent){berries(.92,-.23,.17);berries(-.55,-.79,.115)}
      else oval(rim,.49,-.95,.055,.11)
    }else if(spring){
      // Scalloped shadow, a torn strip of lit petals and a pair of new shoots.
      c.beginPath();c.moveTo(-.97,.12);c.quadraticCurveTo(-1.29,-.58,-.6,-.58)
      c.quadraticCurveTo(-.44,-1.13,.16,-.82);c.quadraticCurveTo(.89,-.95,.85,-.34)
      c.quadraticCurveTo(1.45,.18,.61,.53);c.quadraticCurveTo(.21,.96,-.28,.57)
      c.quadraticCurveTo(-1,.76,-.97,.12);fill(shade)
      oval(body,.15,-.15,.87,.64);oval(light,-.32,-.35,.68,.5,-.4);oval(light,.4,-.6,.46,.31)
      leaf(green,.23,.21,.81,.32,.34);leaf(bud,.42,.25,.69,-.07)
      bloom(edge,-.51,-.51,.43,body);bloom(accent?edge:light,.44,-.31,.34,shade)
      oval(edge,-.21,.16,.13);oval(light,-.61,.32,.12)
    }else if(summer){
      cut(shade,-1.17,-.06,-.67,-.68,.31,-.8,1,-.31,.85,.39,.13,.73,-.8,.48)
      oval(body,-.17,-.14,.94,.57,-.25)
      leaf(light,-.26,-.21,-.85,-.39,.48);leaf(accent?edge:light,-.31,-.23,.01,-.86,.46)
      leaf(light,-.21,-.14,.91,-.68,.44);leaf(body,.33,.11,.91,-.46,.4)
      leaf(green,.09,.19,.86,.37,.38);leaf(light,-.2,.16,-.7,.17,.37)
    }else{
      cut(shade,-1.2,-.18,-.53,-.65,.69,-.62,1.18,.04,.68,.53,-.22,.65,-.83,.47)
      maple(-.36,0,.8,body);maple(.45,-.12,.72,accent?light:body)
      maple(-.13,-.45,.59,accent?edge:light);maple(.74,.22,.43,light)
    }
    c.restore()
  }
  function tree(u,v,width,height,flip=false){
    // Preserve the footprint in portrait tiles, but don't stretch crowns in a panorama.
    const h=min(height*H,width*w*2.45),a=min(width*w,h*.99)
    at(w*u,H*v,flip?-a:a,h)
    oval(ink+'72',0,0,.174,.014)
    cut(ink,-.084,0,-.042,-.08,-.028,-.39,.036,-.6,-.019,-.8,.067,-.61,.018,-.38,.021,-.14,.064,0)
    cut(bark,-.051,-.02,-.023,-.39,.042,-.6,-.004,-.38,-.009,-.13)
    cut(rim,-.041,-.08,-.028,-.39,.03,-.56,-.016,-.38)
    const limbs=[[-.01,-.26,-.21,-.41,-.325,-.61,.188],[.01,-.34,.22,-.47,.36,-.55,.153],
      [.04,-.55,-.16,-.64,-.197,-.796,.21],[.03,-.55,.18,-.66,.3,-.78,.176],
      [.049,-.61,-.009,-.778,.074,-.93,.198],[-.01,-.4,.068,-.535,-.036,-.67,.226]]
    for(const [x,y,m,n,p,q] of limbs){
      cut(ink,x-.018,y,x+.015,y-.025,m+.013,n,p,q-.03,m-.012,n+.012)
      line(bark,.013,m,n,p,q,p+.023,q-.08);line(rim,.006,m,n,m+(p-m)*.2,n-.105)
    }
    for(const [i,l] of limbs.entries())spray(l[4],l[5],l[6],i%2,i%3!==0)
    c.restore()
  }
  function pineBough(){
    at(w,H*.555,-min(.201*w,.37*H),min(.19*H,.284*w))
    cut(bark,-.02,0,.34,.11,.71,.08,1,.16,.71,.125,.34,.19,-.02,.11)
    for(const [x,y] of [[.2,.11],[.52,.125],[.87,.14]]){
      for(let i=-3;i<=3;i++)leaf(i%2?jade:green,x,y,i*.074+.04,-.32+i*i*.034,.135)
      for(let i=0;i<4;i++)leaf(spring?bud:jade,x,y,.088+i*.045,-.032+i*.051,.17)
      if(winter){
        at(x,y,.22)
        line(ink,.11,0,0,.21,.76);oval(ink,.26,1.22,.55,.97,-.24)
        for(let i=0;i<3;i++)for(let j=0;j<2;j++){
          const a=j*.45+i*.104-.09,b=i*.43+.59
          cut(i===0?rim:body,a-.21,b,a,b-.11,a+.26,b,a+.06,b+.32)
          line(straw,.044,a-.2,b,a,b-.11,a+.26,b)
        }
        c.restore()
      }
    }
    c.restore()
  }
  function lilies(u,v){
    if(!summer)return
    at(w*u,H*v,unit*.038)
    for(const [x,y,r] of [[-1.16,.26,.72],[1.23,-.43,.56],[0,0,1]]){
      oval(ink+'99',x,y+.094,r*1.23,r*.28);oval(jade,x,y,r,r*.27)
      oval(green,x-r*.08,y-r*.06,r*.91,r*.18);leaf(bud,x,y,-r*.83,-r*.08,.08)
    }
    for(const i of [-1,1])leaf('#e87e90',0,-.03,i*.7,-.51,.43)
    for(const i of [-1,0,1])leaf(tone('#ffcfbf','#ffb2ba'),0,-.04,i*.38,-.92+i*i*.22,.36)
    oval(straw,0,-.16,.18,.1);c.restore()
  }

  // Meadow cuts are rooted one by one; changing the ground function bends the
  // same row around furrows, the Jeju cliff lip or the edge of the water.
  function stalk(i,crop){
    const coast=kind==='jeju',gold=tone('#ffcb37','#e8a63c'),dry=fall||winter
    const stem=dry?bark:jade,blade=dry?rim:green
    cut(stem,-.023,0,-.012,-.41,.123,-.86,.029,-.4,.035,0)
    leaf(blade,0,-.04,-.31,-.54,dry?.105:.24);leaf(dry?straw:bud,0,-.03,.35,-.38,dry?.08:.26)
    if(fall){
      if(crop){
        // Two ranks of grain on an arching ear.
        for(let j=0;j<4;j++){
          const x=.064+j*.037,y=-.56-j*.108
          leaf(gold,x,y,-.065,-.183,.44);leaf(straw,x,y,.149,-.103,.39)
        }
      }else{
        // Wind-combed silver grass: split the plume into pale, tapered filaments.
        line(rim,.021,.024,-.4,.124,-.82,.416,-1.12)
        leaf(straw,.07,-.68,.47,-.45,.25)
        for(let j=0;j<4;j++)leaf(cream,.072+j*.054,-.68-j*.064,.17+j*.048,-.41+j*.05,.14)
      }
    }else if(winter){
      if(crop){
        cut(straw,.03,-.41,.084,-.75,.119,-.77)
        line(rim,.038,0,0,-.11,-.39,-.08,-.55)
      }else{
        line(bark,.033,0,-.41,-.174,-.65,-.151,-.96);line(rim,.025,.11,-.83,.28,-.96)
        if(coast){leaf(jade,0,-.28,-.43,-.4,.45);leaf(green,.04,-.42,.39,-.28,.4)}
        berries(.124,-.84,.085);if(i%2)berries(-.16,-.73,.066)
      }
    }else if(spring&&kind==='mill'){
      cut(i%2?red:body,-.077,-.98,.012,-.9,.108,-1.055,.19,-.91,.286,-1,.25,-.774,.109,-.713,-.025,-.786)
      leaf(light,.108,-.713,-.185,-.267,.44)
    }else if(spring&&coast){
      bloom(gold,.121,-.86,.144,cream,4);bloom(straw,-.036,-.71,.099,gold,4);bloom(gold,.222,-.67,.116,cream,4)
    }else if(summer&&coast){
      const blue=tone('#7190ce','#616497')
      oval(blue,.114,-.807,.271,.226);bloom('#b2b6ea',0,-.82,.131,cream,4)
      bloom('#9185cf',.205,-.914,.142,cream,4);bloom('#bbbff2',.192,-.739,.096,cream,4)
    }else if(summer&&crop){
      bloom(gold,.121,-.846,.24,bark,9);oval(bark,.121,-.846,.108);oval(rim,.091,-.89,.04)
    }else{
      bloom(i%3===0?cream:spring?light:tone('#a69be0','#9183c8'),.116,-.834,.186,spring?red:straw)
    }
  }
  function bed(lo,hi,n,ground,size,crop=false){
    for(let i=0;i<n;i++){
      const u=lo+(hi-lo)*(i+.5+.21*sin(i*4))/n,v=ground(u)
      const h=min(H*size,w*size*1.46)*(.84+.14*sin(17*i+lo)+.08*cos(i*3))*(winter&&crop?.55:1)
      const a=min(h,(hi-lo)*w/n*3.1)
      at(w*u,H*v,(i%3||kind==='jeju'?a:-a),h)
      oval(ink+'59',0,0,.32,.038);stalk(i,crop);c.restore()
    }
  }
  function shore(right,reach,height){
    // A low strip of foreground land, not a tree planted on a reflection.
    at(right?w:0,H*height,(right?-1:1)*w*reach,H*(1-height))
    cut(ink,0,0,.29,.047,.56,.21,.62,.33,.89,.52,1,.71,.94,.77,.71,.79,.58,1,0,1)
    cut(fall?bark:jade,0,0,.29,.047,.56,.21,.62,.33,.89,.52,.4,.39,0,.57)
    c.restore()
  }
  function plumSprig(right){
    // Original bough in sky.js, evaluated at the actual quadratic parameter.
    const reach=min(w*(right?.29:.39),H*.84)
    for(let i=0;i<5;i++){
      const t=.132+i*.177,x=-2*(1-t)**2+reach*(.82*t+.18*t*t)
      const y=H*((right?.63:.49)-.28*(1.56*t-.56*t*t)),s=min(reach*.165,H*.071)
      at(right?w-x:x,y,right?-s:s,s)
      const d=i%2?-.82:.97
      cut(ink,-.06,0,.05,0,.49,d*.68,1.04,d,.42,d*.77)
      spray(.94,d,.94,i%2,i!==1);c.restore()
    }
  }
  c.save();c.lineJoin='round';c.lineCap='round'
  switch(kind){
    case 'lake':
      tree(.063,.855,.226,.267);tree(.928,.856,.158,.191,true)
      bed(.013,.178,8,()=>.887,.086);bed(.881,.992,6,()=>.884,.114)
      lilies(.762,.872);break
    case 'forest':
      pineBough();tree(.091,.86,.17,.183,true);tree(.914,.86,.18,.223)
      bed(.009,.177,8,()=>.881,.124);bed(.859,.995,6,()=>.89,.09)
      lilies(.743,.889);break
    case 'plum':
      plumSprig(false);plumSprig(true)
      tree(.932,.855,.172,.204,true);bed(.016,.182,8,()=>.877,.119)
      lilies(.738,.852);break
    case 'village':
      tree(.075,.782,.208,.288);tree(.925,.738,.163,.214,true)
      // Two lots face one another across the lane. Open a gap around its bend.
      for(const side of [false,true]){
        const row=(a,b,n,v,h,crop)=>bed(side?1-b:a,side?1-a:b,n,u=>v+.096*(side?u-.62:.38-u),h,crop)
        row(.075,.37,16,.785,.062,true);row(.003,.333,12,.846,.107,true)
        row(.026,.248,8,.902,.137,false)
      }
      break
    case 'mill':
      tree(.094,.673,.143,.156,true)
      // Mirror the yaw and depth of the left-hand beds; stop well short of
      // the canal, leaving both wheel tracks and the timber bridge open.
      for(const [lo,hi] of [[.002,.188],[.456,.608]]){
        for(const t of [.306,.565,.768]){
          bed(lo,hi,t<.5?10:7,u=>.664+.336*t+.013*(.4+t)*u,.036+.103*t,true)
        }
      }
      if(winter)bed(.01,.17,6,()=>.895,.147)
      break
    case 'jeju':{
      // Top of the basalt headland, including the second break in its slope.
      const turf=u=>.614+1.32*max(0,.128-u)+.87*max(0,u-.31)+.27*max(0,u-.415)
        +min(1,max(0,(u-.31)*19))*(.012*sin(52*u)+.006*cos(116*u))
      bed(.005,.117,9,turf,.08);bed(.321,.444,11,turf,.079)
      bed(.003,.229,12,u=>.95-.126*cos(u*6.4)+.012*cos(u*37),.147)
      break
    }
    case 'palace':
      shore(false,.215,.788);shore(true,.201,.791)
      tree(.048,.816,.194,.326);tree(.95,.816,.19,.29,true)
      bed(.014,.139,6,()=>.89,.101);bed(.89,.993,5,()=>.88,.112)
      lilies(.211,.889);lilies(.816,.867);break
    case 'fuji':{
      tree(.95,.685,.14,.206,true);tree(.087,.667,.157,.128)
      // Register the foliage with the two forks of the postcard cherry limb.
      const a=min(w*.273,H*.365)
      at(0,H*.469,a)
      for(const [x,y,i] of [[.09,.087,0],[.242,-.075,1],[.266,-.337,2],[.438,-.189,3],
        [.596,-.243,4],[.772,-.332,5],[.93,-.38,6],[.299,.233,7],[.515,.191,8]])spray(x,y,i%3?.139:.169,i%2,i%3)
      c.restore();break
    }
    case 'seoul':
      // The far quay runs just above the Han bridge. Leave Namsan's slope clear.
      for(const [u,h] of [[.181,.076],[.118,.115],[.034,.16],[.925,.094],[.977,.13]])tree(u,.724,.136,h,u>.5)
      shore(false,.224,.821);bed(.003,.149,8,u=>.846+.317*u,.136);break
    case 'busan':
      shore(false,.188,.802);shore(true,.13,.842)
      tree(.038,.833,.193,.237);bed(.005,.128,7,u=>.826+.51*u,.132)
      bed(.918,.994,6,u=>.857+.66*(1-u),.102);break
    case 'manhattan':
      // Frame Brooklyn Bridge from the opposite side to keep its west pier free.
      shore(true,.177,.795);tree(.957,.819,.16,.247,true)
      bed(.883,.999,7,u=>.831+.49*(1-u),.107)
      tree(.037,.706,.105,.124);tree(.102,.706,.071,.083,true);break
    case 'paris':
      tree(.169,.673,.083,.097);tree(.491,.673,.068,.09,true)
      tree(.14,.885,.13,.293,true)
      bed(.079,.202,6,u=>.866+.076*(u/.24)**2,.111);break
  }
  c.restore()
}
