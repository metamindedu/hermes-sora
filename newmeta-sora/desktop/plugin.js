import * as SDK from '@hermes/plugin-sdk'
import * as React from 'react'
const THEME = {"name":"newmeta-sora","label":"소라 · 호수 (IP 날씨 자동)","description":"선택 시 GeoJS IP 지역 추정 및 Open-Meteo 날씨 자동 조회 · 호수","colors":{"background":"#eff5fa","foreground":"#11273c","card":"#fbfdff","cardForeground":"#11273c","muted":"#dceaf3","mutedForeground":"#384e65","popover":"#fbfdff","popoverForeground":"#11273c","primary":"#074f78","primaryForeground":"#ffffff","secondary":"#dceaf3","secondaryForeground":"#11273c","accent":"#dceaf3","accentForeground":"#11273c","border":"#66849b","input":"#66849b","ring":"#074f78","midground":"#074f78","midgroundForeground":"#ffffff","composerRing":"#074f78","destructive":"#a72242","destructiveForeground":"#ffffff","sidebarBackground":"#eff5fa","sidebarBorder":"#66849b","userBubble":"#dceaf3","userBubbleBorder":"#66849b"},"darkColors":{"background":"#0c1728","foreground":"#eef7ff","card":"#14263b","cardForeground":"#eef7ff","muted":"#20364d","mutedForeground":"#bdd1e4","popover":"#14263b","popoverForeground":"#eef7ff","primary":"#91deff","primaryForeground":"#081728","secondary":"#20364d","secondaryForeground":"#eef7ff","accent":"#20364d","accentForeground":"#eef7ff","border":"#728da2","input":"#728da2","ring":"#91deff","midground":"#91deff","midgroundForeground":"#081728","composerRing":"#91deff","destructive":"#ffa6ac","destructiveForeground":"#081728","sidebarBackground":"#0c1728","sidebarBorder":"#728da2","userBubble":"#20364d","userBubbleBorder":"#728da2"},"customCSS":":root:is([data-hermes-theme=\"newmeta-sora\"],[data-hermes-theme^=\"newmeta-sora-accent-\"]) [data-sora-sky=\"newmeta-sora\"] { pointer-events:none; }"};
const FOREST = {"name":"newmeta-sora-forest","label":"소라 · 솔숲 (IP 날씨 자동)","description":"선택 시 GeoJS IP 지역 추정 및 Open-Meteo 날씨 자동 조회 · 솔숲","colors":{"background":"#eff6f0","foreground":"#112f29","card":"#fcfffa","cardForeground":"#112f29","muted":"#dcebe3","mutedForeground":"#354f49","popover":"#fcfffa","popoverForeground":"#112f29","primary":"#075847","primaryForeground":"#ffffff","secondary":"#dcebe3","secondaryForeground":"#112f29","accent":"#dcebe3","accentForeground":"#112f29","border":"#638177","input":"#638177","ring":"#075847","midground":"#075847","midgroundForeground":"#ffffff","composerRing":"#075847","destructive":"#ae2342","destructiveForeground":"#ffffff","sidebarBackground":"#eff6f0","sidebarBorder":"#638177","userBubble":"#dcebe3","userBubbleBorder":"#638177"},"darkColors":{"background":"#0b1c20","foreground":"#effbf6","card":"#142c30","cardForeground":"#effbf6","muted":"#203d40","mutedForeground":"#bdd9d4","popover":"#142c30","popoverForeground":"#effbf6","primary":"#8de8c2","primaryForeground":"#0a2023","secondary":"#203d40","secondaryForeground":"#effbf6","accent":"#203d40","accentForeground":"#effbf6","border":"#789892","input":"#789892","ring":"#8de8c2","midground":"#8de8c2","midgroundForeground":"#0a2023","composerRing":"#8de8c2","destructive":"#ffa6ac","destructiveForeground":"#0a2023","sidebarBackground":"#0b1c20","sidebarBorder":"#789892","userBubble":"#203d40","userBubbleBorder":"#789892"},"customCSS":":root:is([data-hermes-theme=\"newmeta-sora-forest\"],[data-hermes-theme^=\"newmeta-sora-forest-accent-\"]) [data-sora-sky=\"newmeta-sora-forest\"] { pointer-events:none; }"};
const PLUM = {"name":"newmeta-sora-plum","label":"소라 · 자두빛 (IP 날씨 자동)","description":"선택 시 GeoJS IP 지역 추정 및 Open-Meteo 날씨 자동 조회 · 자두빛","colors":{"background":"#faf2f5","foreground":"#311e37","card":"#fffcfd","cardForeground":"#311e37","muted":"#f1e2ea","mutedForeground":"#55435b","popover":"#fffcfd","popoverForeground":"#311e37","primary":"#792d59","primaryForeground":"#ffffff","secondary":"#f1e2ea","secondaryForeground":"#311e37","accent":"#f1e2ea","accentForeground":"#311e37","border":"#896f87","input":"#896f87","ring":"#792d59","midground":"#792d59","midgroundForeground":"#ffffff","composerRing":"#792d59","destructive":"#a81937","destructiveForeground":"#ffffff","sidebarBackground":"#faf2f5","sidebarBorder":"#896f87","userBubble":"#f1e2ea","userBubbleBorder":"#896f87"},"darkColors":{"background":"#1c1427","foreground":"#fbf2ff","card":"#2c203b","cardForeground":"#fbf2ff","muted":"#3c2e4a","mutedForeground":"#d9c7e1","popover":"#2c203b","popoverForeground":"#fbf2ff","primary":"#ffb9c9","primaryForeground":"#271429","secondary":"#3c2e4a","secondaryForeground":"#fbf2ff","accent":"#3c2e4a","accentForeground":"#fbf2ff","border":"#957e9e","input":"#957e9e","ring":"#ffb9c9","midground":"#ffb9c9","midgroundForeground":"#271429","composerRing":"#ffb9c9","destructive":"#ffac94","destructiveForeground":"#271429","sidebarBackground":"#1c1427","sidebarBorder":"#957e9e","userBubble":"#3c2e4a","userBubbleBorder":"#957e9e"},"customCSS":":root:is([data-hermes-theme=\"newmeta-sora-plum\"],[data-hermes-theme^=\"newmeta-sora-plum-accent-\"]) [data-sora-sky=\"newmeta-sora-plum\"] { pointer-events:none; }"};
const PACK=[THEME,FOREST,PLUM]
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
// Korean seasons & celebrations are decorative, independent of forecast location.
const SORA_SEASONS={auto:'자동',spring:'봄',summer:'여름',autumn:'가을',winter:'겨울',off:'끄기'}
const SORA_OCCASIONS={fireworks:'새해 불꽃',kite:'설날 방패연',balloons:'어린이날 풍선',harvest:'추석 달토끼',star:'성탄의 별',meteor:'유성우',cranes:'두루미 떼',fireflies:'반딧불 군무'}
function koreaDate(now){
  const d=new Date(now+9*3600000)
  return {month:d.getUTCMonth()+1,date:d.getUTCDate(),hour:d.getUTCHours(),index:Math.floor(+d/86400000)}
}
function soraSeason(mode,now){
  if(mode&&mode!=='auto'&&Object.hasOwn(SORA_SEASONS,mode))return mode
  const {month}=koreaDate(now)
  return month<3||month===12?'winter':month<6?'spring':month<9?'summer':'autumn'
}
function soraFestival(now){
  const {month,date,hour}=koreaDate(now)
  if(month===12&&date===31&&hour>=18||month===1&&date===1&&(hour<2||hour>=18))return 'fireworks'
  if(month===5&&date===5)return 'balloons'
  if(month===12&&(date===24&&hour>=17||date===25))return 'star'
  // Reject a silent Gregorian fallback and leap months. Never guess a lunar date.
  if([1,2,9,10].includes(month))try{
    const f=new Intl.DateTimeFormat('ko-KR-u-ca-dangi',{timeZone:'Asia/Seoul',month:'numeric',day:'numeric'})
    if(f.resolvedOptions().calendar!=='dangi')return null
    const fields=Object.fromEntries(f.formatToParts(now).map(p=>[p.type,p.value]))
    if(fields.month==='1'&&fields.day==='1')return 'kite'
    if(fields.month==='8'&&fields.day==='15')return 'harvest'
  }catch{} // The fixed-date calendar remains usable without ICU lunar support.
  return null
}
function soraVisitor(view,roll){
  if(!view.rare||roll>=.10||view.storm)return null
  if(view.day)return ['autumn','spring'].includes(view.season)?'cranes':null
  if(view.season==='summer'&&['village','mill','lake','forest','plum','palace'].includes(view.kind))return 'fireflies'
  return view.clear?'meteor':null
}

// All times below are display time (Korea). The calendar still selects the
// active episode; only the vegetation is cross-painted at season boundaries.
const SORA_RETURNS={lake:'물새와 작은 물길',forest:'다시 만난 사슴 가족',plum:'둥지로 돌아온 새',mill:'무리에 합류한 기러기',jeju:'다시 만난 돌고래',palace:'두 왜가리의 인사'}
function keepsakeTitle(kind,event){
  if(event==='leaves')return '바람 따라 구르는 낙엽'
  if(event==='return'&&Object.hasOwn(SORA_RETURNS,kind))return SORA_RETURNS[kind]
  return null
}
function keepsakeChoices(kind){return Object.hasOwn(SORA_RETURNS,kind)?['return','leaves']:['leaves']}
function seasonBlend(mode,now){
  if((mode&&mode!=='auto')||!Number.isFinite(now))return null
  const local=now+32400000,year=new Date(local).getUTCFullYear(),day=86400000
  for(const [month,from,to] of [[2,'winter','spring'],[5,'spring','summer'],[8,'summer','autumn'],[11,'autumn','winter']]){
    const t=((local-Date.UTC(year,month,1))/day+7)/14
    if(t>0&&t<1)return {from,to,amount:t*t*(3-2*t)}
  }
  return null
}
const SORA_MARKS={snow:'새 눈',tomorrow:'눈 온 다음 날',wet:'비 갠 뒤',drying:'마르는 땅',leaves:'낙엽 쌓임',turn:'계절 사이'}
function trialMark(id,season){
  const n=['spring','summer','autumn','winter'],at=Math.max(0,n.indexOf(season))
  if(id==='turn')return {blend:{from:n[at],to:n[(at+1)%4],amount:.5}}
  const snow=id==='snow'?1:id==='tomorrow'?.46:0,wet=id==='wet'?.94:id==='drying'?.28:0,leaves=id==='leaves'?.93:0
  return {mark:snow||wet||leaves?{snow,wet,leaves,shift:leaves?.34:0}:null}
}
function paintKeepsakeVisit(c,args,u){
  if(args.event==='return'&&keepsakeTitle(args.kind,args.event))paintReturn(c,args,u)
  if(args.event==='leaves')paintLeafWind(c,args,u)
}

// A return is one new visit per print, independent of the chapter on the bookmark.
// The player supplies the tile transform, both fades and the ten-second clock.
function paintReturn(c,{kind,w,H,day,season,wind},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1)return
  if(!['lake','forest','plum','mill','jeju','palace'].includes(kind))return
  const {min,max,sin,cos,PI}=Math,s=min(w,H)/100
  const air=Number.isFinite(wind)?max(-1,min(1,wind/40)):0
  const ink=day?'#20394c':'#15253f',paper=day?'#fff7de':'#e3f2ff',gold=day?'#ffb743':'#ffd183'
  const foam=day?'#e1fffa':'#b9edff',slate=day?'#63869b':'#799cb9',rust=day?'#ac5032':'#bb6250'
  const leaf=season==='winter'?'#bfdcdd':season==='autumn'?'#e7994d':season==='summer'?'#68a779':'#abd473'
  function ease(a,b,t=u){const p=min(1,max(0,(t-a)/(b-a)));return p*p*(3-2*p)}
  function pulse(a,b,d,e,t=u){return ease(a,b,t)*(1-ease(d,e,t))}
  function at(x,y,k=1,dir=1){c.save();c.translate(x,y);c.scale(dir*k,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  function stroke(col,d){c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function oval(col,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);fill(col)}
  function cut(col,...p){
    c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(col)
  }
  function line(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);stroke(col,d)
  }
  function slip(col,x,y,a,b,X,Y,h){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b-h,X,Y);c.quadraticCurveTo(a,b+h,x,y);fill(col)
  }
  c.save();c.lineCap='round';c.lineJoin='round'
  if(kind==='lake'){
    // Two ducklings fan out in depth. Re-sample their tracks behind them so
    // the old forks stay in the lake, rather than swinging with the birds.
    const room=min(.21*w,.228*w-12.65*s)
    function lane(i,t){
      const fork=pulse(.09,.45,.59,.95,t),near=i===2
      const dx=i?(near?10.3-4.85*ease(.24,.85,t):7.3-3*fork):0
      const dy=i?(near?1.83+1.95*fork:-1.21-2.79*fork):.43*sin(7*t)
      return [.585*w-room*(1-t)-s*dx,.812*H+s*(dy+.13*sin(31*t+2*i))]
    }
    for(const i of [1,0,2]){
      const [x,y]=lane(i,u),k=s*(i===1?.62:i?.71:1)
      const [a,b]=lane(i,max(0,u-.14)),[X,Y]=lane(i,max(0,u-.3))
      at(x,y,k)
      for(const side of [-1,1]){
        const tip=(X-x)/k-3.31,h=(Y-y)/k+side*1.83,m=(a-x)/k-2,n=(b-y)/k+side*.97
        slip(ink+'89',1,.07,m,n+.19,tip,h,.48)
        slip(foam,1,0,m,n,tip,h,.25)
        slip(foam,tip+.47,h+.43,tip+1.69,h+.16,tip+3.26,h+.21,.22)
      }
      oval(ink+'71',-.27,.22,i?2.69:3.48,.41)
      const dip=.15*sin(24*u+i)+.54*pulse(.5+i*.08,.57+i*.08,.6+i*.08,.67+i*.08)
      if(!i){
        cut(ink,-4.55,-2.52,-.7,-1.63,.42,0,-2.77,-.37)
        c.beginPath();c.moveTo(-3.76,-1.78);c.quadraticCurveTo(-1.3,-2.83,2.79,-1.94)
        c.quadraticCurveTo(3.9,.15,.29,.06);c.quadraticCurveTo(-2.62,.15,-3.76,-1.78);fill(paper)
        c.beginPath();c.moveTo(.1,-2.04);c.lineTo(1.33,-3.52+dip);c.lineTo(2.68,-3.12+dip)
        c.quadraticCurveTo(4.46,-.34,1.81,-.13);c.quadraticCurveTo(.36,-.39,.1,-2.04);fill(rust)
        slip(ink,-3.83,-1.76,-.53,-1.13,1.2,-1.61,1.19)
        slip('#4377bb',-3.54,-1.52,-2.17,-.92,-.66,-1.13,.47)
        slip('#b2ab96',-3.3,-1.79,-.04,-3,1.27,-1.51,.83)
        line(paper,.32,1.1,-3.08+dip,1.89,-2.54+dip,2.91,-2.86+dip)
      }else{
        cut(rust,-3.18,-2.25,-.2,-1.23,-1.49,-.16)
        oval(gold,0,-1.21,2.48,1.31)
        slip('#a6613d',-2.45,-1.72,-.62,-2.31,1,-1.27,1.14)
        slip(paper,-1.93,-.97,.06,.1,2.24,-.61,.59)
      }
      at(i?1.44:1.99,(i?-2.74:-3.81)+dip);c.rotate(.38*dip)
      oval(i?gold:day?'#106057':'#268381',0,0,1.41,1.29)
      slip(i?rust:'#75c99d',-1.18,-.66,-.41,-1.86,1.32,-.32,.41)
      if(i)slip(ink,-1.27,-.05,-.14,-.48,.64,-.16,.42)
      cut(i?'#e57932':gold,1.21,-.24,i?2.42:3.06,.09,i?2.14:2.89,.41,1.16,.29)
      oval(paper,.54,-.24,.29);oval(ink,.61,-.23,.19);c.restore()
      slip(foam,-3.16,.08,.73,.26,3.45,-.04,.21);c.restore()
    }
  }else if(kind==='forest'){
    // On the right bank the grown, still spotted yearling now leads. It
    // springs up the slope, looks back and waits for the doe to catch up.
    const hop=ease(.13,.4),wait=pulse(.34,.46,.59,.73),go=ease(.65,1)
    const unit=min(.00925*w,s),run=min(.031*w,7*s),hill=dx=>.868*H-.47*min(H,w)*dx/w
    for(const young of [false,true]){
      const walk=young?.58*hop+.42*go:.69*ease(.04,.61)+.31*go
      const k=unit*(young?.92:1.07),dx=(young?8.51:0)*unit+run*walk
      const x=.844*w+dx,y=hill(dx)
      const jump=young?sin(PI*hop):0,stride=sin(walk*PI*5)*(1-.69*wait),beat=sin(21*u+Number(young))
      const coat=young?'#e5a35f':day?'#bb6738':'#cd8054',shade=young?'#a45837':'#864431'
      at(x,y,k);oval(ink+'8c',0,.02,3.37-.68*jump,.35)
      c.translate(0,-2.31*jump)
      for(const side of [-1,1])for(const end of [-1,1]){
        const X=end*1.61+side*.34,foot=X+end*(.83*stride*side+1.08*jump)
        const knee=X-end*.38+.41*stride*side,Y=-.15-.56*max(0,side*end*cos(walk*PI*5))-.47*jump
        cut(side<0?shade:coat,X-.39,-3.79,X+.47,-3.62,knee+.2,-1.92,foot+.12,Y,foot-.15,Y,knee-.21,-1.9)
        cut(ink,foot-.16,Y-.23,foot+.13,Y-.21,foot+.29,Y+.13,foot-.19,Y+.14)
      }
      at(-2.38,-4.14);c.rotate(.31*beat)
      slip(paper,.19,.55,-.76,.07,-1.16,-1.03,.84);c.restore()
      const back=-5.36+.12*beat
      c.beginPath();c.moveTo(-2.61,-3.18);c.bezierCurveTo(-3.36,back,-.78,back,2.04,-4.91)
      c.bezierCurveTo(3.65,-2.18,.39,-2.06,-1.01,-2.58);c.lineTo(-2.23,-2.36);fill(coat)
      slip(paper,-1.87,-2.82,.43,-2.49,2,-3.11,.45)
      slip(gold,-2.63,-4.35,-1.03,back-.29,1.83,-4.92,.21)
      if(young)for(let j=0;j<7;j++)oval(paper,-1.96+j*.48,-4.36+(j%2)*.57+.09*sin(j),.16)
      const turn=young?wait:0,face=cos(PI*turn),head=1.82+.85*face
      const high=-7.39+.18*beat-.44*wait-.51*jump
      cut(coat,.57,-4.48,head-.5,high,head+.56,high,2.51,-3.56,1.84,-2.99)
      cut(paper,head+.41,high+.27,head+.69,high+.34,2.51,-3.56,2.13,-3.88)
      at(head,high);c.rotate(.1*beat-.14*jump)
      for(const side of [-1,1]){
        at(side*.34,-.43,1,side);c.rotate(.19*sin(27*u+side))
        slip(coat,-.17,.18,.12,-.67,1.1,-1.82,.97)
        slip('#f5bc9c',.01,-.1,.32,-.65,.89,-1.51,.44);c.restore()
      }
      oval(coat,0,0,.97,.9)
      cut(coat,.51*face,-.69,1.94*face,.17,1.55*face,.74,-.34*face,.54)
      slip(paper,-.31*face,.51,1.27*face,.75,1.83*face,.41,.37)
      oval(ink,1.82*face,.29,.25,.2);oval(ink,.39*face,-.16,.21);oval(paper,.4*face,-.23,.068)
      c.restore();c.restore()
    }
    // Blades part under the second set of hooves.
    for(let j=0;j<8;j++){
      const p=j/7,v=sin(14*u+j)+air,bend=.89*pulse(.21+.36*p,.4+.36*p,.48+.36*p,.63+.36*p)
      const dx=p*(8.51*unit+run)
      at(.844*w+dx,hill(dx),unit)
      slip(leaf,-.3,.33,.01,-1.14,1.02+bend+.34*v,-1.64+.55*bend,.54)
      slip('#488778',.16,.37,-.56,-.1,-1+.24*v,-.94,.45);c.restore()
    }
  }else if(kind==='plum'){
    // Same point on the permanent right quadratic as the old flowering spur.
    const q=.84,x=w+2-min(.29*w,.84*H)*q*(.82+.18*q),y=H*(.63-.28*q*(1.56-.56*q))
    const land=ease(.03,.49),tuck=pulse(.52,.66,.72,.81),press=pulse(.8,.86,.88,.94)
    const bounce=.42*sin(PI*ease(.47,.59))+.1*sin(11*u)*(1+.4*air)
    at(x,y,s)
    line(ink,.51,0,0,-5.69,2.6+bounce,-16,.79+bounce)
    line(ink,.26,-1.8,.75,-5.4,.57,-6.32,-2.21+bounce)
    slip(leaf,-5.68,-.84,-5.18,-2.71,-3.13,-2.62+air*.3,.87)
    slip(leaf,-14,.92,-15.43,.79,-17.58,-.97+air*.33,.86)
    c.translate(-9,bounce)
    c.beginPath();c.moveTo(-4.49,-1.21);c.quadraticCurveTo(0,-2.96,4.4,-1.26)
    c.bezierCurveTo(2.84,2.19,-2.89,2.12,-4.49,-1.21);fill('#744332')
    oval(ink,0,-1.09,4.16,.76)
    for(let j=0;j<6;j++){
      const side=j%2?1:-1,h=.31*j
      line(j%3?'#d9914f':gold,.24,side*(4.63-h),-1.58+h,side*2,1.56,-side*(3.84-h),-.76+h*.61)
    }
    // The stem is held at its fork. At the low point of the first nod the
    // bill releases it; the bird can lift away and tamp it in a second time.
    const glide=(1-land)*min(.31*w/s,48),flap=sin(19*PI*u)*(1-ease(.38,.53))
    const X=-5.55-glide,Y=.97-(1-land)*.11*H/s-4.6*sin(PI*land)
    at(X,Y,1.21)
    for(const side of [-1,1])line(ink,.18,.44*side,-1,.39*side,-.31,.48*side+.28,-.09)
    const nod=tuck+.91*press
    c.rotate(-.08+.46*nod)
    cut(ink,-1.03,-1.91,-4.63,-3.05,-4.19,-2.19,-4.6,-2.09,-1.24,-.84)
    slip('#8ad5ce',-4.4,-2.79,-2.44,-2.11,-1.33,-1.45,.28)
    oval('#31838b',-.05,-1.76,2.19,1.59)
    slip(paper,-1.44,-.85,.69,-.16,1.87,-2.12,1.16)
    at(.26,-2.1);c.rotate(.91*flap-.23)
    c.beginPath();c.moveTo(.36,.08);c.quadraticCurveTo(-.51,-1.79,-4.03,-.89)
    c.lineTo(-3.21,-.36);c.lineTo(-3.72,-.31);c.lineTo(-2.74,.26);c.lineTo(-3.21,.42)
    c.quadraticCurveTo(-.34,1.48,.36,.08);fill(ink)
    slip('#65b5b2',-3.59,-.85,-1.43,-1.11,.25,-.05,.61)
    slip(paper,-2.97,-.3,-1.69,-.04,-.68,-.04,.23);c.restore()
    oval(ink,1.23,-3.07,1.33,1.24);slip(paper,.23,-3.06,1.23,-2.4,2.4,-3.02,.68)
    oval(paper,1.71,-3.41,.29);oval(ink,1.78,-3.41,.19)
    cut(gold,2.34,-3.26,3.49,-2.92,2.32,-2.68)
    c.restore()
    const angle=-.08+.46*(u<.66?tuck:1),tilt=-.46+.48*tuck+.05*sin(29*u)*(1-land)
    at(X+1.21*(3.37*cos(angle)+2.92*sin(angle)),Y+1.21*(3.37*sin(angle)-2.92*cos(angle)))
    c.rotate(u<.66?tilt:.02)
    line('#60392b',.31,-3.83,-.82,-.17,.26,4.38,-.41)
    line('#edaf5a',.16,-3.79,-.88,-.17,.17,4.37,-.48)
    line('#905036',.23,1.14,-.14,2.14,-.48,2.95,-1.44)
    slip('#dfa052',2.44,-.93,3.1,-1.84,4.19,-1.81,.53)
    c.restore();c.restore()
  }else if(kind==='mill'){
    // Rank three on the high side falls a full two places behind, then
    // doubles its wing beat. The whole chevron levels above the swept disc.
    const lag=pulse(.12,.43,.48,.81),lead=w*(.27+.65*u)
    const level=.211*H+.083*H*(1-pulse(.01,.21,.68,.97))
    for(let i=0;i<7;i++){
      const rank=Math.ceil(i/2),side=i%2?1:-1,last=i===6,late=last?lag:0
      const x=lead-(rank*5.87+11.25*late)*s,y=level+(2.06*rank*side-.57*late+.18*sin(21*u-i))*s
      const wing=sin(PI*(14*u+(last?4*ease(.44,.79):0))-.76*i),body=day?ink:paper
      at(x,y,s*(1.09-.051*rank));c.rotate(-.035*late+.03*air)
      cut(slate,-.76,.09,-.13,-.86*wing,.84,-1.7*wing,1.42,-1.81*wing,.53,-.58*wing,.23,.13)
      c.beginPath();c.moveTo(-2.37,.19);c.quadraticCurveTo(-1.25,-.57,.55,-.29)
      c.quadraticCurveTo(1.16,-.24,1.62,-.69);c.quadraticCurveTo(2.62,-1.13,2.45,-.29)
      c.lineTo(1.61,-.16);c.quadraticCurveTo(.1,.96,-2.37,.19);fill(body)
      cut(gold,2.31,-.66,3,-.47,2.37,-.37)
      slip(day?paper:ink,1.74,-.64,1.87,-.16,2.2,-.33,.24)
      const b=1.94*wing
      cut(body,.17,-.07,-.77,b*.81,-2.56,b,-2.23,b*.72,-2.66,b*.68,-1.12,b*.34,-.81,.25)
      slip(day?'#516b7a':'#91b2cb',-2.29,b*.88,-.93,b*.8,-.39,.08,.18);c.restore()
    }
  }else if(kind==='jeju'){
    // No leap: draw the whole swimmer, with a travelling bend from rostrum
    // to flukes and a separate strip of foam where it breaks the surface.
    for(const calf of [false,true]){
      const k=s*(calf?.72:1),t=u-(calf?.139:0),roll=pulse(.13,.34,.46,.63,t)
      const lift=pulse(.49,.621,.65,.752,t),beat=sin(32*t),dip=ease(.426,.639,t)
      const x=w*(.724+.201*u)-(calf?8.36:0)*s,y=.797*H+(calf?3.55:0)*s
      const back=3.28-3.53*roll+.21*beat,nose=back+.15+1.29*dip
      const tail=2.48+.51*beat-1.96*roll-4.79*lift,bend=tail*.69+back*.31
      const dark=day?'#164560':'#74bad5',light=day?'#6eb8c5':'#b6e6f3'
      at(x,y,k)
      c.save();c.globalAlpha*=.68+.32*max(roll,lift)
      c.beginPath();c.moveTo(-4.64,tail-.26);c.quadraticCurveTo(-3.59,bend-.36,-1.14,back-1.32)
      c.quadraticCurveTo(-.72,back-1.76,-1.64,back-2.97);c.quadraticCurveTo(-.14,back-2.76,.57,back-1.43)
      c.bezierCurveTo(1.63,back-1.53,3.69,nose-1.31,4.01,nose-.26)
      c.quadraticCurveTo(5.65,nose-.35,5.19,nose+.08);c.quadraticCurveTo(4.65,nose+.48,3.49,nose+.55)
      c.bezierCurveTo(.64,back+2.11,-2.57,bend+1.24,-4.64,tail+.29);fill(dark)
      slip(light,-4.1,tail,-.09,back-1.82,3.97,nose-.26,.64)
      slip(foam,-3.48,bend+.71,1.04,back+1.36,4.88,nose+.19,.53)
      cut(dark,.24,back+.22,1.22,back+.62,-.95,back+2.12,-.79,back+1.36)
      oval(ink,3.28,nose-.21,.19);oval(paper,3.34,nose-.27,.069)
      at(-4.51,tail);c.rotate(.38-.99*lift+.22*beat);c.scale(1,.64+.64*lift)
      c.beginPath();c.moveTo(.38,.12);c.quadraticCurveTo(-.49,-1.65,-2.72,-1.68)
      c.lineTo(-1.63,-.14);c.lineTo(-2.55,1.51);c.quadraticCurveTo(-.77,1.54,.38,.12);fill(dark)
      slip(foam,-2.59,-1.59,-1.16,-1.45,.02,-.21,.19)
      c.restore();c.restore()
      const surface=max(roll,lift)
      if(surface>0){
        at(-4.24*lift,0);c.globalAlpha*=surface
        slip(foam,-5.34,.13,-.42,-.1,4.37,.06,.29)
        slip(foam,-4.78,.94,-2.61,.6,1.68,.51,.19);c.restore()
      }
      // The little fan stays at the point where each tail slipped under.
      const p=(t-.7)/.079
      if(p>0&&p<1){
        at(-4.52-(t-.7)*.201*w/k,0);c.globalAlpha*=1-p*p
        for(const j of [-2,-1,1,2])oval(foam,j*(.38+p),-p*(1-p)*(9-j*j),.15,.29)
        c.restore()
      }
      c.restore()
    }
  }else if(kind==='palace'){
    // One waits in the shallows. Its mate brakes with splayed primaries,
    // folds them, then answers the first bow before setting down a foot.
    for(const mate of [false,true]){
      const k=s*(mate?.96:1),dir=mate?-1:1,flight=mate?1-ease(0,.402):0
      const X=.432*w-dir*7.88*s,Y=.814*H+(mate?.62:0)*s
      const bow=mate?pulse(.573,.66,.69,.806):pulse(.47,.583,.64,.755)
      const tap=mate?sin(PI*ease(.699,.797)):.62*sin(PI*ease(.655,.744)),open=mate?1-ease(.4,.555):0
      const flap=open*(.82+.59*sin(12*PI*u))
      at(X,Y,k,dir)
      c.save();if(mate)c.globalAlpha*=ease(.32,.402)
      for(let j=0;j<3;j++){
        const a=.31*sin(25*u+j),b=.28+j*.61
        slip(j===1?ink+'86':paper+'96',-2.82+a,b,a,b+.17,2.09+a,b+.09,.41-.07*j)
      }
      c.restore()
      for(const contact of mate?[.402,.797]:[.744]){
        const p=(u-contact)/.127
        if(p<=0||p>=1)continue
        c.save();c.globalAlpha*=(1-p)*ease(0,.11,p)
        for(const r of [1+5.91*p,.53+4.36*p]){
          c.beginPath();c.ellipse(.86,0,r,r*.21,0,.22,2*PI-.25);stroke(foam,.19)
        }
        c.restore()
      }
      c.translate(-flight*.271*w/k,-flight*.395*H/k)
      for(const side of [-1,1]){
        const foot=.86*side-5.44*flight,up=(side===1?tap:0)+flight*3.44
        line(ink,.26,side*.51,-4.39,.3*side-1.52*flight,-2.3,foot,-up)
        cut(gold,foot-.15,-up-.17,foot+.77,-up,foot-.16,.09-up)
      }
      const h=-4.21+.39*bow+.19*sin(23*u)*flight
      at(0,h)
      cut(ink,-4.22,1.02,-1.83,-1.23,1.49,-.39)
      c.beginPath();c.moveTo(-3.38,.56);c.quadraticCurveTo(-1.3,-1.77,2.33,-1.15)
      c.bezierCurveTo(3.53,.79,.41,2.42,-3.38,.56);fill(paper)
      const neck=3.03+1.2*bow-.61*flight,top=-4.83+2.92*bow+.15*sin(14*u)-.24*flight
      c.beginPath();c.moveTo(1.81,.16);c.bezierCurveTo(4.08,-2.39,.12,top+.53,neck,top)
      stroke(ink,1.13);stroke(paper,.86)
      at(neck,top);c.rotate(.31*bow-.06)
      oval(paper,0,0,1.17,.74);slip(ink,-2.48,.2,-1.13,-.99,.83,-.48,.39)
      cut(gold,.84,-.23,3.57,.37,.83,.24);oval(ink,.44,-.13,.21);oval(gold,.45,-.15,.095)
      c.restore()
      at(1.51,-.48);c.rotate(.18+.54*flap)
      c.beginPath();c.moveTo(.61,.09);c.quadraticCurveTo(-1.32,-1.72,-4.32-2.55*open,-.16-2*flap)
      for(let j=0;j<5;j++){
        const a=-4.31+j*.39-open*(2.67-j*.21),b=-.08+j*.28-flap*(2.21-j*.47)
        c.lineTo(a,b);c.lineTo(a+.94+.6*open,b+.08)
      }
      c.quadraticCurveTo(-.03,1.22,.61,.09);fill(slate)
      slip(paper,-4.03-2.48*open,-.19-1.94*flap,-1.42,-1.43,.34,.04,.57)
      slip(ink,-3.86-2.37*open,.39-1.02*flap,-1.74,.08,-.13,.56,.27)
      c.restore();c.restore();c.restore()
    }
  }
  c.restore()
}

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

// A ten-second paper miniature. The caller supplies the world transform and fade.
function paintSpecial(c,{kind,w,H,day,event},u){
  if(!(w>0&&H>0&&u>=0&&u<=1))return
  const {PI,min,max,sin,cos}=Math,s=min(w/72,H/96,12),turn=2*PI*u
  const ink=day?'#263c51':'#192944',paper=day?'#fff5d9':'#d4e5f1',ivory='#fffbd7'
  const red=day?'#cd5846':'#cf6266',blue=day?'#397d91':'#5489a9',gold=day?'#f7b453':'#ffcf80'
  const jade=day?'#438574':'#64aaa1',thread=day?'#304b6599':'#d4e5f1a8'
  // Keep the rising silhouettes in the gap between the plum boughs, beside
  // Gyeonghoeru's roof, or between the tall buildings in the city prints.
  const lane=({plum:.601,palace:.818,seoul:.637,manhattan:.713,fuji:.645})[kind]??.747
  const ease=t=>{t=min(1,max(0,t));return t*t*(3-2*t)}
  function at(x,y,k=s){c.save();c.translate(x,y);c.scale(k,k)}
  function path(xy){c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])}
  function fill(col){c.fillStyle=col;c.fill()}
  function stroke(col,d){c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function cut(col,...xy){path(xy);c.closePath();fill(col)}
  function line(col,d,...xy){path(xy);stroke(col,d)}
  function oval(col,x,y,a,b=a,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,2*PI);fill(col)}
  function halo(col,x,y,r){
    const g=c.createRadialGradient(x,y,0,x,y,r)
    g.addColorStop(0,col+(day?'80':'ac'));g.addColorStop(.38,col+(day?'27':'42'));g.addColorStop(1,col+'00')
    oval(g,x,y,r)
  }
  c.save();c.lineCap='round';c.lineJoin='round'
  if(event==='fireworks'){
    // The lower row of each bloom is a few broken slips of colour, not a
    // second burst. Clear the decks, Jeju headland, and the mill footbridge.
    const [left,right,water]=({
      lake:[.396,.562,.753],forest:[.361,.697,.759],plum:[.485,.665,.754],
      seoul:[.55,.708,.836],busan:[.288,.684,.76],manhattan:[.626,.752,.818],
      village:[.288,.638,0],mill:[.809,.87,.823],jeju:[.578,.862,.758],
      palace:[.231,.764,.784],paris:[.632,.824,.75],fuji:[.535,.668,.731]
    })[kind]??[.32,.71,0]
    const colors=day?['#d57633','#ca5862','#368893','#df8845']:['#ffcd80','#ffa6a4','#a1ebe2','#ffce89']
    for(const [i,start] of [-.05,.169,.408,.638].entries()){
      const t=(u-start)/.41
      if(t<=0||t>=1)continue
      const col=colors[i],x=w*(i%2?right:left),y=H*(i%2?.207:.261)
      // Allow for the wash extending 16% past the sparks on narrow prints.
      const r=min([7.4,9.1,6.6,8.4][i],min(x,w-x)/(1.16*s)),spread=1-(1-t)**3,drop=3.6*t*t
      const lag=max(0,t-.13),tail=1-(1-lag)**3
      c.save();c.globalAlpha*=ease(t/.25)*(1-ease((t-.46)/.54))
      at(x,y)
      halo(col,0,drop,r*(.44+.72*spread))
      for(let j=0;j<30;j++){
        const a=2*PI*j/30+.41*i,d=r*(j%3?.91+.09*sin(j*7.19):.53),dx=d*cos(a),dy=d*sin(a)
        const X=dx*spread,Y=dy*spread+drop
        c.beginPath();c.moveTo(dx*tail,dy*tail+3.6*lag*lag)
        c.quadraticCurveTo(X-1.5*dx*(1-t)**2*(t-lag),Y-(1.5*dy*(1-t)**2+3.6*t)*(t-lag),X,Y)
        stroke(col+'b5',.19)
        oval(j%3?col:ivory,X,Y,j%3?.225:.18)
        if(j%2===0)oval((day?col:ivory)+'a6',dx*tail*.86,dy*tail*.86+3.6*lag*lag,.13)
      }
      c.restore()
      if(water){
        at(x,H*water,s*(kind==='mill'?.57:1))
        c.globalAlpha*=day?.44:.63
        for(let j=0;j<11;j++){
          const a=j*.45+.012*j*j,b=sin(3.76*j+turn*1.6)*1.45*spread
          const d=(.53+spread*1.63)*(.69+.26*cos(4.5*j+turn*2))
          line(j%4?col:ivory,.23-j*.01,b-d,a,b+d,a)
        }
        c.restore()
      }
      c.restore()
    }
  }else if(event==='kite'){
    for(let i=1;i>=0;i--){
      const phase=turn*1.62+i*1.7,tint=i?blue:red,tip=i?red:blue
      at(w*lane+s*((i?-7.3:4.3)+2.25*sin(phase)),H*(i?.254:.174)+s*1.54*cos(phase*1.27),s*(i?.76:1))
      c.rotate(.21+.17*sin(phase+.7))
      c.beginPath();c.moveTo(0,1.51);c.quadraticCurveTo(-2,9,-11+sin(phase),15.5);stroke(thread,.115)
      // The bow bends the head of the shield. Leave actual sky in the vent.
      c.beginPath();c.moveTo(-2.94,-3.64);c.quadraticCurveTo(0,-4.62,2.94,-3.64)
      c.lineTo(2.78,3.84);c.lineTo(-2.78,3.84);c.closePath()
      c.moveTo(1.04,0);c.ellipse(0,0,1.04,1.04,0,0,2*PI)
      c.fillStyle=paper;c.fill('evenodd');stroke(ink+'a1',.14)
      c.beginPath();c.moveTo(-2.94,-3.64);c.quadraticCurveTo(0,-4.62,2.94,-3.64)
      c.lineTo(2.91,-2.32);c.lineTo(-2.91,-2.32);fill(tint)
      line(gold,.29,-2.88,-2.11,2.88,-2.11)
      for(const side of [-1,1]){
        cut(tip,side*2.84,1.13,side*2.78,3.84,side*.51,3.84)
        line(ink+'90',.12,side*2.94,-3.64,side*.71,-.92)
        line(ink+'90',.12,side*2.78,3.84,side*.68,.91)
        line(ink+'90',.12,0,side*1.13,0,side*3.77)
        line(tint,.22,side*1.06,0,side*2.85,0)
        // A travelling bend rather than rotating the tails with the kite.
        let x=side*2.72,y=3.79
        for(let j=1;j<=6;j++){
          const b=side*2.72-j*.47+(.38+j*.17)*sin(phase*2+side-j*1.14),a=y+1.26
          cut([tint,gold,tip,paper][j%4],x-.27,y,x+.27,y,b+.25,a,b-.25,a)
          x=b;y=a
        }
      }
      c.beginPath();c.ellipse(0,0,1.16,1.16,0,0,2*PI);stroke(tint,.25)
      c.restore()
    }
  }else if(event==='balloons'){
    const bunch=[[-2.21,-3.2,blue],[2.13,-3.63,gold],[-3.7,.14,jade],[3.63,.47,day?'#9b78af':'#b691c5'],[0,1,red]]
    at(w*(lane-.055+.097*u)+s*1.54*sin(turn),H*(.353-.188*u)+s*.65*sin(turn*2))
    c.rotate(.073*sin(1.7*turn))
    const knots=bunch.map(([x,y,col],i)=>[x+.35*sin(turn*2+i),y+.43*cos(turn*2.2+i),col])
    for(const [x,y] of knots){
      const angle=x*.057
      c.beginPath();c.moveTo(x-2.62*sin(angle),y+2.62*cos(angle));c.quadraticCurveTo(.64*x-.78,6.75,0,9.39);stroke(thread,.14)
    }
    for(const [x,y,col] of knots){
      at(x,y,1);c.rotate(x*.057)
      cut(col,0,2.34,-.45,3.08,.46,3.08)
      c.beginPath();c.moveTo(0,2.72);c.bezierCurveTo(-3.79,.32,-2.71,-2.86,0,-2.86)
      c.bezierCurveTo(2.71,-2.86,3.79,.32,0,2.72);fill(col)
      c.beginPath();c.moveTo(1.67,-1.98);c.quadraticCurveTo(3.35,.15,0,2.72);c.quadraticCurveTo(2,.17,1.67,-1.98);fill(ink+'3d')
      oval(ivory+'bd',-.88,-1.53,.33,.75,.64);oval(ivory+'9d',-1.41,-.62,.19);c.restore()
    }
    for(const side of [-1,1]){
      const x=side*1.2+sin(turn*2+side)
      c.beginPath();c.moveTo(0,9.39);c.bezierCurveTo(side*2.1,10.8,-1.5,11.7,x,13.4);stroke(side<0?gold:red,.32)
      oval(red,side*.76,9.25,.87,.43,-side*.36)
    }
    oval(gold,0,9.39,.43);c.restore()
  }else if(event==='harvest'){
    // A lit paper rabbit in profile, with hoops, a plum blossom and a silk fringe.
    const rim='#c47b40',silk=day?'#ffe7a4':'#ffda86',petal='#f69a79'
    at(w*(lane+.024*sin(turn*1.2)),H*(.371-.19*u)+.42*s*sin(2*turn))
    c.rotate(.074*sin(1.8*turn));halo(gold,0,-.65,8.35)
    for(const [x,y,r] of [[-.93,-5.31,-.19],[.62,-5,.51]]){
      oval(rim,x,y,.86,2.85,r);oval(silk,x,y,.73,2.69,r);oval(petal,x,y,.36,2.11,r)
    }
    oval(rim,3.34,1.4,1.03);oval(ivory,3.34,1.4,.9)
    oval(rim,.34,1.03,3.29,2.85);oval(silk,.34,1.03,3.13,2.71);oval(ivory,.13,1,2.4,2.56)
    for(const y of [.39,1.48,2.45]){
      c.beginPath();c.moveTo(-2.42,y);c.quadraticCurveTo(0,y+.68,3.06,y);stroke(rim+'78',.12)
    }
    oval(silk,-1.71,3.23,1.59,.61);oval(ivory,-1.94,3.09,1.21,.41)
    oval(rim,-1.04,-1.96,2.57,2.3,-.18);oval(ivory,-1.04,-1.96,2.42,2.17,-.18)
    oval(ink,-2.2,-2.32,.26);oval(red,-3.5,-1.52,.24,.18);oval(petal,-1.48,-1.42,.55,.31)
    line(red,.44,-2.42,-.13,-1.06,.25,.75,-.45)
    for(let j=0;j<5;j++)oval(red,.52+.48*cos(1.257*j),-.41+.48*sin(1.257*j),.36)
    oval(gold,.52,-.41,.28);line(rim,.41,-1.46,3.85,1.69,3.85)
    at(.13,3.9,1);c.rotate(.24*sin(2*turn+.48));line(rim,.17,0,0,0,1.08);oval(gold,0,1.03,.42)
    for(let j=-2;j<=2;j++)line(j%2?petal:red,.22,0,1.27,j*.32,3.49-.15*Math.abs(j))
    c.restore();c.restore()
  }else if(event==='star'){
    // The tip of a snow-dusted pine bough carries a folded brass star.
    const pine=day?'#275e5a':'#356569',frost=day?'#fffaf0':'#b8d5e6'
    at(w,H*.123)
    line('#75493d',.55,0,0,-5,.24,-11,1.55,-18,1.98)
    for(let j=0;j<8;j++){
      const x=-1.7-j*2.05,y=j<2?.15:.25+min(1.3,(-x-5)*.22)+max(0,-x-11)*.063
      at(x,y,1);c.rotate((j%2?-.49:.52)+.035*sin(turn*1.4+j*.4))
      const d=4.38+.66*cos(j)
      line(pine,.28,0,0,-d,.12)
      for(let k=0;k<6;k++)for(const side of [-1,1]){
        const a=-k*d/6,b=side*(1.49-k*.15)
        cut(side>0?pine:jade,a,-.09,a-2.08,b,a-.67,.14)
      }
      if(j%2)line(frost,.27,-.85,-.81,-2.46,-.72,-4,-.47)
      c.restore()
    }
    for(const [x,y] of [[-4,.83],[-5.16,1.28],[-4.09,1.96],[-13.21,1.77],[-14.27,1.04],[-14.48,2.27]]){
      oval(red,x,y,.68);oval(ivory+'c1',x-.2,y-.22,.17)
    }
    at(-16,1.87,1);c.rotate(.126*sin(turn*1.53))
    line(gold,.17,0,0,0,5.54);oval(red,0,3.53,.54);oval(gold,0,4.46,.35)
    c.translate(0,10.24);halo(gold,0,0,7.56)
    const facets=day?['#ffdf87','#e09939','#ffe9a5','#c58233']:['#ffec9a','#e8a84e','#fff4bf','#d18e44']
    const point=i=>{const r=i%2?2.27:4.98;return [r*sin(i*PI/5),-r*cos(i*PI/5)]}
    for(let i=0;i<10;i++)cut(facets[i%4],0,0,...point(i),...point(i+1))
    line(ivory,.15,...point(8),...point(9),...point(0),0,0,...point(2))
    oval(ivory,0,0,.42);c.restore();c.restore()
  }else if(event==='meteor'){
    // Each trail grows out of its own starting point. No full-sky flashes.
    const tail=day?'#35758a':'#a2d7f5',ice=day?'#fff3cd':'#effaff'
    for(const [i,x] of [.84,.48,.69,.94,.57,.76,.39,.89,.64].entries()){
      const t=(u+.074-i*.109)/.256
      if(t<=0||t>=1)continue
      const a=.128+.03*(i%3),dx=min(w*.31,H*.49)*(1-.08*(i%4)),dy=dx*(.4+.06*(i%2))
      const col=i%3?tail:gold,k=s*(i%3?.82:1.13),d=Math.hypot(dx,dy)*min(.53,t)/k
      at(w*x-dx*t,H*a+dy*t,k);c.globalAlpha*=sin(PI*t)
      c.rotate(-Math.atan2(dy,dx))
      cut(col+'5b',0,-.45,d,0,0,.45);cut(ice,0,-.17,d*.84,0,0,.17)
      halo(col,0,0,2.21);oval(ice,0,0,.47,.31)
      for(let j=1;j<=5;j++)oval(col,d*j*.105,sin(i+j*4)*.52,.31-j*.044,.09)
      c.restore()
    }
  }else if(event==='cranes'){
    // Five red-crowned cranes. Each follows the leader's arc a little later.
    const shade=day?'#94aabb':'#7e9bb3',tips=day?ink:'#52647f'
    // Pass farther away above the antennas, leaving room for both wing tips.
    const spires=kind==='manhattan'||kind==='seoul',k=spires?.72*s:s
    for(let i=4;i>=0;i--){
      const rank=Math.ceil(i/2),side=i%2?1:-1,beat=turn*5.43-i*.91
      const x=.085*w+21*k+(.83*w-21*k)*u-rank*9.26*k
      const y=H*((spires?.199:.257)-.058*sin(PI*x/w))
      at(x,y+k*(side*rank*2.51+.43*cos(beat)),k*(1-.11*rank))
      function wing(far){
        const lift=sin(beat+(far?.53:0)),h=3.41*lift-.54,dx=far?1.14:-1.54
        cut(far?shade:paper,1.05,0,dx*.46,h*.76-.55,dx-1.18,h-.58,dx-2.15,h+.31,dx-1.31,h*.65+.24,-1,.23)
        cut(tips,dx-.21,h-.36,dx-1.89,h-.74,dx-3.51,h+.19,dx-2.54,h+.07,dx-3,h+.56,dx-1.65,h+.42,dx-1.09,h*.7)
      }
      wing(true)
      for(const j of [-1,1])line(tips,.165,-1.31,.18,-3.51,.32+j*.13,-5.07,.47+j*.21)
      cut(tips,-.69,-.54,-3.12,.39,-1.24,.62)
      oval(paper,-.06,0,2.03,.69,-.06)
      line(tips,.52,1.45,.01,2.71,-.21,3.83,-.62)
      line(paper,.19,1.12,-.28,2.68,-.42,3.82,-.83)
      oval(paper,3.86,-.64,.61,.4,-.09);oval(red,3.81,-.98,.41,.21);oval(ink,4.13,-.69,.115)
      cut(day?'#bf7f38':gold,4.34,-.78,5.92,-.57,4.36,-.46)
      wing(false);c.restore()
    }
  }else if(event==='fireflies'){
    // Two eddies over the banks. The outer paths lag behind the inner ones.
    for(let i=0;i<19;i++){
      const far=i>=12,j=far?i-12:i,phase=j*2.4+(far?-.86:1)*turn*(.77+.081*(j%5))
      const cx=far?.797-.052*u:.17+.093*u,cy=far?.654:.702
      const x=w*cx+s*((4+j*.36)*cos(phase)+1.53*sin(phase*1.7))
      const y=H*cy+s*((4+j*.43)*sin(phase*2)*.68+2.37*cos(turn+j)-3.63*sin(PI*u))
      const glow=.64+.32*sin(turn*2.14+j*2.7),col=i%3?gold:day?'#94b94e':'#beed9c'
      at(x,y,s*(far?.72:1)*(.82+.21*sin(j*4)));c.globalAlpha*=glow
      halo(col,0,0,2.44);oval(col+'83',0,0,.78)
      c.rotate(.63*cos(phase));oval(ink,0,-.32,.22,.42)
      for(const side of [-1,1])oval(paper+'bf',side*.37,-.43,.18,.44,side*.84)
      oval(col,0,.1,.43);oval(ivory,0,.08,.25);c.restore()
    }
  }
  c.restore()
}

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
// UTC Unix ms, degrees north/east. The three days are local *mean* solar
// days (4 minutes per degree), not civil dates. No device clock or zone.
function localSolar(now,lat,lon){
  // Keep the short orbital series within roughly ten centuries of J2000
  // (UTC years 1000–3000); intended for modern dates, not historical timing.
  if(!Number.isFinite(now)||now < -30610224000000||now >= 32535216000000||
     !Number.isFinite(lat)||Math.abs(lat)>90||!Number.isFinite(lon)||Math.abs(lon)>180)
    throw new RangeError('Invalid solar time or coordinates')

  const {sin,cos,PI}=Math, rad=PI/180, seconds=86400
  const north=sin(lat*rad), horizontal=Math.abs(lat)===90?0:cos(lat*rad)
  const east=lon===-180?180:lon
  // Standard upper-limb sunrise: solar centre at -0.833° on a level horizon.
  // Elevation, terrain and actual refraction are unknown; grazing times in
  // particular can vary greatly. UTC approximates both UT1 and ephemeris time.
  const horizon=sin(-0.833*rad)
  function height(t){
    // Meeus low-precision apparent Sun, recomputed at each candidate instant.
    const d=t/seconds-10957.5, T=d/36525 // days, centuries since J2000 noon
    const mean=280.46646+T*(36000.76983+0.0003032*T)
    const anomaly=rad*(357.52911+T*(35999.05029-0.0001537*T))
    const centre=(1.914602-T*(0.004817+0.000014*T))*sin(anomaly)
      +(0.019993-0.000101*T)*sin(2*anomaly)+0.000289*sin(3*anomaly)
    const node=rad*(125.04-1934.136*T), nutation=-0.00478*sin(node)
    const lambda=rad*(mean+centre-0.00569+nutation)
    const tilt=rad*(23.4392911-T*(0.01300417+T*(0.000000164-0.000000504*T))+0.00256*cos(node))
    const sidereal=280.46061837+360.98564736629*d+T*T*(0.000387933-T/38710000)
    const theta=rad*(sidereal+nutation*cos(tilt)+east)
    // Sun direction dotted with the local zenith gives sin(altitude), without
    // division by cos(latitude) or clamping nonexistent polar hour angles.
    return north*sin(tilt)*sin(lambda)
      +horizontal*(cos(theta)*cos(lambda)+sin(theta)*cos(tilt)*sin(lambda))-horizon
  }

  const ts=now/1000, offset=east*240
  const start=(Math.floor((ts+offset)/seconds)-1)*seconds+Math.ceil(-offset)
  const end=start+3*seconds, events=[]
  // Do not assume two crossings per day. An interval's linear interpolation
  // error is <= max|height''| * width²/8. In days, rotation contributes about
  // (2π * 1.003)² times horizontal; allow for orbital motion and margin too.
  // Only prune intervals safely on one side: even brief polar dips can have
  // the same sign at both ends. Visit left first for strict chronological order.
  const curvature=42*horizontal+0.002
  function scan(a,ha,b,hb){
    const above=hb>=0, width=b-a
    if(width===1){
      // First whole Unix second in the new state; sub-second dips are unresolved.
      if((ha>=0)!==above) events.push({rise:above,t:b})
      return
    }
    if((ha>=0)===above && Math.min(Math.abs(ha),Math.abs(hb))>curvature*(width/seconds)**2/8) return
    const mid=a+Math.floor(width/2), hm=height(mid)
    scan(a,ha,mid,hm)
    scan(mid,hm,b,hb)
  }
  const initial=height(start-1)
  scan(start-1,initial,end-1,height(end-1))
  let day=initial>=0
  for(const event of events){
    if(event.t>ts) break
    day=event.rise
  }
  return {events,day}
}

// Offline observation. Never reuse raw coordinates as a network request or a cache key.
const observations=[['unset','관측 안 함','none',0],['clear','맑음','none',6],['cloud','흐림','none',88],['drizzle','이슬비','rain',74],['rain','비','rain',92],['snow','눈','snow',68],['mix','진눈깨비','mixed',82]]
function makeLocal(fields,now){
  function num(k,label,min,max,required=false){
    const raw=String(fields[k]??'').trim()
    if(!raw&&!required)return null
    if(!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)||!Number.isFinite(+raw)||+raw<min||+raw>max)throw Error(`${label}: ${min}~${max} 범위의 숫자를 입력하세요.`)
    return +raw
  }
  const manual=fields.city==='custom', place=places[Number(fields.city)]
  if(!manual&&!place)throw Error('지역을 선택하세요.')
  const lat=manual?num('lat','위도',-90,90,true):place[1],lon=manual?num('lon','경도',-180,180,true):place[2]
  const selected=observations.find(o=>o[0]===fields.sky)
  if(!selected)throw Error('날씨를 선택하세요.')
  const temp=num('temp','기온',-100,70),humidity=num('humidity','습도',0,100),pm10=num('pm10','PM10',0,10000),pm25=num('pm25','PM2.5',0,10000)
  return {lat,lon,label:manual?'지정 좌표':place[0],time:Math.floor(now/1000),selected,temp,humidity,pm10,pm25,hasObservation:selected[0]!=='unset'||[temp,humidity,pm10,pm25].some(v=>v!==null)}
}
function offlineWeather(record,now){
  const {time,lat,lon,label,hasObservation}=record,age=now/1000-time,expired=hasObservation&&(age>=3600||age<0)
  const [,text,kind,cloud]=expired?observations[0]:record.selected
  const {temp=null,humidity=null,pm10=null,pm25=null}=expired?{}:record
  const solar=localSolar(now,lat,lon)
  return {...solar,offline:true,label,time,expired,hasObservation,text:expired?'입력 만료':text,kind,cloud,temp,humidity,pm10,pm25,wind:0,intensity:record.selected[0]==='drizzle'?.32:.85,dust:dustLevel(pm10,pm25)}
}
function localClock(seconds){return new Date(seconds*1000).toTimeString().slice(0,5)}
function nextSun(wx,now){const e=wx.events.find(e=>e.t>now/1000);return e?`${e.rise?'일출':'일몰'} ${localClock(e.t)}`:wx.day?'해가 떠 있음':'해가 져 있음'}
function offlineCaption(wx,now){return [wx.expired?'재입력 필요':wx.hasObservation?'직접 입력 '+localClock(wx.time):'오프라인',nextSun(wx,now)].join(' · ')}

// No secret, account, session, profile, pointer or draft enters a request.
const places=[['서울',37.6,127],['인천',37.5,126.7],['수원',37.3,127],['성남',37.4,127.1],['고양',37.7,126.8],['용인',37.2,127.2],['춘천',37.9,127.7],['강릉',37.8,128.9],['원주',37.3,127.9],['대전',36.4,127.4],['세종',36.5,127.3],['청주',36.6,127.5],['천안',36.8,127.1],['대구',35.9,128.6],['포항',36,129.4],['울산',35.5,129.3],['부산',35.2,129.1],['창원',35.2,128.7],['광주',35.2,126.9],['전주',35.8,127.1],['목포',34.8,126.4],['여수',34.8,127.7],['제주',33.5,126.5],['서귀포',33.3,126.6]]
function coordinates(lat,lon){
  const parse=(v,max)=>{if(!['number','string'].includes(typeof v)||!/^[-+]?\d{1,3}(\.\d+)?$/.test(String(v).trim())||Math.abs(+v)>max)throw Error('range');return (+v).toFixed(1)}
  return {latitude:parse(lat,90),longitude:parse(lon,180)}
}
const bounded=(v,lo,hi)=>Number.isFinite(v)&&v>=lo&&v<=hi?v:null
// AirKorea concentration bands, each non-clear band split for the artwork only.
// Apply the same rounding to the number, the badge and the scene, regardless of source.
const pmBreaks={pm10:[31,56,81,116,151,251],pm25:[16,26,36,56,76,126]}
const pmGrades=['좋음','보통','나쁨','매우 나쁨']
const pmInks={light:['#0756ae','#006638','#845200','#b11930'],dark:['#82c6ff','#69e2a1','#ffdb62','#ff929b']}
function pmReading(key,value){
  if(bounded(value,0,10000)===null)return {text:'—',name:'자료 없음',grade:-1,level:0}
  const n=Math.round(value),level=pmBreaks[key].filter(start=>n>=start).length,grade=Math.ceil(level/2)
  return {text:String(n),name:pmGrades[grade],grade,level}
}
const dustLevel=(pm,small)=>Math.max(pmReading('pm10',pm).level,pmReading('pm25',small).level)
function parseNow(data,air,now=Date.now()){
  const w=data?.current, a=air?.current, valid=(x,ms)=>x&&Number.isFinite(x.time)&&now-x.time*1000>=-300000&&now-x.time*1000<ms
  if(!valid(w,5400000)||!Number.isInteger(w.weather_code)||!Number.isFinite(data.utc_offset_seconds))throw Error('expired')
  const code=w.weather_code, snow=[71,73,75,77,85,86].includes(code)||w.snowfall>0
  const rain=(code>=51&&code<=67)||(code>=80&&code<=82)||code>=95||w.rain>0||w.showers>0||(!snow&&w.precipitation>0)
  const kind=snow?(rain?'mixed':'snow'):rain?'rain':'none'
  const text=kind==='mixed'?'진눈깨비':snow?'눈':code>=95?'뇌우':rain?(code<=57&&code>=51?'이슬비':code>=80?'소나기':'비'):code>=45?'안개':code===3?'흐림':code===2?'구름 많음':code===1?'구름 조금':code===0?'맑음':'기타'
  const pm=key=>{const n=valid(a,7200000)?bounded(a[key],0,10000):null;return n===null?null:Math.round(n)}
  const pm10=pm('pm10'),pm25=pm('pm2_5'),events=[]
  for(const rise of [true,false])for(const t of (data.daily?.[rise?'sunrise':'sunset']??[]).slice(0,3))if(Number.isFinite(t)&&Math.abs(t-now/1000)<200000)events.push({rise,t})
  events.sort((a,b)=>a.t-b.t)
  const speed=bounded(w.wind_speed_10m,0,400)??0,dir=bounded(w.wind_direction_10m,0,360)??0
  // The horizontal wind used by the particles cannot tell a northerly gale
  // from calm. Retain nullable original readings for transition detection.
  return {kind,text,code,speed:bounded(w.wind_speed_10m,0,400),cover:bounded(w.cloud_cover,0,100),sunlit:w.is_day===1,temp:bounded(w.temperature_2m,-110,70),humidity:bounded(w.relative_humidity_2m,0,100),pm10,pm25,dust:dustLevel(pm10,pm25),cloud:bounded(w.cloud_cover,0,100)??0,
    day:w.is_day===1,events,wind:minmax(-speed*1.35*Math.sin(dir*Math.PI/180),-40,40),intensity:minmax(.45+Math.sqrt(bounded(w.precipitation,0,1000)??0)*.32,.35,1),time:w.time,airTime:valid(a,7200000)?a.time:null,offset:data.utc_offset_seconds}
}
async function weatherAt(point,signal,stationReady){
  async function get(url){
    const r=await fetch(url,{signal:AbortSignal.any([signal,AbortSignal.timeout(12000)]),credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'})
    if(!r.ok)throw Error('service');return r.json()
  }
  let pos,label
  if(point==='ip'){
    const geo=await get('https://get.geojs.io/v1/ip/geo.json')
    pos=coordinates(geo.latitude,geo.longitude)
    const city=typeof geo.city==='string'?geo.city.replace(/[^\p{L} .-]/gu,'').trim().slice(0,24):''
    label=city?'IP · '+city:'IP 추정 지역'
  }else{pos=coordinates(point[1],point[2]);label=point[0]}
  signal.throwIfAborted()
  const common=new URLSearchParams({...pos,timezone:'auto',timeformat:'unixtime'})
  const [weather,air]=await Promise.all([get(`https://api.open-meteo.com/v1/forecast?${common}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,wind_direction_10m,precipitation,rain,showers,snowfall,cloud_cover,is_day&daily=sunrise,sunset&past_days=1&forecast_days=2`),get(`https://air-quality-api.open-meteo.com/v1/air-quality?${common}&current=pm10,pm2_5`).catch(()=>null)])
  signal.throwIfAborted()
  const result={...parseNow(weather,air),label}
  // Same rounded location as the forecast request; never attach it to query results or storage.
  stationReady?.(JSON.stringify([pos.latitude,pos.longitude,label]))
  return result
}
const dustExamples=[[21,9],[44,19],[70,30],[96,42],[132,64],[195,96],[310,160]]
function sample(kind,dust=0){
  const snow=kind==='snow',rain=kind==='rain'
  const [pm10,pm25]=dustExamples[dust]??dustExamples[0]
  return {demo:true,kind,text:snow?'눈':rain?'비':'맑음',temp:snow?-3:rain?12:22,humidity:snow?86:rain?94:52,pm10,pm25,dust:dustLevel(pm10,pm25),cloud:snow?48:rain?84:4,wind:rain?-30:8,intensity:.92,label:'시연'}
}
function airReport(wx){
  const line=(key,label)=>{const r=pmReading(key,wx[key]);return label+' '+r.text+' ('+r.name+')'}
  return line('pm10','PM10')+' · '+line('pm25','PM2.5')+' µg/m³'+(wx.dust?' · 황사 효과 '+wx.dust+'/6':'')
}
const stamp=(sec,offset=0)=>sec==null?'—':new Date((sec+offset)*1000).toISOString().slice(11,16)
const val=(v,suffix='')=>v==null?'—':Math.round(v)+suffix
function report(wx,clock){
  if(!wx)return [clock.phase+' · 소라','설정 › 플러그인 › 소라']
  if(wx.offline){
    if(!wx.hasObservation||wx.expired)return [clock.phase+' · '+wx.label,wx.expired?'관측값 만료':'위치만 적용']
    const unit=(x,s)=>x==null?'—':Number(x.toFixed(1))+s
    return [`${clock.phase} · ${wx.text}  ${unit(wx.temp,'°C')}  습도 ${unit(wx.humidity,'%')}`,airReport(wx)]
  }
  return [`${wx.demo?'시연 · ':''}${clock.phase} · ${wx.text}  ${val(wx.temp,'°C')}  습도 ${val(wx.humidity,'%')}`,airReport(wx)]
}

/** Standalone precipitation; the host clears and scales ctx to CSS pixels first.
 * draw(ctx, w, h, dt, { kind, intensity, wind, dark, ledges, strength })
 * kind: rain | snow | mixed | none; dt: seconds [0, .05]; intensity: [.3, 1];
 * wind: signed CSS px/s [-40, 40]; dark: boolean; strength: opacity [.5, 1.3];
 * ledges: { id: string, x: number, y: number, width: number }[] in CSS pixels.
 * No clearing or transform changes. Canvas state is restored; the path is scratch.
 * pointer(x, y) queues CSS-pixel samples for the next positive-dt draw; leave()
 * ends that stroke and releases the cap immediately. reset() clears all state.
 * stats() copies live particle/effect counts, reset-scoped impact totals, cursor
 * state, and each bank's left-to-right height samples (px, before edge feather).
 * brushedSnow totals removed profile area (px²); shedSnow totals cap height (px).
 */
function createPrecip() {
  const limits = { rain: 160, snow: 320, spray: 88, ripples: 28, ledges: 16, samples: 32 };
  const TAU = Math.PI * 2;
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => lerp(a, b, Math.random());
  const finite = Number.isFinite;
  const snow = [], rain = [], spray = [], ripples = [], samples = [];
  const banks = new Map(), visible = [];
  const hitTotals = () => ({ cursor: 0, ledge: 0, floor: 0 });
  const hits = { rain: hitTotals(), snow: hitTotals() };
  const palettes = {
    dark: {
      trail: '#9cd6ff', tip: '#e2f8ff', shadow: '#7dafdf', ice: '#e2f6ff', ripple: '#c1e8ff',
      bank: ['#ffffff', 'rgba(249,252,255,.97)', 'rgba(224,235,247,.83)'],
      rim: '#ffffff'
    },
    light: {
      trail: '#557da5', tip: '#7fa5c5', shadow: '#527496', ice: '#e5f4fc', ripple: '#567e9d',
      bank: ['#ffffff', 'rgba(252,253,255,.99)', 'rgba(199,217,234,.89)'],
      rim: '#97b1c8'
    }
  };
  const arms = Array.from({ length: 6 }, (_, i) => [Math.cos(i * TAU / 6), Math.sin(i * TAU / 6)]);
  const p = { active: false, x: 0, y: 0, ox: 0, oy: 0, ax: 0, ay: 0, still: 0, cap: 0 };
  let floor = null, lastPoint = null, frame = 0, w = 0, h = 0, clock = 0;
  let rainBudget = 0, snowBudget = 0, raining = false, snowing = false;
  let nextRain = 0, nextSnow = 0, nextSpray = 0, nextCursorSpray = 0;
  let brushedSnow = 0, shedSnow = 0, powderBudget = 0, powderSlots = 0;

  function reset() {
    for (const list of [snow, rain, spray, ripples, visible, samples]) list.length = 0;
    banks.clear();
    Object.assign(p, { active: false, x: 0, y: 0, ox: 0, oy: 0, ax: 0, ay: 0, still: 0, cap: 0 });
    Object.assign(hits.rain, hitTotals());
    Object.assign(hits.snow, hitTotals());
    floor = lastPoint = null;
    frame = w = h = clock = rainBudget = snowBudget = nextRain = nextSnow = nextSpray = nextCursorSpray = 0;
    brushedSnow = shedSnow = powderBudget = powderSlots = 0;
    raining = snowing = false;
  }

  function pointer(x, y) {
    if (!finite(x) || !finite(y)) return;
    const last = samples[samples.length - 1];
    if (last && last.x === x && last.y === y) return;
    if (!last && lastPoint && lastPoint.x === x && lastPoint.y === y) return;
    samples[Math.min(samples.length, limits.samples - 1)] = { x, y };
  }

  function leave() {
    shed(p.cap, 0);
    p.active = false;
    p.still = 0;
    lastPoint = null;
    samples.length = 0;
    powderBudget = 0;
    nextRain = nextSnow = nextCursorSpray = clock;
    // A pending arrival must not home onto a different hover after re-entry.
    for (const a of rain) a.aim = false;
    for (const a of snow) a.aim = false;
  }

  function peakAt(profile, u) {
    const i = clamp(u, 0, 1) * (profile.length - 1), j = Math.floor(i);
    return lerp(profile[j], profile[Math.min(j + 1, profile.length - 1)], i - j);
  }

  function reshape(bank, x, y, width, isFloor) {
    const n = clamp(Math.ceil(width / (isFloor ? 8 : 6)) + 1, isFloor ? 2 : 5, isFloor ? 256 : 96);
    if (!bank) bank = { profile: new Float32Array(n), top: 0, snowHits: 0, rainHits: 0 };
    if (bank.x !== x || bank.y !== y || bank.width !== width) bank.ridge = null;
    if (bank.profile.length !== n) {
      const profile = new Float32Array(n);
      for (let i = 0; i < n; i++) profile[i] = peakAt(bank.profile, i / (n - 1));
      bank.profile = profile;
      bank.top = Math.max(...profile);
    }
    bank.x = x;
    bank.y = y;
    bank.width = width;
    bank.step = width / (n - 1);
    bank.isFloor = isFloor;
    bank.limit = isFloor ? 22 : 10;
    return bank;
  }

  function layout(width, height, ledges) {
    w = width;
    h = height;
    frame++;
    floor = reshape(floor, 0, h - 1, w, true);
    visible.length = 0;
    for (let i = 0, added = 0; i < Math.min(ledges.length, 128) && added < limits.ledges; i++) {
      const ledge = ledges[i];
      if (!ledge || typeof ledge.id !== 'string' || !finite(ledge.x) || !finite(ledge.y) ||
          !finite(ledge.width) || ledge.width < 1 || !finite(ledge.x + ledge.width)) continue;
      const prior = banks.get(ledge.id);
      if (prior && prior.frame === frame) continue;
      const bank = reshape(prior, ledge.x, ledge.y, ledge.width, false);
      bank.id = ledge.id;
      bank.frame = frame;
      banks.set(ledge.id, bank);
      added++;
      if (bank.x < w && bank.x + bank.width > 0 && bank.y >= 0 && bank.y < floor.y) visible.push(bank);
    }
    for (const [id, bank] of banks) if (bank.frame !== frame) banks.delete(id);
    // Logically the floor exists independently, even if a ledge is the same width or id.
    visible.push(floor);
  }

  function edgeFade(bank, x) {
    return bank.isFloor ? 1 : clamp(Math.min(x - bank.x, bank.x + bank.width - x) / Math.min(10, bank.width * 0.5), 0, 1);
  }

  function surface(bank, x) {
    return bank.y - peakAt(bank.profile, (x - bank.x) / bank.width) * edgeFade(bank, x);
  }

  function melt(bank, loss) {
    const a = bank.profile;
    let top = 0;
    for (let i = 0; i < a.length; i++) {
      a[i] = Math.max(0, a[i] - loss);
      top = Math.max(top, a[i]);
    }
    bank.top = top;
  }

  function deposit(bank, x, depth) {
    const { profile, step } = bank;
    const at = (x - bank.x) / step;
    const radius = (bank.isFloor ? 20 : 15) + 7 * depth;
    const reach = Math.max(1.03, radius / step);
    for (let i = Math.max(0, Math.ceil(at - reach)); i <= Math.min(profile.length - 1, Math.floor(at + reach)); i++) {
      const t = 1 - Math.abs(i - at) / reach;
      const packing = 0.91 + 0.09 * Math.sin(i * 0.71 + 0.75);
      const u = i / (profile.length - 1);
      // A low, uneven saturation ceiling keeps mature drifts from becoming bars.
      const roll = Math.sin(u * TAU * (bank.isFloor ? 4.6 : 1.8) + 0.45 * Math.sin(u * 11));
      const ceiling = bank.limit * (0.89 + 0.11 * roll);
      const fill = profile[i] + (1.1 + depth * 1.4) * t * t * (3 - 2 * t) * packing;
      profile[i] = Math.max(profile[i], Math.min(ceiling, fill));
      bank.top = Math.max(bank.top, profile[i]);
    }
  }

  function emitBead(x, y, vx, vy, life, size, flake) {
    if (spray.length < limits.spray) spray.push({ x, y, vx, vy, age: 0, life, size, flake });
  }

  function shed(amount, toward) {
    if (amount <= 0) return;
    p.cap = Math.max(0, p.cap - amount);
    shedSnow += amount;
    if (amount < 0.18) return;
    for (let i = 0; i < Math.min(9, Math.ceil(amount * 1.45)); i++) {
      const u = rand(0, arrowWidth);
      emitBead(p.x + u, p.y + arrowRoof(u, p.cap + amount) + rand(-1, 1), toward + rand(-30, 30), rand(-44, -8), rand(0.35, 0.66), rand(0.8, 1.9), true);
    }
  }

  // Transfer profile area, not a fresh flake's fixed depth. A smooth envelope
  // scales with the room left under the hard ceiling; excess becomes powder.
  function mound(bank, x, radius, area, ridge) {
    const { profile, step, limit } = bank;
    const at = (x - bank.x) / step, reach = Math.max(1.05, radius / step);
    const first = Math.max(0, Math.ceil(at - reach));
    const last = Math.min(profile.length - 1, Math.floor(at + reach));
    if (ridge) { ridge.first = first; ridge.last = last; }
    const room = i => (limit - profile[i]) * (1 - ((i - at) / reach) ** 2) ** 2;
    let capacity = 0, added = 0;
    for (let i = first; i <= last; i++) capacity += room(i);
    const fill = capacity > 0 ? Math.min(1, area / (capacity * step)) : 0;
    for (let i = first; i <= last; i++) {
      const before = profile[i];
      profile[i] += fill * room(i);
      const gain = profile[i] - before;
      if (ridge) ridge.gains[i] = gain;
      added += gain;
      bank.top = Math.max(bank.top, profile[i]);
    }
    return added * step;
  }

  // Spill just outside the editor mask. These grains share the existing effect
  // pool and clock, but carry a finite area all the way down to the floor.
  function spill(bank, edge, dir, area, fast) {
    const x = clamp(edge + dir * 10, 0, w);
    // Combine sub-pixel samples at this lip before consuming another slot.
    if (bank.spillFrame !== frame) {
      bank.spillFrame = frame;
      bank.drops = 0;
      bank.lastDrop = null;
    }
    let left = area;
    while (left > 0) {
      let drop = bank.lastDrop;
      if (!drop || drop.x !== x || drop.area >= 32) {
        if (bank.drops >= 8 || spray.length >= limits.spray) break;
        drop = { x, y: bank.y, area: 0, age: 0, life: 5, flake: true,
          vx: dir * (rand(9, 32) + fast * 18), vy: rand(18, 56) };
        spray.push(drop);
        bank.lastDrop = drop;
        bank.drops++;
      }
      const load = Math.min(left, 32 - drop.area);
      drop.area += load;
      drop.size = 0.85 + Math.sqrt(drop.area) * 0.32;
      left -= load;
    }
    return area - left;
  }

  // Integrate a soft footprint along the segment. A full pass has the same
  // pressure whether delivered as one long segment or many short samples.
  function pressure(t) {
    const u = clamp((t + 1) * 0.5, 0, 1);
    return u * u * (3 - 2 * u);
  }

  function brush(bank, from, to, distance, fast) {
    if (bank.top <= 0 || Math.max(from.y, to.y) < bank.y - bank.top - 13 || Math.min(from.y, to.y) > bank.y + 13) return;
    const a = bank.profile, sx = 20, sy = 12;
    const dx = (to.x - from.x) / sx, dy = (to.y - from.y) / sy;
    const length = Math.hypot(dx, dy);
    const dir = Math.sign(dx), edge = bank.x + (dir > 0 ? bank.width : 0);
    const gap = (edge - to.x) * dir;
    const pushing = Math.abs(to.x - from.x) >= Math.abs(to.y - from.y) &&
      to.y >= bank.y - bank.top - sy && to.y <= bank.y + sy;
    // The moving ridge is already visible in the profile. Lift only our own
    // last contribution on a continuing stroke; turns, pauses and leave settle it.
    let carried = 0;
    const ridge = bank.ridge;
    if (pushing && ridge?.point === from && ridge.dir === dir && clock <= ridge.until) {
      for (let i = ridge.first; i <= ridge.last; i++) {
        const before = a[i];
        a[i] = Math.max(0, before - ridge.gains[i]);
        carried += before - a[i];
      }
      carried *= bank.step;
    }
    const first = Math.max(0, Math.floor((Math.min(from.x, to.x) - sx - bank.x) / bank.step));
    const last = Math.min(a.length - 1, Math.ceil((Math.max(from.x, to.x) + sx - bank.x) / bank.step));
    let removed = 0, sumX = 0, sumY = 0;
    const force = 5 + 11 * fast;
    for (let i = first; i <= last; i++) {
      if (a[i] <= 0) continue;
      const x = bank.x + i * bank.step, y = bank.y - a[i] * edgeFade(bank, x);
      const rx = (x - from.x) / sx;
      const contact = pushing ? clamp(lerp(from.y, to.y, clamp(rx / dx, 0, 1)), y, bank.y) : y;
      const ry = (contact - from.y) / sy;
      const along = (rx * dx + ry * dy) / length;
      const proximity = 1 - Math.abs(rx * dy - ry * dx) / length;
      if (proximity <= 0 || along <= -1 || along >= length + 1) continue;
      const before = a[i];
      a[i] = Math.max(0, before - force * proximity ** 2 * (pressure(along) - pressure(along - length)));
      const cut = before - a[i];
      removed += cut;
      sumX += x * cut;
      sumY += y * cut;
    }
    if (removed <= 0 && carried <= 0) return;
    const area = removed * bank.step;
    brushedSnow += area;
    melt(bank, 0); // Refresh the largest height used for collision broad-phase.
    let saved = 0;
    if (pushing) {
      // Accelerating an existing mound also scatters it, even over a bare
      // stretch. Distance-based decay is independent of event subdivision.
      const load = carried * Math.exp(-distance * fast / 45) + area * (0.94 - 0.8 * fast);
      if (!bank.isFloor && gap <= 12 && edge >= 0 && edge <= w) {
        saved = spill(bank, edge, dir, load, fast);
      } else if (gap > 0) {
        const next = bank.ridge ??= { gains: new Float32Array(a.length) };
        next.point = to;
        next.dir = dir;
        next.until = clock + 0.12;
        const lead = Math.max(16, bank.step * 1.5);
        saved = mound(bank, to.x + dir * lead, lead, load, next);
      }
    }
    // Charge by lost area, never per event. Leave space for lip falls, cursor
    // shedding and rain even during a rapid back-and-forth sweep.
    powderBudget += Math.max(0, area + carried - saved) * (0.015 + 0.055 * fast);
    const count = Math.min(Math.floor(powderBudget), powderSlots, Math.max(0, 56 - spray.length));
    powderSlots -= count;
    powderBudget %= 1;
    for (let i = 0; i < count; i++) {
      const x = (removed ? sumX / removed : to.x) + rand(-1, 1) * Math.min(38, distance * 0.28);
      emitBead(clamp(x, bank.x, bank.x + bank.width), removed ? sumY / removed : bank.y,
        dir * (10 + 65 * fast) + rand(-25, 25), rand(-56, -12) - 38 * fast, rand(0.28, 0.56), rand(0.65, 1.6), true);
    }
  }

  function trackPointer(dt) {
    p.ox = p.x;
    p.oy = p.y;
    // All samples share one draw interval. Include reversals and the segment
    // from the previous frame, but never bridge a leave or an initial arrival.
    let path = 0, previous = lastPoint;
    for (const at of samples) {
      // Bound the math, not the cursor footprint at the edge of the viewport.
      at.x = clamp(at.x, -w - 40, w * 2 + 40);
      at.y = clamp(at.y, -h - 40, h * 2 + 40);
      if (previous) path += Math.hypot(at.x - previous.x, at.y - previous.y);
      previous = at;
    }
    const fast = clamp((path / dt - 60) / 620, 0, 1);
    powderSlots = 16;
    let moved = false;
    for (const at of samples) {
      if (!lastPoint) {
        p.ox = p.ax = at.x;
        p.oy = p.ay = at.y;
        p.still = 0;
      } else {
        const dx = at.x - lastPoint.x, dy = at.y - lastPoint.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0.001) for (const bank of visible) brush(bank, lastPoint, at, distance, fast);
        if (distance >= 2.5 || Math.hypot(at.x - p.ax, at.y - p.ay) >= 3.5) {
          shed(Math.min(p.cap, 0.9 + Math.max(distance, Math.hypot(at.x - p.ax, at.y - p.ay)) * 0.28), clamp(dx * 5, -48, 48));
          p.ax = at.x;
          p.ay = at.y;
          p.still = 0;
          moved = true;
        }
      }
      p.active = at.x >= 0 && at.x <= w && at.y >= 0 && at.y <= h;
      p.x = at.x;
      p.y = at.y;
      lastPoint = at;
    }
    samples.length = 0;
    if (p.active && (p.x < 0 || p.x > w || p.y < 0 || p.y > h)) leave();
    if (p.active && !moved) p.still = Math.min(60, p.still + dt);
    if (!p.active && p.cap > 0) shed(p.cap, 0);
  }

  function newParticle(isSnow, x, y, aim, wind) {
    const depth = Math.random();
    const fall = isSnow ? rand(66, 104) + depth * 66 : rand(420, 600) + depth * 220;
    return {
      x, y, aim, depth, fall, age: 0, faded: 1,
      vx: wind * (isSnow ? 0.45 + 0.55 * depth : 1) + rand(-9, 9),
      phase: rand(0, TAU), wobble: rand(0.85, 2.5),
      size: isSnow ? 0.65 + 1.7 * depth * depth : rand(10, 17) + 10 * depth,
      crystal: isSnow && depth > 0.55 && Math.random() < 0.15
    };
  }

  function emitAir(list, isSnow, count, wind, seed) {
    // Near-surface flakes make accumulation responsive even far below the top
    // of a tall canvas. They fade in above the surface and still have to hit it.
    let weightedWidth = 0;
    if (isSnow) for (const bank of visible) weightedWidth += Math.min(w, bank.x + bank.width) - Math.max(0, bank.x);
    count = Math.min(count, (isSnow ? limits.snow : limits.rain) - 5 - list.length);
    for (let i = 0; i < count; i++) {
      let x = rand(-27, w + 27), y = rand(-40, -4);
      if (isSnow && Math.random() < (seed ? 0.68 : 0.43)) {
        let pick = rand(0, weightedWidth), bank = floor;
        for (const item of visible) {
          pick -= Math.min(w, item.x + item.width) - Math.max(0, item.x);
          if (pick <= 0) { bank = item; break; }
        }
        x = rand(Math.max(0, bank.x), Math.min(w, bank.x + bank.width));
        const bottom = surface(bank, x);
        y = bottom - rand(42, Math.min(210, h + 42));
        for (const obstacle of visible) {
          if (obstacle.y < bank.y && x >= obstacle.x && x <= obstacle.x + obstacle.width) {
            y = Math.max(y, Math.min(bottom - 4, surface(obstacle, x) + 3));
          }
        }
      } else if (seed || (isSnow && Math.random() < 0.53)) {
        y = rand(-15, Math.max(0, h - 15));
        // Never start on the underside of settled snow.
        for (const bank of visible) if (x >= bank.x && x <= bank.x + bank.width && y <= bank.y) y = Math.min(y, surface(bank, x) - 1);
      }
      list.push(newParticle(isSnow, x, y, false, wind));
    }
  }

  function emitAimed(list, isSnow, wind) {
    if (list.length >= (isSnow ? limits.snow : limits.rain)) return;
    const span = clamp(Math.min(w - p.x, h - 1.5 - p.y), 0, arrowWidth);
    const x = p.x + span * rand(0.09, 0.91), top = p.y + arrowRoof(x - p.x) - 0.5;
    const a = newParticle(isSnow, x, top, true, wind);
    a.aimX = x - p.x;
    a.y -= a.fall * rand(isSnow ? 0.28 : 0.17, isSnow ? 0.42 : 0.25);
    for (const bank of visible) {
      if (x >= bank.x && x <= bank.x + bank.width) {
        const roof = surface(bank, x);
        if (roof < top) a.y = Math.max(a.y, Math.min(top - 1, roof + 1));
      }
    }
    list.push(a);
  }

  function lineHit(bank, x0, y0, x1, y1) {
    if (y1 < bank.y - bank.top || y0 > bank.y) return Infinity;
    const dx = x1 - x0, dy = y1 - y0;
    const left = Math.max(0, bank.x), right = Math.min(w, bank.x + bank.width);
    let start = 0, end = 1;
    if (dx === 0) {
      if (x0 < left || x0 > right) return Infinity;
    } else {
      const a = (left - x0) / dx, b = (right - x0) / dx;
      start = Math.max(0, Math.min(a, b));
      end = Math.min(1, Math.max(a, b));
      if (start > end) return Infinity;
    }
    if (bank.top === 0) {
      const t = (bank.y - y0) / dy;
      return t >= start && t <= end ? t : Infinity;
    }
    if (y0 + dy * start > surface(bank, x0 + dx * start) || y0 + dy * end < surface(bank, x0 + dx * end)) return Infinity;
    for (let i = 0; i < 7; i++) {
      const mid = (start + end) / 2;
      if (y0 + dy * mid >= surface(bank, x0 + dx * mid)) end = mid;
      else start = mid;
    }
    return end;
  }

  // Windows arrow: clientX/Y is its sharp tip, not the centre of the icon.
  // The exposed edge runs down-right. Both paint and impact use the same roof.
  const arrowWidth = 10;
  function arrowRoof(u, cap = p.cap) {
    const t = u / arrowWidth;
    return u - cap * (0.34 + 0.70 * Math.sin(Math.PI * t) + 0.06 * t);
  }
  function cursorHit(x0, y0, x1, y1) {
    if (!p.active) return Infinity;
    const x = x0 - p.ox, y = y0 - p.oy;
    const dx = x1 - p.x - x, dy = y1 - p.y - y;
    if (Math.max(x, x + dx) < 0 || Math.min(x, x + dx) > arrowWidth) return Infinity;
    if (!p.cap) {
      if (dy <= dx) return Infinity;
      const t = (x - y) / (dy - dx), u = x + dx * t;
      return t >= 0 && t <= 1 && u >= 0 && u <= arrowWidth ? t : Infinity;
    }
    let lo = 0, hi = 1;
    if (dx !== 0) {
      const a = -x / dx, b = (arrowWidth - x) / dx;
      lo = Math.max(0, Math.min(a, b)); hi = Math.min(1, Math.max(a, b));
    }
    if (y + dy * lo > arrowRoof(x + dx * lo) || y + dy * hi < arrowRoof(x + dx * hi)) return Infinity;
    for (let i = 0; i < 10; i++) {
      const mid = (lo + hi) / 2;
      if (y + dy * mid >= arrowRoof(x + dx * mid)) hi = mid; else lo = mid;
    }
    return hi;
  }

  function splash(x, y, depth, vx, place, wind) {
    const cursor = place === 'cursor';
    if (cursor ? clock < nextCursorSpray : clock < nextSpray) return;
    if (cursor) nextCursorSpray = clock + 0.09;
    else nextSpray = clock + 0.045;
    if (ripples.length < limits.ripples) ripples.push({ x, y, cursor, age: 0, life: cursor ? rand(0.13, 0.19) : rand(0.28, 0.47), span: cursor ? 2.5 + depth * 1.8 : 6 + depth * 5 });
    const count = cursor ? 7 : 3 + Math.round(depth * 3);
    for (let i = 0; i < count; i++) {
      if (cursor) emitBead(x, y, rand(-21, 65) + vx * 0.1, rand(-76, -26), rand(0.16, 0.3), rand(0.5, 1.1), false);
      else emitBead(x, y - 0.5, rand(-56, 56) + vx * 0.23 + wind * 0.1, rand(-98, -36), rand(0.2, 0.4), rand(0.45, 1.15), false);
    }
  }

  function stepAir(list, isSnow, enabled, dt, wind) {
    const tag = isSnow ? 'snow' : 'rain';
    for (let i = list.length - 1; i >= 0; i--) {
      const a = list[i], x0 = a.x, y0 = a.y;
      a.age += dt;
      if (!enabled) { a.faded -= dt * 2.8; a.aim = false; }
      a.phase = (a.phase + a.wobble * dt) % TAU;
      const drift = Math.sin(a.phase) * (isSnow ? 18 + a.depth * 11 : 6);
      let vx = wind * (isSnow ? 0.45 + a.depth * 0.55 : 1) + drift;
      if (a.aim && p.active) vx = clamp((p.x + a.aimX - x0) * 11, -140, 140) + wind * 0.15;
      a.vx = lerp(a.vx, vx, Math.min(1, dt * (a.aim ? 17 : 5)));
      a.x += a.vx * dt;
      a.y += a.fall * dt;
      // Align the whole final segment, not just its endpoint. At the right
      // boundary as little as one pixel of the sloping edge may be visible.
      if (a.aim && p.active && a.y >= p.y - p.cap * 1.15 - a.fall * 0.055 - 2 && Math.abs(a.x - p.x - a.aimX) < 2.5) {
        a.x = p.x + a.aimX;
      }
      let hit = false;
      if (enabled && a.y >= -1 && a.x >= -40 && a.x <= w + 40) {
        let t = cursorHit(x0, y0, a.x, a.y), target = null;
        for (const bank of visible) {
          const earlier = lineHit(bank, x0, y0, a.x, a.y);
          if (earlier < t) { t = earlier; target = bank; }
        }
        if (t <= 1) {
          hit = true;
          const x = lerp(x0, a.x, t), y = lerp(y0, a.y, t);
          const place = target ? (target.isFloor ? 'floor' : 'ledge') : 'cursor';
          hits[tag][place]++;
          if (target) {
            if (isSnow) { target.snowHits++; deposit(target, x, a.depth); }
            else target.rainHits++;
          }
          if (!isSnow) splash(x, y, a.depth, a.vx, place, wind);
          else if (!target && p.still > 0) {
            p.cap = Math.max(p.cap, Math.min(9 * Math.min(1, p.still / 4), p.cap + 1.02 + 0.24 * a.depth));
          }
        }
      }
      if (hit || a.faded <= 0 || a.y > h + 26 || a.x < -90 || a.x > w + 90) {
        list[i] = list[list.length - 1];
        list.pop();
      }
    }
  }

  function stepEffects(dt, wind) {
    for (let i = spray.length - 1; i >= 0; i--) {
      const a = spray[i], g = a.area ? 520 : a.flake ? 105 : 295;
      a.age += dt;
      a.x += (a.vx + wind * 0.15) * dt;
      a.y += (a.vy + 0.5 * g * dt) * dt;
      a.vy += g * dt;
      if (a.area) {
        a.x = clamp(a.x, 0, w);
        if (a.y >= surface(floor, a.x)) {
          mound(floor, a.x, 18, a.area);
          floor.snowHits++;
          hits.snow.floor++;
          a.life = 0;
        }
      }
      if (a.age >= a.life || a.y > h + 4) { spray[i] = spray[spray.length - 1]; spray.pop(); }
    }
    for (let i = ripples.length - 1; i >= 0; i--) {
      const a = ripples[i];
      a.age += dt;
      if (a.age >= a.life) { ripples[i] = ripples[ripples.length - 1]; ripples.pop(); }
    }
  }

  function update(dt, kind, intensity, wind) {
    const hasRain = kind === 'rain' || kind === 'mixed';
    const hasSnow = kind === 'snow' || kind === 'mixed';
    const density = clamp(w / 980, 0.38, 2.1);
    const rainRate = (22 + 123 * intensity) * density * (kind === 'mixed' ? 0.52 : 1);
    const snowRate = (39 + 120 * intensity) * density * (kind === 'mixed' ? 0.73 : 1);
    clock += dt;
    trackPointer(dt);
    stepEffects(dt, wind);
    if (!hasSnow) {
      const loss = dt * (hasRain ? 5.7 : 4.3);
      for (const bank of banks.values()) if (bank.top > 0) melt(bank, loss);
      if (floor.top > 0) melt(floor, loss);
      p.cap = Math.max(0, p.cap - dt * 5.3);
    }
    if (hasRain) {
      rainBudget += dt * rainRate;
      const count = Math.floor(rainBudget);
      rainBudget -= count;
      if (!raining) emitAir(rain, false, Math.round(rainRate * clamp(h / 840, 0.22, 0.95)), wind, true);
      emitAir(rain, false, count, wind, false);
      if (p.active && clock >= nextRain) { emitAimed(rain, false, wind); nextRain = clock + rand(0.37, 0.58); }
    } else {
      rainBudget = 0;
      nextRain = clock;
    }
    if (hasSnow) {
      snowBudget += dt * snowRate;
      const count = Math.floor(snowBudget);
      snowBudget -= count;
      if (!snowing) emitAir(snow, true, Math.round(snowRate * clamp(h / 460, 0.35, 1.55)), wind, true);
      emitAir(snow, true, count, wind, false);
      if (p.active && clock >= nextSnow) { emitAimed(snow, true, wind); nextSnow = clock + rand(0.27, 0.34); }
    } else {
      snowBudget = 0;
      nextSnow = clock;
    }
    raining = hasRain;
    snowing = hasSnow;
    stepAir(rain, false, hasRain, dt, wind);
    stepAir(snow, true, hasSnow, dt, wind);
  }

  function quiet(x, y) {
    const nx = (x / w - 0.5) * 2, ny = (y / h - 0.53) * 1.54;
    const edge = clamp((nx * nx + ny * ny - 0.12) / 0.76, 0, 1);
    return 0.48 + 0.52 * edge * edge * (3 - 2 * edge);
  }

  function dot(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }

  function streak(ctx, a, palette, alpha, dark) {
    const tilt = a.vx / a.fall, length = a.size, width = 0.32 + 0.46 * a.depth;
    ctx.globalAlpha = alpha * (dark ? 0.53 : 0.54);
    ctx.fillStyle = palette.trail;
    ctx.beginPath();
    ctx.moveTo(a.x - tilt * length, a.y - length);
    ctx.quadraticCurveTo(a.x - tilt * length * 0.32 - width, a.y - length * 0.32, a.x - width, a.y - 0.85);
    ctx.lineTo(a.x + tilt * 0.8, a.y + 0.65);
    ctx.quadraticCurveTo(a.x - tilt * length * 0.38 + width * 0.43, a.y - length * 0.38, a.x - tilt * length, a.y - length);
    ctx.fill();
    ctx.globalAlpha = alpha * (dark ? 0.73 : 0.49);
    ctx.strokeStyle = palette.tip;
    ctx.lineWidth = 0.47 + a.depth * 0.36;
    ctx.beginPath();
    ctx.moveTo(a.x - tilt * length * 0.21, a.y - length * 0.21);
    ctx.lineTo(a.x, a.y);
    ctx.stroke();
  }

  function crystal(ctx, a, palette, alpha, dark) {
    const r = a.size * 1.73, cos = Math.cos(a.phase), sin = Math.sin(a.phase);
    ctx.beginPath();
    for (const [ux, uy] of arms) {
      const dx = r * (ux * cos - uy * sin), dy = r * (ux * sin + uy * cos);
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(a.x + dx, a.y + dy);
      ctx.moveTo(a.x + dx * 0.66, a.y + dy * 0.66);
      ctx.lineTo(a.x + dx * 0.46 - dy * 0.25, a.y + dy * 0.46 + dx * 0.25);
      ctx.moveTo(a.x + dx * 0.66, a.y + dy * 0.66);
      ctx.lineTo(a.x + dx * 0.46 + dy * 0.25, a.y + dy * 0.46 - dx * 0.25);
    }
    if (!dark) {
      ctx.globalAlpha = alpha * 0.6;
      ctx.strokeStyle = palette.shadow;
      ctx.lineWidth = 0.96;
      ctx.stroke();
    }
    ctx.globalAlpha = alpha * (dark ? 0.89 : 0.61);
    ctx.strokeStyle = palette.ice;
    ctx.lineWidth = 0.48;
    ctx.stroke();
  }

  function flake(ctx, a, palette, alpha, dark) {
    alpha *= 0.55 + 0.45 * a.depth;
    if (a.crystal) { crystal(ctx, a, palette, alpha, dark); return; }
    if (!dark || a.depth > 0.33) {
      ctx.fillStyle = palette.shadow;
      ctx.globalAlpha = alpha * (dark ? 0.23 : 0.46);
      dot(ctx, a.x + (dark ? 0 : 0.22), a.y + (dark ? 0 : 0.38), a.size * (dark ? 1.68 : 1.28));
    }
    ctx.fillStyle = palette.ice;
    ctx.globalAlpha = alpha * (dark ? 0.8 : 0.73);
    dot(ctx, a.x, a.y, a.size * (dark ? 0.9 : 0.76));
  }

  function crest(ctx, bank) {
    const a = bank.profile;
    let x = bank.x, y = surface(bank, x);
    ctx.moveTo(x, y);
    for (let i = 1; i < a.length; i++) {
      const nx = bank.x + i * bank.step, ny = bank.y - a[i] * edgeFade(bank, nx);
      ctx.quadraticCurveTo(x, y, (x + nx) * 0.5, (y + ny) * 0.5);
      x = nx;
      y = ny;
    }
    ctx.lineTo(x, y);
  }

  function shading(ctx, palette, top, base) {
    const gradient = ctx.createLinearGradient(0, top, 0, base);
    gradient.addColorStop(0, palette.bank[0]);
    gradient.addColorStop(0.48, palette.bank[1]);
    gradient.addColorStop(1, palette.bank[2]);
    return gradient;
  }

  function paintBank(ctx, bank, palette, alpha) {
    if (bank.top < 0.25) return;
    const coverage = Math.min(1, bank.top / 3);
    ctx.globalAlpha = alpha * 0.98 * coverage;
    ctx.fillStyle = shading(ctx, palette, bank.y - bank.top, bank.y + (bank.isFloor ? 1 : 0.1));
    ctx.beginPath();
    crest(ctx, bank);
    const base = bank.y + (bank.isFloor ? 1 : 0);
    ctx.lineTo(bank.x + bank.width, base);
    ctx.lineTo(bank.x, base);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = palette.rim;
    ctx.lineWidth = 0.63;
    // Only stroke the occupied samples, not the bare ledge between mounds.
    ctx.beginPath();
    const a = bank.profile;
    for (let i = 1; i < a.length; i++) {
      const x = bank.x + (i - 1) * bank.step, nx = x + bank.step;
      const y = a[i - 1] * edgeFade(bank, x), ny = a[i] * edgeFade(bank, nx);
      if (y > 0.45 || ny > 0.45) {
        const last = i === 1 ? y : a[i - 2] * edgeFade(bank, x - bank.step);
        const next = i === a.length - 1 ? ny : a[i + 1] * edgeFade(bank, nx + bank.step);
        ctx.moveTo(x, bank.y - (last + 6 * y + ny) / 8);
        ctx.quadraticCurveTo(x + bank.step * 0.5, bank.y - (y + ny) * 0.5, nx, bank.y - (y + 6 * ny + next) / 8);
      }
    }
    ctx.globalAlpha = alpha * 0.58 * coverage;
    ctx.stroke();
  }

  function paintCap(ctx, palette, alpha) {
    if (!p.active || p.cap < 0.2) return;
    const x = p.x, y = p.y, end = arrowWidth;
    ctx.fillStyle = shading(ctx, palette, y - p.cap * 0.65, y + end + 0.7);
    ctx.globalAlpha = alpha * 0.99 * Math.min(1, p.cap / 2);
    ctx.beginPath();
    const lip = Math.min(1, p.cap * 0.32);
    ctx.moveTo(x, y + 0.65);
    ctx.quadraticCurveTo(x - 1.6 * lip, y - 0.15 * p.cap, x, y + arrowRoof(0));
    for (let i = 1; i <= 20; i++) {
      const u = end * i / 20;
      ctx.lineTo(x + u, y + arrowRoof(u));
    }
    ctx.quadraticCurveTo(x + end + 2 * lip, y + end + 0.45, x + end, y + end + 0.65);
    ctx.closePath();
    ctx.fill();
    if (palette === palettes.light) {
      ctx.globalAlpha *= 0.7; ctx.strokeStyle = palette.rim; ctx.lineWidth = 0.65; ctx.stroke();
    }
  }

  function draw(ctx, width, height, dt, env = {}) {
    if (!finite(width) || !finite(height) || width <= 0 || height <= 0) return;
    dt = finite(dt) ? clamp(dt, 0, 0.05) : 0;
    const strength = finite(env.strength) ? clamp(env.strength, 0.5, 1.3) : 1;
    const intensity = finite(env.intensity) ? clamp(env.intensity, 0.3, 1) : 0.65;
    const wind = finite(env.wind) ? clamp(env.wind, -40, 40) : 0;
    const dark = Boolean(env.dark), palette = dark ? palettes.dark : palettes.light;
    layout(width, height, Array.isArray(env.ledges) ? env.ledges : []);
    if (finite(env.floorLimit)) floor.limit = clamp(env.floorLimit, 1, floor.limit);
    if (dt > 0) update(dt, env.kind, intensity, wind);
    const alpha = ctx.globalAlpha * strength;
    ctx.save();
    try {
      ctx.globalCompositeOperation = 'source-over';
      ctx.shadowColor = 'transparent';
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.setLineDash([]);
      for (const a of rain) {
        if (a.y < 0 || a.x < -12 || a.x > w + 12) continue;
        const visibility = a.faded * Math.min(1, a.age * 9) * (a.aim ? Math.max(0.64, quiet(a.x, a.y)) : quiet(a.x, a.y));
        if (env.obscured?.(a.x, a.y, 3 + a.size * (1 + Math.abs(a.vx / a.fall)))) continue;
        streak(ctx, a, palette, Math.min(1, alpha * visibility * (0.37 + 0.53 * a.depth)), dark);
      }
      for (const a of snow) {
        if (a.y < -5 || a.x < -5 || a.x > w + 5) continue;
        const visibility = a.faded * Math.min(1, a.age * 5) * (a.aim ? Math.max(0.64, quiet(a.x, a.y)) : quiet(a.x, a.y));
        if (env.obscured?.(a.x, a.y, 8)) continue;
        flake(ctx, a, palette, Math.min(1, alpha * visibility), dark);
      }
      env.under?.();
      for (const bank of visible) paintBank(ctx, bank, palette, Math.min(1, alpha));
      paintCap(ctx, palette, Math.min(1, alpha));
      for (const a of ripples) {
        const t = a.age / a.life, r = 1.25 + a.span * (1 - (1 - t) * (1 - t));
        // The floor lies one pixel above the edge; lift the ring so it isn't clipped in half.
        const y = Math.min(a.y - 0.55, h - 1.2 - r * 0.24);
        ctx.globalAlpha = Math.min(1, alpha * (dark ? 0.57 : 0.52) * (1 - t) ** 1.7);
        ctx.strokeStyle = palette.ripple;
        ctx.lineWidth = 0.65;
        ctx.beginPath();
        ctx.ellipse(a.x, a.cursor ? a.y : y, r, r * 0.24, a.cursor ? Math.PI / 4 : 0, 0, TAU);
        ctx.stroke();
      }
      for (const a of spray) {
        const fade = Math.max(0, 1 - a.age / a.life);
        ctx.globalAlpha = Math.min(1, alpha * fade * (a.flake ? 0.67 : 0.71));
        ctx.fillStyle = dark ? palette.ice : palette.shadow;
        dot(ctx, a.x, a.y, a.size * (0.72 + 0.28 * fade));
      }
    } finally {
      ctx.restore();
    }
  }

  function stats() {
    function describe(bank) {
      const profile = Array.from(bank.profile);
      return {
        id: bank.id ?? null, x: bank.x, y: bank.y, width: bank.width, max: bank.top,
        mean: profile.reduce((a, b) => a + b, 0) / profile.length,
        profile, snowHits: bank.snowHits, rainHits: bank.rainHits
      };
    }
    return {
      rain: rain.length, snow: snow.length, spray: spray.length, ripples: ripples.length,
      cursorActive: p.active, cursorSnow: p.cap, cursorStillSeconds: p.still,
      hits: { rain: { ...hits.rain }, snow: { ...hits.snow } }, brushedSnow, shedSnow,
      floor: floor ? describe(floor) : null, ledges: Array.from(banks.values(), describe), limits: { ...limits }
    };
  }

  return { pointer, leave, reset, draw, stats };
}
// One clock per Sora window. No input observation until a renderer needs it.
function soraPower(){
  const listeners=new Set(),capture={capture:true,passive:true}
  let last=0,blurred=null,alarm=null,level=0,pressure=false,score=0,disposed=false
  function notify(){for(const fn of listeners)fn()}
  function cancel(){if(alarm!==null)window.clearTimeout(alarm);alarm=null}
  function check(){
    cancel()
    if(disposed||!listeners.size)return
    const now=performance.now(),freeze=Math.min(last+180000,blurred===null?Infinity:blurred+15000)
    const next=now>=freeze?2:now>=last+60000?1:0
    const deadline=next===0?Math.min(freeze,last+60000):freeze
    if(next!==2)alarm=window.setTimeout(check,Math.ceil(deadline-now))
    if(next===level)return
    level=next
    if(level===2){score=0;pressure=false}
    notify()
  }
  // Record only time. While active, recheck the deadline on the existing alarm
  // instead of cancelling and allocating a new timer on every mouse sample.
  function activity(){
    if(blurred!==null||document.hidden)return
    last=performance.now()
    if(level)check()
  }
  function move(e){if(e.movementX||e.movementY||e.buttons)activity()}
  function blur(){if(blurred===null){blurred=performance.now();check()}}
  function focus(){blurred=null;last=performance.now();check()}
  function bind(on){
    const method=on?'addEventListener':'removeEventListener'
    for(const name of ['pointerdown','wheel','keydown','input'])window[method](name,activity,capture)
    window[method]('pointermove',move,capture)
    // Do not capture focus changes between controls within the same window.
    window[method]('blur',blur);window[method]('focus',focus)
  }
  function subscribe(fn){
    if(disposed)return ()=>{}
    listeners.add(fn)
    if(listeners.size===1){
      last=performance.now();blurred=document.hasFocus()?null:last
      level=score=0;pressure=false;bind(true);check()
    }
    return ()=>{if(listeners.delete(fn)&&!listeners.size){cancel();bind(false)}}
  }
  // Measure excess over the requested interval, not the intentional slowdown.
  // Six late frames to back off, 24 timely frames to climb back out.
  function sample(late){
    if(disposed||!listeners.size||level||blurred!==null)return
    score=Math.max(0,Math.min(24,score+(late>32?4:late<20?-1:0)))
    if(pressure?score===0:score===24){pressure=!pressure;notify()}
  }
  function dispose(){
    if(disposed)return
    disposed=true;cancel()
    if(listeners.size){bind(false);notify();listeners.clear()}
  }
  return {subscribe,sample,dispose,get slow(){return pressure||level===1},get still(){return disposed||level===2},get disposed(){return disposed}}
}


// One shared renderer for all visible docked tiles. No click, key or input handlers.
function motion(canvas,geometry,hideBehind=()=>{}){
  const media=window.matchMedia('(prefers-reduced-motion: reduce)'),engine=createPrecip()
  let frame=null,elapsed=0,previous=null,env=null,active=false,dead=false,context=null,W=0,H=0,lastDpr=0,lastKind='none'
  let timer=null,due=null,power=null,unsubscribe=null,lostContext=false
  const clear=()=>context?.clearRect(0,0,W,H)
  function cancel(){
    if(frame!==null)window.cancelAnimationFrame(frame)
    if(timer!==null)window.clearTimeout(timer)
    frame=timer=due=null
  }
  function stop(){
    cancel();previous=null;active=false;engine.leave();clear();hideBehind()
    unsubscribe?.();unsubscribe=power=null
    window.removeEventListener('pointermove',move)
  }
  function request(){timer=null;frame=window.requestAnimationFrame(tick)}
  // Sleep between paints rather than waking on every display refresh. Keep the
  // last composite (including the reading masks and snowbanks) during idle.
  function pace(){
    if(power?.disposed)return stop()
    cancel();active=!power?.still
    if(!active){previous=null;return}
    if(previous===null||!power?.slow)request()
    else schedule(120)
  }
  function schedule(period){
    due=previous+period
    timer=window.setTimeout(request,Math.max(0,Math.ceil(due-performance.now())))
  }
  function tick(){
    frame=null;if(!active||dead)return
    const t=performance.now(),late=due===null?null:t-due
    const dt=previous===null?0:Math.min(.05,(t-previous)/1000);previous=t;elapsed+=dt
    try{
      const {width,height,ledges,blocked,reading=[],dustTiles}=geometry()
      if(!width||!height||blocked){clear();hideBehind();engine.leave();schedule(250);return}
      if(!context||width!==W||height!==H||lastDpr!==window.devicePixelRatio){W=width;H=height;lastDpr=window.devicePixelRatio;context=fitCanvas(canvas,W,H)}else clear()
      if(!context)return stop()
      const masks=reading.map(mask=>mask.occluded).filter(Boolean)
      const obscured=masks.length?(x,y,pad)=>{
        for(const r of masks)if(x-pad>r.left&&x+pad<r.right&&y-pad>r.top&&y+pad<r.bottom)return true
        return false
      }:null
      airVeil(context,W,H,elapsed,env.dust,env.strength,dustTiles,obscured)
      const under=()=>{for(const mask of reading)mask.under(context)}
      if(env.kind!=='none')engine.draw(context,W,H,dt,{...env,ledges,under,obscured})
      else under()
      for(const mask of reading)mask.eraseEditor(context)
    }catch{stop();return}
    schedule(power?.slow?120:40)
    if(late!==null)power?.sample(late)
  }
  function sync(){
    if(dead||!env||lostContext||document.hidden||media.matches||env.paused||env.power?.disposed||(!env.dust&&env.kind==='none'))return stop()
    const next=env.power??null
    if((!active&&!power)||power!==next){
      unsubscribe?.();power=next;unsubscribe=power?.subscribe(pace)
      window.addEventListener('pointermove',move,{passive:true})
      pace()
    }
  }
  function move(e){if(active&&e.pointerType!=='touch')engine.pointer(e.clientX,e.clientY)}
  function leave(){engine.leave()}
  function lost(e){e.preventDefault();lostContext=true;context=null;stop()}
  function restored(){lostContext=false;sync()}
  const bindings=[[window,'blur',leave],[document.documentElement,'pointerleave',leave],[document,'visibilitychange',sync],[media,'change',sync],[canvas,'contextlost',lost],[canvas,'contextrestored',restored]]
  for(const [node,event,fn] of bindings)node.addEventListener(event,fn,{passive:event!=='contextlost'})
  return {
    update(next){if(dead)return;env=next;if(lastKind!==env.kind){engine.reset();lastKind=env.kind;clear();hideBehind()}sync()},
    dispose(){if(dead)return;dead=true;stop();engine.reset();for(const [node,event,fn] of bindings)node.removeEventListener(event,fn)},
    stats:()=>({active,...engine.stats()})
  }
}
function effect(wx,dark,paused,strength=1){return {kind:wx?.kind??'none',wind:wx?.wind??0,intensity:wx?.intensity??.5,dust:wx?.dust>=2?wx.dust:0,dark,paused,strength}}

// A short, local response, never a second full-screen animation.
function soraMotif(kind,u,v,day){
  if(v<0||v>.97||u<0||u>1)return null
  const edge=Math.min(u,1-u)
  if(v<.31 && (edge>.29||kind!=='plum'))return day?'swift':'stars'
  if(kind==='village')return v>.5?'seeds':day?'swift':'stars'
  if(kind==='mill'){
    const d=(v-.664)/.336,k=.18*Math.sin(d*2.45)
    if(d>0&&u>.67+k-.27*d*d&&u<.69+k+.25*d*d)return 'water'
    if(v>.46)return 'seeds'
  }
  if(kind==='jeju'&&v>.63&&v<.84&&u>.44)return 'water'
  if(['seoul','busan','manhattan'].includes(kind)){
    if(v>(kind==='seoul'?.816:.738))return 'water'
    if(v>.49)return 'windows'
  }
  if(['lake','forest','plum','palace','paris','fuji'].includes(kind)&&v>(kind==='fuji'||kind==='paris'?.70:.733)&&edge>(kind==='palace'?.14:kind==='fuji'?.22:.10)&&!(v>.78&&u<.31&&['lake','forest','plum'].includes(kind)))return 'water'
  if(['plum','fuji','palace','paris'].includes(kind))return 'petals'
  if(kind==='forest'||(kind==='lake'&&v>.55))return day?'leaves':'flies'
  return day?'swift':'stars'
}
function soraMark(c,mark,t,dir,strength){
  const a=Math.min(1,t*7+.12)*(1-t*t)*strength,pi=Math.PI
  c.save();c.translate(76,57);c.scale(dir,1);c.lineCap='round'
  if(mark==='water'){
    for(let i=0;i<3;i++){
      const q=t-i*.155;if(q<0)continue
      const r=4+61*(1-(1-q)**2)
      for(const side of [0,1]){
        c.beginPath();c.ellipse(0,side,r,r*.245,0,.14+i*.25,pi*1.95-i*.12)
        c.lineWidth=side?1:.95+q*.45;c.strokeStyle=side?'#244872':'#fff8da';c.globalAlpha=a*(side?.48:1);c.stroke()
      }
    }
  }else for(let i=0;i<(mark==='swift'?3:5);i++){
    const q=t-i*.048;if(q<0)continue
    const s=Math.sin(i*3.8),b=i*2.4
    c.save();c.globalAlpha=a
    if(mark==='swift'){
      c.translate(i*12-18+q*48,-i*5-29*q+Math.sin(b+q*4)*4)
      c.scale(.68+i*.16,1);const h=4.5*Math.sin(14*q+b)
      c.beginPath();c.moveTo(-9,-h);c.quadraticCurveTo(-3,-h*.82,0,1);c.quadraticCurveTo(3,-h,8,-h*.94);c.quadraticCurveTo(4,1-h*.63,0,3);c.closePath();c.fillStyle='#203c54';c.fill()
    }else if(mark==='stars'||mark==='flies'||mark==='windows'){
      const city=mark==='windows',fly=mark==='flies',r=2.3+2.3*Math.sin(pi*q)
      c.translate(city?Math.round((i-2)*1.2)*8:Math.cos(b)*(12+q*40),city?Math.round(s*2)*6:Math.sin(b)*(7+24*q)-q*13)
      c.fillStyle=city?'#ffca64':fly?'#e7ff87':'#fff8cc';c.globalAlpha=a*.21
      c.beginPath();c.arc(0,0,r*2,0,pi*2);c.fill();c.globalAlpha=a
      if(city)c.fillRect(-2.4,-2,4.8,4)
      else if(fly){c.beginPath();c.arc(0,0,r*.45,0,pi*2);c.fill()}
      else{c.beginPath();c.moveTo(0,-r*1.6);for(let j=0;j<4;j++){c.quadraticCurveTo(0,0,r*1.6,0);c.rotate(pi*.5)}c.fill()}
    }else{
      const petal=mark==='petals',seed=mark==='seeds'
      c.translate((i-2)*(5+q*13)+q*27+Math.sin(b+q*6)*6,s*10+(seed?-34*q:40*q*q-12*Math.sin(q*pi)))
      c.rotate(b+q*4);c.scale(.7+Math.abs(s)*.45,.35+.65*Math.abs(Math.cos(b+q*6)))
      c.fillStyle=petal?['#ffafc1','#fff1dd','#f379a2'][i%3]:seed?'#ffe9a5':i%2?'#d1e792':'#609c65'
      c.beginPath();c.moveTo(-6,0);c.quadraticCurveTo(-1,-5,6,-1);c.lineTo(4,.2);c.lineTo(5,1.5);c.quadraticCurveTo(0,5,-6,0);c.fill()
      c.strokeStyle=petal?'#a041604d':'#53552780';c.lineWidth=.75;c.stroke();c.beginPath();c.moveTo(seed?-12:-6,0);c.lineTo(2,-.3);c.stroke()
    }
    c.restore()
  }
  c.restore()
}
function soraBrush(sky,preview=false){
  const media=window.matchMedia('(prefers-reduced-motion: reduce)'),pool=[]
  let checked=-Infinity,env=null,dead=false,timer=null,last=-Infinity,lx=0,ly=0
  function stop(){
    if(timer!==null)window.clearTimeout(timer);timer=null;last=-Infinity
    for(const p of pool)if(p.live){p.live=false;p.el.style.display='none'}
  }
  function sync(){if(dead||document.hidden||media.matches||!env?.enabled)stop()}
  function make(){
    const el=document.createElement('canvas');el.setAttribute('aria-hidden','true');el.dataset.soraMark=''
    el.width=190;el.height=143
    Object.assign(el.style,{position:preview?'fixed':'absolute',inset:'0 auto auto 0',width:'152px',height:'114px',display:'none',zIndex:preview?'0':'-1',pointerEvents:'none',userSelect:'none'})
    const c=el.getContext('2d');if(!c)return null
    c.setTransform(1.25,0,0,1.25,0,0);sky.after(el)
    const p={el,c,live:false};pool.push(p);return p
  }
  function tick(){
    timer=null
    if(dead||document.hidden||media.matches||!env?.enabled)return stop()
    const now=performance.now();let count=0
    for(const p of pool){if(!p.live)continue
      const t=(now-p.start)/p.ms
      if(t>=1){p.live=false;p.el.style.display='none';continue}
      p.c.clearRect(0,0,152,115);soraMark(p.c,p.mark,t,p.dir,env.strength);count++
    }
    if(count)timer=window.setTimeout(tick,46)
  }
  function receive(e){
    if(dead||!env?.enabled||media.matches||document.hidden||!sky.isConnected)return
    if(e.type!=='click'||e.button!==0){checked=-Infinity;return stop()}
    const {x,y}=e,{w,H,kind,day,box,empty}=env
    if(!Number.isFinite(x+y)||x<0||x>w||y<0||y>H)return stop()
    if(!preview&&y<32)return stop()
    if(box&&x>=box.left-5&&x<=box.left+box.width+5&&y>=box.top-5&&y<box.bottom)return stop()
    const now=performance.now()
    if(now-last<310||((x-lx)**2+(y-ly)**2<32*32&&now-last<1150))return
    const [u,v]=env.project?env.project(x,y):[x/w,y/H]
    const mark=soraMotif(kind,u,v,day);if(!mark)return
    if(!preview){
      const bounds=sky.parentElement
      if(bounds&&now-checked<60)return
      if(bounds)checked=now
      // Hit-test at most once per burst. No message contents, no global pointer listener.
      if(bounds?.closest('[inert],[aria-hidden="true"]'))return stop()
      if(bounds&&typeof document.elementFromPoint==='function'){
        const rect=bounds.getBoundingClientRect()
        if(!rect.width||!rect.height)return stop()
        const hit=document.elementFromPoint(rect.left+x*rect.width/w,rect.top+y*rect.height/bounds.clientHeight)
        if(!hit||!bounds.contains(hit)||hit.closest('input,textarea,button,a,select,[contenteditable="true"],[role="button"],[role="dialog"],[role="menu"],[data-sora-hud],[data-slot="composer-surface"],.composer-human-message,[data-slot="aui_assistant-message-content"],.discovery-landing-heading,p,h1,h2,h3,h4,pre,code,table'))return stop()
      }else if(!empty&&x>Math.min(w*.14,box.left)&&x<Math.max(w*.86,box.left+box.width))return stop()
    }
    const p=pool.find(a=>!a.live)||(pool.length<2?make():null);if(!p)return
    Object.assign(p,{live:true,start:now,ms:mark==='water'?780:890,mark,dir:last===-Infinity?(x>w/2?-1:1):x<lx?-1:1})
    last=now;lx=x;ly=y;p.el.dataset.soraMark=mark
    p.el.style.transform=`translate(${Math.round(x)-76}px,${Math.round(y)-57}px)`;p.el.style.display='block'
    if(timer===null)tick()
  }
  window.addEventListener('blur',stop);document.addEventListener('visibilitychange',sync);media.addEventListener('change',sync)
  return {receive,stop,update(o){
    if(!env||env.kind!==o.kind||env.empty!==o.empty||env.day!==o.day||env.w!==o.w||env.H!==o.H)stop()
    env=o;sync()
  },dispose(){dead=true;stop();window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',sync);media.removeEventListener('change',sync);for(const p of pool)p.el.remove();pool.length=0}}
}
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
          Object.assign(layer.style,{position:preview?'fixed':'absolute',pointerEvents:'none',inset:'auto',zIndex:preview?'0':'-1',opacity:preview?'1':'.91',width:box.w+'px',height:box.h+'px'})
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

// One small, non-interactive bitmap above the print. All geometry is local to this tile.
const classicTips=[
  '돛단배를 잡아 호수 위로 옮겨 보세요.', '오두막을 클릭하면 창문 불이 꺼지고 켜집니다.',
  '왼쪽 꽃가지를 클릭하면 꽃잎이 한꺼번에 날립니다.', '남산 타워를 클릭해 조명을 켜고 끄세요.',
  '광안대교를 클릭해 불빛의 진행 방향을 바꾸세요.', '왼쪽 엠파이어스테이트 빌딩을 클릭해 창문 불을 바꿔 보세요.',
  '왼쪽 주황 지붕 집을 클릭해 창문 불을 켜고 끄세요.', '풍차 날개를 잡고 원하는 방향으로 돌려 보세요.',
  '등대를 클릭해 회전하는 불빛을 켜고 끄세요.', '연못의 분홍 연꽃을 드래그해 물 위로 옮겨 보세요.',
  '에펠탑을 클릭해 반짝임을 켜고 끄세요.', '산꼭대기를 드래그해 눈을 쓸어 보세요. 잠시 후 다시 쌓입니다.'
]
// One active landmark per print. Short material responses never drive the landmark clock.
const sceneTips=[
  '돛단배를 끌면 물살이 번집니다.', '오두막을 클릭하면 물에 불빛이 비칩니다.',
  '왼쪽 꽃가지를 클릭해 꽃잎과 꽃가루를 날려 보세요.', '남산 타워를 클릭하면 꼭대기에서 빛이 퍼집니다.',
  '광안대교를 클릭해 불빛의 방향을 바꿔 보세요.', '왼쪽 엠파이어스테이트 빌딩을 클릭하면 빛이 위로 흐릅니다.',
  '왼쪽 주황 지붕 집을 클릭하면 마당까지 빛이 번집니다.', '풍차 날개를 돌리면 꽃잎이 날립니다.',
  '등대 불빛을 클릭하면 배가 빛으로 답합니다.', '분홍 연꽃을 끌면 물결이 퍼집니다.',
  '에펠탑을 클릭해 꼭대기의 빛을 퍼뜨려 보세요.', '산꼭대기를 쓸면 눈가루가 날리고 다시 쌓입니다.'
]
function livingPrint(sky,preview=false,group=null){
  const root=group?document:sky.parentElement,brush=group||soraBrush(sky,preview),media=window.matchMedia('(prefers-reduced-motion: reduce)')
  const layer=document.createElement('canvas');layer.setAttribute('aria-hidden','true')
  Object.assign(layer.style,{position:preview?'fixed':'absolute',inset:'auto',pointerEvents:'none',userSelect:'none',zIndex:preview?'0':'-1',display:'none'})
  if(!group)sky.after(layer)
  const connected=()=>group?group.connected():sky.isConnected
  const project=()=>group?.project(layer,part&&c?box:null)
  let env,part,state,c,box,press,timer=null,dragTimer=null,lastPaint=-Infinity,raf=null,elapsed=0,start=null,dead=false,awake=false,bound=false
  let echoes=null
  function clearEcho(){echoes?.stop();echoes=null}
  function respond(x,y,moving,dx,final=false){
    if(!awake||env.echo===false||env.interact===false||!part||media.matches||document.hidden)return
    echoes??=printEcho(env,part,sky,preview,group)
    echoes.trigger(x,y,state,moving,dx,final)
  }
  const options={passive:true,capture:true}
  // Only snow recovery and a user-triggered petal burst use the response clock.
  let response=0,rate=1,power=null,unsubscribe=null
  const delta=()=>start===null?0:performance.now()-start
  const ambient=()=>elapsed+(env?.animate===false?0:delta()*rate)
  const now=()=>env?.kind==='fuji'||env?.kind==='plum'?response+delta():ambient()
  // Idle freezes the bitmap and both clocks, not the direct gesture bindings.
  // Only automatic motion is slowed; user-triggered responses keep real time.
  function schedule(){
    if(power?.disposed)return sleep()
    if(timer!==null)window.clearTimeout(timer)
    timer=null
    const delay=awake&&part&&c&&(env.animate!==false||state?.marks?.length||state?.burst)&&part.interval(state)
    const wanted=delay>0&&env.animate!==false?env.power??null:null
    if(power!==wanted){unsubscribe?.();power=wanted;unsubscribe=power?.subscribe(schedule)}
    const speed=power?.still?0:power?.slow?1/3:1
    if(rate!==speed){
      elapsed=ambient();response+=delta();rate=speed;start=awake&&rate?performance.now():null
    }
    if(delay>0&&rate){
      const period=Math.max(96,delay)*(state?.marks?.length||state?.burst?1:1/rate)
      const due=performance.now()+period
      timer=window.setTimeout(()=>{
        timer=null
        draw();power?.sample(performance.now()-due)
      },period)
    }
  }
  function clearJobs(){
    if(timer!==null)window.clearTimeout(timer)
    if(raf!==null)window.cancelAnimationFrame(raf)
    if(dragTimer!==null)window.clearTimeout(dragTimer)
    timer=raf=dragTimer=null
  }
  function draw(){
    clearJobs()
    if(!part||!c||dead)return schedule()
    if(awake&&(!connected()||document.hidden||media.matches||!document.hasFocus())){sleep();return}
    lastPaint=performance.now()
    c.save()
    try{
      c.clearRect(0,0,box.w,box.h);c.translate(-box.x,-box.y)
      c.lineJoin=c.lineCap='round';part.paint(c,state,now(),ambient())
    }catch{layer.style.display='none';part=null;project();schedule();return}finally{c.restore()}
    project()
    schedule()
  }
  // Coalesce pointer samples, not the final position. One local paint per 42ms at most.
  function dirty(){
    if(!awake||raf!==null||dragTimer!==null)return
    const wait=42-(performance.now()-lastPaint)
    if(wait>0)dragTimer=window.setTimeout(()=>{dragTimer=null;raf=window.requestAnimationFrame(draw)},wait)
    else raf=window.requestAnimationFrame(draw)
  }
  function release(){
    if(!press)return
    const old=press;press=null
    if(old.object&&part?.up){part.up(old.x,old.y,state,now());dirty()}
  }
  const blocked='input,textarea,button,a,select,label,summary,video,[contenteditable]:not([contenteditable="false"]),[inert],[role="button"],[role="dialog"],[role="menu"],[role="link"],[data-sora-hud],[data-slot="composer-surface"],.composer-human-message,[data-slot="aui_assistant-message-content"],.discovery-landing-heading,p,h1,h2,h3,h4,pre,code,table,dialog,.brand,.meter,.controls,.composer,.hint'
  function point(e){
    if(!awake||!e.target?.closest||e.target.closest(blocked)||!root.contains(e.target))return null
    if(group)return group.point(e)
    const r=sky.getBoundingClientRect();if(!r.width||!r.height)return null
    const x=(e.clientX-r.left)*env.w/r.width,y=(e.clientY-r.top)*env.height/r.height
    if(x<0||y<(preview?0:32)||x>env.w||y>env.H)return null
    return {x,y}
  }
  function down(e){
    release()
    if(e.button!==0||e.buttons!==1||!e.isPrimary||e.pointerType!=='mouse'||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
    const p=point(e);if(!p)return
    const object=!!part?.hit(p.x,p.y,state)
    press={...p,at:performance.now(),id:e.pointerId,ox:p.x,oy:p.y,object,moved:false}
    if(object&&part.down){clearEcho();part.down(p.x,p.y,state,now());dirty()}
  }
  function track(e,end){
    if(!press||press.id!==e.pointerId)return
    if(!e.isPrimary||e.pointerType!=='mouse'||(end?e.button!==0||e.buttons!==0:e.buttons!==1))return release()
    const p=point(e);if(!p){
      if(group&&!end&&press.object&&!e.target?.closest?.(blocked)&&group.gap(e))return
      return release()
    }
    const {x,y}=p,d=press
    if(Math.hypot(x-d.ox,y-d.oy)>4)d.moved=true
    if(d.object&&d.moved&&part?.move&&(x!==d.x||y!==d.y)){
      const angle=state.angle,u=state.u,v=state.v,mark=state.last
      part.move(x,y,state,now())
      if(env.kind==='mill'&&state.angle!==angle){
        const turn=state.angle-angle
        respond(x,y,true,Math.atan2(Math.sin(turn),Math.cos(turn)))
      }else if(env.kind==='fuji'&&state.last!==mark)respond(x,y,true,x-d.x)
      else if(u!==state.u||v!==state.v){d.wake=state.u-u;respond(x,y,true,d.wake)}
      dirty()
    }
    d.x=x;d.y=y
    if(!end)return
    if(d.wake!==undefined)respond(x,y,true,d.wake,true)
    release()
    if(d.moved||performance.now()-d.at>650)return
    if(d.object){if(part?.click){part.click(x,y,state,now());respond(x,y,false,0);dirty()}}
    else if(group)group.click(e)
    else brush.receive({type:'click',button:0,x,y})
  }
  function move(e){if(press)track(e,false)}
  function up(e){track(e,true)}
  function leave(e){if(e.target===root||group&&e.target===document.documentElement)release()}
  const listeners={pointerdown:down,pointermove:move,pointerup:up,pointercancel:release,pointerleave:leave,dragstart:release,wheel:release}
  function bind(want){
    if(want===bound)return
    bound=want
    for(const [name,f] of Object.entries(listeners))root[want?'addEventListener':'removeEventListener'](name,f,options)
  }
  function sleep(){
    awake=false;clearEcho();release();bind(false);clearJobs();brush.stop()
    elapsed=ambient();response+=delta();start=null;rate=1
    unsubscribe?.();unsubscribe=power=null
  }
  function sync(){
    if(dead||!env?.enabled||env.paused||env.power?.disposed||media.matches||document.hidden||!document.hasFocus()||!connected()){sleep();return}
    bind(env.interact!==false)
    if(!awake){awake=true;start=performance.now();draw()}
  }
  function update(o,next){
    const changed=env?.kind!==o.kind
    const reset=changed||env?.interact!==o.interact||env?.animate!==o.animate||env?.empty!==o.empty||env?.w!==o.w||env?.height!==o.height||env?.H!==o.H
    if(reset||next!==part||env?.echo!==o.echo||!o.enabled)clearEcho()
    if(reset){release();brush.stop()}
    if(changed){response=elapsed=0;start=awake&&rate?performance.now():null;state=null}
    if(env&&(env.animate!==o.animate||env.power!==o.power||!o.enabled||o.paused))sleep()
    env=o;if(!group)brush.update({...o,enabled:o.enabled&&o.interact!==false})
    if(next!==part){
      clearJobs();part=next;c=null;box=null;layer.style.display='none'
      if(part){
        if(!state)state=part.init()
        const x=Math.max(0,Math.floor(part.x)),y=Math.max(0,Math.floor(part.y))
        const w=Math.min(o.w,Math.ceil(part.x+part.w))-x,h=Math.min(o.H,Math.ceil(part.y+part.h))-y
        if(w>0&&h>0){
          box={x,y,w,h};layer.dataset.soraLive=o.kind
          Object.assign(layer.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',display:'block',opacity:preview?'1':'.86'})
          c=fitCanvas(layer,w,h,144000)
        }
      }
      draw()
    }
    sync()
  }
  window.addEventListener('blur',sleep);window.addEventListener('focus',sync)
  document.addEventListener('visibilitychange',sync);media.addEventListener('change',sync)
  return {update,sleep,project,dispose(){
    dead=true;sleep();if(!group)brush.dispose();layer.remove();part=state=c=null
    window.removeEventListener('blur',sleep);window.removeEventListener('focus',sync)
    document.removeEventListener('visibilitychange',sync);media.removeEventListener('change',sync)
  }}
}

// Three original prints. Absolute CSS coordinates; the scheduler clips to each rectangle.
function lakeBoat(w,H,near,ice,lit,busy=false){
  const size=Math.min(H*.082,w*.071),lo=.34,hi=.742,limit=(x,l,r)=>Math.max(l,Math.min(r,x))
  return {x:lo*w-size*1.1,y:H*.74-size*1.14,w:(hi-lo)*w+2*size,h:H*.1+size*1.96,
    init:()=>({u:.659,v:.795,dir:-1,last:0,held:false}),interval:s=>s.held?0:120,
    hit:(x,y,s)=>Math.abs(x-w*s.u)<Math.max(16,.6*size)&&Math.abs(y-H*s.v+size*.37)<Math.max(16,.73*size),
    down(x,y,s){s.held=true;s.dx=s.u-x/w;s.dy=s.v-y/H},
    move(x,y,s){s.u=limit(x/w+s.dx,lo,hi);s.v=limit(y/H+s.dy,.748,.837)},
    up(x,y,s,t){s.held=false;s.last=t},click(x,y,s){s.dir*=-1},
    paint(c,s,t){
      if(!s.held){s.u=limit(s.u+s.dir*Math.min(300,t-s.last)*.000009,lo,hi);if(s.u===lo||s.u===hi)s.dir*=-1}
      s.last=t
      c.translate(w*s.u,H*s.v+Math.sin(t*.002)*size*.019);c.scale(size,size)
      function cut(color,...p){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fillStyle=color;c.fill()}
      for(const mirror of [true,false]){
        c.save();if(mirror){c.scale(1,-.62);c.globalAlpha=.24}
        c.rotate(Math.sin(t*.0016)*.032)
        cut(near,-.53,-.09,.48,-.09,.3,0,-.34,0);cut(ice,-.035,-1,-.035,-.127,-.437,-.127);cut(lit,.018,-.8,.332,-.127,.018,-.127)
        cut('#d45543',-.036,-1.05,.175,-.96+.026*Math.sin(t*.007),-.036,-.93)
        if(busy)taskLight(c,-.023,-.87,.096)
        c.fillStyle='#fbdb93';c.fillRect(-.39,-.08,.77,.018);c.restore()
      }
      c.fillStyle=ice+'b5';for(let i=0;i<4;i++)c.fillRect(-.46+Math.sin(i+t*.002)*.14,.026+i*.064,.9-i*.12,.014)
    }}
}
function cabinGlow(w,H,near,lit){
  const k=Math.min(H*.056,w*.101),x=.216*w,y=H*.866
  return {x:x-.9*k,y:y-1.61*k,w:2.7*k,h:2.61*k,
    init:()=>({on:true}),interval:s=>s.on?200:0,click(x,y,s){s.on=!s.on},
    hit:(a,b)=>Math.abs(a-x-.58*k)<Math.max(15,.88*k)&&Math.abs(b-y+.45*k)<Math.max(15,.73*k),
    paint(c,s,t){
      c.translate(x,y);c.scale(k,k)
      if(s.on){
        const g=c.createRadialGradient(.45,-.28,0,.45,-.28,1.25)
        g.addColorStop(0,'#ffb751ac');g.addColorStop(1,'#ff9a3800');c.fillStyle=g
        c.globalAlpha=.81+.12*Math.sin(t*.004)+.065*Math.sin(t*.009);c.fillRect(-.82,-1.54,2.52,2.52)
        c.fillStyle=lit+'9e';for(let j=0;j<8;j++)c.fillRect(.53+Math.sin(j+t*.002)*.23,.21+j*.056,.75-.064*j,.023)
      }
      for(const X of [.12,.47,.91]){
        c.fillStyle=s.on?lit:'#161c30';c.fillRect(X,-.44,.19,.28);c.fillStyle=near;c.fillRect(X+.084,-.44,.022,.29);c.fillRect(X,-.31,.19,.024)
      }
    }}
}
function plumDrift(w,H){
  const X=Math.min(w*.39,H*.84)*.61,Y=H*.281,R=Math.min(120,w*.17,H*.24)
  return {x:X-R,y:Y-R*.52,w:R*2.24,h:R*2.49,
    init:()=>({bloom:-5000}),interval:s=>s.burst?100:185,
    hit:(x,y)=>Math.abs(x-X)<R*.93&&Math.abs(y-Y)<R*.56,
    click(x,y,s,t){s.bloom=t},paint(c,s,t,ambient=t){
      s.burst=t-s.bloom<2400
      for(let j=0;j<(s.burst?20:4);j++){
        const p=j<4?(ambient/7800+j*.273)%1:(t-s.bloom)/2400
        const a=X+R*(Math.sin(j*4.1)*.59+.15*Math.sin(6*p+j)+p*.32),b=Y+R*(Math.cos(j*2.34)*.235+p*1.65)
        c.save();c.translate(a,b);c.rotate(5*p+j);c.globalAlpha=Math.min(1,6*p,5*(1-p));c.scale(Math.max(.48,R/120),Math.max(.38,R/120)*(.65+.32*Math.sin(p*12+j)))
        c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-12,-6,-5,-13,0,-10);c.bezierCurveTo(6,-14,9,-6,0,0)
        c.fillStyle=['#ffdbe2','#f196b3','#fff0ef'][j%3];c.fill();c.restore()
      }
    }}
}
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

// Durations are the time remaining AFTER the ten-second chapter. Swimming
// continues an existing line of motion, with the last animal entering 1.15 s later.
function codaTime(kind,step,storm=false){
  if(![0,1,2].includes(step))return 0
  switch(kind){
    case 'jeju':return 7900+1150*step
    case 'lake':return 2500+1150*step
    case 'forest':return storm?8000:16000
    case 'seoul':case 'plum':case 'palace':return 6000
    case 'busan':case 'paris':return 5000
    case 'manhattan':case 'mill':return 7000
    case 'village':return 8000
    case 'fuji':return 10000
    default:return 0
  }
}

// One immutable edit list per manual screening, in unscaled story milliseconds.
// Precipitation and the follow-up preference are sampled when the reel starts.
function soraProgram(kind,storm,follow=true){
  let duration=0
  const cuts=Object.freeze([0,1,2].map(step=>{
    const start=duration,extra=follow?codaTime(kind,step,storm):0
    duration+=10000+extra
    return Object.freeze({step,start,end:duration,extra})
  }))
  function at(ms){
    const time=Number.isFinite(ms)?Math.max(0,Math.min(duration,ms)):0
    const cut=cuts.find(item=>time<item.end)??cuts[2]
    return {...cut,ms:time-cut.start}
  }
  return Object.freeze({duration,cuts,at})
}
function chapterOpacity(kind,u,follow){
  // Do not blink the submerged animal out at the boundary between the clocks.
  const swim=follow&&(kind==='jeju'||kind==='lake')
  return Math.max(0,Math.min(1,u*10,swim?1:(1-u)*9))
}

// The visit has already faded. Follow its moving light and displaced water,
// not a second copy of the vehicle. All distances below are in the tile world.
function paintCityCoda(c,{w,H,kind,day,step,season,storm},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1||![0,1,2].includes(step))return
  if(!['seoul','busan','manhattan','paris'].includes(kind))return
  const {min,max,sin,PI,exp}=Math,s=min(w,H)/100,finale=step===2,alpha=c.globalAlpha
  const ink=day?'#284453':'#182842',blue=day?'#397d91':'#5489a9',red=day?'#cd5846':'#ec8376'
  const paper=day?'#fff5d9':'#d4e5f1',gold=day?'#f7b453':'#ffcf80'
  const foam=season==='winter'?'#e1f5ff':day?'#d7f9f3':'#92d9ee',chop=storm?.23:.13
  function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
  function at(x,y,k=s,dir=1){c.save();c.translate(x,y);c.scale(dir*k,k)}
  function fill(color,a){c.closePath();c.globalAlpha=alpha*a;c.fillStyle=color;c.fill()}
  function cut(color,a,x,y,...p){
    if(!a)return
    c.beginPath();c.moveTo(x,y);for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(color,a)
  }
  function curl(color,a,x,y,b,d,X,Y,r,rx=0){
    if(!a)return
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(b+rx,d-r,X,Y);c.quadraticCurveTo(b-rx,d+r,x,y);fill(color,a)
  }
  function glint(color,a,x,y,r,h){curl(color,a,x-r,y,x,y,x+r,y,h)}
  function arc(color,a,x,y,r,h,from,to,d){
    if(!a)return
    c.beginPath();c.ellipse(x,y,r,h,0,from,to);c.globalAlpha=alpha*a;c.strokeStyle=color;c.lineWidth=d;c.stroke()
  }
  function station(up){
    // Both chapter-three hangers land at once, on separate cables. Trace the
    // last segment of storyArt's quadratic and let the hanger swing die away.
    const peak=w<500?.418:.345,X=w*peak+3.1*s,Y=H*(.484-.01*sin(peak*28))-2*s
    const lift=up&&finale?.068*H:0,x=up?X:.684*w,y=up?Y:.595*H
    const t=.2-.16*ease(u/.55),dx=(.684*w-X)*t,dy=(.595*H-Y)*t*(up?1:-1)
    at(x,y-lift,s,up?1:-1)
    curl(gold,.86,0,0,dx/(2*s),dy/(2*s)+2*t,dx/s,dy/s+4*t*(1-t),.34)
    const sway=.032*sin(19.44*u)*exp(-6*u)*(up?1:-1),settle=sin(12*u)*exp(-5*u)
    c.save();c.rotate(sway)
    cut(ink,.83,-.63,0,.63,0,.14,1.45,-.14,1.45)
    cut(up?red:blue,.78,-2.7,1.24,2.7,1.24,3,3.9,2.25,4.94,-2.25,4.94,-3,3.9)
    glint(paper,.8,0,4.18,2.72,.33);c.restore()
    // The shelter catches the car's three lit bays. One spill shortens at a
    // time, starting on the cable side; the lower stop closes a beat later.
    const delay=finale&&!up?.09:0,roof=1.05+.28*settle
    cut(ink,.9,-2.9,roof+.48,-2.36,roof-.15,2.5,roof-.15,3.26,roof+.48)
    glint(foam,.84,.19,roof,2.66,.27)
    for(let j=0;j<3;j++){
      const v=(1-j)*1.73,on=1-ease((u-.22-delay-.224*j)/.19)
      cut(ink,.89,v-.73,1.82,v+.73,1.82,v+.73,3.5,v-.73,3.5)
      if(!on)continue
      const bottom=1.84+1.64*on,flicker=sin(14*u+j)*.12
      glint(gold,.29*on,v,2.67,1.52+flicker,3.1*on)
      cut(j===1?paper:gold,on,v-.71,1.84,v+.71,1.84,v+.71,bottom,v-.71,bottom)
      cut(gold,.5*on,v-.62,3.48,v+.62,3.48,v+.78,3.48+on*(1.8+flicker),v-.9,3.48+on*1.19)
    }
    const ember=1-ease((u-.77-delay)/.16)
    glint(gold,.84*ember,2.65-4.8*ease(u),4.25,.86+.29*sin(17*u),.37)
    c.restore()
  }
  // Carry the three fractured cabin reflections from the waterline (including
  // storyArt's bob). The light coasts forward while the foam falls astern.
  function reflection(x,y,phase,a){
    for(let j=0;j<3;j++){
      const r=(1.7-.315*j)*(1-.37*u),wave=sin(phase+j)
      glint(j===1?gold:paper,a*(.76+.18*wave),x-1.6+1.7-.315*j+wave,y+.585+j*.52,r,.38-.12*u)
    }
  }
  function cruise(){
    at((step?.323:.673)*w,.796*H,s,step?-1:1)
    const drift=1-exp(-2.1*u),phase=3*PI*u
    // Split the fan into crests. Initially their tips almost touch; the older
    // outer ones slip back faster, leaving gaps and then just flecks of light.
    for(const side of [-1,1])for(let j=0;j<5;j++){
      const q=j/4,wave=sin(phase+1.8*j+side),reach=2.36+2.8*drift
      const x=-j*reach-2.8*drift,y=side*q*(1.18+2.15*drift)+chop*wave*q
      const r=(2.64+1.28*drift)*(1-.54*u),d=side*(.29+.43*drift)
      const a=1-ease((u-.26-.085*j)/.43)
      curl(side<0?foam:paper,.89*a,x,y,x-r*.48,y+d*.91+chop*wave,x-r,y+d,.48-.21*u)
      glint(j%2?paper:foam,.73*a,x-r-.63*drift,y+1.36*d,.51+.27*wave,.25)
    }
    const x=6*(1-exp(-.175*w*u/(6*s))),y=.17*sin(phase)
    reflection(x,y,phase,1-.7*u)
    if(finale)for(let j=0;j<9;j++){
      // Broken reflections of the nine pennants on the westbound passage.
      const a=1-ease((u-.43-j*.026)/.28),wave=sin(phase+j-4)
      const X=x+4-j*(1+drift*1.65),Y=y+.42+.73*wave+drift*(j%3)*.68
      cut([gold,red,paper][j%3],a,X-.68,Y,X+.58,Y-.12,X+.19*wave,Y+.87-.5*u)
    }
    c.restore()
  }
  function harbour(){
    // The empty tug mirrors about .713w. Only the middle visit tows cargo:
    // its transom is 16.6 tug units behind the tug, not at the tow rope.
    const k=.8*s,phase=4.2*PI*u,drift=1-exp(-2.45*u)
    at((finale?.566:.86)*w,.853*H,k,finale?-1:1)
    const x=5*(1-exp(-.189*w*u/(5*k))),y=.17*sin(phase)/.8
    reflection(x,y,phase,1-.68*u)
    for(let j=0;j<4;j++){
      const spin=sin(phase+j*1.6),a=1-ease((u-.15-j*.09)/.49)
      const X=-2.72-2*j-(3+j)*drift,Y=.28+j*.19+chop*spin
      const r=1.12+1.38*drift+.12*spin,h=.49+.81*drift
      arc(j===1?gold:foam,.85*a,X,Y,r,h,.58+.46*spin,4.37+.63*spin,.35-.18*u)
      arc(paper,.77*a,X-.75,Y,r*.68,h*.63,3.82+.41*spin,6.41+.52*spin,.24)
    }
    if(step===1){
      const lag=ease((u-.08)/.92),stern=-16.6+2.5*lag
      for(const side of [-1,1]){
        const h=side*(.64+1.69*lag),v=chop*sin(phase+side),a=1-ease((u-.54)/.48)
        curl(foam,.87*a,stern,0,stern-2.8,h*.84+v,stern-5-7*lag,h,.54-.23*lag)
        arc(paper,.78*a,stern-2-6*lag,v,2.28+1.73*lag,.54+.75*lag,side<0?3.5:.28,side<0?5.78:2.85,.27)
        for(let j=0;j<3;j++)glint(side<0?red:blue,.86*a,stern+(side<0?2.2:5)+.54*sin(phase-j+side),.49+j*.54+v,1.46-.29*j,.39)
      }
    }
    c.restore()
  }
  function landing(){
    // Follow the arch-to-landing diagonal back up the Seine. A short floating
    // pontoon, not a full hull, fits beside the printed boat at .546w.
    const k=.92*s,phase=3*PI*u,drift=1-exp(-2*u)
    at((step?.873:.671)*w,.813*H,k,step?1:-1)
    for(const side of [-1,1])for(let j=0;j<4;j++){
      const t=(j+.63*u)/4,reach=.23+.29*drift,spread=side*(1.92+2.75*drift)
      const dx=spread-.101*w*reach/k,dy=-.105*H*reach/k
      const a=1-ease((u-.21-j*.09)/.39),x=dx*t,y=dy*t
      const r=.42-.21*u
      curl(side<0?paper:foam,.84*a,x,y,x+dx*.13+side*.64,y+dy*.12,x+dx*(.26-.13*u),y+dy*(.26-.13*u),r,r)
    }
    const dock=3.42,v=.17*sin(phase)/.92,arrive=1-exp(-.0505*w*u/(2.18*k))
    reflection(2.18*arrive,1-exp(-.0525*H*u/k)+v,phase,1-.71*u)
    cut(ink,.74,dock-.25,-1.89,dock+.25,-1.89,dock+.31,1.17,dock-.28,1.17)
    cut(step?blue:red,.83,-1,1.33+v,dock+.59,1.18+v,dock+.42,1.85+v,-.52,1.97+v)
    glint(gold,.95,dock,-1.77,.58,.91)
    for(let j=0;j<4;j++){
      const wave=sin(phase*1.3-j),t=u-.115*j
      glint(j%2?paper:gold,.64+.18*wave,dock-.55+wave*.4,2.12+j*.59+v,.98+.18*wave,.34)
      if(t>0){
        const r=1.4+7.3*t,h=.43+1.3*t
        curl(foam,.83*(1-t)*ease(t/.11),dock-r,1.37+v,dock-r,1.37+v+h,dock,1.37+v+h,.31)
      }
    }
    c.restore()
  }
  function arch(){
    // The third launch retreats under the centre arch. Carry the four last
    // ellipses downstream; break each in the shadow before the next one.
    at(.772*w,.708*H)
    const pass=1-exp(-.0525*H*u/s)
    glint(gold,1-ease(u/.47),0,1.13-pass,1.76-1.5*pass,.42-.28*pass)
    for(let j=1;j<=4;j++){
      const t=ease((u-.054*j)/.67),a=1-ease((u-.156*j)/.47)
      const y=(j*.009+.023*u)*H/s,r=.007*w/s+(3.31+.62*j)*(1-exp(-3*u))
      const x=.36*j*u+chop*sin(10*u+j)*u,h=.003*H/s+.26*u
      arc(j%2?gold:foam,.9*a,x,y,r,h,.24*t,PI*(1-.15*t),.28-.13*u)
      arc(paper,.76*a,x,y,r,h,PI+.44*t,2*PI-1.43*t,.2)
      glint(gold,.78*a,x+sin(11*u+j)*r*.53,y+.51*h,.52*r,.38)
    }
    c.restore()
  }
  c.save();c.lineCap='round'
  if(kind==='seoul'){
    if(step!==1)station(true)
    if(step!==0)station(false)
  }else if(kind==='busan')cruise()
  else if(kind==='manhattan')harbour()
  else if(finale)arch()
  else landing()
  c.restore()
}

// The caller supplies normalized time, the tile transform and the closing fade.
// Keep the world anchors from storyArt; animate only what the actors disturbed.
function paintNatureCoda(c,{w,H,kind,day,step,season,storm},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1||![0,1,2].includes(step))return
  const {min,max,sin,cos,exp,PI}=Math,s=min(w,H)/100,finale=step===2
  const autumn=season==='autumn',winter=season==='winter',summer=season==='summer'
  const ink=day?'#284453':'#182842',paper=day?'#fff9de':'#d9edff',frost=day?'#e1f5ff':'#b3dbef'
  const pale=winter?frost:paper,gold=day?'#ffbf58':'#ffdb8d',straw=autumn?'#ffac4b':winter?frost:gold
  const jade=day?'#397c66':'#306466',bud=day?'#c3df78':'#97c1a0',foam=day?'#d7f9f3':'#92d9ee'
  function ease(t){t=min(1,max(0,t));return t*t*(3-2*t)}
  function at(x,y,k=s,dir=1){c.save();c.translate(x,y);c.scale(dir*k,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  // A tapered cut. Offset the two edges horizontally for upright blades.
  function curl(col,x,y,a,b,X,Y,d,dx=0){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a-dx,b-d,X,Y);c.quadraticCurveTo(a+dx,b+d,x,y);fill(col)
  }
  function stem(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);c.strokeStyle=col;c.lineWidth=d;c.stroke()
  }
  c.save();c.lineCap='round'
  if(kind==='forest'){
    // Walk order, not screen order: older slots close first, even on the way back.
    const n=min(10,max(4,Math.round(.065*w/(2.32*s))+1)),t=u*(storm?8:16)
    for(let i=0;i<=min(step,1);i++)for(let j=0;j<n;j++){
      const p=j/(n-1),x=w*(.896-.065*p)+i*6.75*s,y=.839*H+s*(.95*i+(j%2?.52:-.52))
      const rise=ease((u+.08-.49*p-.045*i)/.55),mark=1-ease((u+.04-.44*p-.04*i)/.57)
      at(finale?1.74*w-x:x,y,s*(i?.66:1),finale?1:-1)
      if(mark>0){
        c.save();c.globalAlpha*=mark*.9;c.scale(1-.28*rise,1-.45*rise)
        for(const side of [-1,1]){
          curl(pale,-.88,.08*side,.15,1.02*side,.91,.13*side,.61)
          curl(ink,-.84,.08*side,.16,.75*side,.86,.13*side,.46)
        }
        c.restore()
      }
      // A bent tuft comes back over the print, then moves in the breeze.
      const wave=.47*sin(t*2.5-p*5+i)+.19*sin(t*4+j),h=rise*(1.52+.42*cos(j*4))
      const lean=1.72*(1-rise)+wave*(.31+.69*rise)
      c.globalAlpha*=.64+.26*rise
      curl(autumn?straw:bud,-.79,.68,-.58,.33-h*.45,lean,.44-h,0,.38)
      curl(pale,-.67,.69,-.92,.51-h*.37,.62*lean-1,.17-h*.67,0,.25)
      c.restore()
    }
  }else if(kind==='plum'){
    // Just the flexible perch, not another copy of the permanent right bough.
    const q=.84,x=w+2-min(w*.29,H*.84)*q*(.82+.18*q),y=H*(.63-.28*q*(1.56-.56*q))
    const bend=(.62+.36*step)*exp(-3.9*u)*sin(40*u)+.22*sin(11*u)
    const leaf=summer||autumn||winter,col=summer?bud:autumn?'#f18b48':winter?frost:day?'#ff90ae':'#f8a5be'
    at(x,y)
    const mid=1.48+.27*bend,tip=.5+bend
    stem(ink,.32,0,0,-7,mid,-14,tip)
    for(let i=0;i<=min(step,1);i++){
      const a=i?-3:-9,t=-a/14,b=2*t*(1-t)*mid+t*t*tip,v=.33*sin(19*u+i)+bend*.35
      stem(jade,.19,a,b,a-.42,b-.59,a-.55+v,b-1.34)
      curl(winter?frost:bud,a-.5+v,b-1.2,a-.44+v,b-2.61,a-2.23+v,b-2.21,.67)
      curl(autumn?straw:bud,a-.4+v,b-1.19,a+.2+v,b-2.2,a+1.02+v,b-1.67,.45)
    }
    // Continue the last petal at (-8,16); later ones release on separate beats.
    for(let i=0;i<3+2*step;i++){
      const start=i?(i-1)*.095-(finale?.26:.06):-.42,p=(u-start)/(i?.82:.945)
      if(p<=0||p>=1)continue
      const v=sin(10*p+i*2.3),a=i?-13.36+(i%3)*3.6-6*p+v*2.41:-8+4*u+1.86*sin(13*u)
      const b=i?.56+bend*(1-p)+p*(28+i*1.62)+.8*v:16+36*u+.8*sin(10*u)
      at(a,b,.86);c.globalAlpha*=ease(p*7)*(1-ease((p-.71)/.29))
      c.rotate(i+6*p+1.1*v);c.scale(.67+.32*cos(14*p+i),1)
      if(leaf)curl(i%2?col:winter?paper:autumn?gold:jade,0,1.65,.25,-.23,-.34,-1.57,0,1.23)
      else{
        c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-1.67,-.28,-.55,-1.59,0,-.84)
        c.bezierCurveTo(.66,-1.44,1.15,-.19,0,1);fill(i%3?col:pale)
      }
      curl(leaf?paper:'#c15572',0,1,-.37,.24,0,-.6,0,.18);c.restore()
    }
    c.restore()
  }else if(kind==='village'){
    // A few husks in the basket slipstream. On descent the eddies fan out;
    // on ascent they drift downwind over the right-hand lot.
    const dir=finale?-1:1,home=finale?.24:.71
    for(let i=0;i<=min(step,1);i++){
      const k=s*(i?.69:1),x=w*home-i*11*s,y=H*(finale?.566:.26)-i*6*s+5.9*k
      for(let j=0;j<4;j++){
        const p=u*(1.12+j*.12)+i*.06,side=finale&&j%2?-dir:dir
        if(p>=1)continue
        const a=side*(1+j*.52+12*p+1.3*sin(9*p+j)),b=(j-2)*.74+sin(12*p+j)+p*p*15-4*sin(PI*p)
        at(x+a*k,y+b*k,k);c.globalAlpha*=.88*(1-ease((p-.5)*2));c.rotate(.8*sin(10*p+j)+side*p)
        curl(straw,-.89,.41,-.54,-.73,1,-.34,.68);curl(pale,-1.44,.52,-.53,-.13,.73,-.35,.19);c.restore()
      }
    }
    // Grain ripples along the two sloping furrows, never across the lane.
    for(let i=0;i<2;i++)for(let j=0;j<7;j++){
      const p=(j+.36*i)/7,f=.66+.226*p,x=finale?1-f:f
      const t=8*u-2.9*p-i*.49,wind=exp(-((t-.64)**2))+(step?.83*exp(-((t-3.72)**2)):0)
      const a=.48+1.74*wind+.59*sin(2.67*t)+.21*sin(4.3*t+j),b=-3.74+.19*a*a
      at(x*w,H*(.785+i*.055+.096*(f-.62)),s*(.86+i*.33+.11*cos(j*4)),dir)
      stem(ink,.21,0,0,.06,-2.63,a,b)
      curl(summer?bud:straw,0,0,-.28,-1.12,.6*a-1.09,-2.5,0,.37)
      at(a,b,1);c.rotate(.3+.28*a)
      curl(straw,0,.2,.32,-.98,-.12,-2.18,0,.68)
      for(let r=0;r<3;r++)curl(pale,0,-.54*r,.51,-.54*r-.14,.54,-.54*r-.77,.29)
      c.restore();c.restore()
    }
  }else if(kind==='mill'){
    // Outer V ranks. The return route ends at the *start* of the first flight.
    const dir=finale?-1:1
    for(let i=0;i<(step===1?3:2);i++){
      const rank=i+1,x=w*(finale?.217:.877)-rank*5.3*s
      const y=H*(.352-.15*exp(-(((x/w-.419)/.245)**2)))+(i%2?1:-1)*rank*1.52*s
      const v=sin(16*u+i*2.3),a=6*u+2.31*v*sin(PI*u),b=.75+u*(28-i*4)+.88*sin(16*u+i)
      at(x,y,s,dir);at(a,b,.83-.09*i);c.rotate(.77*v+.32*u)
      c.globalAlpha*=1-ease((u-.59-.08*i)/.34)
      c.beginPath();c.moveTo(-2.1,.62);c.quadraticCurveTo(-1.43,-1.83,2.76,-.93)
      c.lineTo(1.45,.12);c.lineTo(.64,.09);c.lineTo(.97,.39);c.lineTo(-.42,.8)
      c.lineTo(-.91,.47);c.lineTo(-.75,.84);c.lineTo(-2.1,.62);fill(i?gold:pale)
      curl(paper+'b5',-2.1,.62,-.73,-1.41,2.76,-.93,.43)
      curl(ink,-2.89,1.21,-1.04,-.17,2.22,-.73,.19);c.restore();c.restore()
    }
    // Follow the right bank below the timber crossing, opposite the two willows.
    for(let j=0;j<8;j++){
      const t=.455+.017*j,x=w*(.69+.18*sin(2.45*t)+.25*t*t)
      const a=dir*(.92+.86*sin(15*u-dir*j*.47)+.41*cos(22*u+j)),b=-4.54+.21*a*a
      at(x,H*(.664+.336*t),s*(.86+.16*sin(4*j)))
      stem(ink,.19,0,0,.03,-2.31,a,b)
      curl(winter?frost:bud,0,0,-.96,-1.54,.63*a-1.35,-3.2,0,.38)
      const tip=1.53*a+.26,top=-6.45+.26*a*a
      curl(straw,a,b+.16,a+.09,b-.93,tip,top,0,.57)
      curl(pale,a,b,a+.17,b-.9,tip,top,0,.21);c.restore()
    }
  }else if(kind==='palace'){
    for(let i=0;i<=min(step,1);i++){
      const dir=i?-1:1,k=s*(i?.81:1),x=.365*w+i*18*s,y=.814*H+i*2.3*s
      // Feeding ripples start at the beaks; take-off pushes off the feet.
      at(x+(finale?0:dir*7*k),y,k,dir)
      for(let j=0;j<2;j++){
        const p=(u+.097-.049*j-.026*i)/(finale?.54:.427)
        if(p>=1)continue
        const r=(finale?11:8)*p+.8
        c.save();c.globalAlpha*=.91*(1-p*p)
        c.beginPath();c.ellipse(0,0,r,.19*r,0,.24+p,PI*2-.24-1.4*p)
        c.strokeStyle=j?foam:paper;c.lineWidth=.27-.15*p;c.stroke();c.restore()
      }
      // A small notched pad rocks as the front arrives. No second lotus flower.
      const t=u-.12-.04*i,rock=sin(22*t)*exp(-2.48*max(0,t)),r=2.43-.39*i
      at(-4.38-1.3*u+.57*sin(8*u+i),.71+.35*rock+.18*sin(10*u),r)
      c.rotate(.12*rock+.061*sin(11*u+i))
      curl(ink+'99',-1,.11,.07,.54,1,.1,.22)
      c.beginPath();c.moveTo(-.05,0);c.ellipse(0,0,1,.36+.09*rock,0,.36,PI*2-.39);fill(winter?'#81a698':jade)
      curl(bud,-.94,0,-.32,-.53,.74,-.21,.16)
      curl(paper,-.68,.13,-.42,.09,-.13,.03,.069);c.restore();c.restore()
    }
  }else if(kind==='fuji'){
    // The third lens has already flattened and shed a tail at the hand-off.
    // Wind shears the lit upper strata faster than the blue underside.
    const F=min(H*.357,w*.414)
    for(let i=0;i<=min(step,1);i++){
      const x=w*.392+F*(finale?.31:.135+i*.09),y=H*.669-F*(1.16+i*.2+.017*sin(i))
      const drift=u*(.86+i*.63),split=ease((u+.09*i)/.91),thin=(finale?.23:1)*(1-.75*split)
      at(x,y,F*.4*(i?.63:1))
      c.translate(drift,-.02*sin(6*u+i)*u);c.globalAlpha*=.95-.32*u
      const r=(finale?1.11:1)*(1-.46*split)
      curl(day?'#abbdd5':'#7985a8',-r,0,-.12,.026,r,.01,.231*thin)
      curl(day?'#ffe9d3':'#adb9da',-.96*r,-.02,.07,-.08,.91*r,-.02,.19*thin)
      curl(paper,-.75*r,-.062*thin,-.1,-.11*thin-.14*split,.59*r,-.052*thin,.16*thin)
      for(let j=0;j<4;j++){
        const a=(finale?-1.64:-.97)+j*.39+u*(.31*j-.73),b=.054*sin(j*2+7*u)*(split+.25)+.043*(j-2)*split
        const length=.47+.34*split+.13*sin(4*u+j)
        c.save();c.globalAlpha*=finale?.86:.12+.85*split
        curl(j%2?pale:foam,a,b,a+length*.55,b-.057,a+length,b-.02,.035+.025*split);c.restore()
      }
      c.restore()
    }
  }
  c.restore()
}

// Same normalized follow-up for the panorama, split tiles and cached gallery.
function paintMemento(c,args,u){
  const {kind,w,H,step,storm}=args
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>=1)return
  const duration=codaTime(kind,step,storm)
  if(!duration)return
  c.save()
  try{
    if(kind==='jeju'||kind==='lake'){
      // Per-swimmer fades are synchronized with their dives. No static wash.
      swimOn(c,args,10000+u*duration)
    }else{
      const t=Math.min(1,(1-u)/.12)
      c.globalAlpha*=t*t*(3-2*t)
      if(['busan','paris','manhattan','seoul'].includes(kind))paintCityCoda(c,args,u)
      else paintNatureCoda(c,args,u)
    }
  }finally{c.restore()}
}

// Decorative episodes, not additional observations. The focused landscape
// determines the illustration; an event ID never contains a station or a date.
const SORA_WEATHER_SCENES={
  lake:['수면에 내린 물새','비가 그치거나 구름이 걷힐 때',840],
  forest:['눈을 털어낸 솔가지','눈이 그쳤을 때',880],
  plum:['꽃잎 사이 빗방울','비가 그쳤을 때',790],
  seoul:['안개 너머 남산','안개가 걷힐 때',470],
  busan:['다리 위 마지막 불빛','날씨 지역의 밤 11시를 지날 때',1380],
  manhattan:['새벽 항구의 예인선','비나 눈이 없는 일출 무렵',365],
  village:['들판을 건너는 바람','비가 시작되거나 바람·구름이 강해질 때',890],
  mill:['풍차에 내려앉은 새','강한 바람이 잦아들고 비·눈이 없을 때',860],
  jeju:['소나기 끝의 현무암','낮에 비가 그치고 안개가 없을 때',995],
  palace:['해 질 녘 두 물결','비나 눈이 없는 일몰 무렵',1075],
  paris:['비 갠 센강의 등불','해 질 무렵 비가 그쳤을 때',1115],
  fuji:['능선을 타는 눈보라','바람이 강해질 때',820]
}
function weatherSceneInfo(kind,id='weather'){
  if(id==='weather-snow'&&kind==='forest')return ['다시 쌓이는 눈','눈이 내리기 시작할 때',930]
  if(id==='weather-fog'&&kind==='seoul')return ['남산을 감싸는 안개','안개가 끼기 시작할 때',425]
  if(id==='weather'&&Object.hasOwn(SORA_WEATHER_SCENES,kind))return SORA_WEATHER_SCENES[kind]
  return null
}
function weatherChoices(kind){
  return ['weather','weather-snow','weather-fog'].filter(id=>weatherSceneInfo(kind,id))
}
function paintWeatherStory(c,args,u){
  const {kind,event}=args
  if(!weatherSceneInfo(kind,event)||!Number.isFinite(u)||u<0||u>1)return
  const opt={...args,refill:event==='weather-snow',fogIn:event==='weather-fog'}
  c.save()
  try{
    if(['lake','plum','jeju','palace'].includes(kind))paintWeatherShore(c,opt,u)
    else if(['forest','village','mill','fuji'].includes(kind))paintWeatherLand(c,opt,u)
    else paintWeatherCity(c,opt,u)
  }finally{c.restore()}
}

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

// A ten-second visit in print coordinates. The host owns eligibility and both fades.
function paintWeatherShore(c,{w,H,kind,day,season,storm,wind},u){
  if(![w,H,u].every(Number.isFinite)||w<=0||H<=0||u<0||u>1)return
  if(!['lake','plum','jeju','palace'].includes(kind))return
  const {min,max,sin,cos,exp,PI}=Math,s=min(w,H)/100
  const air=Number.isFinite(wind)?max(-1,min(1,wind/40)):0
  const ink=day?'#233c4e':'#19263e',paper=day?'#fff9e3':'#e1edff',gold=day?'#ffbe4c':'#ffcf78'
  const foam=day?'#e5fffa':'#b1e2f7',blue=day?'#73b8c9':'#6c9dbd'
  function ease(a,b,t=u){const k=max(0,min(1,(t-a)/(b-a)));return k*k*(3-2*k)}
  function at(x,y,k=1){c.save();c.translate(x,y);c.scale(k,k)}
  function fill(col){c.closePath();c.fillStyle=col;c.fill()}
  function stroke(col,d){c.strokeStyle=col;c.lineWidth=d;c.stroke()}
  function cut(col,...p){
    c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);fill(col)
  }
  function oval(col,x,y,a,b=a){c.beginPath();c.ellipse(x,y,a,b,0,0,2*PI);fill(col)}
  function strand(col,d,x,y,a,b,X,Y){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b,X,Y);stroke(col,d)
  }
  function sliver(col,x,y,a,b,X,Y,d){
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(a,b-d,X,Y);c.quadraticCurveTo(a,b+d,x,y);fill(col)
  }
  function flash(x,y,r){
    cut(paper,x-r*1.5,y,x-r*.2,y-r*.15,x,y-r,x+r*.18,y-r*.15,x+r*1.5,y,x+r*.17,y+r*.13,x,y+r,x-r*.17,y+r*.13)
  }
  c.save();c.lineCap='round'
  if(kind==='lake'){
    // Skim the open lane between the pier and the moored sail. The wake stays
    // attached to the point of entry rather than moving as a rigid tail.
    const touch=.28,t=max(0,u-touch),travel=.177*(1-exp(-3.2*t))+.024*t
    const x=w*(.414+.38*min(0,u-touch)+travel),y=.839*H
    const rise=H*.232*(1-ease(-.06,.307)),bob=.16*sin(36*u)+.36*exp(-18*t)*sin(62*t)
    const fold=ease(.343,.566),open=(1-fold)*(.88+.12*cos(46*u))
    at(x,y,s)
    if(t>0){
      const len=travel*w/s+1.9,spread=2.63*ease(0,.48,t)
      for(const side of [-1,1]){
        const b=side*(.45+spread),a=side*(1.12+spread*.25)+.15*sin(29*u)
        sliver(ink+'65',1,0,-len*.46,a,-len,b,.69)
        sliver(foam,1,-.11,-len*.46,a-.16,-len,b-.08,.31)
        for(let j=1;j<=5;j++){
          const p=(j+.14*sin(25*u+j))/6,X=-len*p,Y=2*p*(1-p)*a+p*p*b
          sliver(j%2?paper:blue,X+1,Y,-len*p-.31,Y+.41*side,X-1.39,Y+.27*side,.24)
        }
      }
      // Two short fans of kicked-up water, then only the swimming wake.
      for(let j=0;j<9;j++){
        const p=(t-.009*j)/(.131+.019*(j%3))
        if(p<0||p>=1)continue
        const X=-1.3-(2+j*.72)*p+.85*air*p,Y=-4*p*(1-p)*(1.6+j%4)
        oval(j%3?foam:blue,X,Y,.17,.24+.29*(1-p))
      }
    }
    c.save();c.globalAlpha*=.21+.4*ease(.17,.32)
    for(let j=0;j<4;j++){
      const a=.55*sin(44*u+j*2),b=.29+.56*j
      sliver(j===2?'#308985':ink,a-3+j*.91,b,a,b+.21,a+3.3,b,.69-j*.1)
    }
    c.restore()
    c.translate(0,-rise/s+bob);c.rotate(-.14*sin(PI*ease(.14,.41))+.023*sin(28*u))
    if(open>0)cut(ink,1,-1.6,1+2*open,-1.6-5.8*open,1.2,-1.8-5.5*open,-1.4,-1.3)
    if(u<.31){
      const foot=1-ease(.273,.31)
      cut('#dc7334',-.5,-1,-.27,.64*foot,1.35,.86*foot,.03,.23*foot,.18,-1)
    }
    // Mallard: upturned tail, chestnut bib, white collar and blue speculum.
    cut(ink,-1,-.2,-5.34,-2.51,-4.21,-.79,-2.31,-.13)
    c.beginPath();c.moveTo(-4.39,-1.78);c.bezierCurveTo(-.8,-2.68,2.92,-2.37,3.22,-1.43)
    c.quadraticCurveTo(3.2,.44,-.72,.05);c.quadraticCurveTo(-3.22,.03,-4.39,-1.78);fill(paper)
    c.beginPath();c.moveTo(.33,-2.1);c.lineTo(1.3,-3.44);c.lineTo(2.56,-3.15)
    c.bezierCurveTo(2.95,-2.06,4.04,-1.18,2.36,-.33);c.quadraticCurveTo(1.3,-.75,.33,-2.1);fill(day?'#a55036':'#974756')
    const nod=.18*sin(23*u)+.41*ease(.61,.72)*(1-ease(.73,.84))
    at(1.98,-3.37+nod)
    strand(paper,.42,-.88,.29,-.32,.89,.69,.63)
    oval(day?'#14615b':'#215361',.12,-.36,1.45,1.34)
    sliver('#53ae91',-1.04,-1,-.1,-2.1,1.34,-.89,.35)
    cut(gold,1.21,-.53,3.17,-.04,3.03,.23,1.11,.15)
    oval(paper,.64,-.69,.27);oval(ink,.68,-.69,.18);c.restore()
    at(.95,-1.58);c.rotate(open*1.02)
    c.beginPath();c.moveTo(.38,.39);c.quadraticCurveTo(.38,-1.48,-2.87,-1.19-open)
    c.lineTo(-4.49-2.05*open,-.46-1.2*open);c.lineTo(-3.69-open,-.1-.5*open)
    c.lineTo(-4.08-2*open,.27);c.lineTo(-3.15-open,.41);c.lineTo(-3.28-1.68*open,.85)
    c.quadraticCurveTo(-.67,1.1+.63*open,.38,.39);fill(ink)
    sliver('#456faf',-4.01-open,.08,-2.66,.38,-1.17,.62,.53+.22*open)
    sliver(paper,-4.02-open,-.24,-2.72,.1,-1.12,.48,.19)
    sliver('#a89f89',-3.82,-.58-.48*open,-.4,-1.7-open,.37,.34,1.04+.41*open)
    c.restore();c.restore()
  }else if(kind==='plum'){
    // Continue the tip of sky.js's right-hand quadratic. The opposite bough
    // remains free for the interactive petal shower and the task light.
    const winter=season==='winter',fall=season==='autumn',leaf=fall||season==='summer'
    const bark=day?'#603943':'#392c46',rim=fall?'#ffce66':winter?foam:leaf?'#bcda76':'#ffe5db'
    const tint=fall?'#d95e37':winter?'#bb3b56':leaf?'#378061':'#ed829d'
    const spring=(time,f)=>time>0?sin(f*time)*exp(-13*time):0
    const bend=.32*sin(14*u)+air*.55+.74*ease(.09,.4)*(1-ease(.419,.48))-.7*spring(u-.42,56)
    const lower=15+.32*sin(12*u)+.71*spring(u-.52,57)+.43*air
    const tip=5.45+bend
    at(w+2-min(w*.29,H*.84),.35*H,s)
    function spray(x,y,k,turn){
      at(x,y,k);c.rotate(turn)
      if(leaf){
        for(let i=-1;i<=1;i++){
          at(0,0,i?.87:1);c.rotate(i*.77)
          c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-1.62,-2.64,-5.12,-.48)
          c.quadraticCurveTo(-2.7,2.11,0,0);fill(i?fall?'#ad4334':'#245f56':tint)
          sliver(rim,0,0,-1.73,-.41,-4.96,-.49,.17);c.restore()
        }
      }else if(winter){
        cut(bark,0,0,-2.75,-2.8,-.81,.33,-3.12,1.22)
        for(const [a,b] of [[-1.24,-1.14],[-2.76,.53],[.32,-.45]]){
          oval(tint,a,b,.77,.96);oval(rim,a-.12,b-.43,.62,.35)
        }
      }else{
        for(let j=0;j<5;j++){
          at(0,0);c.rotate(2*PI*j/5)
          c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-2.53,-2.02,-1.17,-3.71,0,-2.89)
          c.bezierCurveTo(1.58,-3.67,2.06,-1.43,0,0);fill(j%2?rim:tint)
          strand('#bc5070',.12,0,0,-.29,-.93,-.09,-1.6);oval(gold,-.09,-1.57,.21);c.restore()
        }
        oval('#aa4561',0,0,.72);oval(gold,.08,-.12,.44)
      }
      c.restore()
    }
    function bead(x,y,r,stretch=0){
      at(x,y,r);c.scale(1,1+stretch)
      c.beginPath();c.moveTo(0,-1.32);c.bezierCurveTo(1.13,-.36,1.59,.88,.08,1.17)
      c.bezierCurveTo(-1.29,1.14,-1.27,-.08,0,-1.32);fill('#225476')
      oval(blue,0,.12,.87,.89);oval(foam,-.12,.21,.69,.66)
      sliver('#569abd',-.72,.13,.01,.79,.6,-.07,.35)
      oval(paper,-.33,-.22,.28);oval(paper,.42,.56,.13);c.restore()
    }
    strand(bark,.45,-3,1,-8,lower-1.71,-16,lower)
    strand(bark,.67,0,0,-8,1.55,-16,tip)
    strand(winter?foam:'#d99585',.16,0,-.22,-8,1.24,-16,tip-.29)
    spray(-7,1.82+.19*bend,.71,-.22);spray(-16,tip,1.03,.04*bend)
    spray(-16,lower,.88,-.51+.07*sin(18*u)+.16*spring(u-.52,57));spray(-10.7,lower-2.53,.62,.21)
    // A smaller bead catches up under the branch. Their combined weight
    // stretches the pendant, then the lower blossom catches it and tips.
    for(let j=0;j<2;j++){
      const p=ease(.014+j*.13,.376+j*.014)
      if(j&&p===1)continue
      const q=(j?.16:.5)+(j?.84:.5)*p
      if(u<.375||j)bead(-16*q,3.1*q*(1-q)+q*q*tip+.85+.61*p,j?.51:.82+.41*p)
    }
    if(u>=.375){
      const drop=ease(.426,.52)**2,roll=ease(.53,.735),falling=max(0,(u-.74)/.26)**2
      const a=-16-2.41*roll+air*(.57*sin(PI*drop)+5*falling)
      const b=(tip+1.46)*(1-drop)+(lower-.64)*drop+1.76*roll+24*falling
      bead(a,b,1.28-.29*roll,.58*sin(PI*ease(.386,.493))+.42*sin(PI*ease(.713,.866)))
      if(u<.52)flash(a-.44,b-.34,.55+.74*sin(PI*ease(.39,.52)))
    }
    if(u>.52&&u<.62)for(const side of [-1,1]){
      const p=(u-.52)*10
      bead(-16+side*3.3*p,lower-.67-10*p*(1-p),.35*(1-p))
    }
    const q=.11+.23*ease(.58,1)
    bead(-16*q,3.1*q*(1-q)+q*q*tip+.76,.46+.18*sin(17*u))
    c.restore()
  }else if(kind==='jeju'){
    // The squall runs over open water only. Its foot breaks round the top of
    // the sail, never sweeping across the tower, beam or an interactive light.
    const dir=air<0?-1:1,clear=ease(.12,.87),pass=.84*u+.16*ease(.08,.96)
    const x=w*(dir>0?.574+.289*pass:.793-.294*pass),span=w*(.146-.082*clear)
    const shear=(.027*dir+.031*air)*w,base=.635*H
    const top=.418*H+.64*s*sin(10*u)
    if(clear<1){
      c.save();c.globalAlpha*=(1-clear*clear)*.89
      for(let j=0;j<24;j++){
        const v=(j-11.5)/12,edge=1-v*v,X=x+span*v,Y=top+s*(.41*sin(j*2.1)+.8*edge)
        const cap=max(0,1-Math.abs((X+shear)/w-.733)/.091)
        const end=base-s*(.47+5.23*cap+.46*cos(3.1*j+14*u)),h=end-Y
        const d=span*(.044+.021*sin(2.45*j)),k=(u*(4.6+j%4)+j*.618)%1
        c.save();c.globalAlpha*=edge
        cut(j%3?'#43698768':'#4c779d90',X-d,Y,X+d,Y,X+shear+d*.42,end,X+shear-d,end-.41*s)
        const a=max(0,k*1.47-.47),b=min(1,k*1.47)
        strand(j%4?foam:'#bcdcec',s*(.12+.06*(j%3)),X+shear*a,Y+h*a,X+shear*(a+b)/2+.16*s,Y+h*(a+b)/2,X+shear*b,Y+h*b)
        if(j%3===1&&cap<.1)sliver(foam,X+shear-1.58*s,end,X+shear,end-.61*s,X+shear+1.78*s,end,.51*s)
        c.restore()
      }
      // A scalloped ink wash with a thin sun-facing paper edge.
      at(x,top);c.scale(span,s)
      c.beginPath();c.moveTo(-1.14,0);c.quadraticCurveTo(-.92,-2.38,-.73,-1.74)
      c.bezierCurveTo(-.56,-5.54,-.21,-4.67,-.13,-3.56);c.quadraticCurveTo(.18,-6.1,.55,-2.32)
      c.quadraticCurveTo(.93,-3.05,1.13,.08);c.quadraticCurveTo(.72,1.48,.34,.81)
      c.quadraticCurveTo(-.15,2.1,-.52,.49);c.quadraticCurveTo(-.87,1.24,-1.14,0);fill('#617c96d9')
      sliver('#c4d7df',-1.12,-.18,-.47,-2.07,.52,-.01,.88)
      sliver(paper,-1.11,-.07,-.88,-1.81,-.45,-.85,.52)
      c.restore();c.restore()
    }
    // Broken light crosses wet column faces *below* the turf of coast().
    for(let j=0;j<8;j++){
      const a=.103+.04*j,b=.706+.073*max(0,(a-.306)/.1)+.021*cos(j*3.7)+.017*sin(j)
      const t=u-.31-(dir>0?j:7-j)*.066,gleam=exp(-((t/.09)**2))+.49*exp(-(((t-.24)/.068)**2))
      const size=.85+.23*cos(j*5)
      at(a*w,b*H,s*size);c.globalAlpha*=.48+.47*gleam
      cut('#96c5c9',-1.42,.47,-.25,-.63,1.13,-.31,.48,.04,-.42,.03)
      cut('#527890',-.25,.16,.54,.07,.46,1.22,-.38,2.62)
      sliver(foam,-.96,.12,-.19,-.89,1.1,-.32,.23)
      flash(-.24,-.49,.27+1.6*gleam);c.restore()
    }
    for(let j=0;j<8;j++){
      const a=(j<4?.524:.832)+.034*(j%4),b=.642+.008*sin(1.9*j)
      const r=s*(.58+.41*cos(25*u+j*4))
      sliver(paper,a*w-r*2,b*H,a*w,b*H-.21*s,a*w+r*2,b*H,.34*r)
    }
  }else if(kind==='palace'){
    // Push off from two fixed toes, not from the moving centre of the bird.
    // The live pink lotus floats farther right; only the notched pads respond.
    const x=.434*w,y=.824*H,lift=ease(.335,1),fly=ease(.335,.62)
    const crouch=ease(.146,.27)*(1-ease(.27,.34)),wing=ease(.198,.341)
    const flap=wing*(.35+.65*cos(PI*10*(u-.45)))
    at(x,y,s)
    for(const side of [-1,1]){
      const age=u-(side<0?.307:.335)
      if(age>0&&age<.281){
        c.save();c.globalAlpha*=1-ease(.104,.281,age)
        const r=.23+age*34
        for(const [col,d] of [[ink+'98',.47],[side<0?paper:'#ffcc87',.24]]){
          c.beginPath();c.ellipse(side*1.36,0,r,r*.22,0,0,2*PI);stroke(col,d)
        }
        c.restore()
      }
      const t=age-(side<0?.12:.104),rock=t>0?exp(-7*t)*sin(t*57):0
      at(side*(side<0?7.84:7.19)+.25*air*u,.48+.42*rock,side<0?2.73:2.14)
      c.rotate(side*(.14*rock+.037*sin(13*u)))
      oval(ink+'8e',0,.13,1,.24)
      c.beginPath();c.moveTo(-.15,0);c.ellipse(0,0,1,.37+.09*rock,0,.38,2*PI-.33);fill(day?'#317866':'#276265')
      sliver('#a3c885',-.94,0,-.45,-.56,.86,-.19,.18)
      for(const a of [-1,0,1])strand('#87b387',.044,-.13,0,-.36,.07,-.77+.49*(a+1),.24+.06*a)
      oval(paper,-.28,.024,.12,.063);c.restore()
    }
    c.save();c.globalAlpha*=1-ease(.31,.47)
    for(let j=0;j<4;j++){
      const a=.46*cos(18*u+j),b=.41+.62*j
      sliver(j%2?paper:ink+'90',a-3+j*.72,b,a,b-.06,a+2.9,b,.42)
    }
    c.restore();c.restore()
    const reach=.326*w*lift,up=.494*H*lift+2.1*s*ease(.265,.356)
    at(x+reach,y-up+s*(1.01*crouch-4.97+.31*fly*sin(PI*10*u)),s)
    for(const side of [-1,1]){
      const push=ease(side<0?.307:.335,.538),X=side*1.36-(7.21+side*.82)*push
      const Y=(2.1*ease(.265,.356)+4.97-1.01*crouch)*(1-push)+push*(1.06+side*.24)
      strand(ink,.28,side*.6,.66,X*.37-.8-.69*crouch,Y*.54+.29,X,Y)
      cut('#db8649',X-.36,Y-.14,X+.69-1.56*push,Y+.08,X,Y+.16)
    }
    if(wing>0){
      at(.36,-.78);c.scale(wing,wing)
      const h=-2.4-5.2*flap
      cut('#778ca3',-1.3,.1,.34,h*.7,4.13,h-.92,3.68,h+.3,5.18,h-.06,3.9,h+1.16,5.2,h+1,1.1,.09)
      sliver('#c0ced8',-.21,0,.68,h*.64,4.28,h,.89);c.restore()
    }
    cut(ink,-1,-.61,-5.27,.49,-4.14,1.42,-1.31,1.15)
    oval(paper,-.52,0,3.52,1.59)
    // A long S pulls back into the shoulders as the legs trail out behind.
    const a=3.51-.86*fly,b=-5.26+2.5*fly+.28*crouch+.12*sin(22*u)
    for(const [col,d] of [[ink,1.41],[paper,1.07]]){
      c.beginPath();c.moveTo(1.74,.39);c.bezierCurveTo(5.89,-1.64,-.12,b+.24,a,b);stroke(col,d)
    }
    oval(paper,a,b,1.36,.81);sliver(ink,a-3.71,b+.37,a-1.12,b-1.32,a+.86,b-.38,.45)
    cut(gold,a+.97,b-.2,a+4.99,b+.11,a+.88,b+.36)
    oval('#e79535',a+.4,b-.1,.34);oval(ink,a+.43,b-.11,.19)
    // Spread primaries on the near wing; warm rim catches the last light.
    at(1.18,-.21);c.rotate(.98*flap)
    const d=3.16*wing
    c.beginPath();c.moveTo(.13,.5);c.quadraticCurveTo(.61,-2.58-d*.5,-2.96,-1.42-d*.64)
    c.lineTo(-5.83-d,-.26-d*.56);c.lineTo(-4.48-d*.62,-.14)
    c.lineTo(-5.82-d,.59);c.lineTo(-4.26-d*.58,.58);c.lineTo(-5.11-d,1.23+.46*d)
    c.quadraticCurveTo(-.97,1.1+.51*d,.13,.5);fill(ink)
    sliver('#829eb4',-5.23-d,.71,-2.62,-.18-d,.07,.4,1.15+.42*d)
    sliver(paper,-4.36,-.86-.43*d,-.95,-2.18-.8*d,.24,.47,1.17+.3*d)
    sliver('#ffd899',-4.67,-.76-.43*d,-2.17,-2.37-.7*d,-.03,-.43,.28)
    c.restore();c.restore()
  }
  c.restore()
}

// One absolute visit clock for every cut of the same world. The caller owns
// the tile transform, playback policy and the duration after the ten-second cut.
function paintSequence(c,args,ms){
  const {w,H,kind,step,event,extra=0}=args
  if(![w,H,ms,extra].every(Number.isFinite)||w<=0||H<=0||ms<0||extra<0)return
  if(!event&&![0,1,2].includes(step))return
  if((event==='return'||event==='leaves')&&ms<10000){
    const u=ms/10000
    draw(paintKeepsakeVisit,u,chapterOpacity(kind,u,false));return
  }
  if(event&&event.startsWith('weather')&&ms<10000){
    const u=ms/10000
    draw(paintWeatherStory,u,chapterOpacity(kind,u,false));return
  }
  const follow=!event&&extra>0,swim=kind==='jeju'||kind==='lake'
  function draw(painter,u,weight=1){
    c.save()
    try{c.globalAlpha*=weight;painter(c,args,u)}finally{c.restore()}
  }
  // Distance in ms from the join. Zero speed there, normal speed and no
  // time debt at the far end of the ramp. Sampling needs no previous frame.
  function ramp(t,span){
    if(t>=span)return t
    const v=t/span
    return t*v*(2-v)
  }
  if(ms>=10000){
    const elapsed=ms-10000
    if(follow&&elapsed<extra)draw(paintMemento,(swim?elapsed:ramp(elapsed,400))/extra)
    return
  }
  const u=ms/10000
  // Preserve the opening, the entire standalone fade and each swimmer's
  // uninterrupted dive. Only replace the outgoing fade for the other codas.
  if(!follow||swim||u<=.5){
    draw(event?paintSpecial:storyArt,u,chapterOpacity(kind,u,follow))
    return
  }
  // Let the actors reach their actual end positions. The first coda frame
  // is anchored there (both Fuji lenses and both Namsan stops included).
  const left=10000-ms,t=Math.max(0,1-left/720),mix=t*t*(3-2*t)
  draw(storyArt,left>=1000?u:1-ramp(left,1000)/10000,1-mix)
  if(mix>0)draw(paintMemento,0,mix)
}

// One live feed only. The caller resets on source changes, including auditions.
// Keep just the comparison token, sample watermark and derived paint state.
function soraAfterglow(){
  const minute=60000, gap=45*minute, clamp=v=>Math.min(1,Math.max(0,v))
  let station,stamp,received,fall,trace
  function reset(){station=stamp=received=fall=trace=null}
  reset()
  function remaining(now){return trace.level-(now-received)*trace.rate}
  function observe(wx,now){
    if(!wx||wx.demo||wx.offline||wx.manual||wx.keyed||wx.issue||wx.expired||
       typeof wx.station!=='string'||!wx.station.trim()||!['rain','snow','mixed','none'].includes(wx.kind)||
       !Number.isFinite(now)||!Number.isFinite(wx.time))return reset()
    const at=wx.time*1000
    if(at>now||now-at>gap)return reset()
    if(station!==wx.station)reset()
    if(at===stamp)return // A repeat cannot dry the sky or renew a trace.
    if(stamp!==null&&(at<stamp||now<received)){fall=trace=null;return} // Keep the high-water mark.
    if(stamp!==null&&now-stamp>gap)reset()
    const temp=Number.isFinite(wx.temp)?wx.temp:null
    if(wx.kind!=='none'){
      fall=wx.kind==='mixed'?(temp>1?'slush':'snow'):wx.kind
      trace=null
    }else{
      if(fall)trace={kind:fall==='snow'?'snow':'wet',rain:fall==='rain',start:at}
      else if(trace)trace.level=remaining(now)
      fall=null
      if(trace){
        // Integrate the previous rate before changing it: a colder report cannot
        // put melted snow back. Durations are illustrative, not accumulation data.
        const snow=trace.kind==='snow', t=temp??(snow?1:15)
        const minutes=snow?180/(1+Math.max(0,t)*.24):85/(1+Math.max(0,t)*.055)
        trace.rate=1/(minute*minutes)
        trace.level??=1-(now-at)*trace.rate
        const clear=Number.isFinite(wx.cloud)&&wx.cloud>=0&&!['안개','흐림','구름 많음','기타'].includes(wx.text)
        trace.sun=trace.rain&&clear?clamp((65-wx.cloud)/48)*clamp(1-(wx.dust||0)/4):0
        if(trace.level<=0)trace=null
      }
    }
    station=wx.station;stamp=at;received=now
  }
  function read(now,clock){
    if(!trace||!Number.isFinite(now)||now<received||now-stamp>gap)return null
    const strength=remaining(now)
    if(strength<=0)return null
    const p=clock?.p, low=Number.isFinite(p)&&p>=0&&p<=1?clamp((.24-Math.min(p,1-p))/.14):0
    const daylight=clock?.day&&Number.isFinite(clock.light)?clamp(clock.light):0
    const rainbow=daylight*trace.sun*low*clamp(1-(now-trace.start)/(30*minute))*strength
    return {kind:trace.kind,strength,rainbow}
  }
  return {reset,observe,read}
}

// CSS-pixel coordinates in paintSky's clipped print, before the lower veil.
function paintAfterglow(c,{w,H,kind,day},trace){
  if(!trace||!(trace.strength>0)||!(w>0&&H>0))return
  const snow=trace.kind==='snow', strength=Math.min(1,trace.strength), unit=Math.min(w,H)
  const white=day?'#fffaf0':'#c4ddf3', blue=day?'#abccdd':'#7e9ebd', gold=day?'#fff0bd':'#ffce94'
  c.save()
  if(!snow&&day&&trace.rainbow>0){
    // A washed-out fragment, tapering away before the skyline and the greeting.
    const left=['seoul','busan','fuji'].includes(kind), r=Math.min(w*.37,H*.34)
    const x=left?w*.07:w*.93, y=.115*H, width=r*.014
    c.save();c.translate(x,y+r);if(!left)c.scale(-1,1)
    c.globalAlpha=.26*Math.min(1,trace.rainbow);c.lineWidth=width*1.1
    for(const [i,color] of ['#ff8177','#ffbb70','#ffed89','#88e4bf','#85c9ff','#c1a3f5'].entries()){
      const tint=c.createLinearGradient(0,-r,0,-r*.36)
      tint.addColorStop(0,color+'00');tint.addColorStop(.38,color);tint.addColorStop(1,color+'00')
      c.strokeStyle=tint;c.beginPath();c.arc(0,0,r-width*i,-1.42,-.36);c.stroke()
    }
    c.restore()
  }
  function cut(color,opacity,...xy){
    c.globalAlpha=opacity*strength;c.fillStyle=color;c.beginPath();c.moveTo(xy[0],xy[1])
    for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
    c.closePath();c.fill()
  }
  // Taper each piece towards its own footing as it thaws or dries.
  function patch(x,y,rx,ry,slope=0){
    const shrink=.4+.6*strength
    c.save();c.translate(x,y);c.transform(rx*shrink,slope*shrink,0,ry*shrink,0,0)
    cut(snow?blue:'#102d48',snow?.74:.46,-1,0,-.61,-.55,.55,-.46,1,.04,.41,.32,.16,.22,-.58,.37)
    if(snow){
      cut(white,.87,-1,0,-.73,-.4,-.61,-.38,-.38,-.89,.18,-1,.36,-.63,.64,-.54,1,.04,.12,-.17,-.37,.08)
      cut(blue,.56,.18,-1,.36,-.63,.64,-.54,1,.04,.46,-.24)
    }else{
      cut(blue,.49,-.93,0,-.42,-.36,.07,-.24,.3,-.37,.82,-.07,.24,.08,-.24,.22)
      cut(white,.72,-.77,-.01,-.52,-.18,.09,-.1,-.28,.01)
      cut(gold,.59,.06,.17,.48,.05,.67,.16,.31,.23)
    }
    c.restore()
  }
  // Two or three broken reflections at open water, never a continuous band.
  function glints(u,v,size){
    const x=w*u,y=H*v,r=Math.min(w*size,H*.14)
    for(const [i,a] of [0,.36,-.24,.12,-.51].entries()){
      const b=y+[0,.045,.14,.18,.29][i]*r,d=(i%2?.28:.52)*r,t=Math.max(.7,r*.023)
      const X=x+a*r
      cut(i===1||i===4?gold:white,.54,X-d,b,X,b-t,X+d,b-.31*t,X+.21*d,b+t*.42)
    }
  }
  if(['lake','forest','plum'].includes(kind)){
    // Two pine-covered spits; the cabin only exists above sky.js's size cutoff.
    for(const [u,v,b] of [[.047,.87,.04],[.136,.894,.044],[.178,.887,.014],[.845,.888,.024],[.925,.865,.045],[.98,.883,.018]])
      patch(w*u,H*v,w*b,unit*b*.33)
    if(snow&&w>315&&H>140){
      const s=Math.min(H*.056,w*.101)
      patch(.216*w+.77*s,.866*H-.89*s,.32*s,.16*s)
      patch(.216*w+1.02*s,.866*H-.65*s,.23*s,.12*s)
    }
    if(!snow){glints(.318,.917,.081);glints(.783,.908,.072);glints(.155,.944,.052)}
  }else if(['seoul','busan','manhattan'].includes(kind)){
    // Han and Gwangan decks are level. Brooklyn falls towards the left bank.
    const rise=kind==='manhattan'?Math.min(H,w*.82):0
    const deck=kind==='seoul'?.774*H:kind==='busan'?.729*H-.071*Math.min(H,w*.91):.71*H+.111*rise
    for(const [u,b] of [[.066,.054],[.145,.013],[.315,.038],[.42,.052],[.604,.067],[.72,.024],[.875,.058],[.965,.018]])
      patch(w*u,deck-.088*rise*u,w*b,unit*(.003+b*.064),-.088*rise*b)
    if(!snow){glints(.147,.852,.096);glints(.603,.887,.086);glints(.899,.838,.067)}
  }else if(kind==='village'){
    // Water collects along the wheel tracks and in low spots between furrows.
    for(const [u,v,b] of [[.18,.818,.056],[.28,.834,.023],[.067,.93,.051],[.334,.918,.042],[.696,.865,.059],[.805,.83,.024],[.9,.921,.074],[.788,.943,.035]])
      patch(w*u,H*v,w*b,unit*b*.3)
    for(const t of [.56,.72,.89]){
      const u=.49+.067*Math.sin(2*Math.PI*(t-.12))*(.42+.58*t)+.025*t
      patch(w*u,H*(.566+.451*t),w*t*t*.042,unit*t*.013)
    }
    if(snow)for(const [u,v,k] of [[.243,.665,.138],[.36,.629,.077],[.813,.657,.121]]){
      const b=Math.min(k*H,w*.114)
      patch(w*u,H*v-.663*b,.335*b,.145*b)
    }
  }else if(kind==='mill'){
    // Field beds end at the sinuous *left* edge of the canal in postcards.js.
    for(const [t,u,b] of [[.42,.15,.078],[.5,.47,.049],[.65,.33,.069],[.78,.087,.067],[.8,.54,.052],[.89,.29,.042]])
      patch(w*u,H*(.664+.336*t),w*b,unit*b*.21,H*.013*(.4+t)*b)
    if(!snow)for(const t of [.45,.62,.79]){
      const mid=.68+.18*Math.sin(t*2.45)-.01*t*t
      glints(mid,.664+.336*t,.155*t*t)
    }
  }else if(kind==='jeju'){
    // Turf below the lighthouse and the nearer basalt headland.
    for(const [u,v,b] of [[.168,.617,.036],[.237,.625,.019],[.285,.608,.022],[.04,.841,.032],[.108,.862,.029],[.169,.916,.041]])
      patch(w*u,H*v,w*b,unit*b*.35)
    if(!snow){glints(.603,.815,.069);glints(.708,.876,.085);glints(.907,.784,.057)}
  }else if(kind==='palace'){
    const b=Math.min(w*.84,H*1.08)
    for(const [u,v,r] of [[-.133,-.406,.078],[.069,-.398,.114],[.223,-.327,.05],[-.24,-.287,.057],[-.308,-.013,.092],[.27,-.014,.138]])
      patch(w*.48+u*b,H*.718+v*b,r*b,b*(v<-.1?.021:.011))
    if(!snow){glints(.213,.838,.062);glints(.794,.855,.063);glints(.374,.91,.079)}
  }else if(kind==='paris'){
    // Near embankment, then small catches along the arched bridge parapet.
    for(const [u,v,b] of [[.038,.878,.032],[.11,.895,.038],[.182,.935,.046],[.242,.957,.024]])
      patch(w*u,H*v,w*b,unit*b*.32)
    const deck=unit*.079
    for(const q of [.105,.34,.63,.864])
      patch(w*(.532+.48*q),H*.644-deck*(.29-.1*Math.abs(q*2-1)),w*.037,deck*.057,deck*(q<.5?-.0154:.0154))
    if(!snow){glints(.314,.859,.083);glints(.473,.917,.086);glints(.817,.781,.09)}
  }else if(kind==='fuji'){
    const b=Math.min(H*.269,w*.293)
    for(let j=0;j<5;j++)patch(w*.791,H*.677-b*(.204+j*.144),b*(.16-.02*j),b*.034)
    if(snow){
      // Lower gullies, below the interactive, sweepable cap.
      const f=Math.min(H*.357,w*.414)
      c.save();c.translate(w*.392,H*.669);c.scale(f,f)
      cut(white,.77,-.43,-.488,-.55,-.39,-.52,-.39,-.773,-.233,-.58,-.391)
      cut(white,.65,-.12,-.468,-.16,-.327,-.235,-.241,-.164,-.389)
      cut(blue,.89,.373,-.462,.57,-.297,.688,-.255,.529,-.351)
      c.restore()
    }else{glints(.173,.728,.075);glints(.583,.787,.082);glints(.84,.752,.062)}
  }
  c.restore()
}

// A scene has three visits. Only finished visits advance the picture. No identities,
// messages, places or weather readings in the device-local record.
function storyBook(storage){
  const memory=new Map()
  const key=kind=>'visits-v1:'+kind
  function read(kind,now){
    let last=memory.get(kind)
    try{
      const item=storage?.get(key(kind),null)
      if(item&&[0,1,2].includes(item.step)&&Number.isSafeInteger(item.at)&&item.at>=0&&item.at<=now&&(!last||item.at>last.at||last.at>now))last=item
    }catch{}
    if(!last||last.at>now)return {step:0,remaining:0,seen:0}
    // A legacy record proves only the last chapter, not every earlier one.
    const bits=Number.isInteger(last.seen)&&last.seen>=0&&last.seen<=7?last.seen:0
    const seen=bits|(1<<last.step)
    return {step:(last.step+1)%3,seen,returning:last.step===2&&seen===7&&last.returned!==true,remaining:Math.max(0,300000-(now-last.at))}
  }
  function finish(kind,step,at,returned=false){
    const value={step,at,seen:read(kind,at).seen|(1<<step)}
    if(returned)value.returned=true
    memory.set(kind,value)
    try{storage?.set(key(kind),value)}catch{} // blocked device storage: still rest this window
  }
  // Special visits are interludes. They never advance or reset a scene's chapter.
  function stamp(key,now){
    const valid=t=>Number.isSafeInteger(t)&&t>0&&t<=now?t:0
    let saved=0
    try{saved=valid(storage?.get(key,0))}catch{}
    return Math.max(saved,valid(memory.get(key)))
  }
  function special(view,now,roll){
    const festive=view.festivals&&soraFestival(now)
    if(festive){
      const last=stamp('occasion-v1:'+festive,now)
      if(!last||now-last>=24*3600000)return festive
    }
    if(!view.rare)return null
    const last=stamp('occasion-v1:rare',now)
    return last&&now-last<4*3600000?null:soraVisitor(view,roll)
  }
  function mark(event,at){
    const key='occasion-v1:'+(['meteor','cranes','fireflies'].includes(event)?'rare':event)
    // Rare interludes share a cooldown. Track discovery without extra timestamps.
    if(key==='occasion-v1:rare'){
      const flag='seen-rare-v1:'+event
      memory.set(flag,true);try{storage?.set(flag,true)}catch{}
    }
    for(const k of [key,'occasion-v1:last']){
      memory.set(k,at);try{storage?.set(k,at)}catch{}
    }
  }
  function rest(now){const last=stamp('occasion-v1:last',now);return last?Math.max(0,last+300000-now):0}
  function journal(kind,now=Date.now()){
    const {seen,step,returning}=read(kind,now)
    const events=Object.keys(SORA_OCCASIONS).filter(id=>{
      if(!['meteor','cranes','fireflies'].includes(id))return stamp('occasion-v1:'+id,now)>0
      const flag='seen-rare-v1:'+id
      if(memory.get(flag)===true)return true
      try{return storage?.get(flag,false)===true}catch{return false}
    })
    return {seen:[0,1,2].map(i=>!!(seen&(1<<i))),next:step,events,...(returning&&keepsakeTitle(kind,'return')?{reunion:true}:{})}
  }
  return {read,finish,special,mark,rest,journal}
}

// A single one-shot alarm at rest. During a visit paint one world into the visible
// cuts only; never redraw the cached landscape, never intercept pointer input.
function soraStories(storage,power){
  const book=storyBook(storage),media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let manualRate=1
  let view=null,alarm=null,unsubscribe=null,dead=false,playing=null,panels=[]
  // An edge belongs only to the focused landscape at receipt. React's cache
  // may still hold the old report until the next layout. Never replay it on
  // another print or after focus loss; no extra timers and no journal writes.
  let edge=null
  function clearWeather(){
    edge=null
    if(playing?.front){cancel();plan()}
  }
  function offerWeather(signals,stamp,wind){
    edge=null
    if(!ready()||playing||blocked()||view.manual||!view.weatherStories||!Number.isFinite(stamp)||
       !Number.isFinite(view.observed)||stamp<=view.observed)return
    const id=signals[view.kind]||(view.keepsakes&&signals.leafGust&&view.season==='autumn'&&!view.storm?'leaves':null)
    if(!id||(id!=='leaves'&&!weatherSceneInfo(view.kind,id)))return
    edge={id,stamp,wind,kind:view.kind,owner:view.owner,revision:view.revision,until:performance.now()+3500}
  }
  function cancel(keepEdge=false){
    if(!keepEdge)edge=null
    if(alarm!==null)window.clearTimeout(alarm)
    const report=playing?.onFrame
    alarm=null;playing=null
    for(const c of panels)c.remove()
    panels=[]
    report?.(null)
  }
  function ready(){return !!view&&!dead&&!document.hidden&&document.hasFocus()&&!media.matches&&!power?.still&&view.views.every(v=>v.t.sky.isConnected)}
  function blocked(){return !!document.querySelector('dialog[open],[aria-modal="true"],[role="menu"][data-state="open"]')}
  function later(fn,ms){
    const id=window.setTimeout(()=>{if(alarm!==id)return;alarm=null;fn()},ms)
    alarm=id
  }
  function plan(){
    if(!ready()||alarm!==null||playing||view.manual)return
    const at=Date.now(),gap=Math.max(book.read(view.kind,at).remaining,book.rest(at))
    later(()=>begin(false),Math.max(gap,35000+Math.random()*18000))
  }
  function sync(){
    if(dead)return
    const active=view&&!document.hidden&&!media.matches&&document.hasFocus()
    if(active&&!unsubscribe&&power)unsubscribe=power.subscribe(sync)
    if(!active&&unsubscribe){unsubscribe();unsubscribe=null}
    if(!ready())cancel();else plan()
  }
  // Use a single monotonic time for both sides of the cut. Only the standalone
  // preview has transport controls. Desktop ambient visits never seek or pause.
  function tick(){
    const t=playing
    if(!t)return
    const now=performance.now(),ms=t.hold?t.position:t.offset+Math.max(0,now-t.start)*t.rate
    if(!ready()||blocked()||(!t.hold&&now-t.last>1500)){cancel();plan();return}
    t.last=now
    const {kind,day,w,H,views,season}=view
    const cut=t.program?.at(ms)
    const local=cut?.ms??ms,index=cut?.step??t.step,tail=cut?.extra??t.extra
    const after=local>=10000
    if(after&&!t.finished){
      t.finished=true
      // Complete once at the chapter boundary, not at the optional ending.
      const at=Date.now()
      if(!t.manual&&!book.rest(at)&&!book.read(kind,at).remaining){
        if(t.event==='return')book.finish(kind,2,at,true)
        else if(t.event)book.mark(t.event,at)
        else book.finish(kind,t.step,at)
      }
    }
    if(ms>=t.end&&!t.hold){cancel();plan();return}
    t.position=ms
    const args={kind,day,w,H,season,step:index,event:t.event,extra:tail,storm:t.storm,wind:t.front?.wind??view.wind}
    try{
      for(const [i,v] of views.entries()){
        const layer=panels[i]
        if(after!==t.after||index!==t.step){
          if(after){
            delete layer.dataset.soraStory;delete layer.dataset.soraEpisode
            layer.dataset.soraMemento=kind
          }else{
            delete layer.dataset.soraMemento;layer.dataset.soraStory=kind
            layer.dataset.soraEpisode=t.event||String(index+1)
          }
        }
        const c=layer.getContext('2d'),sx=layer.width/v.w,sy=layer.height/v.h
        c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,layer.width,layer.height)
        c.setTransform(sx,0,0,sy,-v.x*sx,-v.y*sy)
        c.save();c.globalAlpha=1
        try{paintSequence(c,args,Math.min(local,9999+tail))}finally{c.restore()}
      }
      t.after=after;t.step=index
      t.onFrame?.({ms,end:t.end,hold:t.hold,after:after&&tail>0,step:index,
        local,start:cut?.start??0,program:t.program,rate:t.rate})
    }catch{cancel();plan();return}
    if(t.hold||t!==playing)return
    const settled=after&&kind==='forest'&&local>10000+.45*tail
    const pace=after?(power?.slow?(settled?680:200):(settled?320:100)):(power?.slow?175:82)
    const edge=after?(cut?.end??t.end):(cut?.start??0)+10000
    const delay=Math.max(50,pace/Math.max(1,t.rate))
    later(tick,Math.min(delay,Math.max(1,Math.ceil((edge-ms)/t.rate))))
  }
  function begin(manual,step,trial=null,skip=false,hold=false,program=null,front=null){
    if(!ready()||blocked()) {if(!manual)plan();return false}
    const at=Date.now(),last=book.read(view.kind,at)
    if(!manual&&(last.remaining||book.rest(at))){plan();return false}
    const event=manual?trial:book.special(view,at,Math.random())||
      (view.keepsakes&&last.returning&&keepsakeTitle(view.kind,'return')?'return':null)
    cancel()
    const now=performance.now(),index=step??last.step,position=skip?10000:0
    const extra=event||!view.mementos?0:codaTime(view.kind,index,view.storm)
    const rate=manual&&view.manual?manualRate:1
    playing={start:now,offset:position,rate,front,last:now,position,hold,manual,event,step:index,after:false,
      program,storm:view.storm,extra,end:program?.duration??(10000+extra),onFrame:manual&&view.manual?view.onFrame:null}
    const scale=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(680000/(view.w*view.height)))
    try{
      for(const v of view.views){
        const layer=document.createElement('canvas');panels.push(layer)
        layer.setAttribute('aria-hidden','true');layer.dataset.soraStory=view.kind
        layer.dataset.soraEpisode=event||String(playing.step+1)
        layer.width=Math.max(1,Math.round(v.w*scale));layer.height=Math.max(1,Math.round(v.h*scale))
        Object.assign(layer.style,{position:view.manual?'fixed':'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:view.manual?'0':'-1',opacity:v.t.art.empty?'.97':'.52'})
        if(front){
          layer.dataset.soraFront=view.kind
          if(!v.t.art.empty)layer.style.maskImage='linear-gradient(to right,#000,#0006 25%,#0006 75%,#000)'
        }
        v.t.sky.after(layer)
      }
      tick();return !!playing
    }catch{cancel();plan();return false}
  }
  function transport(ms,hold){
    const t=playing
    if(!view?.manual||!t?.manual||!Number.isFinite(ms))return false
    if(!ready()||blocked()){cancel();return false}
    // Freeze the last displayed frame, not the next scheduled one. A paused
    // frame may remain visible for minutes without accruing any clock debt.
    if(alarm!==null)window.clearTimeout(alarm)
    alarm=null
    t.hold=hold;t.position=Math.min(t.end,Math.max(0,ms))
    if(!hold&&t.position===t.end)t.position=0
    t.last=t.start=performance.now();t.offset=t.position;tick()
    return !!playing
  }
  function update(next){
    if(dead)return
    // Only a single, manual, standalone stage can be reframed in place. A
    // different tile/owner, pane rearrangement or a changed scene still cancels.
    const same=next&&view&&next.manual===view.manual&&next.kind===view.kind&&
      next.owner===view.owner&&next.revision===view.revision&&next.day===view.day&&
      next.season===view.season&&next.festivals===view.festivals&&next.rare===view.rare&&
      next.mementos===view.mementos&&next.views.length===view.views.length&&
      next.views.every((v,i)=>v.t.sky===view.views[i].t.sky&&v.t.art.empty===view.empty[i])
    const resized=same&&(next.H!==view.H||next.w!==view.w||next.height!==view.height||
      next.views.some((v,i)=>v.w!==view.views[i].w||v.h!==view.views[i].h||v.x!==view.views[i].x||v.y!==view.views[i].y))
    const reframe=resized&&next.manual&&next.views.length===1&&playing?.manual&&
      next.reframe===true&&view.reframe===true&&next.views[0].t===view.views[0].t&&
      [next.w,next.height,next.H,next.views[0].w,next.views[0].h].every(n=>Number.isFinite(n)&&n>0)
    // Day/night can change at the same instant as an eligible sunrise or sunset.
    if(!same||(resized&&!reframe))cancel(!playing)
    if(playing&&!playing.manual&&playing.event==='return'&&!next.keepsakes)cancel()
    if(playing?.event==='leaves'&&playing.front&&(!next.keepsakes||next.storm))cancel()
    if(playing?.front&&(!next?.weatherStories||next.observed!==playing.front.stamp))cancel()
    if(playing&&view.manual&&next.storm!==view.storm)cancel()
    if(playing?.after&&view.kind==='forest'&&next?.storm&&!view?.storm)cancel()
    view=next?{...next,empty:next.views.map(v=>v.t.art.empty)}:null
    sync()
    if(edge){
      const hit=edge
      if(!next||!next.weatherStories||(hit.id==='leaves'&&(!next.keepsakes||next.storm||next.season!=='autumn'))||next.manual||playing||next.kind!==hit.kind||
         next.owner!==hit.owner||next.revision!==hit.revision||!Number.isFinite(next.observed)||
         next.observed>hit.stamp||blocked()||performance.now()>hit.until)edge=null
      else if(next.observed===hit.stamp){
        edge=null
        if(ready())begin(true,0,hit.id,false,false,null,hit)
      }
    }
    if(playing&&reframe){
      const v=view.views[0],layer=panels[0]
      const scale=Math.min(1.5,window.devicePixelRatio||1,Math.sqrt(680000/(view.w*view.height)))
      if(alarm!==null)window.clearTimeout(alarm)
      alarm=null
      try{
        const w=Math.max(1,Math.round(v.w*scale)),h=Math.max(1,Math.round(v.h*scale))
        if(layer.width!==w)layer.width=w
        if(layer.height!==h)layer.height=h
        tick()
      }catch{cancel();plan()}
    }
  }
  const events=[[document,'visibilitychange'],[window,'focus'],[window,'blur'],[media,'change']]
  for(const [el,k]of events)el.addEventListener(k,sync)
  return {update,offerWeather,clearWeather,journal:kind=>book.journal(kind),
    // Neither the ambient scheduler nor the command palette is a transport.
    // Rates and play-all are private to the offline player's manual view.
    playAll(){
      return !!view?.manual&&begin(true,0,null,false,false,soraProgram(view.kind,view.storm,view.mementos))
    },
    jump(step){
      const t=playing
      if(!view?.manual||!t?.program||![0,1,2].includes(step))return false
      return transport(t.program.cuts[step].start,t.hold)
    },
    rate(value){
      if(!view?.manual||![.5,1,1.5,2].includes(value))return false
      manualRate=value
      const t=playing
      if(!t?.manual||t.rate===value)return true
      const at=t.hold?t.position:t.offset+Math.max(0,performance.now()-t.start)*t.rate
      if(!t.hold&&at>=t.end){cancel();return true}
      t.rate=value
      return transport(at,t.hold)
    },
    seek(ms,step,event=null){
      if(!view?.manual||!Number.isFinite(ms)||![0,1,2].includes(step)||
        (event!==null&&!Object.hasOwn(SORA_OCCASIONS,event)&&!weatherSceneInfo(view.kind,event)&&!keepsakeTitle(view.kind,event)))return false
      if(!playing&&!begin(true,step,event,false,true))return false
      return transport(ms,true)
    },
    toggle:()=>!!playing&&transport(playing.position,!playing.hold),
    previewCoda:step=>!!(view?.manual&&view.mementos&&[0,1,2].includes(step)&&begin(true,step,null,true)),
    preview:(step,event)=>begin(true,step,event),stop(){cancel();plan()},dispose(){
    dead=true;view=null;cancel();unsubscribe?.();unsubscribe=null
    for(const [el,k]of events)el.removeEventListener(k,sync)
  }}
}

// A short-lived comparison of two actual Open-Meteo reports. Never persist
// observations, coordinates or event history. A missing field is not zero.
function soraFronts(){
  const minute=60000,limit=45*minute
  let prior=null
  function reset(){prior=null}
  function observe(wx,station,now){
    const result={}
    if(!wx||wx.demo||wx.keyed||wx.offline||wx.manual||wx.issue||typeof station!=='string'||!station.trim()||
       !Number.isFinite(now)||!Number.isFinite(wx.time)||wx.time*1000>now||now-wx.time*1000>limit||
       !['rain','snow','mixed','none'].includes(wx.kind)||!Number.isInteger(wx.code)||
       ![0,1,2,3,45,48,51,53,55,56,57,61,63,65,66,67,71,73,75,77,80,81,82,85,86,95,96,99].includes(wx.code)){
      reset();return result
    }
    const at=wx.time*1000,was=prior
    if(was&&station===was.station&&at===was.at)return result
    if(was&&station===was.station&&(at<was.at||now<was.received)){reset();return result}
    const wind=Number.isFinite(wx.speed)&&wx.speed>=0&&wx.speed<=400?wx.speed:null
    const cloud=Number.isFinite(wx.cover)&&wx.cover>=0&&wx.cover<=100?wx.cover:null
    const fog=wx.code===45||wx.code===48,kind=wx.kind
    const continuous=was&&station===was.station&&at-was.at<=limit&&now-was.received<=limit&&now-was.at<=limit
    // A gap in the speed field is not a lull. Keep the latch, not a made-up
    // reading: gust/calm below still require two adjacent measured speeds.
    const latched=!!(continuous&&was.windy)
    const windy=wind===null?latched:wind>=30||(latched&&wind>18)
    prior={station,at,received:now,kind,fog,wind,windy,cloud,offset:wx.offset}
    if(!continuous)return result
    const dry=kind==='none',rainEnds=dry&&was.kind==='rain',snowEnds=dry&&was.kind==='snow'
    const gust=wind!==null&&was.wind!==null&&!was.windy&&wind>=30
    const calm=wind!==null&&was.wind!==null&&was.windy&&wind<=18
    const cloudy=cloud!==null&&was.cloud!==null&&cloud>=70&&cloud-was.cloud>=30
    const clearing=cloud!==null&&was.cloud!==null&&cloud<=40&&was.cloud-cloud>=30
    const solar=Array.isArray(wx.events)?wx.events.filter(e=>Number.isFinite(e?.t)&&typeof e.rise==='boolean'):[]
    const crosses=rise=>solar.some(e=>e.rise===rise&&was.at<e.t*1000&&e.t*1000<=at)
    const evening=solar.some(e=>!e.rise&&at>=e.t*1000-60*minute&&at<=e.t*1000+150*minute)
    if(dry&&!fog&&(rainEnds||clearing))result.lake='weather'
    if(snowEnds)result.forest='weather'
    if(was.kind==='none'&&kind==='snow')result.forest='weather-snow'
    if(rainEnds){
      result.plum='weather'
      if(!fog&&wx.sunlit===true)result.jeju='weather'
      if(evening)result.paris='weather'
    }
    if(fog!==was.fog&&dry)result.seoul=fog?'weather-fog':'weather'
    if(gust)result.leafGust=true
    if(gust)result.fuji='weather'
    if(calm&&dry)result.mill='weather'
    if(gust||cloudy||(was.kind==='none'&&kind==='rain'))result.village='weather'
    if(dry&&crosses(true))result.manhattan='weather'
    if(dry&&crosses(false))result.palace='weather'
    // The last light is fictional; use the station's offset, not the PC clock.
    if(Number.isInteger(wx.offset)&&Math.abs(wx.offset)<=14*3600&&was.offset===wx.offset){
      const local=at+wx.offset*1000,edge=Math.floor(local/86400000)*86400000+23*3600000
      if(local>=edge&&was.at+wx.offset*1000<edge)result.busan='weather'
    }
    return result
  }
  return {observe,reset}
}
// One live Open-Meteo feed. The host owns source resets, season and opt-in.
// These are paint strengths, not estimates of snow depth or accumulated rain.
function soraPatina(){
  const minute=60000,interval=15*minute
  const life={snow:48*60,wet:8*60,leaves:24*60},layers=Object.keys(life)
  const maxGrade={snow:16,wet:7,leaves:3}
  const clamp=x=>Math.max(0,Math.min(1,x))
  const field=(x,min,max,fallback)=>Number.isFinite(x)&&x>=min&&x<=max?x:fallback
  const empty=()=>({snow:0,wet:0,leaves:0,shift:0})
  let station,stamp,clock,base,paint,until,grade,drift
  function clear(){paint=empty();until={};grade={};drift=0;base=0}
  function reset(){station=null;stamp=clock=-1;clear()}
  reset()

  // Reads do not integrate frame by frame. Remember the clock high-water mark
  // so a rollback cannot bring back a layer that has already expired.
  function advance(now){
    if(!Number.isSafeInteger(now)||now<0||now>8640000000000000||now<clock)return false
    clock=now;return true
  }
  function fade(from,to,end,power){
    return to>=end?0:Math.pow((end-to)/(end-from),power)
  }
  function project(now){
    const p=empty()
    for(const k of layers)if(paint[k])p[k]=paint[k]*fade(base,now,until[k]*minute,grade[k])
    // A report moves the scatter over time, not in a jump. Don't extrapolate
    // an old wind indefinitely. Only the resulting position may leave memory.
    if(p.leaves)p.shift=paint.shift+drift*clamp((now-base)/(45*minute))
    return p
  }
  function read(now){return advance(now)?project(now):empty()}

  function observe(wx,id,now){
    if(!advance(now)||!wx||wx.demo||wx.offline||wx.manual||wx.keyed||wx.issue||wx.error||wx.expired||
       typeof id!=='string'||!id.trim()||!['none','rain','snow','mixed'].includes(wx.kind)||
       !Number.isFinite(wx.time))return clear()
    const at=wx.time*1000
    if(at<0||at>now||now-at>45*minute)return clear()
    if(station!==null&&station!==id){clear();stamp=-1}
    station=id
    if(at<=stamp)return

    // Settle all old paint under its OLD rates before changing the weather.
    // The remaining-time ratio composes across reports, even at different
    // redraw frequencies. Only a new deposit moves that layer's deadline.
    const p=project(now)
    const temp=field(wx.temp,-110,70,wx.kind==='snow'||wx.kind==='mixed'?0:12)
    const wind=field(wx.wind,-40,40,0)/40
    const breeze=clamp(field(wx.speed,0,400,Math.abs(wind)*30)/30)
    const cloud=field(wx.cover,0,100,field(wx.cloud,0,100,60))
    const sun=(wx.sunlit??wx.day)===true?1-cloud/100:0
    const dry=1-field(wx.humidity,0,100,70)/100
    const snow=wx.kind==='snow'||(wx.kind==='mixed'&&temp<=1)
    const rain=wx.kind==='rain'||(wx.kind==='mixed'&&!snow)
    grade={
      snow:1+Math.min(15,Math.floor(Math.max(0,temp)*.72+sun*1.6+breeze+(rain?2:0))),
      wet:1+Math.floor(clamp((temp+5)/40)*1.5+dry*2+sun*1.5+breeze*1.5),
      leaves:1+Math.floor(breeze*2)
    }
    // No backfilling an unattended night. A close pair of samples earns only
    // its elapsed fraction of one normal refresh. Expiry is bucketed down to
    // half-hours, never later than the limit even for delayed observations.
    const step=stamp<0?1:clamp((at-stamp)/interval)
    function add(k,dose){
      const end=Math.floor(at/(30*minute))*30+life[k]
      const amount=step*dose*fade(at,now,end*minute,grade[k])
      p[k]+=amount*(1-p[k]);until[k]=end
    }
    const strength=field(wx.intensity,0,1,.55)
    if(snow)add('snow',.12+.26*strength)
    if(rain)add('wet',.32+.43*strength)
    if(wx.kind==='none'&&breeze>0)add('leaves',.035+.14*breeze)
    drift=p.leaves?.6*wind*(1-Math.sign(wind)*p.shift):0
    paint=p;base=now;stamp=at
  }

  // A closed, flat, numeric schema. No station, observation time, weather
  // fields, direction of motion or event history. All times are epoch minutes.
  const fields=['saved','shift',...layers.flatMap(k=>[k,k+'Until',k+'Grade'])]
  const hundredths=x=>Math.trunc(x*100+Math.sign(x)*1e-10)/100||0
  function snapshot(now){
    if(!advance(now))return null
    const saved=Math.floor(now/minute),p=project(Math.max(base,saved*minute))
    const s={saved,shift:0}
    for(const k of layers){
      s[k]=hundredths(p[k])
      s[k+'Until']=s[k]?until[k]:0
      s[k+'Grade']=s[k]?grade[k]:0
    }
    if(s.leaves)s.shift=hundredths(p.shift)
    return layers.some(k=>s[k])?s:null
  }
  function restore(raw,now){
    clear();station=null;stamp=-1
    if(!advance(now))return false
    const s={}
    try{
      if(!raw||typeof raw!=='object'||Array.isArray(raw)||Reflect.ownKeys(raw).length!==fields.length)return false
      const proto=Object.getPrototypeOf(raw)
      if(proto&&Object.getPrototypeOf(proto)!==null)return false
      for(const key of fields){
        const d=Object.getOwnPropertyDescriptor(raw,key)
        if(!d?.enumerable||!Number.isFinite(d.value))return false
        s[key]=d.value
      }
    }catch{return false}
    if(!Number.isSafeInteger(s.saved)||s.saved<0||s.saved>Math.floor(now/minute)||
       Math.abs(s.shift)>1||s.shift!==hundredths(s.shift)||(!s.leaves&&s.shift))return false
    for(const k of layers){
      const n=s[k],end=s[k+'Until'],rate=s[k+'Grade']
      if(n<0||n>1||n!==hundredths(n)||!Number.isInteger(rate)||!Number.isSafeInteger(end))return false
      if(n===0){if(end||rate)return false}
      else if(rate<1||rate>maxGrade[k]||end%30||end<=s.saved||end>s.saved+life[k])return false
    }
    for(const k of layers)if(s[k+'Until']*minute>now){
      paint[k]=s[k];until[k]=s[k+'Until'];grade[k]=s[k+'Grade']
    }
    if(!layers.some(k=>paint[k]))return false
    if(paint.leaves)paint.shift=s.shift
    base=s.saved*minute
    // Bind on the first valid report, even if it is a cached repeat. A report
    // from the saved minute or earlier must not deposit a second time.
    stamp=(s.saved+1)*minute-1
    return true
  }
  return {observe,read,reset,restore,export:snapshot}
}
// Only an explicit opt-in for a saved preset can keep one decorative print.
// The existing weather preference is authoritative; no location is copied.
const PATINA_PERMISSION='patina-allow-v1',PATINA_PRINT='patina-print-v1'
function soraAlbum(storage){
  const engine=soraPatina()
  let ticket=null,lastTime=null,lastStation=null,hydrated=false,warning=false
  function permission(){
    try{
      const id=storage.get(PATINA_PERMISSION,null)
      return typeof id==='string'&&/^[0-9a-f-]{36}$/i.test(id)?id:null
    }catch{return null}
  }
  function matches(point){
    try{return Array.isArray(point)&&places.includes(point)&&readSource(storage)===point}catch{return false}
  }
  function write(k,v){
    try{storage.set(k,v);return JSON.stringify(storage.get(k,null))===JSON.stringify(v)}catch{return false}
  }
  function reset(){engine.reset();lastTime=lastStation=null;hydrated=false}
  function bind(point){
    reset();ticket=matches(point)?permission():null
  }
  function forget(){
    reset();ticket=null
    const revoked=write(PATINA_PERMISSION,false),removed=write(PATINA_PRINT,false)
    warning=!revoked||!removed
    return !warning
  }
  function enable(point){
    if(!matches(point))return false
    // Revoke before enabling a new generation. A late print from an old window
    // can never grant consent or be restored under the new generation.
    if(!forget())return false
    const id=crypto.randomUUID()
    if(!write(PATINA_PERMISSION,id)){warning=true;return false}
    ticket=id;return true
  }
  function confirmed(point){return !!ticket&&permission()===ticket&&matches(point)}
  function observe(wx,station,now,point){
    if(!wx||wx.issue||wx.demo||wx.keyed||wx.offline||wx.manual||wx.expired||!station||
       !Number.isFinite(wx.time)||!Number.isFinite(now)||now<wx.time*1000||now-wx.time*1000>2700000){reset();return}
    try{
      if(ticket&&!confirmed(point)){reset();ticket=null}
      if(!hydrated){
        hydrated=true
        if(ticket){
          const entry=storage.get(PATINA_PRINT,null)
          if(entry?.ticket===ticket)engine.restore(entry.picture,now)
        }
      }
      // The watermark is never saved. Duplicate polling cannot add precipitation.
      if(lastStation===station&&lastTime!==null&&wx.time<=lastTime)return
      lastStation=station
      engine.observe(wx,station,now);lastTime=wx.time
      if(!confirmed(point))return
      const picture=engine.export(now)
      warning=!write(PATINA_PRINT,picture?{ticket,picture}:false)
    }catch{reset();warning=true}
  }
  return {observe,bind,forget,enable,reset,permission,confirmed,read:now=>engine.read(now),get warning(){return warning}}
}

// A preference describes a source, never a credential, observed values or typed coordinates.
const SOURCE_KEY='weather-source-v2'
function sourceName(point){
  if(point==='ip'||point==='weatherapi')return point
  if(places.includes(point))return 'city:'+places.indexOf(point)
  return 'off'
}
function readSource(storage){
  try{
    const unset={},raw=storage.get(SOURCE_KEY,unset)
    // SDK v1.0.4 collapses malformed JSON, inaccessible storage and absence.
    // Check existence only for our exact own key, and fail closed on errors.
    if(raw===unset)return window.localStorage.getItem('hermes.plugin.'+THEME.name+'.'+SOURCE_KEY)===null?'ip':null
    if(raw==='ip'||raw==='weatherapi')return raw
    if(typeof raw==='string'&&/^city:(0|[1-9]\d?)$/.test(raw))return places[Number(raw.slice(5))]??null
  }catch{}
  return null
}
function sourceCaption(point){return point==='ip'?'자동 · IP 지역':point==='weatherapi'?'WeatherAPI.com · 개인 키':point?'자동 · '+point[0]:'자동 날씨 꺼짐'}
function defaultGateway(){
  const a=SDK.host?.state
  return a?.connectionId?.get()==='local'&&a?.gatewayProfile?.get()==='default'&&a?.gateway?.get()==='open'&&!!SDK.host.getGateway?.()
}
function connectedWeather(result,now){
  if(!result||result.version!==1||result.source!=='sora-weatherapi'||result.owner!=='default')return {issue:'연결 모듈 버전 확인'}
  if(result.status!=='ok'){
    const issues={missing:'개인 키 등록 필요',disabled:'키 사용 허용 필요',location:'조회 지역 설정 필요',denied:'키 또는 구독 확인',quota:'호출 한도 확인',stale:'제공 자료 지연',unavailable:'제공처 응답 지연'}
    return {issue:Object.hasOwn(issues,result.status)?issues[result.status]:'연결 모듈 설정 확인',manual:!['stale','unavailable'].includes(result.status)}
  }
  const {time,temp,humidity,pm10,pm25,wind,cloud,intensity,kind,condition,events,day,offset}=result
  const labels={clear:'맑음',partly:'구름 조금',cloud:'흐림',mist:'안개',haze:'연무',rain:'비',snow:'눈',mixed:'진눈깨비',drizzle:'이슬비',storm:'뇌우',other:'기타'}
  const valid=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b
  if(!Number.isInteger(time)||!valid(now-time*1000,-300000,5399999)||!valid(temp,-110,70)||!valid(humidity,0,100)||![pm10,pm25].every(v=>v===null||valid(v,0,10000))||!valid(wind,-40,40)||!valid(cloud,0,100)||!valid(intensity,.3,1)||!['none','rain','snow','mixed'].includes(kind)||!Object.hasOwn(labels,condition)||typeof day!=='boolean'||!valid(offset,-50400,50400)||!Array.isArray(events)||events.length>8||!events.every((e,i)=>typeof e?.rise==='boolean'&&Number.isInteger(e.t)&&Math.abs(e.t-now/1000)<240000&&(!i||events[i-1].t<e.t)))return {issue:'기상 자료 확인 필요'}
  return {keyed:true,label:'WeatherAPI.com',time,airTime:pm10===null&&pm25===null?null:time,temp,humidity,pm10,pm25,dust:dustLevel(pm10,pm25),wind,cloud,intensity,kind,text:labels[condition],events:events.map(({t,rise})=>({t,rise})),day,offset}
}
async function keyRequest(signal){
  signal.throwIfAborted()
  if(!defaultGateway())return {issue:'로컬 default 연결 필요'}
  const pinned=SDK.host.getGateway(),epoch=SDK.gatewayActivationEpoch?.()
  let result
  try{
    const info=await SDK.host.request('runtime.describe',{},6000)
    if(!Array.isArray(info?.capabilities)||!info.capabilities.includes('plugin-rpc-v1'))return {issue:'게이트웨이 RPC 미지원'}
    signal.throwIfAborted()
    if(!defaultGateway()||pinned!==SDK.host.getGateway()||epoch!==SDK.gatewayActivationEpoch?.())return {issue:'로컬 연결 변경됨'}
    result=await SDK.host.request('plugin.sora-weatherapi.current',{profile:'default',expected_profile:'default',version:1},18000)
  }catch{return {issue:'WeatherAPI 모듈 확인'}}
  signal.throwIfAborted()
  if(!defaultGateway()||pinned!==SDK.host.getGateway()||epoch!==SDK.gatewayActivationEpoch?.())return {issue:'로컬 연결 변경됨'}
  return connectedWeather(result,Date.now())
}

// No message text, attributes containing identifiers, or editor values are read.
// Limit the effect to our mounted, docked surface, even with two split chats.
const readingCSS=`
[data-sora-pick]:is(:hover,:focus-visible),[data-sora-gallery] button:focus-visible { outline:2px solid var(--sora-tone); outline-offset:2px; }
[data-sora-gallery]::backdrop { background:#07152178; }
[data-sora-gallery] button:hover:not(:disabled) { box-shadow:0 0 0 2px var(--sora-tone); }
[data-sora-gallery] button[aria-pressed=true] { box-shadow:0 0 0 2px var(--sora-tone); }
[data-sora-gallery] canvas { height:auto; }

[data-chat-surface]:has([data-sora-tile]) [data-slot="aui_assistant-message-content"] {
  box-sizing:border-box;
  min-width:0;
  max-width:100%;
  background-color:color-mix(in srgb,var(--theme-background-seed,var(--background)) 72%,transparent);
  border-radius:14px;
}
/* Let flakes show through gaps, not through text (0.68 × 0.13 < 0.10). */
[data-chat-surface]:has([data-sora-behind="snow"]) [data-slot="aui_assistant-message-content"] {
  background-color:color-mix(in srgb,var(--theme-background-seed,var(--background)) 87%,transparent);
}
[data-chat-surface]:has([data-sora-tile]) [data-slot="aui_assistant-message-content"]:not(:empty) {
  padding:clamp(10px,2%,14px) clamp(12px,3%,18px);
}
[data-sora-tile] button[data-sora-hud]:is(:hover,:focus-visible) {
  outline:2px solid var(--sora-tone);
  outline-offset:2px;
}
[data-sora-tile] button[data-sora-hud]:is(:hover,:focus-visible) [data-sora-link] { text-decoration:underline; }
[data-chat-surface]:has([data-sora-tile]) [data-slot="aui_user-message-root"] .composer-human-message {
  background-color:var(--theme-bubble-seed,var(--user-bubble,var(--card))) !important;
  color:var(--dt-foreground,var(--foreground)) !important;
  backdrop-filter:none;
  border-color:color-mix(in srgb,var(--dt-border,var(--border)) 46%,transparent);
}
/* Keep Portal's pinned prompt position and visibility. Its default fade
   repaints the stage over the first lines of the reply on a custom sky. */
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="aui_sticky-prompt-edge"] {
  height:1px;
  mask-image:none;
  background:color-mix(in srgb,var(--dt-border,var(--border)) 54%,transparent) !important;
}
/* The native dock paints a second rectangular wallpaper behind its rounded card. */
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"][data-redesigned-composer]:not([data-popped-out])::before {
  background:none !important;
}
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"]:not([data-popped-out]) [data-slot="composer-surface"] {
  box-shadow:none !important;
  border-color:var(--dt-border,var(--border)) !important;
  border-width:1px;
  border-style:solid;
}
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"]:not([data-popped-out]) [data-slot="composer-surface"] > .portal-composer-edge {
  display:none;
}
:root[data-shell="portal"] [data-chat-surface]:has([data-sora-tile]) [data-slot="composer-dock"]:not([data-popped-out]) [data-slot="composer-surface"]:is(:focus-within,[data-drag-active]) {
  border-color:var(--dt-composer-ring,var(--primary)) !important;
  box-shadow:inset 0 0 0 1px var(--dt-composer-ring,var(--primary)) !important;
}
[data-chat-surface]:has([data-sora-tile]) .discovery-landing-greeting {
  color:var(--dt-foreground,var(--foreground));
}
[data-chat-surface]:has([data-sora-tile]) .discovery-landing-greeting .discovery-landing-heading {
  background-color:color-mix(in srgb,var(--theme-card-seed,var(--card)) 90%,transparent);
  padding:8px 15px;
  border-radius:14px;
  max-width:100%;
  box-sizing:border-box;
}
/* The Portal fence and its pre are transparent by design. Paint the card
   itself and stand-alone code chips, not just Streamdown's outer wrapper. */
[data-chat-surface]:has([data-sora-tile]) [data-slot="composer-bounds"] [data-slot="code-card"] {
  transition-property:box-shadow;
}
[data-chat-surface]:has([data-sora-tile]) [data-slot="composer-bounds"] :is([data-slot="code-card"],[data-slot="aui_user-inline-code"],.aui-md :not(pre) > code,pre:not([data-slot="code-card"] pre),table,[data-streamdown="table"]),
[data-chat-surface]:has([data-sora-tile]) [data-slot="composer-surface"] {
  background-color:var(--theme-card-seed,var(--card)) !important;
}`
function readingLayer(surface,bounds){
  const behind=document.createElement('canvas')
  behind.setAttribute('aria-hidden','true');behind.dataset.soraBehind=''
  Object.assign(behind.style,{position:'absolute',pointerEvents:'none',zIndex:'-1',opacity:'.10',display:'none'})
  bounds.appendChild(behind)
  let rail=null,editor=null
  // Only the translucent body is sampled. The foreground still advances at
  // full simulation speed so bank/cursor collisions do not lose frames.
  let last=-Infinity,shape='',target=null
  const hide=()=>{
    if(behind.style.display!=='none')behind.style.display='none'
    if(behind.dataset.soraBehind)behind.dataset.soraBehind=''
    last=-Infinity;shape=''
  }
  function measure(tile,rect,ledge,kind){
    const snow=kind==='snow'||kind==='mixed'

    if(!editor?.isConnected||!surface.contains(editor))editor=surface.querySelector('[data-slot="composer-surface"]')
    if(!rail?.isConnected||!bounds.contains(rail))rail=bounds.querySelector('[data-slot="aui_thread-content"]')
    const e=editor?.getBoundingClientRect(), col=tile.landing?null:rail?.getBoundingClientRect()
    const left=Math.max(rect.left,(col?.width?col.left:ledge.x)-8),right=Math.min(rect.right,(col?.width?col.right:ledge.x+ledge.width)+8)
    const top=rect.top,bottom=Math.min(rect.bottom,ledge.y),width=right-left,height=bottom-top
    const hasBody=!tile.landing&&width>0&&height>0
    const box=e?.width&&e?.height?e:{left:ledge.x-8,top:ledge.y+1,width:ledge.width+16,height:Math.max(0,rect.bottom-ledge.y-1)}
    function eraseEditor(c){
      const y=Math.max(ledge.y+1,box.top)
      c.clearRect(box.left,y,box.width,Math.max(0,box.top+box.height-y))
      if(box.top>ledge.y+2)c.clearRect(ledge.x-8,ledge.y+1,ledge.width+16,box.top-ledge.y)
    }
    const skip=tile.scrolledUp||tile.quietReading
    const now=performance.now(),key=[snow,left,right,top,bottom,rect.left,rect.width,rect.height,tile.width,tile.height].join('|')
    const changed=key!==shape
    const refresh=hasBody&&!skip&&(changed||now-last>=80||now<last)
    // Full masks still run every frame. Omit only strokes strictly inside an
    // area that will be cleared without a new copy, never the border impacts.
    const occluded=hasBody&&!refresh?{left,right,top,bottom}:null
    function under(c){
      eraseEditor(c)
      if(!hasBody){hide();return}
      // Draw only the incoming particles behind the conversation column, before
      // its text and glass surfaces. Cursor and edge impacts are painted later.
      if(skip)hide()
      else if(refresh){
        const dx=rect.width/tile.width,dy=rect.height/tile.height
        const scale=Math.min(.66,Math.sqrt(312000/(width*height)))
        const W=Math.max(1,Math.round(width*scale)),H=Math.max(1,Math.round(height*scale))
        if(behind.width!==W)behind.width=W
        if(behind.height!==H)behind.height=H
        target??=behind.getContext('2d')
        if(target){
          const sx=c.canvas.width/window.innerWidth,sy=c.canvas.height/window.innerHeight
          target.clearRect(0,0,W,H);target.drawImage(c.canvas,left*sx,top*sy,width*sx,height*sy,0,0,W,H)
          if(changed){
            const style=behind.style
            style.opacity=snow?'.68':'.10'
            behind.dataset.soraBehind=snow?'snow':''
            style.left=(left-rect.left)/dx+'px';style.top='0';style.width=width/dx+'px';style.height=height/dy+'px';style.display='block'
          }
          shape=key;last=now
        }else hide()
      }
      c.clearRect(left,top,width,height+1)
    }
    return {under,eraseEditor,occluded}
  }
  return {measure,hide,remove:()=>behind.remove()}
}// One environment and one landmark clock per window. Each chat is a clipped viewport.
const SPLIT_KEY='split-background-v1'
function splitOptions(value){
  const pin=value?.pin
  return {mode:value?.mode==='tile'?'tile':'wide',pin:Number.isInteger(pin)&&pin>=0&&pin<SCENES.length?pin:-1,
    readingFocus:value?.readingFocus===true&&Object.hasOwn(value,'readingFocus'),
    animate:value?.animate!==false,interact:value?.interact!==false,echo:value?.echo!==false,stories:value?.stories!==false,mementos:value?.mementos!==false,traces:value?.traces!==false,helpers:value?.helpers!==false,
    season:['spring','summer','autumn','winter','off'].includes(value?.season)?value.season:'auto',
    keepsakes:value?.keepsakes!==false,weatherStories:value?.weatherStories!==false,festivals:value?.festivals!==false,rare:value?.rare!==false}
}
function panoramaLayout(entries){
  const left=Math.min(...entries.map(e=>e.r.left)),top=Math.min(...entries.map(e=>e.r.top))
  const w=Math.max(...entries.map(e=>e.r.right))-left,h=Math.max(...entries.map(e=>e.r.bottom))-top
  return {w,h,left,top,views:entries.map(({t,r})=>({t,x:r.left-left,y:r.top-top,w:r.width,h:r.height}))}
}
function panoramaCrop(v,b){
  const x=Math.max(v.x,b.x),y=Math.max(v.y,b.y),w=Math.min(v.x+v.w,b.x+b.w)-x,h=Math.min(v.y+v.h,b.y+b.h)-y
  return w>0&&h>0?{x,y,w,h}:null
}
function taskSignal(tile,mode,claimed,paused){
  return !paused&&!claimed&&tile.busy===true&&(mode==='tile'||tile.focused===true)
}
function windowPrints(stories){
  const tiles=new Set()
  let shared=null,frame=null,disposed=false
  function reset(t){
    t.local?.dispose();t.local=null;t.mark?.dispose();t.mark=null
    t.echoPiece?.remove();t.echoPiece=null;t.echoCrop=null
    t.fragment?.remove();t.fragment=null;t.last=null;t.part=null;t.crop=null
  }
  function close(){
    shared?.live.dispose();shared=null
    for(const t of tiles)if(t.fragment||t.mark)reset(t)
  }
  function single(t){
    const a=t.art,w=t.bounds.clientWidth,height=t.bounds.clientHeight
    const sky=t.sky;sky.dataset.soraLayout='tile';sky.style.opacity='1'
    if(!t.local)t.local=livingPrint(sky)
    const key=[a.key,w,height,a.empty,a.empty?0:t.box.top].join('|')
    if(t.last!==key){
      t.part=null;t.horizon=paintSky(sky,w,height,{...a.options,landing:a.empty,room:t.box.top,live:p=>{t.part=p}})
      t.last=key;sky.dataset.ready='1'
    }
    const box={...t.box,bottom:t.landing?t.box.top+Math.min(195,height*.29):height}
    t.local.update({...a.env,animate:a.env.animate&&!t.quietReading,enabled:!!(t.horizon&&a.env.enabled&&t.focused&&!a.claimed&&w>=236&&height>=210),w,height,H:t.horizon,empty:a.empty,box},t.part)
  }
  function setup(){
    const source=document.createElement('canvas'),group={source,views:[],key:null,part:null}
    // Do not attach the master bitmap to the application or touch the shell background.
    function project(layer,box,echo=false){
      const field=echo?'echoPiece':'fragment',cache=echo?'echoCrop':'crop'
      for(const v of group.views){
        const t=v.t,cut=box&&(!echo||!t.art.claimed)&&panoramaCrop(v,box)
        if(!cut){if(t[field])t[field].style.display='none';continue}
        let dest=t[field]
        if(!dest){
          dest=t[field]=document.createElement('canvas');dest.setAttribute('aria-hidden','true');if(echo)dest.dataset.soraEchoSlice='';else dest.dataset.soraSlice=''
          Object.assign(dest.style,{position:'absolute',pointerEvents:'none',zIndex:'-1',userSelect:'none'})
          t.sky.after(dest)
        }
        const k=[v.x,v.y,v.w,v.h,cut.x,cut.y,cut.w,cut.h,t.art.empty,layer.width,layer.height].join('|')
        if(t[cache]!==k){
          Object.assign(dest.style,{left:(cut.x-v.x)*100/v.w+'%',top:(cut.y-v.y)*100/v.h+'%',width:cut.w*100/v.w+'%',height:cut.h*100/v.h+'%',opacity:'.86'})
          const width=Math.max(1,Math.round(cut.w*layer.width/box.w)),height=Math.max(1,Math.round(cut.h*layer.height/box.h))
          if(dest.width!==width)dest.width=width
          if(dest.height!==height)dest.height=height
          t[cache]=k
        }
        if(dest.style.display==='none')dest.style.display='block'
        const c=dest.getContext('2d');if(!c)continue
        c.globalCompositeOperation='copy'
        c.drawImage(layer,(cut.x-box.x)*layer.width/box.w,(cut.y-box.y)*layer.height/box.h,cut.w*layer.width/box.w,cut.h*layer.height/box.h,0,0,dest.width,dest.height)
      }
    }
    function owner(target){return group.views.find(v=>v.t.bounds.contains(target)&&!v.t.art.claimed)}
    group.live=livingPrint(source,false,{
      project,projectEcho:(layer,box)=>project(layer,box,true),
      clearEcho(){for(const {t} of group.views){t.echoPiece?.remove();t.echoPiece=null;t.echoCrop=null}},
      connected:()=>group.views.some(v=>v.t.sky?.isConnected),
      point(e){
        const v=owner(e.target);if(!v)return null
        const r=v.t.sky.getBoundingClientRect();if(!r.width||!r.height)return null
        const x=(e.clientX-r.left)*v.w/r.width,y=(e.clientY-r.top)*v.h/r.height
        // Chromium may round hit tests across a fractional splitter edge.
        if(x < -1||x>v.w+1||y < -1||y>v.h+1)return null
        return {x:v.x+x,y:v.y+y}
      },
      gap(e){
        // A drag can cross a divider but cannot begin on it or steal its native drag.
        const near=group.views.filter(({t})=>{
          const r=t.sky.getBoundingClientRect()
          return e.clientX>=r.left-16&&e.clientX<=r.right+16&&e.clientY>=r.top-16&&e.clientY<=r.bottom+16
        })
        return near.length>1
      },
      click(e){
        const v=owner(e.target);if(!v)return
        const r=v.t.sky.getBoundingClientRect(),t=v.t
        t.mark.receive({type:'click',button:0,x:(e.clientX-r.left)*t.bounds.clientWidth/r.width,y:(e.clientY-r.top)*t.bounds.clientHeight/r.height})
      },
      stop(){for(const v of group.views)v.t.mark?.stop()}
    })
    return group
  }
  function wide(entries,leader){
    const a=leader.art,{w,h,views}=panoramaLayout(entries)
    const g=shared??(shared=setup()),source=g.source
    const key=[a.key,w,h].join('|')
    let changed=g.views.length!==views.length||views.some((v,i)=>v.t!==g.views[i]?.t)
    g.views=views
    if(g.key!==key){
      g.part=null;g.H=paintSky(source,w,h,{...a.options,landing:true,live:p=>{g.part=p}})
      if(!g.H)throw Error('sky unavailable')
      g.key=key;changed=true
    }
    const enabled=!!(leader.focused&&a.env.enabled&&w>=236&&h>=210)
    for(const v of views){
      const t=v.t,sky=t.sky,empty=t.art.empty
      if(t.local)reset(t)
      const cropKey=[key,v.x,v.y,v.w,v.h,empty].join('|')
      if(t.last!==cropKey){
        const ctx=fitCanvas(sky,v.w,v.h,Math.ceil(source.width*source.height*v.w*v.h/(w*h)))
        if(!ctx)throw Error('crop unavailable')
        ctx.drawImage(source,v.x*source.width/w,v.y*source.height/h,v.w*source.width/w,v.h*source.height/h,0,0,v.w,v.h)
        sky.dataset.soraLayout='wide';sky.dataset.ready='1';t.last=cropKey;changed=true
      }
      if(!t.mark)t.mark=soraBrush(sky)
      const width=t.bounds.clientWidth,height=t.bounds.clientHeight
      const box={...t.box,bottom:t.landing?t.box.top+Math.min(195,height*.29):height}
      t.mark.update({...a.env,w:width,H:height,empty,box,enabled:enabled&&a.env.interact&&!t.art.claimed,
        project:(x,y)=>[(v.x+x*v.w/width)/w,(v.y+y*v.h/height)/h]})
    }
    // One landmark clock spans all visible crops, even when the leader is empty.
    const animate=a.env.animate&&!views.some(v=>v.t.quietReading)
    g.live.update({...a.env,animate,enabled,w,height:h,H:g.H,empty:true},g.part)
    if(changed)g.live.project()
    storyView(leader,views,w,h,g.H)
  }
  function storyView(t,views,w,height,H){
    const a=t?.art,e=a?.env
    if(!H||!t.focused||!e?.enabled||!e.animate||!e.stories||w<236||height<210||views.some(v=>v.t.quietReading||v.t.scrolledUp||v.t.art.claimed))return stories.update(null)
    const wx=a.options.weather
    stories.update({kind:e.kind,day:e.day,keepsakes:e.keepsakes,wind:wx?.wind,weatherStories:e.weatherStories,observed:e.observed,season:e.season,mementos:e.mementos,festivals:e.festivals,rare:e.rare,
      storm:!!wx&&wx.kind!=='none',clear:!wx||(wx.cloud<45&&wx.dust<3),revision:e.revision,owner:t,w,height,H,views})
  }
  function flush(){
    frame=null;if(disposed)return
    const entries=[]
    for(const t of tiles){
      if(!t.art||!t.sky?.isConnected)continue
      const r=t.sky.getBoundingClientRect()
      if(r.width>0&&r.height>0&&r.right>0&&r.bottom>0&&r.left<window.innerWidth&&r.top<window.innerHeight)entries.push({t,r})
      else reset(t)
    }
    const leader=entries.find(e=>e.t.focused)?.t??entries[0]?.t
    if(entries.length>1&&leader.art.mode==='wide'){
      try{wide(entries,leader);return}catch{close()}
    }
    close()
    for(const {t} of entries)try{single(t)}catch{reset(t);t.sky.width=1;t.horizon=0}
    if(!leader)return stories.update(null)
    const w=leader.bounds.clientWidth,h=leader.bounds.clientHeight
    storyView(leader,[{t:leader,x:0,y:0,w,h}],w,h,leader.horizon)
  }
  function stage(){if(!disposed&&!document.hidden&&frame===null)frame=window.requestAnimationFrame(flush)}
  function cancel(){if(frame!==null)window.cancelAnimationFrame(frame);frame=null}
  return {stage,mount(t){tiles.add(t);return ()=>{
    if(shared)shared.views=shared.views.filter(v=>v.t!==t)
    stories.update(null);tiles.delete(t);reset(t);t.art=null
    if(tiles.size)stage();else{cancel();close()}
  }},dispose(){disposed=true;stories.dispose();cancel();close();for(const t of tiles)reset(t);tiles.clear()}}
}

// QuickScene owns the dialog. This print has no live landmark layer or weather station.
function GalleryPreview(props){
  const h=React.createElement
  const {dark,paused,accent,ink,panel,muted,viewMode='normal',setViewMode}=props
  const expanded=viewMode!=='normal',quiet=viewMode==='quiet'
  const zoom=React.useRef(null),hideControls=React.useRef(null),showControls=React.useRef(null)
  const previous=React.useRef('normal'),scroll=React.useRef(0),deck=React.useRef(null)
  const [memory,setMemory]=React.useState('')
  const [seasonChoice,setSeasonChoice]=React.useState('현재')
  const [picked,setFrame]=React.useState('')
  const [demo,setDemo]=React.useState(null),[open,setOpen]=React.useState(false)
  // Freeze only this print. Neither a 30 s host tick nor new weather should
  // move the sky under a paused frame. On stop, latest props take over.
  const {now,wx}=demo?.snapshot??props
  const [holding,setHolding]=React.useState(false)
  const [act,setAct]=React.useState(0),[rate,setRate]=React.useState(1)
  const speeds=[.5,1,1.5,2]
  const timeline=React.useRef(null),range=React.useRef(null),stamp=React.useRef(null)
  const playButton=React.useRef(null),allButton=React.useRef(null),frameSelect=React.useRef(null)
  const [trial,setTrial]=React.useState(null)
  const variant=trial??props.variant
  const canvas=React.useRef(null),controls=React.useRef(null)
  const [time,setTime]=React.useState('현재'),[sky,setSky]=React.useState('현재')
  function toggleSize(){
    if(!expanded)scroll.current=canvas.current.closest('dialog').scrollTop
    setViewMode(expanded?'normal':'large')
  }
  // Never refocus on a clock tick or a resize. Restore the dialog's scroll
  // after React has put the settings, journal and scene cards back in place.
  React.useLayoutEffect(()=>{
    const from=previous.current
    previous.current=viewMode
    if(from===viewMode)return
    const dialog=canvas.current.closest('dialog')
    if(!dialog?.open)return
    const target=quiet?showControls:from==='quiet'?hideControls:zoom
    if(expanded)deck.current.scrollTop=0
    target.current?.focus({preventScroll:true})
    dialog.scrollTop=expanded?0:scroll.current
  },[viewMode])
  const [media]=React.useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)'))
  const [reduced,setReduced]=React.useState(media.matches)
  const playing=typeof time==='number',still=paused||reduced
  const [kind,name,tone]=SCENES[variant],palette=PACK[tone][dark?'darkColors':'colors']
  const frame=picked==='return'&&!keepsakeTitle(kind,picked)?'':picked.startsWith('weather')&&!weatherSceneInfo(kind,picked)?'weather':picked
  // One read-only projection per landscape, not one storage read per day tick.
  const book=React.useMemo(()=>{
    let entry
    try{entry=props.journal?.(kind)}catch{} // A missing book never locks a preview.
    return {next:[0,1,2].includes(entry?.next)?entry.next:0,
      reunion:entry?.reunion===true,
      seen:[0,1,2].map(i=>entry?.seen?.[i]===true),
      events:Object.keys(SORA_OCCASIONS).filter(id=>Array.isArray(entry?.events)&&entry.events.includes(id))}
  },[props.journal,kind,props.now,open])
  // Only '현재' uses the station's solar events (including polar day/night).
  // The illustrative day always has a dawn and a sunset, even without a station.
  const setting=!demo?.cuts&&weatherSceneInfo(kind,frame)
  const minutes=time==='현재'&&setting?setting[2]:playing?time:({새벽:365,낮:720,노을:1075,밤:1380})[time]
  const date=new Date(now)
  const clock=time==='현재'&&!setting?sunPath(now,wx):sunPath(date.setHours(0,minutes,0,0),null)
  const weather=sky==='현재'?setting?{kind:frame==='weather-snow'?'snow':'none',cloud:18,dust:0,intensity:.72}:wx:{
    kind:sky==='비'?'rain':sky==='눈'?'snow':'none',dust:sky==='황사'?5:0,
    cloud:({맑음:0,흐림:100,비:93,눈:72,황사:24})[sky],intensity:.88
  }

  React.useLayoutEffect(()=>{
    const el=canvas.current,dialog=el.closest('dialog')
    let run=null,closed=false
    function cancelTimer(){
      if(run?.timer!=null)window.clearTimeout(run.timer)
      run=null
    }
    function stop(){
      if(!run)return
      if(run.demo){
        const trigger=run.demo.cuts?allButton:playButton
        if(!unavailable()&&timeline.current?.contains(document.activeElement))trigger.current?.focus({preventScroll:true})
        setDemo(null);setHolding(false)
      }else setTime('현재')
      cancelTimer();view.animate=null
    }
    function unavailable(){return closed||!dialog?.open||document.hidden||!document.hasFocus()||media.matches||view.paused}
    function draw(ms){
      view.position=ms
      const demo=run?.demo
      if(!demo)return
      const cut=demo.at(ms)
      // Keep the still selection and the cached print independent of the reel.
      if(demo.cuts&&cut.step!==view.act){view.act=cut.step;setAct(cut.step)}
      try{view.animate?.(ms,cut)}catch{stop()}
    }
    // The demo owns the print. Replace just the clock on every seek or pause,
    // so even a queued tick from before a resume cannot touch the new clock.
    function clockFrom(demo,offset=0,hold=false){
      cancelTimer()
      const active=run={demo,timer:null}
      if(hold)return
      const start=performance.now(),speed=demo?view.rate:1,duration=demo?.duration??60000
      const interval=demo?100/Math.max(1,speed):250
      active.elapsed=()=>offset+(performance.now()-start)*speed
      function schedule(ms){
        const edge=demo?.cuts?demo.at(ms).end:duration
        active.timer=window.setTimeout(tick,Math.min(interval,Math.ceil((edge-ms)/speed)))
      }
      function tick(){
        if(run!==active)return
        const elapsed=active.elapsed()
        if(unavailable()||elapsed>=duration)return stop()
        // Late frames skip ahead, even across several cuts.
        if(demo)draw(elapsed)
        else setTime(330+Math.floor(1440*elapsed/duration))
        if(run===active)schedule(elapsed)
      }
      schedule(offset)
    }
    function play(demo=null){
      if(run?.demo===demo)return stop()
      if(unavailable())return
      stop()
      if(demo){
        view.position=0;view.act=0;setAct(0)
        if(!demo.cuts)setFrame(demo.frame)
        setDemo(demo)
      }
      else setTime(330)
      clockFrom(demo)
    }
    function seek(demo,ms,hold=true){
      if(!demo||run?.demo!==demo||!Number.isFinite(ms))return
      ms=Math.max(0,Math.min(demo.duration,ms))
      if(unavailable()||(!hold&&ms===demo.duration))return stop()
      if((run.timer===null)!==hold)setHolding(hold)
      clockFrom(demo,ms,hold)
      if(ms!==view.position)draw(ms)
    }
    function changeRate(demo,speed){
      if(!demo||run?.demo!==demo||!speeds.includes(speed)||speed===view.rate)return
      // Account for the fraction since the last paint at the OLD rate.
      const hold=run.timer===null,ms=hold?view.position:run.elapsed()
      view.rate=speed;setRate(speed)
      seek(demo,ms,hold)
    }
    function visibility(){if(document.hidden)stop()}
    function motionChanged(){if(media.matches)stop();setReduced(media.matches)}
    const view=controls.current={play,stop,seek,draw,changeRate,rate,paint:null,animate:null,paused,owns:demo=>run?.demo===demo,
      pause:demo=>seek(demo,view.position),resume:demo=>seek(demo,view.position,false),
      jump:(demo,ms)=>seek(demo,ms,run?.timer===null),
      skip:demo=>seek(demo,demo.at(view.position).start+10000,run?.timer===null)}
    const resize=new ResizeObserver(()=>view.paint?.())
    resize.observe(el)
    // A queued close from a StrictMode cleanup can arrive after showModal reopens it.
    function onClose(){if(!dialog.open)dispose()}
    const listeners=[[window,'blur',stop],[document,'visibilitychange',visibility],[media,'change',motionChanged],[dialog,'close',onClose]]
    for(const [target,event,fn] of listeners)target.addEventListener(event,fn)
    function dispose(){
      if(closed)return
      closed=true;cancelTimer();resize.disconnect();view.paint=null;view.animate=null;controls.current=null
      for(const [target,event,fn] of listeners)target.removeEventListener(event,fn)
    }
    return dispose
  },[media])
  React.useLayoutEffect(()=>{
    const view=controls.current
    if(view){view.paused=paused;view.stop()}
  },[paused,variant,props.variant,props.mementos,props.seasonMode,dark])

  React.useLayoutEffect(()=>{
    const view=controls.current,el=canvas.current
    if(!view)return
    function paint(){
      if(demo&&!view.owns(demo))return // A settings change already stopped this print.
      const w=el.clientWidth,height=el.clientHeight
      view.animate=null
      if(!w||!height)return view.stop() // showModal runs in the parent's layout effect
      const season=soraSeason(seasonChoice==='현재'?props.seasonMode:Object.keys(SORA_SEASONS).find(k=>SORA_SEASONS[k]===seasonChoice),now)
      const trial=trialMark(memory,season),mark=trial.mark
      const blend=trial.blend??(seasonChoice==='현재'&&props.keepsakes!==false?seasonBlend(props.seasonMode,now):null)
      const H=paintSky(el,w,height,{clock,weather,season,mark,blend,variant,dark,base:palette.background,landing:true})
      if(!H)return view.stop()
      const ctx=el.getContext('2d'),args={kind,w,H,day:clock.day,season,storm:demo?.wet??wet}
      function art(cut){
        ctx.save()
        try{
          if(cut)return paintSequence(ctx,{...args,step:cut.step,event:cut.event??null,extra:cut.extra},cut.ms)
          if(keepsakeTitle(kind,frame))paintKeepsakeVisit(ctx,{...args,event:frame},.45)
          else if(weatherSceneInfo(kind,frame))paintWeatherStory(ctx,{...args,event:frame},.45)
          else if(Object.hasOwn(SORA_OCCASIONS,frame))paintSpecial(ctx,{...args,event:frame},.52)
          else storyArt(ctx,{...args,step:Number(frame)},.44)
        }finally{ctx.restore()}
      }
      if(!demo&&frame)art()
      if(['rain','snow','mixed'].includes(weather?.kind))precipitation(ctx,w,H)
      if(!demo)return
      // Copy the print (including static precipitation) once, at backing resolution.
      // Only the miniature moves. The detached bitmap lives exactly as long as this run.
      const print=document.createElement('canvas')
      print.width=el.width;print.height=el.height
      const base=print.getContext('2d')
      if(!base)return view.stop()
      base.drawImage(el,0,0)
      view.animate=(ms,cut)=>{
        ctx.drawImage(print,0,0,w,height);art(cut)
        // Uncontrolled range: update alongside the canvas, not via a React tick.
        const position=Math.floor(ms/50)*50,part=cut.extra>0&&cut.ms>=10000?'여운':'본편'
        const text=(demo.cuts?(cut.step+1)+'막 · ':'')+part+' · '+(position/1000).toFixed(2)+'초 / '+(demo.duration/1000).toFixed(2)+'초'
        if(range.current){range.current.value=String(position);range.current.setAttribute('aria-valuetext',text)}
        if(stamp.current)stamp.current.textContent=text
      }
      view.draw(view.position)
    }
    function precipitation(c,w,H){
      // Static, repeatable marks on the same bitmap, not the window particle engine.
      const density=weather.intensity??.7
      c.save();c.lineCap='round'
      c.fillStyle='#fcfdff';c.strokeStyle='#e1f4ff'
      const count=Math.min(150,Math.ceil(w*H*(.0006+.001*density)))
      for(let i=0;i<count;i++){
        const x=w*((.27+i*.75487767)%1),y=H*((.63+i*.56984029)%1),s=(i*37%23)/23
        c.beginPath()
        if(weather.kind==='snow'||(weather.kind==='mixed'&&i%2)){
          c.globalAlpha=.55+.45*s;c.arc(x,y,.7+s*1.45,0,Math.PI*2);c.fill()
        }else{
          const length=5+s*9,dx=length*((weather.wind??-16)/65)
          c.globalAlpha=.4+.36*s;c.lineWidth=.65+s*.7
          c.moveTo(x,y);c.lineTo(x+dx,y+length);c.stroke()
        }
      }
      c.restore()
    }
    view.paint=paint;paint()
  },[variant,dark,now,wx,time,sky,seasonChoice,props.seasonMode,props.keepsakes,memory,frame,demo])

  const group={display:'flex',alignItems:'center',flexWrap:'wrap',gap:6,minWidth:0}
  const border='1px solid color-mix(in srgb,'+accent+' 30%,'+panel+')'
  const tint='color-mix(in srgb,'+accent+' 10%,'+panel+')'
  const control={...group,fontFamily:'inherit',fontSize:12,lineHeight:1.5,fontWeight:650,border,borderRadius:8,padding:expanded?'5px 6px':'5px 9px',minHeight:30,
    background:panel,color:ink,cursor:'pointer',boxSizing:'border-box',whiteSpace:'normal'}
  const selectStyle={fontFamily:'inherit',fontWeight:650,fontSize:12,minWidth:0,maxWidth:'100%',padding:'4px 6px',border,borderRadius:7,background:panel,color:ink,cursor:'pointer'}
  const chapter=i=>(i+1)+'막 · '+storyTitle(kind,i)
  const title=id=>keepsakeTitle(kind,id)??weatherSceneInfo(kind,id)?.[0]??SORA_OCCASIONS[id]??chapter(Number(id))
  const choice=frame||(book.reunion&&props.keepsakes!==false?'return':String(book.next))
  const wet=['rain','snow','mixed'].includes((sky==='현재'?props.wx:weather)?.kind)
  const extra=props.mementos===false?0:codaTime(kind,Number(choice),wet)
  const durationText=(extra?'이야기와 여운 · 약 '+Math.round(10+extra/1000)+'초':'10초 시연')+' · 기록하지 않음'
  const currentTitle=demo?.cuts?chapter(act):frame?title(frame):''
  const playbackStatus=(holding?'일시정지 · ':'시연 중 · ')+currentTitle
  function launcher(all){
    const active=!!demo&&!!demo.cuts===all
    const label=active?'장면 정지':all?'3막 연속 재생':'장면 재생'
    const hint=still?'움직임 정지 또는 동작 줄이기 중에는 한 컷만 볼 수 있어요.':active?'한 컷으로 돌아가기':
      all?'1막부터 3막까지 한 번 재생 · 기록하지 않음':durationText
    function replay(){
      const view=controls.current
      if(still||!view||(demo&&!view.owns(demo)))return
      if(active)return view.stop()
      const snapshot={now:props.now,wx:props.wx}
      if(all)return view.play({...soraProgram(kind,wet,props.mementos!==false),wet,snapshot})
      const special=Object.hasOwn(SORA_OCCASIONS,choice)||!!keepsakeTitle(kind,choice)||!!weatherSceneInfo(kind,choice)
      view.play({frame:choice,wet,snapshot,duration:10000+extra,extra,
        at:ms=>({ms,start:0,step:special?0:Number(choice),event:special?choice:null,extra})})
    }
    return h('button',{type:'button',ref:all?allButton:playButton,disabled:still,onClick:replay,
      'aria-label':label,title:hint,style:{...control,background:active||!all?tint:panel,
        cursor:still?'not-allowed':'pointer',opacity:still?.6:1}},label)
  }
  function transport(){
    const hint='방향키로 0.05초씩 이동합니다. 위치를 바꾸면 일시정지합니다.'
    const tail=demo.cuts?demo.cuts[act].extra:demo.extra
    return h('div',{ref:timeline,role:'group','aria-label':'장면 재생 조절',
      style:expanded?{...group,justifyContent:'center',width:'100%'}:{...group,gap:8,padding:'7px 10px',border,borderRadius:10,background:tint}},
      demo.cuts&&h('div',{role:'group','aria-label':'막 이동',style:{...group,flexBasis:expanded?'auto':'100%'}},
        demo.cuts.map(({step,start})=>{
          const selected=act===step,label=(step+1)+'막으로'
          return h('button',{key:step,type:'button','aria-label':label,'aria-current':selected?'step':undefined,
            title:chapter(step),'aria-description':storyTitle(kind,step),onClick:()=>controls.current?.jump(demo,start),
            style:{...control,color:selected?accent:ink,border:selected?'1px solid '+accent:border,
              fontWeight:selected?750:550,textDecoration:selected?'underline':'none'}},label)
        }),!expanded&&h('strong',{role:'status'},playbackStatus)),
      h('label',{style:{flex:'1 1 210px',minWidth:0}},
        h('span',{style:{...group,justifyContent:expanded?'center':'space-between'}},!expanded&&h('strong',null,'장면 위치'),
          h('span',{ref:stamp,'aria-hidden':true,style:{fontVariantNumeric:'tabular-nums'}})),
        h('input',{ref:range,type:'range',min:0,max:demo.duration,step:50,defaultValue:0,
          'aria-label':'장면 위치','aria-description':hint,title:hint,
          onPointerDown:e=>{if(e.button===0)controls.current?.pause(demo)},
          onChange:e=>controls.current?.seek(demo,e.currentTarget.valueAsNumber),
          style:{display:'block',width:'100%',minWidth:0,margin:0,height:24,accentColor:accent,cursor:'pointer'}})),
      h('div',{style:{...group,justifyContent:expanded?'center':undefined}},
        h('button',{type:'button',style:{...control,width:'7.5em',justifyContent:'center'},
          onClick:()=>holding?controls.current?.resume(demo):controls.current?.pause(demo)},holding?'이어서 재생':'일시정지'),
        tail>0&&h('button',{type:'button',style:control,title:'현재 막의 여운이 시작되는 곳으로 이동',
          onClick:()=>controls.current?.skip(demo)},'여운으로'),
        h('label',{style:group},'재생 속도',
          h('select',{'aria-label':'재생 속도',value:String(rate),style:selectStyle,
            onChange:e=>controls.current?.changeRate(demo,Number(e.currentTarget.value))},
            speeds.map(speed=>h('option',{key:speed,value:String(speed)},speed+'배'))))),
      !expanded&&h('span',{style:{color:muted}},hint))
  }
  const next=book.reunion&&props.keepsakes!==false?'다음 방문 · '+keepsakeTitle(kind,'return'):'다음 막 · '+chapter(book.next)
  const counts='이 풍경 '+book.seen.filter(Boolean).length+'/3 · 공통 '+book.events.length+'/8'
  function choose(set,value){controls.current?.stop();set(value)}
  function pick(id){
    choose(setFrame,id)
    // On a small screen the picked entry may be a full page below the print.
    const target=still?frameSelect:playButton
    target.current?.focus({preventScroll:true})
    canvas.current?.scrollIntoView?.({block:'center',inline:'nearest'})
  }
  function pages(){
    const rare=['meteor','cranes','fireflies']
    function list(label,ids,seen){
      return h('div',{role:'group','aria-label':label,style:{display:'grid',alignContent:'start',gap:6,minWidth:0}},
        h('strong',{style:{paddingInline:4}},label),
        ids.map((id,i)=>{
          const done=seen(i,id),selected=frame===id
          return h('button',{key:id,type:'button','aria-pressed':selected,onClick:()=>pick(id),
            'aria-label':title(id),'aria-description':(done?'자동 상영 완주':'미기록')+' · 한 컷 보기',
            style:{...control,flexWrap:'nowrap',padding:'4px 6px',justifyContent:'space-between',textAlign:'left',
              fontWeight:selected?700:500,background:selected?tint:panel}},
            h('span',null,title(id)),h('span',{style:{flex:'none',color:done?ink:muted,fontWeight:done?700:500}},done?'✓ 완주':'미기록'))
        }))
    }
    const completed=(_,id)=>book.events.includes(id)
    return h('div',{'data-sora-journal':'',style:{display:'grid',gridTemplateColumns:'minmax(0,1fr)',gap:8,padding:'9px 10px',border,borderRadius:10,background:tint}},
      h('div',{style:{...group,justifyContent:'space-between'}},h('strong',null,next),h('span',null,'제목을 누르면 한 컷을 볼 수 있어요.')),
      h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,181px),1fr))',gap:12}},
        list(name+' 이야기',['0','1','2'],i=>book.seen[i]),
        list('기념일',Object.keys(SORA_OCCASIONS).filter(id=>!rare.includes(id)),completed),
        list('희귀 장면',rare,completed)),
      h('span',null,'자동으로 끝까지 재생된 장면만 기록 · 시연은 기록하지 않음'))
  }
  function row(label,values,current,choose){
    function button(value){
      const play=value==='하루 재생',selected=play?playing:value===current,disabled=play&&still
      const title=play?(disabled?'움직임 정지 또는 동작 줄이기 중에는 시간대를 직접 선택하세요.':playing?'중지하고 현재 시각으로 돌아가기':'60초 동안 하루를 재생한 뒤 현재 시각으로 돌아갑니다.'):undefined
      return h('button',{key:value,type:'button',disabled,title,'aria-pressed':selected,
        'aria-label':play&&playing?'하루 재생 중지':value,onClick:()=>{if(!disabled)choose(value)},
        style:{fontFamily:'inherit',fontSize:12,lineHeight:1.25,fontWeight:selected?700:550,whiteSpace:'nowrap',
          minHeight:27,padding:'4px 2px',borderRadius:8,border:'1px solid color-mix(in srgb,'+accent+' 25%,'+panel+')',
          color:selected?accent:ink,background:selected?'color-mix(in srgb,'+accent+' 13%,'+panel+')':panel,
          cursor:disabled?'not-allowed':'pointer',opacity:disabled?.55:1}},play&&playing?'중지':value)
    }
    // Wrap in groups of three instead of leaving a single chip on a new line.
    return h('div',{role:'group','aria-label':label,style:{display:'flex',alignItems:'baseline',gap:9}},
      h('strong',{style:{flex:'none'}},label),h('div',{style:{...group,flex:1}},[0,3].map(i=>
        h('div',{key:i,style:{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:6,flex:'1 1 182px'}},values.slice(i,i+3).map(button)))))
  }
  const zoomLabel=expanded?'작게 보기':'크게 보기',dayLabel=playing?'하루 재생 중지':'하루 재생'
  const description=sky==='현재'?(setting?'날씨 이야기 시연':wx?.text||'시각 기준'):sky
  return h('section',{'data-sora-preview':kind,'aria-label':'풍경 미리보기',style:{display:'grid',gridTemplateColumns:'minmax(0,1fr)',
    ...(expanded?{position:'relative',height:'100%',boxSizing:'border-box',gridTemplateRows:'minmax(0,1fr) auto',padding:quiet?0:6}:
      {gap:7,padding:'12px 16px 0'}),color:ink,fontSize:12,lineHeight:1.5,wordBreak:'keep-all',overflowWrap:'anywhere',whiteSpace:'normal'}},
    h('style',null,'[data-sora-preview] :is(button,select,input){scroll-margin-top:100px} [data-sora-preview] [data-sora-deck] :is(button,select,input){scroll-margin:5px} [data-sora-preview] select:focus-visible,[data-sora-preview] :is(input,button):focus-visible{outline:2px solid var(--sora-tone,currentColor);outline-offset:2px}'),
    !expanded&&h('div',{style:{...group,justifyContent:'space-between'}},h('label',{style:{...group,fontWeight:650,fontSize:13}},'미리보기',
        h('select',{'aria-label':'미리 볼 풍경',value:variant,onChange:e=>choose(setTrial,Number(e.currentTarget.value)),style:selectStyle},
          SCENES.map(([id,title],i)=>h('option',{key:id,value:i},title)))),
      h('label',{style:{...group,fontWeight:650}},'장면 한 컷',
        h('select',{ref:frameSelect,'aria-label':'장면 한 컷',value:frame,onChange:e=>choose(setFrame,e.currentTarget.value),style:selectStyle},
          h('option',{value:''},'풍경만'),[0,1,2].map(i=>h('option',{key:i,value:String(i)},chapter(i))),
          Object.entries(SORA_OCCASIONS).map(([k,v])=>h('option',{key:k,value:k},v)),
          h('optgroup',{label:'풍경의 기억'},keepsakeChoices(kind).map(id=>h('option',{key:id,value:id},title(id)))),
          h('optgroup',{label:'날씨 이야기'},weatherChoices(kind).map(id=>h('option',{key:id,value:id},title(id))))))),
    !expanded&&h('span',{style:{color:muted}},'임시 보기 · 아래 카드를 누르면 풍경만 적용됩니다.'),
    !expanded&&h('div',{role:'group','aria-label':'풍경의 기억',style:{...group,background:tint,borderRadius:10,padding:'5px 8px'}},
      h('label',{style:{...group,fontWeight:650}},'풍경의 기억',
        h('select',{'aria-label':'흔적 시연',style:selectStyle,value:memory,onChange:e=>choose(setMemory,e.currentTarget.value)},
          h('option',{value:''},'흔적 없음'),Object.entries(SORA_MARKS).map(([k,v])=>h('option',{key:k,value:k},v)))),
      keepsakeChoices(kind).map(id=>h('button',{key:id,type:'button','aria-label':title(id),onClick:()=>pick(id),
        'aria-pressed':frame===id&&!demo?.cuts,style:{...control,background:frame===id&&!demo?.cuts?tint:panel}},title(id)))),
    !expanded&&h('div',{role:'group','aria-label':'날씨 이야기',style:{...group,background:tint,borderRadius:10,padding:'5px 8px'}},
      h('strong',{style:{color:ink}},'날씨 이야기'),weatherChoices(kind).map(id=>{
        const [caption,when]=weatherSceneInfo(kind,id)
        return h('button',{key:id,type:'button','aria-label':caption,'aria-description':when+' · 장면 한 컷',
          'aria-pressed':frame===id&&!demo?.cuts,title:when,onClick:()=>pick(id),
          style:{...control,background:frame===id&&!demo?.cuts?tint:panel}},caption)
      }),!demo?.cuts&&weatherSceneInfo(kind,frame)&&h('span',{style:{color:muted}},weatherSceneInfo(kind,frame)[1]+' · 연출 시연')),
    h('div',{style:{position:'relative',pointerEvents:'none',minWidth:0,minHeight:0}},
      h('canvas',{ref:canvas,role:'img','aria-label':name+' · '+clock.phase+' · '+description+(currentTitle?' · '+currentTitle:''),
        style:{display:'block',width:'100%',borderRadius:11,pointerEvents:'none',
          ...(expanded?{position:'absolute',inset:0,height:'100%'}:{height:'auto',aspectRatio:'4',minHeight:125,maxHeight:155})}}),
      playing&&!expanded&&h('span',{'aria-hidden':true,style:{position:'absolute',left:7,bottom:7,padding:'1px 6px',borderRadius:6,background:panel,color:ink,fontVariantNumeric:'tabular-nums'}},date.toTimeString().slice(0,5))),
    // Keep the uncontrolled range and timestamp mounted under the hidden deck.
    // The existing ResizeObserver repaints the same canvas at its new dimensions.
    h('div',{ref:deck,'data-sora-deck':expanded?'':undefined,style:expanded?
      {display:quiet?'none':'grid',gridTemplateColumns:'minmax(0,1fr)',gap:6,padding:'6px 4px 4px',maxHeight:'46dvh',
        boxSizing:'border-box',overflow:'auto',overscrollBehavior:'contain'}:{display:'contents'}},
      h('div',{style:{...group,justifyContent:expanded?'center':'space-between'}},
        h('div',{style:group},
          h('button',{ref:zoom,type:'button','aria-label':zoomLabel,style:control,onClick:toggleSize},zoomLabel),
          expanded&&h('button',{ref:hideControls,type:'button','aria-label':'조작부 숨기기',style:control,
            onClick:()=>setViewMode('quiet')},'조작부 숨기기')),
        h('div',{style:{...group,justifyContent:expanded?'center':undefined}},
          launcher(false),launcher(true),
          expanded&&h('button',{type:'button','aria-label':dayLabel,disabled:still,onClick:()=>{if(!still)controls.current?.play()},
            style:{...control,background:playing?tint:panel,cursor:still?'not-allowed':'pointer',opacity:still?.6:1}},dayLabel),
          !expanded&&!demo?.cuts&&h('span',{role:'status',style:{color:muted}},still?'한 컷만 보기':demo?playbackStatus:frame?durationText:next)),
        !expanded&&h('button',{type:'button','aria-label':'풍경 수첩','aria-description':counts,'aria-expanded':open,onClick:()=>setOpen(!open),
          style:{...control,background:open?tint:panel}},
          h('span',{style:group},h('svg',{'aria-hidden':true,width:11,height:15,viewBox:'0 0 11 15',fill:accent},
            h('path',{d:'M1 0H10V14L5.5 10.5 1 14Z'})),'풍경 수첩'),
          h('span',{style:{color:ink,fontWeight:500,fontVariantNumeric:'tabular-nums'}},counts),h('span',{'aria-hidden':true},open?'▴':'▾'))),
      demo&&!still&&transport()),
    quiet&&h('button',{ref:showControls,type:'button','aria-label':'조작부 보이기',onClick:()=>setViewMode('large'),
      style:{...control,position:'absolute',right:10,bottom:10,padding:'4px 8px'}},'조작부 보이기'),
    !expanded&&open&&pages(),
    !expanded&&row('시간',['현재','새벽','낮','노을','밤','하루 재생'],time,value=>value==='하루 재생'?controls.current?.play():choose(setTime,value)),
    !expanded&&row('날씨',['현재','맑음','흐림','비','눈','황사'],sky,value=>choose(setSky,value)),
    !expanded&&row('계절',['현재','봄','여름','가을','겨울','끄기'],seasonChoice,value=>choose(setSeasonChoice,value)))
}

// One focused tile, one observation lifetime. Never cache RPC bodies in the
// shared query client: subagent.list also returns goals and historical results.
function soraHelpers(ctx,sdk,refresh){
  const host=sdk.host,state=host?.state,undo=[]
  const atoms=['focusedSessionId','focusedSessionOwner','gateway','gatewayProfile','connectionId']
  if(state?.activeSessionId)atoms.push('activeSessionId')
  const off=()=>({attach(){return ()=>{}},busy(){},count(){return 0},dispose(){}})
  if(typeof ctx.onEvent!=='function'||typeof sdk.gatewayActivationEpoch!=='function'||atoms.some(k=>typeof state?.[k]?.get!=='function'||typeof state[k].listen!=='function'))return off()
  const id=v=>typeof v==='string'&&v.length>0&&v.length<=256&&v.trim()===v
  const key=p=>JSON.stringify([p.delegation_id,p.subagent_id])
  let binding=null,live=null,dead=false

  function scope(){
    try{
      if(dead||!binding||document.hidden||state.gateway.get()!=='open'||state.connectionId.get()!=='local')return null
      const session=state.focusedSessionId.get(),owner=state.focusedSessionOwner.get(),epoch=sdk.gatewayActivationEpoch()
      if(session!==binding.session||owner?.connectionId!=='local'||!id(owner.profile)||owner.profile!==state.gatewayProfile.get()||!Number.isSafeInteger(epoch)||epoch<0)return null
      if(state.activeSessionId&&state.activeSessionId.get()!==session)return null
      const profile=owner.profile,g=host.getGateway?.(),socket=g?.socketIdentity
      if(host.getGateway&&(!g||g.connectionState!=='open'))return null
      const local=g?.isDesktopLocal?.()
      if(local===false)return null
      // Desktop's event bus also carries other clients. Never ask a router to
      // find an owner. On this client an unqualified list uses the session's
      // unique attached profile; reject aliases and ambiguous/in-flight routes.
      let readable=false
      if(g&&state.activeSessionId&&g.role==='primary'&&g.sessionWire==='canonical'&&socket&&typeof socket==='object'&&
         local===true&&typeof g.request==='function'&&g.isAttached?.(session,profile)===true){
        const profiles=g.frameProfiles?.(session)
        if(profiles&&(profiles.size!==1||!profiles.has(profile)))return null
        // frameProfiles includes pending attachments. Require the established
        // owner as well (the client omits 'default' for an unqualified RPC).
        if(profiles&&typeof g.resolveHelloReplayProfile==='function'&&typeof g.resolveSessionProfile==='function'){
          if(g.resolveHelloReplayProfile(session)!==(profile==='default'?undefined:profile)||g.resolveSessionProfile(session,profile)!==profile)return null
          readable=true
        }
      }
      return {session,profile,epoch,g,socket,readable}
    }catch{return null}
  }
  function same(a,b){
    return a&&b&&a.session===b.session&&a.profile===b.profile&&a.epoch===b.epoch&&a.g===b.g&&a.socket===b.socket&&a.readable===b.readable
  }
  function cancel(s){
    if(s.timer!=null)window.clearTimeout(s.timer)
    s.timer=null;s.urgent=false
  }
  function reset(){
    const s=live;live=null
    if(!s)return
    cancel(s);s.pending?.controller?.abort()
    const changed=s.running.size>0
    s.running.clear();s.ended.clear();s.pending=null;s.unverified=null
    if(changed&&!dead)refresh()
  }
  function sync(){
    const next=scope()
    if(same(live,next))return live
    reset()
    if(next){
      live={...next,running:new Map(),ended:new Map(),proof:null,last:0,pending:null,failures:0,next:-Infinity,timer:null}
      schedule(live,0)
    }
    return live
  }
  // One coalesced read per burst. Parent busy is a reason to check, not a
  // child's lifetime. A quiet, empty conversation has no recurring timer.
  function schedule(s,delay){
    if(!s.readable||s!==live)return
    if(s.pending){s.pending.again=true;return}
    const now=performance.now(),due=Math.max(now+delay,s.next)
    if(s.timer!=null&&s.due<=due)return
    cancel(s);s.due=due;s.urgent=delay===0
    s.timer=window.setTimeout(()=>{
      s.timer=null;s.urgent=false
      if(s===live&&sync()===s)read(s)
    },Math.ceil(due-now))
  }
  function follow(s){
    if(s.running.size||s.queued)schedule(s,10000)
    else if(binding.busy)schedule(s,20000)
    else if(!s.pending&&!s.failures&&!s.urgent)cancel(s)
  }
  function project(result){
    const rows=result?.subagents
    if(!Array.isArray(rows))return null
    const running=new Set();let queued=false
    for(const row of rows){
      if(row?.status==='queued'){queued=true;continue}
      if(row?.status!=='running'){
        if(!['completed','failed','interrupted','cancelled','canceled','stopped','timed_out'].includes(row?.status))return null
        continue
      }
      // The native registry allows a null batch ID when no live log exists.
      if(!id(row.subagent_id)||!(row.delegation_id===null||id(row.delegation_id)))return null
      running.add(key(row))
    }
    return {running,queued}
  }
  function finish(s,k,awaitCleanup){
    s.running.delete(k)
    // Completion precedes native registry cleanup. Keep a bounded duplicate
    // fence for this observation, not the completed jobs or their outcomes.
    s.ended.set(k,awaitCleanup)
    if(s.ended.size>256){
      s.ended.delete(s.ended.keys().next().value)
      if(s.proof)s.proof.floor=s.last
    }
  }
  async function read(s){
    const request={controller:typeof AbortController==='function'?new AbortController():null,touched:new Set(),again:false}
    s.pending=request;s.next=performance.now()+3000
    let snapshot=null
    try{
      const result=await s.g.request('subagent.list',{session_id:s.session},6000,request.controller?.signal)
      if(s!==live||sync()!==s)return
      snapshot=project(result)
    }catch(error){
      if(s===live&&['stale_generation','not_found','unauthorized','forbidden'].includes(error?.data?.reason)){
        reset();return
      }
    }
    if(s!==live||sync()!==s)return
    s.pending=null
    const before=s.running.size
    if(snapshot){
      s.seeded=true;s.failures=0;s.unverified=null;s.queued=snapshot.queued
      // The list has no sequence number. Merge unrelated rows, but give all
      // lifecycle frames received during this request precedence for their ID.
      // Once absence is witnessed, only a fresh roster may reinstate an ID.
      for(const [k,pending] of s.ended)if(pending&&!request.touched.has(k)&&!snapshot.running.has(k))s.ended.set(k,false)
      for(const k of s.running.keys())if(!request.touched.has(k)&&!snapshot.running.has(k))finish(s,k,false)
      for(const k of snapshot.running){
        if(request.touched.has(k)||s.ended.get(k)||s.running.has(k))continue
        s.ended.delete(k);s.running.set(k,0)
      }
      if(request.again)schedule(s,0)
      else follow(s)
    }else{
      // One failed read is not an empty roster. Repeated failure means the
      // previous projection is unknown; do not retire starts racing the read.
      const uncertain=new Set()
      for(const k of s.running.keys()){
        if(request.touched.has(k))continue
        if(s.unverified?.has(k))s.running.delete(k)
        else uncertain.add(k)
      }
      s.unverified=uncertain
      if(++s.failures>=2){
        s.queued=false
        if(s.running.size||request.again||binding.busy)schedule(s,30000)
      }else schedule(s,5000)
    }
    if(before!==s.running.size)refresh()
  }
  function event(e){
    if(dead||!binding||e?.session_id!==binding.session)return
    let s=sync()
    if(!s||e.replayed!==undefined&&e.replayed!==false)return
    // Synthetic replay gaps may lack both routing fields and a sequence.
    if(e.type==='session.replay_gap'){
      if((e.connectionId===undefined||e.connectionId==='local')&&(e.profile===undefined||e.profile===s.profile)){reset();sync()}
      return
    }
    if(e.connectionId!=='local'||e.profile!==s.profile)return
    if(!id(e.replay_epoch)||!Number.isSafeInteger(e.seq)||e.seq<1){reset();sync();return}
    if(s.proof&&s.proof.epoch!==e.replay_epoch){
      reset();s=sync()
      if(!s||e.type!=='session.info')return
    }
    const p=e.payload
    if(e.type==='session.info'){
      if(e.seq<=s.last)return
      // Pending-queue updates can omit profile_name. They do not establish
      // stream ownership, nor contradict a previously attested stream.
      if(p?.desktop_protocol!=='hermes-gateway-v1'||p.profile_name!==undefined&&p.profile_name!==s.profile){reset();sync();return}
      if(p.profile_name===s.profile){s.proof={epoch:e.replay_epoch,floor:e.seq};s.last=e.seq}
      return
    }
    // On remount a fresh session.info may never arrive. A seeded primary
    // can attest the exact (runtime ID, replay epoch) from its attachment.
    if(!s.proof&&s.seeded){
      try{if(s.g.resolveHelloReplayProfile(s.session,e.replay_epoch)===s.profile)s.proof={epoch:e.replay_epoch,floor:0}}catch{}
    }
    const identified=id(p?.delegation_id)&&id(p.subagent_id)
    if(!s.proof||!identified){
      if(s.readable){
        if(identified)s.pending?.touched.add(key(p))
        schedule(s,0)
      }
      else if(e.type==='subagent.complete')reset()
      return
    }
    const k=key(p),before=s.running.size
    if(e.seq<=s.proof.floor||e.seq<=(s.running.get(k)??0))return
    // Never synthesize a new worker from a stale start. A late completion
    // can still close its own earlier start despite another child's traffic.
    if(e.type==='subagent.start'&&e.seq<=s.last){
      if(e.seq<s.last&&!s.running.has(k)&&!s.ended.has(k))schedule(s,0)
      return
    }
    if(s.ended.has(k)){
      if(e.type==='subagent.start'&&e.seq>s.last)schedule(s,0)
      return
    }
    s.last=Math.max(s.last,e.seq)
    s.pending?.touched.add(k);s.unverified?.delete(k)
    if(e.type==='subagent.start'){
      s.running.set(k,e.seq)
    }else if(e.type==='subagent.complete'){
      finish(s,k,true)
    }
    if(!s.pending)follow(s)
    if(before!==s.running.size)refresh()
  }
  function dispose(){
    dead=true;binding=null;reset()
    for(const remove of undo.splice(0))if(typeof remove==='function')remove()
  }
  try{
    for(const k of atoms)undo.push(state[k].listen(sync))
    for(const type of ['session.info','session.replay_gap','subagent.start','subagent.complete'])undo.push(ctx.onEvent(type,event))
    undo.push(ctx.addEventListener(document,'visibilitychange',()=>{reset();sync()}))
  }catch{dispose();return off()}
  function attach(tile,session,busy=false){
    if(dead||!id(session))return ()=>{}
    const current={tile,session,busy:busy===true}
    binding=current;reset();sync()
    return ()=>{if(binding===current){binding=null;reset()}}
  }
  function busy(tile,session,value){
    if(!binding||binding.tile!==tile||binding.session!==session||typeof value!=='boolean'||binding.busy===value)return
    binding.busy=value
    const s=sync();if(s)schedule(s,0)
  }
  function count(tile,session){
    return binding&&binding.tile===tile&&binding.session===session&&same(live,scope())?live.running.size:0
  }
  return {attach,busy,count,dispose}
}


const h=React.createElement
const member=(name)=>PACK.findIndex(t=>name===t.name||new RegExp('^'+t.name+'-accent-[a-f0-9]{6}$','i').test(name))
function identify(view){
  const name=view.theme?.name?.replace(/-(dark|light)$/,'')
  const i=member(name)
  return i>=0&&view.theme.customCSS===PACK[i].customCSS?i:-1
}
// Inspect only structural empty-state markers. Never read messages or drafts.
function watchBlank(t,surface){
  let rail=null
  const rows=new MutationObserver(check),resize=new ResizeObserver(check),owner=new MutationObserver(check)
  function check(){
    if(!t.sky)return
    const list=t.bounds.querySelector('[data-slot="aui_thread-content"]')
    if(rail!==list){rows.disconnect();if(rail)resize.unobserve(rail);rail=list;if(rail){rows.observe(rail,{childList:true});resize.observe(rail)}}
    const claimed=surface.hasAttribute('data-chat-empty-owned')
    const empty=!!rail&&!claimed&&
      !rail.querySelector('[data-slot="aui_message-group"],[data-slot="aui_turn-pair"],[data-role="user"],[data-slot="aui_assistant-message-root"]')&&
      (!!rail.querySelector('[data-chat-empty-host]')||t.draft===true)
    if(empty!==t.blank||(t.art&&claimed!==t.art.claimed)){t.blank=empty;t.paint?.()}
  }
  resize.observe(t.bounds);owner.observe(surface,{attributes:true,attributeFilter:['data-chat-empty-owned','data-chat-landing']})
  t.inspect=check;check()
  return ()=>{rows.disconnect();resize.disconnect();owner.disconnect();t.inspect=null;rail=null}
}
function createWindowScene(){
  let layer=null,anim=null,serial=0,dead=false,blocked=false,checked=-Infinity,weatherKind='none'
  const tiles=new Map()
  function geometry(){
    const ledges=[],reading=[],dustTiles=[],now=performance.now()
    if(now-checked>160){checked=now;blocked=!!document.querySelector('[aria-modal="true"],[role="menu"][data-state="open"],[role="dialog"][data-state="open"],[data-radix-popper-content-wrapper]:not(:has([role="tooltip"],[data-slot="tooltip-content"],[data-radix-tooltip-content]))')}
    for(const [id,t] of tiles){
      const b=t.box, r=t.el.getBoundingClientRect()
      if(!r.width||!r.height||!b||!t.el.isConnected)continue
      const k=r.width/t.width,j=r.height/t.height
      const x=r.left+k*b.left,y=r.top+j*b.top,width=b.width*k
      if(Number.isFinite(x+y+width)&&width>60&&y>0&&y<=window.innerHeight&&x+width>0&&x<window.innerWidth){
        const edge={id,x:x+8,y:y-1,width:width-16}
        ledges.push(edge);reading.push(t.reader.measure(t,r,edge,weatherKind));dustTiles.push(r)
      }else t.reader.hide()
    }
    return {width:window.innerWidth,height:window.innerHeight,ledges,reading,dustTiles,blocked:blocked||!ledges.length}
  }
  function release(){anim?.dispose();anim=null;layer?.remove();layer=null}
  function stage(){
    if(dead||!tiles.size)return release()
    const t=[...tiles.values()].find(t=>t.focused)||tiles.values().next().value
    if(!t.fx||(!t.fx.dust&&t.fx.kind==='none'))return release()
    if(!layer){
      layer=document.createElement('canvas');layer.dataset.soraWeather='';layer.setAttribute('aria-hidden','true')
      Object.assign(layer.style,{position:'fixed',inset:'0',width:'100vw',height:'100vh',pointerEvents:'none',zIndex:'32',userSelect:'none'})
      document.body.appendChild(layer)
      try{anim=motion(layer,geometry,()=>{for(const t of tiles.values())t.reader.hide()})}catch{return release()}
    }
    // Keep the window bank inside the status bar's bottom padding, including
    // its one-pixel base. Composer banks and standalone previews stay full size.
    weatherKind=t.fx.kind
    anim.update({...t.fx,floorLimit:5})
  }
  return {mount(t){const id='ledge-'+(++serial);tiles.set(id,t);return ()=>{tiles.delete(id);stage()}},stage,dispose(){dead=true;tiles.clear();release()}}
}
const VEIL_KEY='chat-veil-v1', DEFAULT_VEIL=0
const validVeil=n=>Number.isInteger(n)&&n>=0&&n<=100
function activate(ctx){
  const power=soraPower()
  const stories=soraStories(ctx.storage,power),traces=soraAfterglow()
  const fronts=soraFronts(),album=soraAlbum(ctx.storage)
  function resetFronts(){fronts.reset();stories.clearWeather?.()}
  function allowFronts(s){return s.layout.weatherStories&&s.layout.stories&&s.layout.animate&&!s.paused&&s.brush&&s.visible}
  const pool=createWindowScene(),prints=windowPrints(stories),listeners=new Set(),scope=crypto.randomUUID()
  let ver=0,disposed=false,life=new AbortController()
  let attempt=null
  function readLayout(){try{return splitOptions(ctx.storage?.get(SPLIT_KEY,null))}catch{return splitOptions(null)}}
  function setLayout(delta){
    if(disposed)return
    const layout=splitOptions({...get().layout,...delta})
    let layoutError=false
    try{ctx.storage.set(SPLIT_KEY,layout);layoutError=JSON.stringify(ctx.storage.get(SPLIT_KEY,null))!==JSON.stringify(layout)}catch{layoutError=true}
    if(!layout.traces)traces.reset()
    if(!layout.traces||!layout.keepsakes){if(album.permission())album.forget();else album.reset()}
    change({layout,layoutError,markError:album.warning})
  }
  function readVeil(){
    try{const n=ctx.storage.get(VEIL_KEY,null);if(validVeil(n))return n}catch{}
    return DEFAULT_VEIL
  }
  function setVeil(veil){
    if(disposed||!validVeil(veil))return
    let veilError=false
    try{ctx.storage.set(VEIL_KEY,veil);veilError=ctx.storage.get(VEIL_KEY,null)!==veil}catch{veilError=true}
    change({veil,veilError})
  }
  let snapshot={veil:readVeil(),veilError:false,layout:readLayout(),layoutError:false,point:readSource(ctx.storage),sample:null,local:null,paused:false,brush:true,hud:true,strength:1,epoch:0,now:Date.now(),visible:!document.hidden,saveError:false}
  const subscribe=notify=>{listeners.add(notify);return ()=>listeners.delete(notify)}
  const get=()=>snapshot
  function change(patch){
    if(disposed)return
    snapshot={...snapshot,...patch}
    if(!allowFronts(snapshot))resetFronts()
    listeners.forEach(f=>f())
  }
  function allowMarks(s){return s.layout.keepsakes&&s.layout.traces}
  function remember(enabled){
    const s=get();if(disposed)return
    if(enabled&&(!allowMarks(s)||!album.enable(s.point))){change({markError:true});return}
    if(!enabled)album.forget()
    change({markError:album.warning,now:Date.now()})
  }
  album.bind(snapshot.point)
  const helpers=soraHelpers(ctx,SDK,()=>change({}))
  function select(point,demo=null,local=null,save=true){
    if(disposed)return
    life.abort();life=new AbortController();attempt=null;traces.reset();resetFronts()
    let saveError=false
    album.reset()
    if(save&&album.permission()&&!album.forget())saveError=true
    if(save&&!saveError){
      const name=sourceName(point)
      try{ctx.storage.set(SOURCE_KEY,name);saveError=ctx.storage.get(SOURCE_KEY,null)!==name}catch{saveError=true}
    }
    album.bind(saveError?null:point)
    change({point,local,sample:demo,saveError,markError:album.warning,epoch:++ver,now:Date.now()})
  }
  function syncSource(){select(readSource(ctx.storage),null,null,false)}
  function routeChanged(){if(snapshot.point==='weatherapi')select('weatherapi',null,null,false)}
  for(const atom of [SDK.host?.state?.connectionId,SDK.host?.state?.gatewayProfile,SDK.host?.state?.gateway]){
    if(typeof atom?.listen==='function')ctx.onDispose(atom.listen(routeChanged))
  }
  const owners=SDK.host?.state?.focusedSessionOwner
  const exactPart=s=>typeof s==='string'&&s.length>0&&s===s.trim()
  function keyFor(o){
    // Use the SDK's connection-qualified owner, never the window's default profile.
    // Keep the existing local key format; remote settings are device-local too.
    return exactPart(o?.connectionId)&&exactPart(o.profile)?'scene-v1:'+JSON.stringify([o.connectionId,o.profile]):null
  }
  const sceneOwnerLabel=o=>(o.connectionId==='local'?'로컬 프로필 · ':'원격 프로필 · ')+o.profile
  let sceneOwnerKey=keyFor(owners?.get?.()),sceneOwnerRevision=0
  if(typeof owners?.listen==='function')ctx.onDispose(owners.listen(owner=>{
    const key=keyFor(owner)
    if(key!==sceneOwnerKey){sceneOwnerKey=key;sceneOwnerRevision++;change({})}
  }))
  function useLook(){
    const owner=owners&&SDK.useValue?SDK.useValue(owners):null,key=keyFor(owner)
    const raw=key?ctx.storage?.get(key,-1):-1
    return {owner,key,revision:sceneOwnerRevision,look:Number.isInteger(raw)&&SCENES[raw]?raw:-1}
  }
  function useStation(view){
    const s=React.useSyncExternalStore(subscribe,get),i=identify(view)
    const keyed=s.point==='weatherapi',ready=!keyed||defaultGateway()
    const live=!!s.point&&member(view.themeName)===i&&i>=0&&s.visible&&!disposed&&ready
    const gate=life.signal
    React.useLayoutEffect(()=>{
      if(!live&&s.point&&s.epoch===get().epoch){
        SDK.queryClient?.cancelQueries({queryKey:[THEME.name,scope,s.epoch],exact:true})
      }
    },[live,s.epoch])
    const q=SDK.useQuery({queryKey:[THEME.name,scope,s.epoch],enabled:live,queryFn:async({signal})=>{
      const stop=AbortSignal.any([gate,signal])
      if(!live||stop.aborted||disposed||document.hidden||get().epoch!==s.epoch)throw Error('inactive')
      if(attempt&&(attempt.data.manual||Date.now()<attempt.next))return attempt.data
      try{
        // Do not start a transport for an observer discarded on the same tick.
        await Promise.resolve()
        stop.throwIfAborted()
        if(disposed||get().epoch!==s.epoch||document.hidden)throw Error('inactive')
        let station
        const data=await (keyed?keyRequest(stop):weatherAt(s.point,stop,id=>{station=id}))
        stop.throwIfAborted()
        if(disposed||get().epoch!==s.epoch)throw Error('changed')
        if(keyed||!station||document.hidden||!get().layout.traces)traces.reset()
        else try{traces.observe({...data,station},Date.now())}catch{traces.reset()}
        if(keyed||!station||document.hidden||!allowMarks(get()))album.reset()
        else album.observe(data,station,Date.now(),s.point)
        if(keyed||!station||document.hidden||!allowFronts(get()))resetFronts()
        else try{
          const signals=fronts.observe(data,station,Date.now())
          stories.offerWeather(signals,data.time,data.wind)
        }catch{resetFronts()}
        attempt={next:Date.now()+900000,data}
        return data
      }catch{
        if(!disposed&&get().epoch===s.epoch){traces.reset();resetFronts();album.reset()}
        if(stop.aborted||disposed||get().epoch!==s.epoch||document.hidden)throw Error('inactive')
        const data={issue:'갱신 실패 · 15분 후 재시도'}
        attempt={next:Date.now()+900000,data};return data
      }
    },refetchInterval:live?()=>attempt?.data.manual?false:attempt?Math.max(1000,Math.min(900000,attempt.next-Date.now())):900000:false,refetchIntervalInBackground:false,refetchOnWindowFocus:true,staleTime:880000,gcTime:0,retry:false})
    const stale=q.data&&Date.now()-q.data.time*1000>=5400000
    let wx=s.local?offlineWeather(s.local,s.now):s.sample??(live&&!q.isError&&!q.data?.issue&&!stale?q.data:null)
    if(wx?.airTime&&Date.now()-wx.airTime*1000>=7200000)wx={...wx,pm10:null,pm25:null,dust:0}
    const status=!s.point?'':!ready?'로컬 default 연결 필요':!live?'연동 대기':q.data?.issue||((q.isError||stale)?'갱신 실패 · 자동 재시도':!wx?'날씨 확인 중…':'')
    return {s,i,wx,clock:sunPath(s.now,wx),status}
  }
  function Overlay(){
    const view=SDK.useTheme(), i=identify(view)
    const tile=SDK.useChatOverlay(0)
    if(i<0||!tile.composer||tile.width<120||tile.height<88||![tile.width,tile.height,tile.composer.top,tile.composer.left,tile.composer.width].every(Number.isFinite))return null
    return h(Tile,{key:tile.sessionId??'new',tile,view})
  }
  function Tile({tile,view}){
    const {s,wx,clock,status,i}=useStation(view),target=useLook(),{look}=target,variant=s.layout.mode==='wide'&&s.layout.pin>=0?s.layout.pin:look<0?i:look,tone=SCENES[variant][2],dark=(view.renderedMode??view.resolvedMode)==='dark'
    const node=React.useRef(null),rec=React.useRef({})
    const listen=tile.focused===true&&s.visible&&s.brush&&s.layout.helpers&&!s.paused&&member(view.themeName)===i
    React.useLayoutEffect(()=>{
      if(listen)return helpers.attach(rec.current,tile.sessionId,tile.busy===true)
    },[listen,tile.sessionId,target.revision])
    React.useLayoutEffect(()=>{
      if(listen)helpers.busy?.(rec.current,tile.sessionId,tile.busy===true)
    },[listen,tile.sessionId,target.revision,tile.busy])
    React.useLayoutEffect(()=>{
      const el=node.current, surface=el?.closest('[data-chat-surface]'),bounds=surface?.querySelector('[data-slot="composer-bounds"]')
      if(!el?.closest('[data-slot="chat-overlay"]')||!bounds||!surface.contains(el)||disposed)return
      const sky=document.createElement('canvas');sky.setAttribute('aria-hidden','true')
      Object.assign(sky.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'-1'})
      const t=rec.current;Object.assign(t,{el,sky,bounds});bounds.appendChild(sky)
      // Landmark canvases insert directly after the sky, below this tint and the text.
      // CSS compositing keeps the cached scenery intact while dragging the slider.
      t.veil=document.createElement('div');t.veil.dataset.soraVeil='';t.veil.setAttribute('aria-hidden','true')
      Object.assign(t.veil.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'-1',display:'none'})
      bounds.appendChild(t.veil);t.reader=readingLayer(surface,bounds)
      const unprint=prints.mount(t)
      const leave=pool.mount(t),observer=new ResizeObserver(()=>t.paint?.());observer.observe(bounds)
      const unwatch=watchBlank(t,surface)
      function clean(){unprint();unwatch();observer.disconnect();leave();t.reader.remove();t.veil.remove();sky.remove();t.paint=null;t.sky=null}
      cleanups.add(clean);return ()=>{if(cleanups.delete(clean))clean()}
    },[])
    React.useLayoutEffect(()=>{
      const t=rec.current;if(!t.sky||disposed)return
      Object.assign(t,{width:tile.width,height:tile.height,box:tile.composer,focused:tile.focused,landing:tile.landing,scrolledUp:tile.scrolledUp,fx:member(view.themeName)===i?{...effect(wx,dark,s.paused,s.strength),power}:null})
      const draft=tile.sessionId==null&&!tile.busy
      if(draft!==t.draft){t.draft=draft;t.inspect?.()}
      t.sky.dataset.soraSky=PACK[i].name;t.sky.dataset.soraView=variant<3?PACK[variant].name:SCENES[variant][0]
      t.paint=()=>{
        if(!t.sky)return
        const claimed=t.el.closest('[data-chat-surface]')?.hasAttribute('data-chat-empty-owned')
        const empty=!tile.busy&&!!(tile.landing||t.blank)&&!claimed
        const quietReading=s.layout.readingFocus&&!empty&&!claimed
        // The weather clock can be asleep with its previous composite still visible.
        if(quietReading&&!t.quietReading)t.reader.hide()
        t.quietReading=quietReading
        t.sky.dataset.soraState=empty?'empty':'reading'
        const base=look<0&&variant===i?view.theme.colors.background:PACK[tone][dark?'darkColors':'colors'].background
        t.veil.style.display=empty?'none':'block'
        t.veil.style.backgroundColor=base;t.veil.style.opacity=String(s.veil/100)
        // No cross-session aggregation. A pinned panorama pins only the scenery.
        const season=soraSeason(s.layout.season,s.now)
        const blend=s.layout.keepsakes?seasonBlend(s.layout.season,s.now):null
        const residue=allowMarks(s)&&wx&&!wx.demo&&!wx.offline&&!wx.keyed&&!status&&member(view.themeName)===i?album.read(Date.now()):null
        const mark=residue&&{...residue,leaves:season==='autumn'?residue.leaves:0}
        const busy=taskSignal(tile,s.layout.mode,claimed,s.paused||!s.brush||member(view.themeName)!==i)
        const trace=s.layout.traces&&wx&&!wx.demo&&!wx.offline&&!wx.keyed&&!status&&member(view.themeName)===i?traces.read(Date.now(),clock):null
        const count=listen&&!claimed?helpers.count(t,tile.sessionId):0
        t.art={empty,claimed,mode:s.layout.mode,options:{clock,weather:wx,dark,variant,base,busy,trace,helpers:count,season,blend,mark},
          key:[i,variant,dark,base,season,busy,count,trace?.kind,!!mark,s.layout.keepsakes,s.layout.traces,Math.floor(s.now/60000),s.epoch,wx?.time,wx?.kind,wx?.cloud,wx?.dust,clock.phase,window.devicePixelRatio].join('|'),
          env:{power,season,keepsakes:s.layout.keepsakes,weatherStories:s.layout.weatherStories,
            observed:wx&&!wx.demo&&!wx.offline&&!wx.keyed&&!status?wx.time:null,mementos:s.layout.mementos,festivals:s.layout.festivals,rare:s.layout.rare,revision:target.revision,stories:s.layout.stories,enabled:s.brush&&!s.paused&&member(view.themeName)===i,animate:s.layout.animate,interact:s.layout.interact,echo:s.layout.echo,
            kind:SCENES[variant][0],day:clock.day,strength:s.strength*(empty?1:.83)}}
        prints.stage()
      }
      t.paint();pool.stage()
    })
    const accent=PACK[tone][dark?'darkColors':'colors'].primary
    const eligible=tile.focused&&s.hud&&tile.width>=236&&tile.composer.top>100
    // Hiding the HUD must not shrink the scroll range and swallow the first wheel step.
    const right=tile.landing?11:Math.max(10,Math.min(tile.width-226,tile.width-tile.composer.left-tile.composer.width+6))
    const available=Math.floor(tile.width-right-10),compact=available<430,space=available-(compact?38:70)
    const wide=space>=715,tiny=space<330,micro=space<275,tight=space<220
    SDK.useChatOverlay(eligible&&!tile.landing?(wide?52:72):0)
    const show=eligible&&!tile.scrolledUp
    const lines=status?[status,'소라 · 설정에서 확인']:report(wx,clock)
    // A fixed public forecast page, never the request URL or a location payload.
    const site=wx&&!wx.demo&&!wx.offline&&s.point&&!status&&typeof ctx.os?.openExternal==='function'
      ?wx.keyed?{label:'WeatherAPI.com',url:'https://www.weatherapi.com/weather/'}
        :{label:'네이버 날씨',url:'https://weather.naver.com/'}
      :null
    async function openForecast(event){
      event.stopPropagation()
      if(!event.isTrusted||!site||disposed||document.hidden||get().epoch!==s.epoch||get().point!==s.point||!get().hud)return
      if(wx.keyed&&!defaultGateway())return
      try{if(await ctx.os.openExternal(site.url))return}catch{}
      if(!disposed)SDK.host.notify?.({kind:'error',message:site.label+' 페이지를 열 수 없습니다. 기본 브라우저를 확인하세요.'})
    }
    const description=site?site.label+' · 기본 브라우저에서 열기':''
    const caption=wx&&!wx.demo?(wx.offline?offlineCaption(wx,s.now):stamp(wx.time,wx.offset)+(wx.keyed?' · WeatherAPI.com':' · Open-Meteo / CAMS')):''
    const region=wx?.keyed?'개인 키':wx?.demo?'시연':wx?.label|| (Array.isArray(s.point)?s.point[0]:'')
    const place=region.replace(/^IP · /,'')
    const detail=[region,...lines,caption,description].filter(Boolean).join('  ·  ')
    const muted=PACK[tone][dark?'darkColors':'colors'].mutedForeground
    const ink=PACK[tone][dark?'darkColors':'colors'].foreground
    const panel=PACK[tone][dark?'darkColors':'colors'].card
    const clip={overflow:'hidden',textOverflow:'ellipsis',minWidth:0,whiteSpace:'nowrap'}
    const row={display:'flex',alignItems:'center',minWidth:0,whiteSpace:'nowrap',gap:tight?3:tiny?5:9}
    const label={color:muted,fontSize:tiny?10:11,fontWeight:550}
    const icon=site&&!tight&&h('span',{'data-sora-link':'','aria-hidden':true,style:{fontSize:14,lineHeight:'16px',fontWeight:650,color:accent}},'↗')
    const fmt=(v,unit='')=>v==null?'—':(wx.offline?Number(v.toFixed(1)):Math.round(v))+unit
    function air(name,key){
      const pm=pmReading(key,wx[key]),color=pm.grade<0?muted:pmInks[dark?'dark':'light'][pm.grade]
      const title=name+' · '+pm.name+(pm.grade<0?'':' · '+pm.text+' µg/m³')
      return h('span',{'data-sora-air':name,style:{...row,flex:'none',gap:tiny?3:5}},
        h('span',{style:label},name),h('strong',{title,'data-grade':pm.name,style:{fontSize:tiny?12:13,fontWeight:750,background:'color-mix(in srgb,'+color+' 10%,'+panel+')',color,borderRadius:5,padding:tiny?'0 3px':'0 6px'}},pm.text))
    }
    const reading=wx&&!status&&!(wx.offline&&(!wx.hasObservation||wx.expired))
    const city=place&&h('span',{'data-sora-region':'',dir:'auto',style:{...clip,color:accent,fontWeight:750,maxWidth:wide?124:154}},place)
    const main=reading?h('span',{'data-sora-summary':'',style:{...row,justifyContent:'space-between'}},
      city,region.startsWith('IP · ')&&!tiny&&h('span',{style:{...label,fontSize:10,marginLeft:-6}},'추정'),
      h('span',{style:{...row,gap:5,flex:'none'}},!tiny&&h('span',{style:label},clock.phase),wx.text,h('strong',{style:{fontSize:tiny?12:14,fontWeight:750}},fmt(wx.temp,'°C'))),
      h('span',{style:{...row,gap:tight?1:4,flex:'none'}},!tight&&h('span',{style:label},'습도'),h('b',{'aria-label':'습도 '+fmt(wx.humidity,'%')},fmt(wx.humidity,'%'))),
      !wide&&!micro&&h('span',{style:label},wx.demo?'':wx.offline?localClock(wx.time):stamp(wx.time,wx.offset)),!wide&&icon)
      :h('span',{style:{...row,...clip}},city,h('span',{style:clip},status|| (wx?.offline?lines[1]:'날씨 연결 꺼짐')))
    const airRow=reading&&h('span',{'data-sora-particles':'',style:{...row,flex:'none',justifyContent:'space-between',...(wide?{borderLeft:'1px solid color-mix(in srgb,'+muted+' 28%,transparent)',paddingLeft:11}:{})}},
      air(tiny?'PM10':'미세먼지','pm10'),air(tiny?'PM2.5':'초미세먼지','pm25'),
      h('span',{style:label},'µg/m³'),wide&&caption&&h('span',{style:{...label,marginLeft:4}},caption),wide&&icon)
    return h('div',{ref:node,'data-sora-tile':'',style:{position:'absolute',inset:0,pointerEvents:'none',userSelect:'none'}},
      h('style',null,readingCSS),
      show&&h('div',{'data-sora-weather-row':'',style:{position:'absolute',...(tile.landing?{top:10}:{bottom:Math.max(0,tile.height-tile.composer.top+16)}),right,display:'flex',alignItems:'stretch',gap:6,maxWidth:available}},
        h(site?'button':'div',{'data-sora-hud':'',title:detail,'aria-label':detail,...(site?{type:'button',onClick:openForecast}:{role:'group'}),
        style:{minWidth:0,'--sora-tone':accent,pointerEvents:site?'auto':'none',cursor:site?'pointer':'default',appearance:'none',boxSizing:'border-box',fontFamily:'inherit',
          background:panel,border:'1px solid color-mix(in srgb,'+accent+' 29%,'+panel+')',borderRadius:11,color:ink,
          display:'flex',flexDirection:wide?'row':'column',gap:wide?11:3,padding:tight?'4px 4px':tiny?'4px 7px':'5px 10px',lineHeight:'18px',textAlign:'left',fontSize:tiny?11:12,fontWeight:550,fontVariantNumeric:'tabular-nums',width:'max-content',maxWidth:space}},
          main,airRow),
        member(view.themeName)===i&&s.visible&&h(QuickScene,{target,variant,crew:listen?helpers.count(rec.current,tile.sessionId):0,wx,now:s.now,dark,paused:s.paused,veil:s.veil,veilError:s.veilError,layout:s.layout,compact,accent,ink,panel,muted})))
  }
  const cleanups=new Set()
  const buttonStyle={font:'inherit',fontSize:13,background:'var(--theme-card-seed,var(--card))',color:'var(--dt-foreground,var(--foreground))',border:'1px solid var(--dt-border,var(--border))',borderRadius:9,padding:'7px 11px',maxWidth:'100%',cursor:'pointer'}
  const act=(text,fn,selected=false,disabled=false)=>h('button',{type:'button',onClick:fn,disabled,style:{...buttonStyle,...(selected?{color:'var(--dt-primary-foreground,var(--primary-foreground))',background:'var(--dt-primary,var(--primary))'}:{}),opacity:disabled?.5:1}},text)
  const line=(...children)=>h('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap',margin:'10px 0'}},...children)
  function storeScene({key,look,revision},index,say){
      if(disposed||!key||keyFor(owners?.get?.())!==key||revision!==sceneOwnerRevision)return say('대상 프로필을 다시 확인하세요.')
      try{
        if(ctx.storage.get(key,-1)!==look)return say('설정이 바뀌었습니다. 페이지를 다시 열어 주세요.')
        ctx.storage.set(key,index)
        if(ctx.storage.get(key,null)!==index)throw Error('storage')
        change({});say('');return true
      }catch{say('저장되지 않았습니다. 앱의 저장 공간을 확인해 주세요.')}
  }
  // One trigger on the focused tile. The native top layer escapes clipped split panes.
  function QuickScene({target,variant,crew,wx,now,dark,paused,veil,veilError,layout,compact,accent,ink,panel,muted}){
    const [scope,toggle]=React.useState(null),[error,fail]=React.useState('')
    const [viewMode,setViewMode]=React.useState('normal'),expanded=viewMode!=='normal'
    const dialog=React.useRef(null),trigger=React.useRef(null)
    const {key,owner,look,revision}=target,pinned=layout.mode==='wide'&&layout.pin>=0
    const enabled=pinned||!!key
    const identity=JSON.stringify([key,revision,layout.mode,layout.pin,look])
    const open=scope===identity
    React.useLayoutEffect(()=>{if(scope!==null&&!open)toggle(null)},[scope,open])
    const end=()=>{dialog.current?.close();toggle(null);trigger.current?.focus({preventScroll:true})}
    function back(){
      if(expanded)setViewMode(viewMode==='quiet'?'large':'normal')
      else end()
    }
    function escape(e){
      if(e.key!=='Escape'||e.nativeEvent?.isComposing||e.defaultPrevented)return
      e.preventDefault();e.stopPropagation()
      if(!e.repeat)back()
    }
    React.useLayoutEffect(()=>{
      const el=dialog.current
      if(!open||!el||disposed)return
      const close=()=>el.close()
      cleanups.add(close);el.showModal()
      return ()=>{cleanups.delete(close);close()}
    },[open])
    function choose(index){
      if(disposed||!dialog.current?.open||!enabled||document.hidden)return
      const saved=readLayout()
      if(saved.mode!==layout.mode||saved.pin!==layout.pin||get().layout!==layout){
        fail('배경 설정이 바뀌었습니다. 닫고 다시 열어 주세요.');return
      }
      if(pinned){
        if(JSON.stringify(saved)!==JSON.stringify(layout))return fail('설정이 바뀌었습니다. 다시 열어 주세요.')
        setLayout({pin:index})
        if(get().layoutError)SDK.host.notify?.({kind:'error',message:'저장하지 못해 이 창에만 적용했습니다.'})
      }else if(!storeScene(target,index,fail))return
      end()
    }
    function adjust(value){
      if(!disposed&&dialog.current?.open&&!document.hidden&&enabled&&revision===sceneOwnerRevision)setVeil(value)
    }
    const name=SCENES[variant][1]
    const crewHint=crew>0?'현재 이 대화에서 작업 중인 서브에이전트: '+crew+'명':undefined
    const border='1px solid color-mix(in srgb,'+accent+' 29%,'+panel+')'
    const control={background:panel,border,borderRadius:10,pointerEvents:'auto',color:accent,cursor:'pointer',fontFamily:'inherit',fontSize:12,fontWeight:650,display:'inline-flex',gap:5,alignItems:'center',justifyContent:'center',lineHeight:1.25,whiteSpace:'nowrap',boxSizing:'border-box',padding:0}
    return h(React.Fragment,null,
      h('button',{ref:trigger,type:'button','data-sora-pick':'','aria-label':'배경 변경','aria-haspopup':'dialog','aria-expanded':open,title:'배경 변경 · '+name+(crew?' · 서브에이전트 '+crew+'명 활동 중':''),
        'aria-description':crewHint,
        style:{...control,position:'relative',overflow:'visible',width:compact?32:64,flex:'none',minHeight:30,alignSelf:'stretch','--sora-tone':accent},
        onClick:e=>{e.stopPropagation();if(!disposed){fail('');setViewMode('normal');toggle(identity)}}},
        h('svg',{'aria-hidden':true,width:17,height:17,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinejoin:'round',strokeLinecap:'round'},h('path',{d:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 16l5-5 4 4 3-3 6 6M16 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z'})),!compact&&'배경',
        crew>0&&h('span',{'aria-hidden':true,'data-sora-crew':'',title:crewHint,style:{position:'absolute',top:-7,right:-5,display:'inline-flex',alignItems:'center',gap:3,padding:'0 5px',borderRadius:10,border:'1px solid #69491f',background:'#ffe4a2',color:'#422713',fontFamily:'inherit',fontSize:11,lineHeight:'16px',fontWeight:750,fontVariantNumeric:'tabular-nums',pointerEvents:'auto',cursor:'pointer'}},
          h('svg',{width:9,height:10,style:{pointerEvents:'none'},viewBox:'0 0 10 12',fill:'currentColor'},h('path',{d:'M5 0Q5.6 5 10 6Q5.6 7 5 12Q4.4 7 0 6Q4.4 5 5 0Z'})),String(crew))),
      open&&h('dialog',{ref:dialog,role:'dialog','aria-modal':true,'aria-label':'배경 변경','data-sora-gallery':'','data-sora-view':viewMode,
        onKeyDown:escape,onCancel:e=>{e.preventDefault();e.stopPropagation();back()},
        onClick:e=>{e.stopPropagation();if(e.target===dialog.current){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)back()}},
        style:{pointerEvents:'auto',position:'fixed',inset:0,margin:'auto',padding:0,border,borderRadius:18,background:panel,color:ink,fontFamily:'inherit',boxSizing:'border-box',overscrollBehavior:'contain',boxShadow:'0 16px 56px #06142738','--sora-tone':accent,
          ...(expanded?{width:'calc(100vw - 16px)',height:'calc(100dvh - 16px)',maxWidth:'100vw',maxHeight:'100dvh',overflow:'hidden'}:
            {width:'min(646px,94vw)',maxWidth:'94vw',maxHeight:'min(86vh,710px)',overflow:'auto'})}},
        !expanded&&h('div',{style:{position:'sticky',top:0,background:panel,padding:'14px 16px 10px',zIndex:1,borderBottom:border}},
          h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}},h('strong',{style:{fontSize:17}},'배경 변경'),h('button',{type:'button',onClick:end,style:{...control,padding:'6px 11px'}},'닫기')),
          h('div',{style:{color:muted,fontSize:12,lineHeight:1.5,marginTop:4,overflowWrap:'anywhere'}},pinned?'이 기기의 통합 배경 · 고정':key?sceneOwnerLabel(owner)+' · 이 기기에 저장':'대화의 연결과 프로필을 확인할 수 없어 미리보기만 가능합니다.','  /  ',name),
          error&&h('div',{role:'alert',style:{fontSize:12,marginTop:5}},error)),
        !expanded&&h('div',{style:{padding:'12px 16px 0',fontSize:13,lineHeight:1.5}},
          h('div',{style:{display:'flex',alignItems:'center',gap:8,flexWrap:'wrap'}},
            h('strong',null,'대화 중 가림막 불투명도'),
            h('span',{style:{color:accent,fontWeight:700,fontVariantNumeric:'tabular-nums'}},veil+'%'),
            h('button',{type:'button',disabled:!enabled,onClick:()=>adjust(DEFAULT_VEIL),style:{...control,marginLeft:'auto',padding:'5px 9px'}},'기본값')),
          h('input',{type:'range',min:0,max:100,step:1,value:veil,disabled:!enabled,'aria-label':'대화 중 가림막 불투명도','aria-valuetext':veil+'%',
            style:{display:'block',width:'100%',margin:'3px 0',height:24,accentColor:accent,cursor:'pointer'},onChange:e=>adjust(e.currentTarget.valueAsNumber)}),
          h('div',{style:{fontSize:12,color:muted,wordBreak:'keep-all'}},'낮출수록 풍경이 선명해집니다. 이 기기의 모든 대화에 적용되며 빈 화면은 그대로입니다.'),
          veilError&&h('div',{role:'alert',style:{fontSize:12}},'저장하지 못해 이 창에만 적용했습니다.')),
        h(GalleryPreview,{key:'preview',viewMode,setViewMode,variant,wx,now,dark,paused,accent,ink,panel,muted,seasonMode:layout.season,keepsakes:layout.keepsakes,journal:stories.journal,mementos:layout.mementos}),
        !expanded&&h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,124px),1fr))',padding:14,gap:10}},
          SCENES.map(([id],index)=>h(SceneButton,{key:id,index,selected:index===variant,disabled:!enabled,chooseScene:choose}))),
        !expanded&&h('div',{style:{padding:'0 14px 14px',display:'flex',alignItems:'center',flexWrap:'wrap',gap:10}},
          enabled&&h('button',{type:'button',style:{...control,padding:'8px 10px'},onClick:()=>choose(-1)},pinned?'활성 프로필 따르기':'외관 따르기'),
          h('span',{style:{color:muted,fontSize:12}},'배경을 바꿔도 날씨 위치는 유지됩니다.'))))
  }
  function SceneButton({index,selected,disabled,chooseScene}){
    const image=React.useRef(null),[kind,label,tone,group]=SCENES[index]
    React.useLayoutEffect(()=>{
      if(!image.current)return
      const day=group==='전원'||kind==='fuji',glow=['palace','manhattan','plum','paris'].includes(kind)?.79:0
      try{paintSky(image.current,212,106,{clock:{day,p:day?.61:.52,light:day?.86:.22,glow,dawn:false},weather:null,dark:true,variant:index,base:PACK[tone].darkColors.background,showcase:true})}catch{image.current.style.visibility='hidden'}
    },[index])
    return h('button',{type:'button',disabled,'aria-label':label,'aria-pressed':selected,onClick:()=>chooseScene(index),style:{...buttonStyle,overflow:'hidden',padding:0,textAlign:'left',border:selected?'2px solid var(--dt-primary,var(--primary))':buttonStyle.border,opacity:disabled?.55:1}},h('canvas',{'aria-hidden':true,ref:image,style:{display:'block',width:'100%',aspectRatio:'2',pointerEvents:'none'}}),h('span',{style:{display:'block',padding:'5px 8px',fontSize:12,overflowWrap:'anywhere'}},(selected?'✓ ':'')+label))
  }
  function LocalPanel({disabled,s}){
    const prior=s.local,city=prior?places.findIndex(v=>v[0]===prior.label):-1
    const [f,edit]=React.useState({city:prior?(city<0?'custom':String(city)):'0',lat:prior&&city<0?String(prior.lat):'',lon:prior&&city<0?String(prior.lon):'',sky:'unset'})
    const [error,fail]=React.useState('')
    const on=k=>e=>{const value=e.target.value;edit(old=>({...old,[k]:value}));fail('')}
    const input=(k,l)=>h('label',{key:k,style:{display:'grid',gap:3,fontSize:12,minWidth:0}},l,h('input',{'aria-label':l,type:'text',autoComplete:'off',spellCheck:false,inputMode:'decimal',placeholder:'—',maxLength:16,value:f[k]??'',onChange:on(k),style:{...buttonStyle,minWidth:0,width:'100%',cursor:'text'}}))
    function submit(){if(disposed||disabled)return;try{const next=makeLocal(f,Date.now());select(null,null,next)}catch(e){fail(e.message)}}
    const pick=(k,label,items)=>h('select',{'aria-label':label,style:buttonStyle,value:f[k],onChange:on(k)},items.map(([id,name])=>h('option',{key:id,value:id},name)))
    return h('div',{style:{border:'1px solid var(--dt-border,var(--border))',borderRadius:12,padding:12,marginTop:9}},
      h('strong',null,'오프라인 · 외부 전송 없음'),
      h('p',{style:{fontSize:12,margin:'5px 0'}},'도시를 고르거나 좌표를 직접 입력하세요. 기기에서 일출·일몰을 계산합니다. 날씨와 실외 측정값은 선택 사항입니다.'),
      line(pick('city','오프라인 위치',[...places.map(([label],i)=>[String(i),label]),['custom','직접 좌표']]),pick('sky','직접 관측한 날씨',observations)),
      f.city==='custom'&&h('div',{style:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:7,marginBottom:8}},input('lat','위도 (북 +)'),input('lon','경도 (동 +)')),
      h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,108px),1fr))',gap:7}},input('temp','기온 (°C)'),input('humidity','습도 (%)'),input('pm10','PM10 (µg/m³)'),input('pm25','PM2.5 (µg/m³)')),
      line(act('오프라인 적용',submit,!!s.local,disabled),s.local&&act('위치·관측 지우기',()=>select(null))),
      error&&h('div',{role:'alert'},error),h('div',{style:{fontSize:12}},'적용하면 기존 연결과 관측을 대체합니다. 빈칸은 미측정이며 입력값은 1시간 뒤 만료됩니다. 일출·일몰은 PC 시간으로 표시합니다.'))
  }
  function Settings(){
    const view=SDK.useTheme(),{s,i,wx,clock,status}=useStation(view),[city,setCity]=React.useState(()=>String(Math.max(0,places.indexOf(s.point)))),[lat,A]=React.useState(''),[lon,B]=React.useState(''),[error,msg]=React.useState('')
    const target=useLook(),{owner,key,look}=target,[feedback,say]=React.useState('')
    const saveScene=index=>storeScene(target,index,say)
    const disabled=i<0||member(view.themeName)!==i
    const layout=s.layout,wide=layout.mode==='wide'
    const switcher=(label,selected,delta)=>h('button',{type:'button','aria-pressed':selected,
      onClick:()=>setLayout(delta),style:{...buttonStyle,flex:'1 1 120px',minHeight:38,
        ...(selected?{color:'var(--dt-primary-foreground,var(--primary-foreground))',background:'var(--dt-primary,var(--primary))'}:{})}},label)
    const connect=p=>{msg('');select(p)}
    const sub=(text)=>h('div',{style:{fontSize:12,color:'var(--ui-text-secondary,var(--muted-foreground))',lineHeight:1.65,overflowWrap:'anywhere'}},text)
    const heading=text=>h('h3',{style:{fontSize:15,fontWeight:650,marginTop:22,marginBottom:6}},text)
    return h('section',{style:{maxWidth:650,padding:'4px 6px 24px',lineHeight:1.6,fontSize:13,color:'var(--dt-foreground,var(--foreground))',wordBreak:'keep-all',overflowWrap:'anywhere'}},
      h('strong',{style:{fontSize:21}},'소라 · 창가의 날씨'),
      heading('배경 및 분할 화면'),
      line(switcher('통합 배경',wide,{mode:'wide'}),switcher('세션별 배경',!wide,{mode:'tile'})),
      sub(wide?'기본값 · 분할된 대화 영역 전체에 해와 달, 풍경을 한 번만 그립니다.':'각 대화에 풍경 전체를 표시합니다. 움직임은 선택한 대화에서만 재생합니다.'),
      wide&&line(h('label',null,'통합 배경 기준　',h('select',{value:layout.pin,'aria-label':'통합 배경 기준',style:{...buttonStyle,maxWidth:'100%'},onChange:e=>setLayout({pin:Number(e.target.value)})},h('option',{value:-1},'활성 프로필 따르기'),SCENES.map(([id,label],n)=>h('option',{key:id,value:n},'고정 · '+label))))),
      line(h('label',null,'계절 풍경　',h('select',{'aria-label':'계절 풍경',style:buttonStyle,value:layout.season,onChange:e=>setLayout({season:e.target.value})},
        Object.entries(SORA_SEASONS).map(([id,label])=>h('option',{key:id,value:id},id==='auto'?'자동 · 한국 기준':label))))),
      sub('봄꽃, 여름 녹음, 가을 단풍, 겨울 가지를 풍경에 더합니다. 날짜 기준은 한국 시간입니다. 계절을 바꿔도 실제 날씨는 바뀌지 않습니다.'),
      line(...[['readingFocus','읽기 집중'],['animate','랜드마크 자동 움직임'],['interact','마우스 상호작용'],['echo','풍경 연쇄 효과'],['stories','풍경 이야기'],['keepsakes','풍경의 기억'],['weatherStories','날씨 이야기'],['mementos','이야기 뒤 여운'],['festivals','기념일'],['rare','희귀 장면'],['traces','비·눈이 그친 뒤 흔적'],['helpers','서브에이전트 동행 표시']].map(([id,name])=>h('label',{key:id,style:{display:'inline-flex',alignItems:'center',gap:6,cursor:'pointer'}},h('input',{type:'checkbox',checked:layout[id],onChange:e=>setLayout({[id]:e.target.checked})}),name))),
      sub('읽기 집중 · 대화가 있는 창에서는 본문 뒤의 비·눈을 숨기고 랜드마크 자동 움직임과 이야기를 멈춥니다. 통합 배경은 보이는 대화가 하나라도 있으면 함께 멈춥니다. 마우스 반응과 배경 미리보기는 그대로입니다.'),
      sub('연쇄 효과는 랜드마크를 조작한 뒤 잠깐 나타납니다. 이 설정은 이 기기의 소라 창에 공통으로 저장됩니다. 비·눈의 커서 효과는 그대로입니다.'),
      sub('날씨 이야기 · 자동·도시 지정 날씨가 연속으로 들어올 때 풍경에 맞는 짧은 장면을 보여 줍니다. 자동 움직임과 풍경 이야기가 켜져 있어야 합니다. 배경 → 장면 한 컷에서 날씨 이야기를 선택하면 기다리지 않고 볼 수 있습니다.'),
      sub('풍경 이야기는 자동 움직임이 켜져 있을 때 가끔 나타납니다. 세 장면이 이어지며 기념일과 희귀 장면은 별도로 등장합니다. 끝까지 자동 재생한 장면의 완료 여부와 회차, 마지막 연출 시각을 기기에 기록합니다. 배경 → 풍경 수첩에서 확인하세요. 이야기 뒤 여운을 켜면 풍경에 따라 동물과 바람, 불빛의 움직임이 이어집니다. Ctrl+K → 소라: 이야기 시연은 기록을 바꾸지 않습니다.'),
      sub('동행 표시는 현재 로컬 대화에서 확인된 서브에이전트를 풍경 속에 그립니다. 배경 버튼의 숫자는 확인된 인원입니다. 공간이 부족하면 그림만 묶어서 표시합니다. 원격이거나 소속을 확인할 수 없을 때는 표시하지 않습니다.'),
      sub('풍경의 기억 · 자동 계절은 두 주에 걸쳐 바뀌고, 세 막을 마친 동물이 다시 찾아옵니다. 가을 강풍에는 낙엽이 움직입니다. 비·눈 뒤 흔적도 켜면 같은 지역의 잔설과 물기가 천천히 사라집니다.'),
      heading('다음에 이어 볼 흔적'),
      sub('기본은 이 창에서만 유지합니다. 고정 도시 연결 시에만 선택할 수 있으며 이 기기의 소라 창에 공통입니다. 켜면 장식 강도·위치·감쇠 등급과 시간 정보만 남깁니다. 위치와 관측 원본은 추가 저장하지 않습니다.'),
      line(act('다시 열어도 흔적 유지',()=>remember(true),album.confirmed(s.point),disabled||!allowMarks(s)||!Array.isArray(s.point)||!places.includes(s.point)||album.confirmed(s.point)),
        act('흔적 지우고 유지 끄기',()=>remember(false),false,disabled)),
      sub('지역을 다시 연결하거나 흔적 또는 풍경의 기억을 끄면 저장을 해제합니다. 수첩의 완주 기록은 지우지 않습니다.'),
      (s.markError||album.warning)&&h('div',{role:'alert'},'흔적 저장 또는 해제를 확인할 수 없습니다. 저장소 상태를 확인하고 다시 시도하세요.'),
      s.layoutError&&h('div',{role:'alert'},'저장하지 못해 이 창에만 적용했습니다.'),
      heading('이 창의 날씨'),h('div',{role:'status'},disabled?'먼저 외관에서 소라 테마를 선택하세요.':status||(wx?wx.label+' · '+report(wx,clock).join(' / '):'연결 안 됨 · 기기 시각으로 하늘만 표시')),
      wx?.offline&&sub(offlineCaption(wx,s.now)),
      wx&&!wx.demo&&!wx.offline&&sub(`현지 날씨 ${stamp(wx.time,wx.offset)} · 대기 ${stamp(wx.airTime,wx.offset)} · ${wx.pm10==null||wx.pm25==null?'일부 대기 정보 없음':wx.dust?'먼지 효과 켜짐':'먼지 효과 없음'}`),
      sub('미세먼지 · 초미세먼지: 파랑은 좋음, 초록은 보통, 노랑은 나쁨, 빨강은 매우 나쁨입니다. 두 값 중 더 나쁜 쪽에 맞춰 황사 효과가 짙어집니다. 실제 황사 관측이나 경보는 아닙니다.'),
      sub('현재 방식: '+(s.local?'오프라인':s.sample?'시연':sourceCaption(s.point))+' · 이 기기의 모든 소라 창에 공통입니다.'),
      s.saveError&&h('div',{role:'alert'},'설정 저장 실패 · 이 창에만 적용했습니다. 다시 열면 이전 방식이 사용될 수 있습니다.'),
      heading('자동 날씨 · 기본값'),sub('테마를 선택하면 GeoJS가 공인 IP로 도시를 추정하고 Open-Meteo에 소수 첫째 자리 좌표를 보내 약 15분마다 갱신합니다. VPN 등으로 위치가 틀리면 도시를 한 번 지정하세요. 지정 도시는 IP 추정을 사용하지 않습니다.'),
      line(act('IP로 현재 지역 자동 연결',()=>connect('ip'),s.point==='ip',disabled),act('연결 해제',()=>connect(null),false,!s.point&&!s.sample&&!s.local)),
      line(h('select',{'aria-label':'고정 지역',style:buttonStyle,value:city,onChange:e=>setCity(e.target.value)},places.map(([name],k)=>h('option',{key:k,value:String(k)},name))),act('선택 지역 연결',()=>connect(places[+city]),s.point===places[+city],disabled)),
      sub('자동·도시·개인 키 선택과 연결 해제는 재시작 후에도 유지됩니다. 아래 직접 좌표는 이 창에서만 사용하고 이후에는 자동 연결이 꺼집니다.'),
      h('details',null,h('summary',{style:{cursor:'pointer'}},'다른 지역 · 대략적인 좌표 입력'),line(...[[lat,A,'위도'],[lon,B,'경도']].map(([v,f,l])=>h('input',{key:l,'aria-label':l,placeholder:l,inputMode:'decimal',maxLength:14,style:{...buttonStyle,width:108,cursor:'text'},value:v,onChange:e=>f(e.target.value)})),act('좌표 연결',()=>{try{const v=coordinates(lat,lon);connect(['지정 지역',v.latitude,v.longitude]);A('');B('')}catch{msg('위도는 −90~90, 경도는 −180~180 범위로 입력하세요.')}},false,disabled)),error&&sub(error)),
      sub('개인 비상업용 · Open-Meteo 날씨 / CAMS ENSEMBLE 및 CAMS Global 대기질 모델 추정값입니다. 측정소 실측값과 다를 수 있습니다.'),
      heading('다른 기상 자료 · WeatherAPI.com'),
      sub('선택 사항입니다. 지역마다 정확도가 다릅니다. 키는 테마가 아닌 로컬 default의 sora-weatherapi 플러그인 보안 입력란에 등록하세요. 고정 위치는 해당 모듈에서 설정합니다. 계정 한도 또는 비용이 적용될 수 있습니다.'),
      line(act(s.point==='weatherapi'?'개인 키 다시 확인':'개인 키로 자동 연결',()=>connect('weatherapi'),s.point==='weatherapi',disabled||!defaultGateway())),
      sub(defaultGateway()?'개인 키 선택 시 기존 IP 추정과 Open-Meteo 연결은 중단됩니다. 문제가 생겨도 다른 제공자로 자동 전환하지 않습니다.':'개인 키 연결은 로컬 default 게이트웨이가 열려 있을 때만 가능합니다.'),
      heading('수동 모드'),h(LocalPanel,{key:s.epoch,disabled,s}),
      heading('프로필별 풍경'),sub('외관에서 소라를 고른 뒤 이곳에서 대화 배경과 정보창 강조색을 별도로 저장하세요. 고정 풍경을 선택한 경우 프로필 설정보다 우선합니다. 앱 전체의 밝기와 색상은 설정 → 외관에서 선택합니다.'),
      key?h('div',null,h('div',{style:{marginTop:8}},'저장 대상 · '+sceneOwnerLabel(owner)+' · 이 기기에 저장'),line(act('외관 따르기',()=>saveScene(-1),look===-1,disabled)),h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,135px),1fr))',gap:8}},SCENES.map(([id],index)=>h(SceneButton,{key:id,index,selected:look===index,disabled,chooseScene:saveScene}))),feedback&&sub(feedback)):sub('대화의 연결과 프로필이 확인되면 이 기기에 배경을 저장할 수 있습니다.'),
      heading('효과와 정보창'),line(act(s.paused?'움직임 재개':'움직임 정지',()=>change({paused:!get().paused})),act(s.hud?'정보창 숨기기':'정보창 표시',()=>change({hud:!get().hud})),act('잔잔하게',()=>change({strength:.56}),s.strength<1),act('보통',()=>change({strength:1}),s.strength===1)),
      sub('실시간 정보창을 누르면 기본 브라우저에서 네이버 날씨(기본) 또는 WeatherAPI.com(개인 키)이 열립니다. 지역과 키는 링크에 포함하지 않습니다. 눈이 쌓인 곳을 쓸어 보세요. 시스템 동작 줄이기가 우선합니다.'),
      line(act(s.brush?'풍경 반응 끄기':'풍경 반응 켜기',()=>change({brush:!get().brush}))),
      sub(layout.interact?'빈 풍경을 왼쪽 클릭하면 별빛·꽃잎·물결이 나타납니다. '+(layout.echo?sceneTips:classicTips)[wide&&layout.pin>=0?layout.pin:look<0?Math.max(0,i):look]+' 풍경 반응을 끄면 랜드마크도 멈춥니다.':'마우스 상호작용이 꺼져 있습니다.'),
      heading('날씨 시연 · 자동 연결 끄기'),line(...[['맑음','none'],['비','rain'],['눈','snow'],['먼지 · 보통','none',2],['먼지 · 나쁨','none',4],['먼지 · 매우 나쁨','none',6],['비와 먼지','rain',4]].map(([name,k,d])=>act(name,()=>select(null,sample(k,d)),false,disabled))),sub('시연에서 실제 날씨로 돌아가려면 위에서 지역을 다시 연결하세요.'))
  }
  function pulse(){if(!document.hidden)change({now:Date.now(),visible:true})}
  ctx.addEventListener(window,'storage',e=>{
    if(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+VEIL_KEY)change({veil:readVeil(),veilError:false})
    if(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+PATINA_PERMISSION){album.bind(get().point);change({markError:false})}
    if(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+SPLIT_KEY){const layout=readLayout();if(!layout.traces)traces.reset();if(!layout.keepsakes||!layout.traces)album.reset();change({layout,layoutError:false})}
    if(e.key==='hermes.plugin.'+THEME.name+'.'+SOURCE_KEY||e.key===null){if(e.newValue==null)select(null,null,null,false);else syncSource();return}const key=keyFor(owners?.get?.());if(key&&(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+key))change({})})
  ctx.addEventListener(window,'resize',prints.stage)
  ctx.setInterval(pulse,30000)
  ctx.addEventListener(document,'visibilitychange',()=>document.hidden?change({visible:false}):pulse())
  ctx.onDispose(()=>{disposed=true;attempt=null;life.abort();snapshot={...snapshot,local:null,sample:null,point:null};for(const fn of cleanups)fn();cleanups.clear();pool.dispose();prints.dispose();helpers.dispose();traces.reset();album.reset();fronts.reset();power.dispose();listeners.clear()})
  ctx.register({id:'weather',area:SDK.CHAT_OVERLAY_AREA,render:Overlay})
  ctx.registerSettingsPage({id:'sky',title:'소라 · 창가의 날씨',icon:'cloud',render:Settings})
  ctx.register({id:'sora-settings',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.settings',label:'소라: 날씨 연결 및 효과 설정',run:()=>SDK.host.navigate(SDK.pluginSettingsHref(THEME.name))}})
  ctx.register({id:'sora-story',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.story',label:'소라: 이야기 시연',run:()=>{
    const go=()=>{if(!disposed&&!stories.preview())SDK.host.notify?.({kind:'info',message:'소라 대화의 맨 아래에서 자동 움직임과 풍경 이야기를 켜고 다시 시도하세요. 읽기 집중 중에는 배경 → 풍경 수첩에서 미리 보세요.'})}
    if(ctx.setTimeout)ctx.setTimeout(go,250);else go()
  }}})
  ctx.register({id:'sora-pause',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.pause',label:'소라: 움직임 정지 또는 재개',run:()=>change({paused:!get().paused})}})
}
export default {
  id: THEME.name, name: THEME.label, version:'1.15.0',description:'테마 선택 시 GeoJS IP 지역 추정과 Open-Meteo 날씨 조회가 시작됩니다. 설정에서 해제할 수 있습니다.',defaultEnabled:false,
  register(ctx){
    for(const data of PACK)ctx.register({id:data.name,area: SDK.THEMES_AREA,data})
    if(SDK.CHAT_OVERLAY_AREA&&SDK.useChatOverlay&&SDK.useTheme&&SDK.useQuery&&SDK.PALETTE_AREA&&SDK.pluginSettingsHref&&ctx.registerSettingsPage&&ctx.addEventListener&&ctx.onDispose&&ctx.setInterval)activate(ctx)
  }
}
