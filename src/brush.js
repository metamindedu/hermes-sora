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