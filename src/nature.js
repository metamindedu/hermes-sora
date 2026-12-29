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