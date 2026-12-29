// Sora · paper-cut alpine lake. All scene coordinates are CSS pixels.
const minmax=(v,a=0,b=1)=>Math.max(a,Math.min(v,b))
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('')
const choose=(x,y,t)=>x.map((c,i)=>mix(c,y[i],minmax(t)))
// Geocentric phase angle, simplified low-precision lunar longitude series.
// UTC day since J2000. The arc uses Sora's night track, not a moonrise forecast.
function lunarPhase(ms){
  const d=ms/86400000-10957.5, rad=Math.PI/180
  const D=297.8502+12.19074912*d, M=357.5291+.98560028*d
  const m=134.9634+13.06499295*d, f=93.2721+13.22935024*d
  const sine=a=>Math.sin(a*rad)
  const elong=D+6.289*sine(m)+1.274*sine(2*D-m)+.658*sine(2*D)+.214*sine(2*m)
    -2.1*sine(M)-.114*sine(2*f)-.059*sine(2*D-2*m)-.057*sine(2*D-M-m)
    +.053*sine(2*D+m)+.046*sine(2*D-M)-.035*sine(D)-.02*sine(2*M)
  return ((elong%360)+360)%360/360
}
function nightLight(phase,cloud,dust){
  const lit=(1-Math.cos(phase*2*Math.PI))/2
  const clarity=(1-.78*minmax(cloud))*(1-.6*minmax((dust||0)/6))
  return {lit,clarity,shine:lit*clarity}
}
function moonCut(c,x,y,R,phase,lit){
  // Trace the bright limb, then return along the terminator. Mirror when waning.
  const half=Math.PI/2,k=1-2*lit
  c.translate(x,y);if(phase>.5)c.scale(-1,1)
  c.beginPath();c.arc(0,0,R,-half,half)
  if(Math.abs(k)<.0001)c.lineTo(0,-R)
  else c.ellipse(0,0,Math.abs(k)*R,R,0,half,k>0?-half:3*half,k>0)
  c.closePath();c.clip()
}
// A small separate lantern, never part of a manual on/off switch or hit area.
function taskLight(c,x,y,r,flower=false){
  c.save();c.translate(x,y);c.scale(r,r)
  const g=c.createRadialGradient(0,0,0,0,0,6)
  g.addColorStop(0,'#fff8c6');g.addColorStop(.23,flower?'#ff91bde6':'#ffb13fd9');g.addColorStop(.54,'#ff96204d');g.addColorStop(1,'#ff9e2700')
  c.fillStyle=g;c.fillRect(-6,-6,12,12)
  if(flower){
    c.fillStyle='#ffb2ba';for(let i=0;i<5;i++){c.rotate(2*Math.PI/5);c.beginPath();c.ellipse(0,-1.1,.72,1.02,0,0,2*Math.PI);c.fill()}
  }else{
    c.fillStyle='#753e23';c.fillRect(-.88,-1.09,1.76,2.18)
    c.fillStyle='#ffb540';c.fillRect(-.68,-.87,1.36,1.74)
  }
  c.fillStyle='#ffffe3';c.beginPath();c.arc(0,0,.56,0,2*Math.PI);c.fill();c.restore()
}
function sunPath(now,weather){
  const ts=now/1000, d=new Date(now), marks=[]
  if(weather?.events?.length) marks.push(...weather.events)
  else if(!weather || weather.demo){
    for(let k=-1;k<=1;k++)for(const h of [6,18])marks.push({rise:h===6,t:new Date(d.getFullYear(),d.getMonth(),d.getDate()+k,h).getTime()/1000})
  }
  const a=marks.filter(e=>e.t<=ts).at(-1), b=marks.find(e=>e.t>ts)
  const valid=a&&b&&a.rise!==b.rise,day=valid?a.rise:(weather?.day??a?.rise??true)
  const p=valid?minmax((ts-a.t)/(b.t-a.t)):(ts/86400%1)
  const edge=valid?(p<.5?a:b):null, delta=edge?Math.abs(ts-edge.t):Infinity
  const glow=minmax(1-delta/2700), light=day?1-.5*glow:.5*glow
  return {day,p,glow,light,lunar:lunarPhase(now),dawn:!!edge?.rise,phase:delta<=1500?(edge.rise?'일출':'일몰'):day?'낮':'밤'}
}
function fitCanvas(canvas,w,h,budget=3000000){
  const r=Math.min(window.devicePixelRatio||1,2,Math.sqrt(budget/(w*h)))
  const W=Math.max(1,Math.round(w*r)), H=Math.max(1,Math.round(h*r))
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  const c=canvas.getContext('2d');if(!c)return null
  c.setTransform(W/w,0,0,H/h,0,0);c.clearRect(0,0,w,h);return c
}
function paintSky(canvas,w,h,{clock,weather,dark,variant,base,landing=true,room=h,showcase=false,edgeToEdge=false,live=null,busy=false,trace=null,helpers=0,season=null,blend=null,mark=null}){
  if(w<1||h<1)return
  const c=fitCanvas(canvas,w,h,2050000);if(!c)return
  const {p,day,light,glow,dawn}=clock
  const [kind,,tone]=SCENES[variant]??SCENES[0]
  const seed=variant*619+337;let z=seed
  const rand=()=>((z=(Math.imul(z,1664525)+1_013_904_223)>>>0)/4294967296)
  const colors=[['#101c3a','#456696','#8eafce','#263952','#11243b'],['#092339','#407779','#b4d6c7','#194344','#0b2930'],['#241e42','#6d6095','#dda7a9','#463356','#281d3d']]
  const noon=[['#609bcc','#bde4ed','#fff3d6','#4b8098','#1c425c'],['#63a8ac','#c5ede0','#fff2cc','#437671','#103c41'],['#8c90c8','#f2cbd5','#ffedc8','#916383','#492e55']]
  const twilight=dawn?['#605c94','#f59787','#ffe3ad','#765677','#392e52']:['#434075','#e17b6e','#ffc678','#784360','#311f42']
  const cloud=(weather?.cloud??0)/100
  const lunar=clock.lunar??.5
  const {lit:litFace,clarity,shine}=day?{lit:1,clarity:1,shine:1}:nightLight(lunar,cloud,weather?.dust)
  const glint=(a)=>lamp+Math.round(a*shine).toString(16).padStart(2,'0')
  const band=.28+.72*Math.sqrt(shine)
  let pal=choose(choose(colors[tone],noon[tone],light),twilight,glow)
  pal=choose(pal,['#526679','#94a9b5','#c0cbd1','#4c6478','#263d50'],cloud*.48)
  if(!day)pal=pal.map((v,i)=>mix(v,i<2?'#aaccec':'#cee6ef',shine*(i<2?.056:.105)))
  const [top,mid,haze,far,near]=pal
  // Keep the horizon above the dock while carrying the foreground to the bottom.
  // Multi-row preview controls can occupy over half of a narrow screen.
  const H=showcase&&edgeToEdge?h:showcase?Math.min(h*.91,Math.max(Math.min(170,h*.52),room/.83))
    :landing?h
    :Math.min(h,Math.max(h*.82,room+h*.115))
  c.save();c.beginPath();c.rect(0,0,w,H);c.clip()
  const line=H*.72, x=w*(.075+p*.85), y=H*(showcase?1:.64)*(.48-.27*Math.sin(Math.PI*p)), R=minmax(Math.min(w*.041,H*.088),7,43)
  function grad(y1,y2,stops){const g=c.createLinearGradient(0,y1,0,y2);stops.forEach(([at,col])=>g.addColorStop(at,col));return g}
  function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function bloom(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');disc(x,y,r,g)}
  c.fillStyle=grad(0,H,[[0,top],[.42,mid],[.70,haze],[.73,far],[1,near]]);c.fillRect(0,0,w,H)
  c.globalAlpha=(1-light)*(1-cloud*.85)*(day?1:1-.46*shine)
  for(let i=0;i<Math.min(480,w*.19);i++){
    const a=rand()*w,b=rand()*line*.76,r=.24+rand()**4*1.22
    disc(a,b,r,'#fff9df');if(r>1.28){c.fillStyle='#faf4dc99';c.fillRect(a-.36,b-r*2,.72,r*4);c.fillRect(a-r*2,b-.36,r*4,.72)}
  }
  c.globalAlpha=1
  // Wide, stationary wash of stardust or a daylit high cloud bank.
  if(H>130){
    c.save();c.globalAlpha=(1-cloud*.72)*(1-light)*.32
    if(c.globalAlpha>.035){
      const mist=c.createLinearGradient(.25*w,0,.58*w,H*.32)
      for(const [v,col] of [[0,'#a4caff00'],[.34,'#a4caff16'],[.52,'#ecd9ff5e'],[.7,'#c1dbff23'],[1,'#accaff00']])mist.addColorStop(v,col)
      c.fillStyle=mist;c.fillRect(0,0,w,line)
      for(let j=0;j<Math.min(340,w*.35);j++){
        const u=rand(),v=.04+(.65-u)*.69+(rand()+rand()-1)*.155
        disc(u*w,v*H,.24+rand()*.83,j%4?'#ffffff':'#a8d9ff')
      }
    }
    c.restore()
  }
  z=seed+100
  const lamp=day?'#fff2bb':'#fff5da'
  if(!day){
    if(litFace>.0003){
      c.save();c.globalAlpha=shine
      bloom(x,y,R*(3+2.8*litFace),'#d5f2ff85');disc(x,y,R*1.14,lamp+'26')
      c.restore()
      c.save();moonCut(c,x,y,R,lunar,litFace);c.globalAlpha=clarity
      disc(0,0,R,lamp)
      for(let i=0;i<12;i++){const a=rand()*6.28,b=rand()*.78;disc(R*b*Math.cos(a),R*b*Math.sin(a),R*(.025+rand()*.14),'#958f8124')}
      c.restore()
    }
  }else {
    bloom(x,y,R*5.8,'#ffe391be');disc(x,y,R*1.32,lamp+'20');disc(x,y,R*1.14,lamp+'40');disc(x,y,R,lamp)
    const flame=grad(y-R,y+R,[[0,'#fffef0'],[.6,'#fff3b5'],[1,glow>.2?'#ffb46f':'#ffe398']]);disc(x,y,R,flame)
    c.strokeStyle='#fff8dc66';c.lineWidth=.9;c.beginPath();c.arc(x,y,R*1.63,0,2*Math.PI);c.stroke()
  }
  z=seed+160
  // Slightly different silhouettes in each print, stable while the sun travels.
  for(let j=0;j<(w<480?3:6);j++){
    const X=(j+rand())*w/(w<480?3:6),Y=H*(.23+rand()*.33),l=Math.min(w*.25,H*.6)*(.47+.68*rand()),r=l*(.09+rand()*.13)
    if(Math.abs(x-X)<l*.85&&Math.abs(y-Y)<r*1.8+R)continue
    c.save();c.translate(X,Y);c.scale(l,r);c.globalAlpha=.3+.24*cloud
    c.fillStyle=grad(-1,.16,[[0,mix(haze,lamp,.39)],[.55,mix(mid,haze,.64)],[1,mix(mid,far,.32)]])
    c.beginPath();c.moveTo(-1.1,0);c.quadraticCurveTo(-.93,-.18,-.66,-.15);c.bezierCurveTo(-.63,-.38,-.48,-.57,-.35,-.42)
    c.bezierCurveTo(-.33,-.94,-.1,-1.18,.05,-.88);c.quadraticCurveTo(.17,-.76,.2,-.41);c.quadraticCurveTo(.41,-.65,.53,-.24);c.quadraticCurveTo(.67,-.26,.79,-.085);c.lineTo(1.05,0);c.quadraticCurveTo(.15,.14,-1.1,0);c.fill()
    c.fillStyle=haze;c.fillRect(-.84,.13,1.14,.025);c.fillRect(.41,.11,.42,.03);c.restore()
  }
  z=seed+200
  // Thin lenticular clouds, anchored to the horizon instead of the pointer.
  c.fillStyle=mix(mid,haze,.68);c.globalAlpha=.24+cloud*.42
  for(let i=0;i<8+cloud*14;i++){
    const a=rand()*w,b=(.11+rand()*.45)*H,l=(.045+rand()*.16)*w,t=(.003+rand()*.017)*H
    c.beginPath();c.moveTo(a-l,b);c.bezierCurveTo(a-l*.44,b-t*.34,a-l*.47,b-t*1.18,a-l*.17,b-t*.82);c.bezierCurveTo(a,b-t*2.1,a+l*.28,b-t*1.06,a+l*.39,b-t*.5);c.bezierCurveTo(a+l*.65,b-t*.69,a+l*.66,b-t*.14,a+l,b);c.quadraticCurveTo(a,b+t*.36,a-l,b);c.fill()
  }
  c.globalAlpha=1
  function ridge(layer,baseline,height,color,mirror){
    const n=Math.ceil(w/3),verts=[]
    for(let i=0;i<=n;i++){
      const u=i/n, edge=Math.abs(2*u-1), a=u*11+layer*2+seed
      const v=.24+.5*edge+.13*Math.sin(a)+.10*Math.cos(1.89*a)+.048*Math.sin(5.22*a)+.023*Math.sin(12*a)+.012*Math.cos(31*a)
      verts.push([w*u,baseline-height*v])
    }
    function silhouette(){c.beginPath();c.moveTo(0,line+1);for(const [X,Y] of verts)c.lineTo(X,Math.min(Y,line+1));c.lineTo(w,line+1);c.closePath();c.fill()}
    if(mirror){c.save();c.translate(0,2*line);c.scale(1,-1);c.globalAlpha=.34;c.fillStyle=color;silhouette();c.restore()}
    c.fillStyle=grad(line-height,line,[[0,color],[1,mix(color,haze,.20)]]);silhouette()
    if(layer===2){c.fillStyle=color;for(let i=0;i<n;i++){const [X,Y]=verts[i];if(Y>line-2||rand()>.64)continue;const l=(2+rand()**2*H*.042);c.beginPath();c.moveTo(X-l*.26,Y+1);c.lineTo(X,Y-l);c.lineTo(X+l*.26,Y+1);c.fill()}}
  }
  // The ground seed does not depend on how many stars or clouds are drawn.
  z=seed+900
  if(variant>2){
    landscape({live,c,w,H,kind,season,blend,busy,glint,band,rand,day,light,glow,top,mid,haze,far,near,x,y,R,lamp,grad,bloom,disc,snow:['snow','mixed'].includes(weather?.kind)})
  }else{
  c.fillStyle=grad(line,H,[[0,mix(haze,mid,.18)],[.48,far],[1,near]]);c.fillRect(0,line,w,H-line)
  // Split rock faces share the ridge contours, not a drifting noise texture.
  const winter=['snow','mixed'].includes(weather?.kind),ice=mix(haze,'#fffcf6',.64),lit=mix('#fca861','#ffdc94',light)
  function cut(color,...xy){c.fillStyle=color;c.beginPath();c.moveTo(xy[0],xy[1]);for(let j=2;j<xy.length;j+=2)c.lineTo(xy[j],xy[j+1]);c.closePath();c.fill()}
  function peak(u,ht,b){
    const X=w*u,Y=line-H*ht,B=Math.min(w*b,H*.47),shade=mix(far,mid,.28),sunlit=mix(far,haze,.57)
    c.save();c.translate(X,Y);c.scale(B,H*ht)
    cut(grad(0,1,[[0,sunlit],[1,haze]]),-1,1,-.59,.47,-.52,.45,-.38,.29,-.30,.27,-.10,.032,0,0,.16,.18,.23,.21,.53,.52,.63,.55,1,1)
    cut(grad(0,1,[[0,shade],[1,mix(far,haze,.73)]]),0,0,.16,.18,.23,.21,.53,.52,.63,.55,1,1,-.12,1,-.055,.66,-.18,.59,.026,.29,-.09,.24)
    cut(shade+'85',-.1,.032,-.3,.39,-.225,.34,-.61,.76,-.3,.27)
    cut(ice, -.38,.29,-.30,.27,-.10,.032,0,0,.16,.18,.23,.21,.35,.335,.14,.245,.1,.28,.04,.16,-.055,.35,-.065,.21,-.18,.31,-.155,.205,-.34,.406,-.27,.28)
    cut(shade+'7d',0,0,.16,.18,.23,.21,.35,.335,.14,.245,.1,.28,.04,.16,-.055,.35)
    cut(ice+'c4',-.415,.353,-.55,.48,-.68,.63,-.50,.48);cut(ice+'ab',.16,.35,.38,.5,.42,.66)
    c.restore()
  }
  if(variant===0){peak(.7,.32,.28);peak(.39,.39,.34);peak(.515,.314,.22)}
  if(variant===1){peak(.61,.294,.3);peak(.43,.263,.24)}
  if(variant===2){peak(.55,.255,.33)}
  ridge(0,line-.045*H,.31*H,mix(haze,far,.61),true);ridge(1,line+.014*H,.215*H,far,true);ridge(2,line+.053*H,.182*H,near,true)
  // Sun path on water. A little broken colour, broader toward the viewer.
  c.save();c.translate(x,line);c.scale(1,.40);bloom(0,0,Math.min(w*.35,H*.45)*band,glint(0x85));c.restore()
  for(let i=0;i<Math.min(960,w*.54);i++){
    const a=rand(),Y=line+H*.276*a,X=i%3?rand()*w:x+(rand()-.5)*R*band*(1+a*3)
    c.fillStyle=Math.abs(X-x)<R*band*(.7+a*1.1)?glint(0x9a):haze+'47';c.fillRect(X,Y,rand()*(w*.026)+1,.45+rand()*.74)
  }
  if(variant===0&&live)live(lakeBoat(w,H,near,ice,lit,busy))
  else if(variant===0&&w>315){
    const A=w*.659,B=H*.795,s=Math.min(H*.082,w*.071)
    c.save();c.translate(A,B);c.scale(s,s)
    for(const flip of [true,false]){
      c.save();if(flip){c.scale(1,-.72);c.globalAlpha=.29}
      cut(near,-.53,-.09,.48,-.09,.3,0,-.34,0);cut(ice,-.035,-1,-.035,-.127,-.437,-.127);cut(lit,.018,-.8,.332,-.127,.018,-.127);cut('#c95c47',-.036,-1.05,.175,-.96,-.036,-.93);c.restore()
    }
    c.fillStyle=ice+'ba';c.fillRect(-1,.024,1.68,.019);c.fillRect(-.24,.116,.63,.018);c.fillRect(-.64,.184,.62,.021);c.restore()
  }
  // Framing pines and a tiny, lit boathouse.
  function pine(X,Y,L){c.fillStyle=near;c.fillRect(X-L*.013,Y-L,L*.026,L);for(let j=1;j<12;j++){
    const m=Y-L+L*j*.073,b=L*(.023+.012*j);c.beginPath();c.moveTo(X,m-L*.11);for(const side of [1,-1]){c.lineTo(X+side*b*(.7+.38*rand()),m+L*.08);c.lineTo(X,m+L*.03);c.lineTo(X,m-L*.11)}c.fill()}}
  for(let j=0;j<2;j++){c.save();if(j){c.translate(w,0);c.scale(-1,1)}const len=w*(j?.21:.32)
    c.fillStyle=near;c.beginPath();c.moveTo(0,H*.76);c.quadraticCurveTo(len*.26,H*.78,len,H*.9);c.lineTo(0,H*.94);c.fill()
    for(let i=0;i<24;i++){let u=rand()*.81;pine(len*u,H*(.8+u*.1),H*(.054+rand()**2*.27)*(1-u)*(variant===1?1.4:1))}c.restore()}
  if((w>315||variant===1&&live)&&H>140){
    const s=Math.min(H*.056,w*.101);c.save();c.translate(.216*w,H*.866);c.scale(s,s)
    const timber=mix(near,'#9a5236',.51),roof=winter?ice:mix(near,'#161527',.46)
    c.fillStyle=timber;c.fillRect(0,-.64,1.22,.76);cut(timber,0,-.63,.38,-1.02,.8,-.63)
    c.fillStyle=near;c.fillRect(.78,-.66,.46,.78);c.fillRect(.97,-1.23,.13,.57)
    cut(roof,.35,-1.09,1.02,-1.09,1.4,-.59,.77,-.59)
    cut(ice,-.19,-.56,.36,-1.13,.81,-.56,.73,-.56,.36,-1.02,-.11,-.56)
    for(let j=0;j<4;j++){c.fillStyle='#14142940';c.fillRect(0,-.52+.16*j,.79,.028)}
    if(variant!==1||!live)for(const X of [.12,.47,.91]){c.fillStyle=lit;c.fillRect(X,-.44,.19,.28);c.fillStyle=near;c.fillRect(X+.084,-.44,.022,.29);c.fillRect(X,-.31,.19,.024)}
    c.fillStyle=near;c.fillRect(-.28,.08,2.5,.086);for(let j=0;j<5;j++)c.fillRect(.48+j*.4,.035,.056,.36)
    if(variant===1&&busy){
      c.fillStyle=near;c.fillRect(1.68,-.57,.055,.68);taskLight(c,1.707,-.58,.15)
    }
    if(variant===1&&live)live(cabinGlow(w,H,near,lit))
    else {bloom(.43,-.3,1.26,'#ffb64175');c.fillStyle=lit+'ab';for(let j=0;j<8;j++)c.fillRect(.53+Math.sin(j)*.23,.21+j*.056,.75-.064*j,.023)}
    c.restore()
  }
  if(variant===1){
    for(const side of [0,1])for(let j=0;j<11;j++){
      const u=.012+j*.017;pine(w*(side?1-u:u),H*(.84+rand()*.04),H*(.62-u*1.86)*(.54+rand()*.5))
    }
  }
  // Brushy shoreline, short reflected trunks and a sprinkling of lights.
  if(H>160)for(const side of [0,1]){
    c.save();if(side){c.translate(w,0);c.scale(-1,1)}
    const run=w*(side?.205:.202)
    for(let j=0;j<42;j++){
      const X=run*rand(),Y=H*(.859+.05*rand()),size=H*(.018+rand()*.066)*(1-X/run*.65)
      cut(mix(near,far,.16+rand()*.52),X,Y,X-size*.22,Y-size,X+1.7,Y)
      if(variant===1||j%6===0){const r=1+rand()*1.4;disc(X,Y-size,r,variant===2?'#ffbdcb':lit);if(!day)bloom(X,Y-size,r*4,'#ffe38a6b')}
      c.fillStyle=near+'5a';c.fillRect(X,Y+size*.3,size*.3,1)
    }
    if(variant===1)for(let j=0;j<10;j++){
      const X=run*rand(),Y=H*(.778+.074*rand()),L=H*(.11+rand()*.33)*(1-X/run*.38)
      c.fillStyle=mix(near,far,.32);c.fillRect(X-L*.009,Y-L,L*.018,L)
      for(let k=1;k<10;k++){
        const B=L*(.025+.014*k),A=Y-L+k*.087*L,col=mix(near,mid,.08+.16*rand())
        cut(col,X,A-L*.145,X+B,A,X,A-B*.33,X-B,A);cut(winter?ice:far+'c1',X-B,A,X,A-L*.145,X-B*.52,A-L*.022)
      }
    }
    c.restore()
  }
  if(variant===2){
    if(live)live(plumDrift(w,H))
    const twig=(a,b,dx,dy,s)=>{c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+dx*.41,b+dy*.78,a+dx,b+dy);c.strokeStyle=near;c.lineWidth=s;c.stroke()}
    for(const side of [0,1]){
      c.save();if(side){c.translate(w,0);c.scale(-1,1)}
      const reach=Math.min(w*(side?.29:.39),H*.84),Y=H*(side?.63:.49)
      twig(-2,Y,reach,-H*.28,Math.max(1,H*.014))
      // In other seasons plumSprig supplies its own twigs, leaves and berries.
      const blossoms=blend?(blend.from==='spring'?1-blend.amount:blend.to==='spring'?blend.amount:0):(!season||season==='off'||season==='spring'?1:0)
      c.save();c.globalAlpha*=blossoms
      if(blossoms>0)for(let j=0;j<15;j++){
        const u=(j+1)/16,A=u*reach,B=Y-H*.28*(1.56*u-.56*u*u),dx=reach*(.075+rand()*.13),dy=(j%2?1:-1)*H*(.03+.089*rand())
        twig(A,B,dx,dy,Math.max(.8,H*.005))
        for(let k=0;k<18;k++){
          const a=rand()*6.28,r=rand()*H*.066;disc(A+dx+r*Math.cos(a),B+dy+r*Math.sin(a)*.68,H*(.003+.009*rand()),['#fda7bc','#ffd4d8','#dc7197','#ffe6dc'][k%4])
          if(k%6===0){const X=A+dx+r*Math.cos(a),Y=B+dy+r*Math.sin(a)*.68,s=H*.008;for(let q=0;q<5;q++)disc(X+s*Math.cos(q*1.257),Y+s*Math.sin(q*1.257),s*.77,q%2?'#ffe0d6':'#fff0e1');disc(X,Y,s*.56,'#df875f')}
        }
      }
      c.restore()
      if(!side&&busy)taskLight(c,reach,Y-H*.28,Math.max(3,Math.min(7,H*.01)),true)
      c.restore()
    }
  }
  }
  if(season&&season!=='off'){
    const passes=blend?[[blend.from,1-blend.amount],[blend.to,blend.amount]]:[[season,1]]
    for(const [print,weight] of passes){
      if(!(weight>0))continue
      c.save();c.globalAlpha*=weight
      try{paintSeason(c,{kind,w,H,day,season:print})}finally{c.restore()}
    }
  }
  if(trace){
    c.save()
    try{paintAfterglow(c,{w,H,kind,day},trace)}catch{}finally{c.restore()}
  }
  c.fillStyle=grad(0,H,[[0,base+'00'],[.67,base+'00'],[.89,base+(landing?'17':'37')],[1,landing?base+'64':base]]);c.fillRect(0,0,w,H+1)
  if(mark&&(mark.snow>0||mark.wet>0||mark.leaves>0)){
    c.save()
    try{paintKeepsake(c,{kind,w,H,day,season},mark)}finally{c.restore()}
  }
  if(!showcase){
    if(landing){
      // Keep the art continuous to the floor. Protect the greeting in its own box.
      c.fillStyle=base;c.globalAlpha=dark?.14:.16;c.fillRect(0,0,w,H+1);c.globalAlpha=1
    }
    if(!landing&&day){disc(x,y,R*.64,dark?'#ffda7f93':'#ab5700a6');disc(x-R*.14,y-R*.1,R*.36,lamp+'66')}
  }
  c.restore()
  if(weather?.dust)paintHaze(c,w,H,weather.dust,light)
  if(helpers)helperLights(c,w,H,kind,helpers,day)
  return H
}
// The horizon loses contrast first. Cache the banks of ochre haze in the sky,
// not in the foreground animation; reduced motion still shows the concentration.
function paintHaze(c,w,h,level,light){
  const depth=[0,.11,.22,.36,.51,.66,.81][level]
  if(!depth)return
  const warm=level/6, sand=mix(mix('#ad8d64','#d28336',warm),mix('#f6e4b4','#e4a443',warm),light)
  const glow=mix(sand,'#ffe2a3',.22+.22*light)
  c.save();c.globalAlpha=depth
  const sky=c.createLinearGradient(0,0,0,h)
  for(const [y,col] of [[0,sand+'99'],[.36,sand+'bb'],[.66,glow+'fe'],[.77,sand+'df'],[.93,sand+'66'],[1,sand+'00']])sky.addColorStop(y,col)
  c.fillStyle=sky;c.fillRect(0,0,w,h)
  c.scale(w,h*.16)
  for(const [x,y,r] of [[.07,3.7,.72],[.69,4.2,.83],[.97,2.65,.58],[.35,3.05,.46]]){
    const bank=c.createRadialGradient(x,y,0,x,y,r)
    bank.addColorStop(0,glow+'83');bank.addColorStop(1,glow+'00')
    c.fillStyle=bank;c.fillRect(x-r,y-r,2*r,2*r)
  }
  c.restore()
}
function airVeil(c,w,h,t,level,strength=1,tiles,obscured=null){
  if(level<2||!level)return
  c.save()
  if(tiles){c.beginPath();for(const r of tiles)c.rect(r.left,r.top,r.width,r.height);c.clip()}
  const density=level/6,count=Math.min(220,Math.ceil(Math.min(1.3,w*h/900000)*density*175))
  for(let i=0;i<count;i++){
    const parallax=.4+(i*37%31)/31
    const x=(i*217.57+t*(7+17*density)*parallax)%(w+60)-30
    const y=h*((i*.61803399)%1)+(4+density*12)*Math.sin(i+t*.37*parallax)
    if(obscured?.(x,y,6))continue
    c.fillStyle=i%3?'#ffe3a1':'#a36122'
    c.globalAlpha=Math.min(.48,(.08+.19*density)*strength*parallax)
    c.beginPath();c.ellipse(x,y,parallax*(1+2*density),parallax*(.55+density),-.14,0,Math.PI*2);c.fill()
  }
  c.restore()
}