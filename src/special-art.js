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
