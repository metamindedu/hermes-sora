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
  return {day,p,glow,light,dawn:!!edge?.rise,phase:delta<=1500?(edge.rise?'일출':'일몰'):day?'낮':'밤'}
}
function fitCanvas(canvas,w,h,budget=3000000){
  const r=Math.min(window.devicePixelRatio||1,2,Math.sqrt(budget/(w*h)))
  const W=Math.max(1,Math.round(w*r)), H=Math.max(1,Math.round(h*r))
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  const c=canvas.getContext('2d');if(!c)return null
  c.setTransform(W/w,0,0,H/h,0,0);c.clearRect(0,0,w,h);return c
}
function paintSky(canvas,w,h,{clock,weather,dark,variant,base,landing=true,room=h,showcase=false,live=null}){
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
  let pal=choose(choose(colors[tone],noon[tone],light),twilight,glow)
  pal=choose(pal,['#526679','#94a9b5','#c0cbd1','#4c6478','#263d50'],cloud*.48)
  const [top,mid,haze,far,near]=pal
  // Keep the horizon above the dock while carrying the foreground to the bottom.
  const H=showcase?Math.min(h*.91,Math.max(h*.52,room/.83))
    :landing?h
    :Math.min(h,Math.max(h*.82,room+h*.115))
  c.save();c.beginPath();c.rect(0,0,w,H);c.clip()
  const line=H*.72, x=w*(.075+p*.85), y=H*(showcase?1:.64)*(.48-.27*Math.sin(Math.PI*p)), R=minmax(Math.min(w*.041,H*.088),7,43)
  function grad(y1,y2,stops){const g=c.createLinearGradient(0,y1,0,y2);stops.forEach(([at,col])=>g.addColorStop(at,col));return g}
  function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function bloom(x,y,r,col){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');disc(x,y,r,g)}
  c.fillStyle=grad(0,H,[[0,top],[.42,mid],[.70,haze],[.73,far],[1,near]]);c.fillRect(0,0,w,H)
  c.globalAlpha=(1-light)*(1-cloud*.85)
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
  bloom(x,y,R*5.8,day?'#ffe391be':'#d5f2ff70');disc(x,y,R*1.32,lamp+'20');disc(x,y,R*1.14,lamp+'40');disc(x,y,R,lamp)
  if(!day){for(let i=0;i<12;i++){const a=rand()*6.28,b=rand()*.78;disc(x+R*b*Math.cos(a),y+R*b*Math.sin(a),R*(.025+rand()*.14),'#958f8124')}}
  else {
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
    landscape({live,c,w,H,kind,rand,day,light,glow,top,mid,haze,far,near,x,y,R,lamp,grad,bloom,disc,snow:['snow','mixed'].includes(weather?.kind)})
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
  c.save();c.translate(x,line);c.scale(1,.40);bloom(0,0,Math.min(w*.35,H*.45),lamp+'85');c.restore()
  for(let i=0;i<Math.min(960,w*.54);i++){
    const a=rand(),Y=line+H*.276*a,X=i%3?rand()*w:x+(rand()-.5)*R*(1+a*3)
    c.fillStyle=Math.abs(X-x)<R*(.7+a*1.1)?lamp+'9a':haze+'47';c.fillRect(X,Y,rand()*(w*.026)+1,.45+rand()*.74)
  }
  if(variant===0&&live)live(lakeBoat(w,H,near,ice,lit))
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
      for(let j=0;j<15;j++){
        const u=(j+1)/16,A=u*reach,B=Y-H*.28*(1.56*u-.56*u*u),dx=reach*(.075+rand()*.13),dy=(j%2?1:-1)*H*(.03+.089*rand())
        twig(A,B,dx,dy,Math.max(.8,H*.005))
        for(let k=0;k<18;k++){
          const a=rand()*6.28,r=rand()*H*.066;disc(A+dx+r*Math.cos(a),B+dy+r*Math.sin(a)*.68,H*(.003+.009*rand()),['#fda7bc','#ffd4d8','#dc7197','#ffe6dc'][k%4])
          if(k%6===0){const X=A+dx+r*Math.cos(a),Y=B+dy+r*Math.sin(a)*.68,s=H*.008;for(let q=0;q<5;q++)disc(X+s*Math.cos(q*1.257),Y+s*Math.sin(q*1.257),s*.77,q%2?'#ffe0d6':'#fff0e1');disc(X,Y,s*.56,'#df875f')}
        }
      }c.restore()
    }
  }
  }
  c.fillStyle=grad(0,H,[[0,base+'00'],[.67,base+'00'],[.89,base+(landing?'17':'37')],[1,landing?base+'64':base]]);c.fillRect(0,0,w,H+1)
  if(!showcase){
    if(landing){
      // Keep the art continuous to the floor. Protect the greeting in its own box.
      c.fillStyle=base;c.globalAlpha=dark?.14:.16;c.fillRect(0,0,w,H+1);c.globalAlpha=1
    }else{c.fillStyle=base;c.globalAlpha=dark?.72:.74;c.fillRect(0,0,w,H+1);c.globalAlpha=1}
    if(!landing){disc(x,y,R*.64,day?(dark?'#ffda7f93':'#ab5700a6'):(dark?'#fcf3cf96':'#3d517aaa'));disc(x-R*.14,y-R*.1,R*.36,lamp+'66')}
  }
  c.restore()
  if(weather?.dust){const col=weather.dust>1?'#e5b057':'#dbb967';c.fillStyle=grad(0,h,[[0,col+'36'],[.5,col+'0d'],[1,col+'25']]);c.fillRect(0,0,w,h)}
  return H
}
function airVeil(c,w,h,t,level){
  if(!level)return
  c.save();c.fillStyle='#dca64c';c.globalAlpha=level===2?.046:.025;c.fillRect(0,0,w,h)
  for(let i=0;i<Math.min(104,w/10);i++){
    const x=(i*217.57+t*(5+i%7))%(w+50)-25,y=h*((i*.618)%1)+8*Math.sin(i+t*.29)
    c.globalAlpha=.065+(i%6)*.027;c.beginPath();c.arc(x,y,.52+(i%4)*.39,0,Math.PI*2);c.fill()
  }c.restore()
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
      const v=rand(),a=i%4===0?x+(rand()-.5)*R*(1+3*v):w*rand(),sz=rand(),th=rand()
      rect(a,base+v*(H-base),.75+S*.047*sz*(.45+v),.45+th*.87,Math.abs(a-x)<R*(.56+v)?lamp+'86':i%3?haze+'54':near+'36')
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
    ripples(quay,[[x,R*1.9,lamp+'4a'],[X,T*.40,rail+'55'],[w*.75,T*.48,lit+'44']])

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
    ripples(wet,[[x,R*2.1,lamp+'49'],[fx,F*.82,ice+'41'],[w*.78,F*.29,'#ffc9954e']])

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
    ripples(horizon,[[x,R*1.7,lamp+'42'],[w*.79,unit*.25,haze+'47']])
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
      const palettes=[tone('#b65364','#80475f'),tone('#e3a67b','#aa746d'),tone('#b779a0','#88658f'),tone('#d5807e','#9d5873'),tone('#77688b','#645b86'),tone('#bb637e','#985873')]
      const dirt=tone('#a28b7d','#615a70')
      const beds=[0,.042,.093,.163,.243,.35,.48,.635,.813,1.032]
      for(let i=0;i<beds.length-1;i++){
        const lo=beds[i], hi=beds[i+1], Dy=hi-lo
        const yy=at(lo), ny=at(hi), yaw=(s?-.012:.013)*H*(.4+lo)
        const col=palettes[(i+(s?2:0))%palettes.length], edgeCol=mix(col,paper,.40)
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
        for(let j=0;j<n;j++){
          const frac=(j+rand())/n, a=frac*w, b=at(lo+Dy*(.25+rand()*.26))+yaw*frac
          const fwid=unit*(.002+rand()*.006)*(.6+lo*1.26)
          if(s===0?a>banks(lo)[0]+w*.023:a<banks(lo)[1]-w*.023)continue
          const bud=j%3?edgeCol:mix(col,lit,.55)
          if(lo<.2||fwid<1.6)shape(bud,a-fwid,b,a+fwid*.65,b-fwid*.20,a+fwid,b+fwid*.43,a-fwid*.55,b+fwid*.52)
          else{
            const r=fwid*.78
            shape(bud,a-r,b-r*.74,a-r*.37,b-r*.32,a,b-r*.9,a+r*.45,b-r*.27,a+r,b-r*.6,a+r*.68,b+r*.52,a,b+r*.88,a-r*.7,b+r*.47)
          }
        }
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
  return {...solar,offline:true,label,time,expired,hasObservation,text:expired?'입력 만료':text,kind,cloud,temp,humidity,pm10,pm25,wind:0,intensity:record.selected[0]==='drizzle'?.32:.85,dust:dustLevel(pm10==null?null:Math.round(pm10),pm25==null?null:Math.round(pm25))}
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
const dustLevel=(pm,small)=>pm>=151||small>=76?2:pm>=81||small>=36?1:0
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
  return {kind,text,temp:bounded(w.temperature_2m,-110,70),humidity:bounded(w.relative_humidity_2m,0,100),pm10,pm25,dust:dustLevel(pm10,pm25),cloud:bounded(w.cloud_cover,0,100)??0,
    day:w.is_day===1,events,wind:minmax(-speed*1.35*Math.sin(dir*Math.PI/180),-40,40),intensity:minmax(.45+Math.sqrt(bounded(w.precipitation,0,1000)??0)*.32,.35,1),time:w.time,airTime:valid(a,7200000)?a.time:null,offset:data.utc_offset_seconds}
}
async function weatherAt(point,signal){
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
  signal.throwIfAborted();return {...parseNow(weather,air),label}
}
function sample(kind,dust=false){
  const snow=kind==='snow',rain=kind==='rain'
  return {demo:true,kind,text:snow?'눈':rain?'비':'맑음',temp:snow?-3:rain?12:22,humidity:snow?86:rain?94:52,pm10:dust?118:21,pm25:dust?48:9,dust:dust?1:0,cloud:snow?48:rain?84:4,wind:rain?-30:8,intensity:.92,label:'시연'}
}
const stamp=(sec,offset=0)=>sec==null?'—':new Date((sec+offset)*1000).toISOString().slice(11,16)
const val=(v,suffix='')=>v==null?'—':Math.round(v)+suffix
function report(wx,clock){
  if(!wx)return [clock.phase+' · 소라','설정 › 플러그인 › 소라']
  if(wx.offline){
    if(!wx.hasObservation||wx.expired)return [clock.phase+' · '+wx.label,wx.expired?'관측값 만료':'위치만 적용']
    const unit=(x,s)=>x==null?'—':Number(x.toFixed(1))+s
    return [`${clock.phase} · ${wx.text}  ${unit(wx.temp,'°C')}  습도 ${unit(wx.humidity,'%')}`,`PM10 ${unit(wx.pm10,'')} · PM2.5 ${unit(wx.pm25,'')} µg/m³`]
  }
  return [`${wx.demo?'시연 · ':''}${clock.phase} · ${wx.text}  ${val(wx.temp,'°C')}  습도 ${val(wx.humidity,'%')}`,`PM10 ${val(wx.pm10)}  ·  PM2.5 ${val(wx.pm25)} µg/m³`]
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
  let brushedSnow = 0, shedSnow = 0;

  function reset() {
    for (const list of [snow, rain, spray, ripples, visible, samples]) list.length = 0;
    banks.clear();
    Object.assign(p, { active: false, x: 0, y: 0, ox: 0, oy: 0, ax: 0, ay: 0, still: 0, cap: 0 });
    Object.assign(hits.rain, hitTotals());
    Object.assign(hits.snow, hitTotals());
    floor = lastPoint = null;
    frame = w = h = clock = rainBudget = snowBudget = nextRain = nextSnow = nextSpray = nextCursorSpray = 0;
    brushedSnow = shedSnow = 0;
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

  // Closest point on the pointer segment in an elliptical footprint. Evaluating
  // the intersected bins gives continuous brush strokes even between sparse events.
  function brush(bank, from, to, distance) {
    if (bank.top <= 0 || Math.max(from.y, to.y) < bank.y - bank.top - 13 || Math.min(from.y, to.y) > bank.y + 13) return;
    const a = bank.profile, sx = 20, sy = 12;
    const dx = (to.x - from.x) / sx, dy = (to.y - from.y) / sy;
    const length2 = dx * dx + dy * dy;
    const first = Math.max(0, Math.floor((Math.min(from.x, to.x) - sx - bank.x) / bank.step));
    const last = Math.min(a.length - 1, Math.ceil((Math.max(from.x, to.x) + sx - bank.x) / bank.step));
    let removed = 0, sumX = 0, sumY = 0;
    const force = clamp(distance * 0.19, 0, 16);
    for (let i = first; i <= last; i++) {
      if (a[i] <= 0) continue;
      const x = bank.x + i * bank.step, y = bank.y - a[i] * edgeFade(bank, x);
      const rx = (x - from.x) / sx, ry = (y - from.y) / sy;
      const t = clamp((rx * dx + ry * dy) / length2, 0, 1);
      const proximity = 1 - Math.hypot(rx - dx * t, ry - dy * t);
      if (proximity <= 0) continue;
      const cut = Math.min(a[i], force * proximity * proximity);
      a[i] -= cut;
      removed += cut;
      sumX += x * cut;
      sumY += y * cut;
    }
    if (removed <= 0) return;
    brushedSnow += removed * bank.step;
    melt(bank, 0); // Refresh the largest height used for collision broad-phase.
    const count = clamp(Math.ceil(removed * bank.step / 27), 1, 12);
    for (let i = 0; i < count; i++) {
      const x = sumX / removed + rand(-1, 1) * Math.min(38, distance * 0.28);
      emitBead(clamp(x, bank.x, bank.x + bank.width), sumY / removed, clamp(dx * 10, -42, 42) + rand(-25, 25), rand(-60, -14), rand(0.28, 0.56), rand(0.65, 1.6), true);
    }
  }

  function trackPointer(dt) {
    p.ox = p.x;
    p.oy = p.y;
    let moved = false;
    for (const at of samples) {
      // Bound the math, not the cursor footprint at the edge of the viewport.
      at.x = clamp(at.x, -w - 40, w * 2 + 40);
      at.y = clamp(at.y, -h - 40, h * 2 + 40);
      if (!lastPoint) {
        p.ox = p.ax = at.x;
        p.oy = p.ay = at.y;
        p.still = 0;
      } else {
        const dx = at.x - lastPoint.x, dy = at.y - lastPoint.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0.001) for (const bank of visible) brush(bank, lastPoint, at, distance);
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
      const a = spray[i], g = a.flake ? 105 : 295;
      a.age += dt;
      a.x += (a.vx + wind * 0.15) * dt;
      a.y += (a.vy + 0.5 * g * dt) * dt;
      a.vy += g * dt;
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
        streak(ctx, a, palette, Math.min(1, alpha * visibility * (0.37 + 0.53 * a.depth)), dark);
      }
      for (const a of snow) {
        if (a.y < -5 || a.x < -5 || a.x > w + 5) continue;
        const visibility = a.faded * Math.min(1, a.age * 5) * (a.aim ? Math.max(0.64, quiet(a.x, a.y)) : quiet(a.x, a.y));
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

// One shared renderer for all visible docked tiles. No click, key or input handlers.
function motion(canvas,geometry,hideBehind=()=>{}){
  const media=window.matchMedia('(prefers-reduced-motion: reduce)'),engine=createPrecip()
  let frame=null,elapsed=0,previous=null,env={},active=false,dead=false,context=null,W=0,H=0,lastDpr=0,lastKind='none'
  const clear=()=>context?.clearRect(0,0,W,H)
  function cancel(){if(frame!==null)window.cancelAnimationFrame(frame);frame=null;previous=null;active=false;engine.leave()}
  function stop(){cancel();clear();hideBehind()}
  function tick(t){
    frame=null;if(!active||dead)return
    if(previous===null||t-previous>=39){
      const dt=previous===null?0:Math.min(.05,(t-previous)/1000);previous=t;elapsed+=dt
      try{
        const {width,height,ledges,blocked,reading=[]}=geometry()
        if(!width||!height||blocked){clear();hideBehind();engine.leave()}
        else {
          if(!context||width!==W||height!==H||lastDpr!==window.devicePixelRatio){W=width;H=height;lastDpr=window.devicePixelRatio;context=fitCanvas(canvas,W,H)}else clear()
          if(!context)return stop()
          airVeil(context,W,H,elapsed,env.dust)
          const under=()=>{for(const mask of reading)mask.under(context)}
          if(env.kind!=='none')engine.draw(context,W,H,dt,{...env,ledges,under})
          else under()
          for(const mask of reading)mask.eraseEditor(context)
        }
      }catch{stop();return}
    }
    frame=window.requestAnimationFrame(tick)
  }
  function sync(){
    if(dead||document.hidden||media.matches||env.paused||(!env.dust&&env.kind==='none'))return stop()
    if(!active){active=true;frame=window.requestAnimationFrame(tick)}
  }
  function move(e){if(active&&e.pointerType!=='touch')engine.pointer(e.clientX,e.clientY)}
  function leave(){engine.leave()}
  function lost(e){e.preventDefault();context=null;cancel();hideBehind()}
  const bindings=[[window,'pointermove',move],[window,'blur',leave],[document.documentElement,'pointerleave',leave],[document,'visibilitychange',sync],[media,'change',sync],[canvas,'contextlost',lost],[canvas,'contextrestored',sync]]
  for(const [node,event,fn] of bindings)node.addEventListener(event,fn,{passive:event!=='contextlost'})
  return {
    update(next){if(dead)return;env=next;if(lastKind!==env.kind){engine.reset();lastKind=env.kind;clear()}sync()},
    dispose(){if(dead)return;dead=true;stop();engine.reset();for(const [node,event,fn] of bindings)node.removeEventListener(event,fn)},
    stats:()=>({active,...engine.stats()})
  }
}
function effect(wx,dark,paused,strength=1){return {kind:wx?.kind??'none',wind:wx?.wind??0,intensity:wx?.intensity??.5,dust:wx?.dust??0,dark,paused,strength}}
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
  let response=0
  const delta=()=>start===null?0:performance.now()-start
  const ambient=()=>elapsed+(env?.animate===false?0:delta())
  const now=()=>env?.kind==='fuji'||env?.kind==='plum'?response+delta():ambient()
  function clearJobs(){
    if(timer!==null)window.clearTimeout(timer)
    if(raf!==null)window.cancelAnimationFrame(raf)
    if(dragTimer!==null)window.clearTimeout(dragTimer)
    timer=raf=dragTimer=null
  }
  function draw(){
    clearJobs()
    if(!part||!c||dead)return
    if(awake&&(!connected()||document.hidden||media.matches||!document.hasFocus())){sleep();return}
    lastPaint=performance.now()
    c.save()
    try{
      c.clearRect(0,0,box.w,box.h);c.translate(-box.x,-box.y)
      c.lineJoin=c.lineCap='round';part.paint(c,state,now(),ambient())
    }catch{layer.style.display='none';part=null;project();return}finally{c.restore()}
    project()
    const delay=awake&&(env.animate!==false||state?.marks?.length||state?.burst)&&part.interval(state)
    if(delay>0)timer=window.setTimeout(draw,Math.max(96,delay))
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
    elapsed=ambient();response+=delta();start=null
  }
  function sync(){
    if(dead||!env?.enabled||media.matches||document.hidden||!document.hasFocus()||!connected()){sleep();return}
    bind(env.interact!==false)
    if(!awake){awake=true;start=performance.now();draw()}
  }
  function update(o,next){
    const changed=env?.kind!==o.kind
    const reset=changed||env?.interact!==o.interact||env?.animate!==o.animate||env?.empty!==o.empty||env?.w!==o.w||env?.height!==o.height||env?.H!==o.H
    if(reset||next!==part||env?.echo!==o.echo||!o.enabled)clearEcho()
    if(reset){release();brush.stop()}
    if(changed){response=elapsed=0;start=awake?performance.now():null;state=null}
    if(env?.animate!==o.animate&&env)sleep()
    env=o;if(!group)brush.update({...o,enabled:o.enabled&&o.interact!==false})
    if(next!==part){
      clearJobs();part=next;c=null;box=null;layer.style.display='none'
      if(part){
        if(!state)state=part.init()
        const x=Math.max(0,Math.floor(part.x)),y=Math.max(0,Math.floor(part.y))
        const w=Math.min(o.w,Math.ceil(part.x+part.w))-x,h=Math.min(o.H,Math.ceil(part.y+part.h))-y
        if(w>0&&h>0){
          box={x,y,w,h};layer.dataset.soraLive=o.kind
          Object.assign(layer.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',display:'block',opacity:preview?'1':o.empty?'.86':'.29'})
          c=fitCanvas(layer,w,h,144000);draw()
        }
      }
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
function lakeBoat(w,H,near,ice,lit){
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
  const hide=()=>{behind.style.display='none'}
  function measure(tile,rect,ledge){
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
    function under(c){
      eraseEditor(c)
      if(!hasBody){hide();return}
      // Draw only the incoming particles behind the conversation column, before
      // its text and glass surfaces. Cursor and edge impacts are painted later.
      if(!tile.scrolledUp){
        const dx=rect.width/tile.width,dy=rect.height/tile.height
        const scale=Math.min(1,Math.sqrt(760000/(width*height)))
        const W=Math.max(1,Math.round(width*scale)),H=Math.max(1,Math.round(height*scale))
        if(behind.width!==W||behind.height!==H){behind.width=W;behind.height=H}
        const target=behind.getContext('2d')
        if(target){
          const sx=c.canvas.width/window.innerWidth,sy=c.canvas.height/window.innerHeight
          target.clearRect(0,0,W,H);target.drawImage(c.canvas,left*sx,top*sy,width*sx,height*sy,0,0,W,H)
          const style=behind.style
          style.left=(left-rect.left)/dx+'px';style.top='0';style.width=width/dx+'px';style.height=height/dy+'px';style.display='block'
        }else hide()
      }else hide()
      c.clearRect(left,top,width,height+1)
    }
    return {under,eraseEditor}
  }
  return {measure,hide,remove:()=>behind.remove()}
}// One environment and one landmark clock per window. Each chat is a clipped viewport.
const SPLIT_KEY='split-background-v1'
function splitOptions(value){
  const pin=value?.pin
  return {mode:value?.mode==='tile'?'tile':'wide',pin:Number.isInteger(pin)&&pin>=0&&pin<SCENES.length?pin:-1,
    animate:value?.animate!==false,interact:value?.interact!==false,echo:value?.echo!==false}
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
function windowPrints(){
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
    t.local.update({...a.env,enabled:!!(t.horizon&&a.env.enabled&&t.focused&&!a.claimed&&w>=236&&height>=210),w,height,H:t.horizon,empty:a.empty,box},t.part)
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
          Object.assign(dest.style,{left:(cut.x-v.x)*100/v.w+'%',top:(cut.y-v.y)*100/v.h+'%',width:cut.w*100/v.w+'%',height:cut.h*100/v.h+'%',opacity:t.art.empty?'.86':'.29'})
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
        if(!empty){ctx.fillStyle=a.options.base;ctx.globalAlpha=.67;ctx.fillRect(0,0,v.w,v.h);ctx.globalAlpha=1}
        sky.dataset.soraLayout='wide';sky.dataset.ready='1';t.last=cropKey;changed=true
      }
      if(!t.mark)t.mark=soraBrush(sky)
      const width=t.bounds.clientWidth,height=t.bounds.clientHeight
      const box={...t.box,bottom:t.landing?t.box.top+Math.min(195,height*.29):height}
      t.mark.update({...a.env,w:width,H:height,empty,box,enabled:enabled&&a.env.interact&&!t.art.claimed,
        project:(x,y)=>[(v.x+x*v.w/width)/w,(v.y+y*v.h/height)/h]})
    }
    g.live.update({...a.env,enabled,w,height:h,H:g.H,empty:true},g.part)
    if(changed)g.live.project()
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
    for(const {t} of entries)try{single(t)}catch{reset(t);t.sky.width=1}
  }
  function stage(){if(!disposed&&!document.hidden&&frame===null)frame=window.requestAnimationFrame(flush)}
  function cancel(){if(frame!==null)window.cancelAnimationFrame(frame);frame=null}
  return {stage,mount(t){tiles.add(t);return ()=>{
    if(shared)shared.views=shared.views.filter(v=>v.t!==t)
    tiles.delete(t);reset(t);t.art=null
    if(tiles.size)stage();else{cancel();close()}
  }},dispose(){disposed=true;cancel();close();for(const t of tiles)reset(t);tiles.clear()}}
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
    const empty=!!rail&&!surface.hasAttribute('data-chat-empty-owned')&&
      !rail.querySelector('[data-slot="aui_message-group"],[data-slot="aui_turn-pair"],[data-role="user"],[data-slot="aui_assistant-message-root"]')&&
      (!!rail.querySelector('[data-chat-empty-host]')||t.draft===true)
    if(empty!==t.blank){t.blank=empty;t.paint?.()}
  }
  resize.observe(t.bounds);owner.observe(surface,{attributes:true,attributeFilter:['data-chat-empty-owned','data-chat-landing']})
  t.inspect=check;check()
  return ()=>{rows.disconnect();resize.disconnect();owner.disconnect();t.inspect=null;rail=null}
}
function createWindowScene(){
  let layer=null,anim=null,serial=0,dead=false,blocked=false,checked=-Infinity
  const tiles=new Map()
  function geometry(){
    const ledges=[],reading=[],now=performance.now()
    if(now-checked>160){checked=now;blocked=!!document.querySelector('[aria-modal="true"],[role="menu"][data-state="open"],[role="dialog"][data-state="open"],[data-radix-popper-content-wrapper]')}
    for(const [id,t] of tiles){
      const b=t.box, r=t.el.getBoundingClientRect()
      if(!r.width||!r.height||!b||!t.el.isConnected)continue
      const k=r.width/t.width,j=r.height/t.height
      const x=r.left+k*b.left,y=r.top+j*b.top,width=b.width*k
      if(Number.isFinite(x+y+width)&&width>60&&y>0&&y<=window.innerHeight&&x+width>0&&x<window.innerWidth){
        const edge={id,x:x+8,y:y-1,width:width-16}
        ledges.push(edge);reading.push(t.reader.measure(t,r,edge))
      }else t.reader.hide()
    }
    return {width:window.innerWidth,height:window.innerHeight,ledges,reading,blocked:blocked||!ledges.length}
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
    anim.update(t.fx)
  }
  return {mount(t){const id='ledge-'+(++serial);tiles.set(id,t);return ()=>{tiles.delete(id);stage()}},stage,dispose(){dead=true;tiles.clear();release()}}
}
function activate(ctx){
  const pool=createWindowScene(),prints=windowPrints(),listeners=new Set(),scope=crypto.randomUUID()
  let ver=0,disposed=false,life=new AbortController()
  let attempt=null
  function readLayout(){try{return splitOptions(ctx.storage?.get(SPLIT_KEY,null))}catch{return splitOptions(null)}}
  function setLayout(delta){
    if(disposed)return
    const layout=splitOptions({...get().layout,...delta})
    let layoutError=false
    try{ctx.storage.set(SPLIT_KEY,layout);layoutError=JSON.stringify(ctx.storage.get(SPLIT_KEY,null))!==JSON.stringify(layout)}catch{layoutError=true}
    change({layout,layoutError})
  }
  let snapshot={layout:readLayout(),layoutError:false,point:readSource(ctx.storage),sample:null,local:null,paused:false,brush:true,hud:true,strength:1,epoch:0,now:Date.now(),visible:!document.hidden,saveError:false}
  const subscribe=notify=>{listeners.add(notify);return ()=>listeners.delete(notify)}
  const get=()=>snapshot
  function change(patch){if(disposed)return;snapshot={...snapshot,...patch};listeners.forEach(f=>f())}
  function select(point,demo=null,local=null,save=true){
    if(disposed)return
    life.abort();life=new AbortController();attempt=null
    let saveError=false
    if(save){
      const name=sourceName(point)
      try{ctx.storage.set(SOURCE_KEY,name);saveError=ctx.storage.get(SOURCE_KEY,null)!==name}catch{saveError=true}
    }
    change({point,local,sample:demo,saveError,epoch:++ver,now:Date.now()})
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
        const data=await (keyed?keyRequest(stop):weatherAt(s.point,stop))
        stop.throwIfAborted()
        if(disposed||get().epoch!==s.epoch)throw Error('changed')
        attempt={next:Date.now()+900000,data}
        return data
      }catch{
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
    React.useLayoutEffect(()=>{
      const el=node.current, surface=el?.closest('[data-chat-surface]'),bounds=surface?.querySelector('[data-slot="composer-bounds"]')
      if(!el?.closest('[data-slot="chat-overlay"]')||!bounds||!surface.contains(el)||disposed)return
      const sky=document.createElement('canvas');sky.setAttribute('aria-hidden','true')
      Object.assign(sky.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',zIndex:'-1'})
      const t=rec.current;Object.assign(t,{el,sky,bounds});bounds.appendChild(sky);t.reader=readingLayer(surface,bounds)
      const unprint=prints.mount(t)
      const leave=pool.mount(t),observer=new ResizeObserver(()=>t.paint?.());observer.observe(bounds)
      const unwatch=watchBlank(t,surface)
      function clean(){unprint();unwatch();observer.disconnect();leave();t.reader.remove();sky.remove();t.paint=null;t.sky=null}
      cleanups.add(clean);return ()=>{if(cleanups.delete(clean))clean()}
    },[])
    React.useLayoutEffect(()=>{
      const t=rec.current;if(!t.sky||disposed)return
      Object.assign(t,{width:tile.width,height:tile.height,box:tile.composer,focused:tile.focused,landing:tile.landing,scrolledUp:tile.scrolledUp,fx:effect(wx,dark,s.paused,s.strength)})
      const draft=tile.sessionId==null&&!tile.busy
      if(draft!==t.draft){t.draft=draft;t.inspect?.()}
      t.sky.dataset.soraSky=PACK[i].name;t.sky.dataset.soraView=variant<3?PACK[variant].name:SCENES[variant][0]
      t.paint=()=>{
        if(!t.sky)return
        const claimed=t.el.closest('[data-chat-surface]')?.hasAttribute('data-chat-empty-owned')
        const empty=!tile.busy&&!!(tile.landing||t.blank)&&!claimed
        t.sky.dataset.soraState=empty?'empty':'reading'
        const base=look<0&&variant===i?view.theme.colors.background:PACK[tone][dark?'darkColors':'colors'].background
        t.art={empty,claimed,mode:s.layout.mode,options:{clock,weather:wx,dark,variant,base},
          key:[i,variant,dark,base,Math.floor(s.now/60000),s.epoch,wx?.time,wx?.kind,wx?.cloud,wx?.dust,clock.phase,window.devicePixelRatio].join('|'),
          env:{enabled:s.brush&&!s.paused&&member(view.themeName)===i,animate:s.layout.animate,interact:s.layout.interact,echo:s.layout.echo,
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
    function air(name,v,limit){
      const warn=v!=null&&v>=limit
      const color=warn?PACK[tone][dark?'darkColors':'colors'].destructive:accent
      return h('span',{'data-sora-air':name,style:{...row,flex:'none',gap:tiny?3:5}},
        h('span',{style:label},name),h('strong',{style:{fontSize:tiny?12:13,fontWeight:750,background:'color-mix(in srgb,'+color+' 10%,'+panel+')',color,borderRadius:5,padding:tiny?'0 3px':'0 6px'}},fmt(v)))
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
      air(tiny?'PM10':'미세먼지',wx.pm10,81),air(tiny?'PM2.5':'초미세먼지',wx.pm25,36),
      h('span',{style:label},'µg/m³'),wide&&caption&&h('span',{style:{...label,marginLeft:4}},caption),wide&&icon)
    return h('div',{ref:node,'data-sora-tile':'',style:{position:'absolute',inset:0,pointerEvents:'none',userSelect:'none'}},
      h('style',null,readingCSS),
      show&&h('div',{'data-sora-weather-row':'',style:{position:'absolute',...(tile.landing?{top:10}:{bottom:Math.max(0,tile.height-tile.composer.top+16)}),right,display:'flex',alignItems:'stretch',gap:6,maxWidth:available}},
        h(site?'button':'div',{'data-sora-hud':'',title:detail,'aria-label':detail,...(site?{type:'button',onClick:openForecast}:{role:'group'}),
        style:{minWidth:0,'--sora-tone':accent,pointerEvents:site?'auto':'none',cursor:site?'pointer':'default',appearance:'none',boxSizing:'border-box',fontFamily:'inherit',
          background:panel,border:'1px solid color-mix(in srgb,'+accent+' 29%,'+panel+')',borderRadius:11,color:ink,
          display:'flex',flexDirection:wide?'row':'column',gap:wide?11:3,padding:tight?'4px 4px':tiny?'4px 7px':'5px 10px',lineHeight:'18px',textAlign:'left',fontSize:tiny?11:12,fontWeight:550,fontVariantNumeric:'tabular-nums',width:'max-content',maxWidth:space}},
          main,airRow),
        member(view.themeName)===i&&s.visible&&h(QuickScene,{target,variant,layout:s.layout,compact,accent,ink,panel,muted})))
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
  function QuickScene({target,variant,layout,compact,accent,ink,panel,muted}){
    const [scope,toggle]=React.useState(null),[error,fail]=React.useState('')
    const dialog=React.useRef(null),trigger=React.useRef(null)
    const {key,owner,look,revision}=target,pinned=layout.mode==='wide'&&layout.pin>=0
    const enabled=pinned||!!key
    const identity=JSON.stringify([key,revision,layout.mode,layout.pin,look])
    const open=scope===identity
    React.useLayoutEffect(()=>{if(scope!==null&&!open)toggle(null)},[scope,open])
    const end=()=>{dialog.current?.close();toggle(null);trigger.current?.focus({preventScroll:true})}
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
    const name=SCENES[variant][1]
    const border='1px solid color-mix(in srgb,'+accent+' 29%,'+panel+')'
    const control={background:panel,border,borderRadius:10,pointerEvents:'auto',color:accent,cursor:'pointer',fontFamily:'inherit',fontSize:12,fontWeight:650,display:'inline-flex',gap:5,alignItems:'center',justifyContent:'center',lineHeight:1.25,whiteSpace:'nowrap',boxSizing:'border-box',padding:0}
    return h(React.Fragment,null,
      h('button',{ref:trigger,type:'button','data-sora-pick':'','aria-label':'배경 변경','aria-haspopup':'dialog','aria-expanded':open,title:'배경 변경 · '+name,
        style:{...control,width:compact?32:64,flex:'none',minHeight:30,alignSelf:'stretch','--sora-tone':accent},
        onClick:e=>{e.stopPropagation();if(!disposed){fail('');toggle(identity)}}},
        h('svg',{'aria-hidden':true,width:17,height:17,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.7,strokeLinejoin:'round',strokeLinecap:'round'},h('path',{d:'M4 4h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM3 16l5-5 4 4 3-3 6 6M16 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0Z'})),!compact&&'배경'),
      open&&h('dialog',{ref:dialog,role:'dialog','aria-modal':true,'aria-label':'배경 변경','data-sora-gallery':'',
        onCancel:e=>{e.preventDefault();end()},onClick:e=>{e.stopPropagation();if(e.target===dialog.current){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)end()}},
        style:{pointerEvents:'auto',position:'fixed',inset:0,margin:'auto',width:'min(646px,94vw)',maxWidth:'94vw',maxHeight:'min(86vh,710px)',padding:0,border,borderRadius:18,background:panel,color:ink,fontFamily:'inherit',boxSizing:'border-box',overflow:'auto',overscrollBehavior:'contain',boxShadow:'0 16px 56px #06142738','--sora-tone':accent}},
        h('div',{style:{position:'sticky',top:0,background:panel,padding:'14px 16px 10px',zIndex:1,borderBottom:border}},
          h('div',{style:{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8}},h('strong',{style:{fontSize:17}},'배경 변경'),h('button',{type:'button',onClick:end,style:{...control,padding:'6px 11px'}},'닫기')),
          h('div',{style:{color:muted,fontSize:12,lineHeight:1.5,marginTop:4,overflowWrap:'anywhere'}},pinned?'이 기기의 통합 배경 · 고정':key?sceneOwnerLabel(owner)+' · 이 기기에 저장':'대화의 연결과 프로필을 확인할 수 없어 미리보기만 가능합니다.','  /  ',name),
          error&&h('div',{role:'alert',style:{fontSize:12,marginTop:5}},error)),
        h('div',{style:{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,124px),1fr))',padding:14,gap:10}},
          SCENES.map(([id],index)=>h(SceneButton,{key:id,index,selected:index===variant,disabled:!enabled,chooseScene:choose}))),
        h('div',{style:{padding:'0 14px 14px',display:'flex',alignItems:'center',flexWrap:'wrap',gap:10}},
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
      line(...[['animate','랜드마크 자동 움직임'],['interact','마우스 상호작용'],['echo','풍경 연쇄 효과']].map(([id,name])=>h('label',{key:id,style:{display:'inline-flex',alignItems:'center',gap:6,cursor:'pointer'}},h('input',{type:'checkbox',checked:layout[id],onChange:e=>setLayout({[id]:e.target.checked})}),name))),
      sub('연쇄 효과는 랜드마크를 조작한 뒤 잠깐 나타납니다. 세 옵션은 이 기기의 소라 창에 공통으로 저장됩니다. 비·눈의 커서 효과는 그대로입니다.'),
      s.layoutError&&h('div',{role:'alert'},'저장하지 못해 이 창에만 적용했습니다.'),
      heading('이 창의 날씨'),h('div',{role:'status'},disabled?'먼저 외관에서 소라 테마를 선택하세요.':status||(wx?wx.label+' · '+report(wx,clock).join(' / '):'연결 안 됨 · 기기 시각으로 하늘만 표시')),
      wx?.offline&&sub(offlineCaption(wx,s.now)),
      wx&&!wx.demo&&!wx.offline&&sub(`현지 날씨 ${stamp(wx.time,wx.offset)} · 대기 ${stamp(wx.airTime,wx.offset)} · ${wx.pm10==null||wx.pm25==null?'일부 대기 정보 없음':wx.dust?'먼지 효과 켜짐':'먼지 효과 없음'}`),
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
      heading('날씨 시연 · 자동 연결 끄기'),line(...[['맑음','none'],['비','rain'],['눈','snow'],['먼지','none',true],['비와 먼지','rain',true]].map(([name,k,d])=>act(name,()=>select(null,sample(k,d)),false,disabled))),sub('시연에서 실제 날씨로 돌아가려면 위에서 지역을 다시 연결하세요.'))
  }
  function pulse(){if(!document.hidden)change({now:Date.now(),visible:true})}
  ctx.addEventListener(window,'storage',e=>{if(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+SPLIT_KEY)change({layout:readLayout(),layoutError:false});if(e.key==='hermes.plugin.'+THEME.name+'.'+SOURCE_KEY||e.key===null){if(e.newValue==null)select(null,null,null,false);else syncSource();return}const key=keyFor(owners?.get?.());if(key&&(e.key===null||e.key==='hermes.plugin.'+THEME.name+'.'+key))change({})})
  ctx.addEventListener(window,'resize',prints.stage)
  ctx.setInterval(pulse,30000)
  ctx.addEventListener(document,'visibilitychange',()=>document.hidden?change({visible:false}):pulse())
  ctx.onDispose(()=>{disposed=true;attempt=null;life.abort();snapshot={...snapshot,local:null,sample:null,point:null};for(const fn of cleanups)fn();cleanups.clear();pool.dispose();prints.dispose();listeners.clear()})
  ctx.register({id:'weather',area:SDK.CHAT_OVERLAY_AREA,render:Overlay})
  ctx.registerSettingsPage({id:'sky',title:'소라 · 창가의 날씨',icon:'cloud',render:Settings})
  ctx.register({id:'sora-settings',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.settings',label:'소라: 날씨 연결 및 효과 설정',run:()=>SDK.host.navigate(SDK.pluginSettingsHref(THEME.name))}})
  ctx.register({id:'sora-pause',area:SDK.PALETTE_AREA,data:{id:'newmeta-sora.pause',label:'소라: 움직임 정지 또는 재개',run:()=>change({paused:!get().paused})}})
}
export default {
  id: THEME.name, name: THEME.label, version:'1.5.3',description:'테마 선택 시 GeoJS IP 지역 추정과 Open-Meteo 날씨 조회가 시작됩니다. 설정에서 해제할 수 있습니다.',defaultEnabled:false,
  register(ctx){
    for(const data of PACK)ctx.register({id:data.name,area: SDK.THEMES_AREA,data})
    if(SDK.CHAT_OVERLAY_AREA&&SDK.useChatOverlay&&SDK.useTheme&&SDK.useQuery&&SDK.PALETTE_AREA&&SDK.pluginSettingsHref&&ctx.registerSettingsPage&&ctx.addEventListener&&ctx.onDispose&&ctx.setInterval)activate(ctx)
  }
}
