import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const read=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const kinds=Array.from(vm.runInNewContext(read('landscape')+';SCENES'),r=>r[0])
const special=Object.keys(vm.runInNewContext(read('calendar')+';SORA_OCCASIONS'))
const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+['coda-time','story-art','coda-nature','coda-city','mementos'].map(read).join('\n'),scope)
const story=vm.runInNewContext(read('story-art')+';storyArt')

// Project actual painted paths, including the control hull and the ellipse
// stroke, through a caller's offset, non-square tile transform. No canvas API
// for reading pixels, measuring the backing store or placing text is supplied.
function frame(kind,step,u=0,w=840,H=600,{day=true,season='spring',alpha=.37,source=false}={}){
  const initial=[1.5,0,0,1.25,-112,-35],stack=[],points=[],inks=[],arcs=[],origins=[]
  let m=initial,path=[]
  function xy(x,y){const [a,b,c,d,e,f]=m;return [(a*x+c*y+e+112)/1.5,(b*x+d*y+f+35)/1.25]}
  function add(...p){for(let i=0;i<p.length;i+=2)path.push(xy(p[i],p[i+1]))}
  function paint(col){
    assert.match(col,/^#[a-f0-9]{6}([a-f0-9]{2})?$/i)
    assert.ok(c.globalAlpha>=0&&c.globalAlpha<=alpha&&path.length)
    inks.push([col,c.globalAlpha]);points.push(...path)
  }
  const c={
    globalAlpha:alpha,lineCap:'butt',lineWidth:1,
    save(){stack.push([m,this.globalAlpha,this.lineCap,this.lineWidth,this.strokeStyle,this.fillStyle])},
    restore(){[m,this.globalAlpha,this.lineCap,this.lineWidth,this.strokeStyle,this.fillStyle]=stack.pop()},
    translate(x,y){const [a,b,c,d,e,f]=m;origins.push(xy(x,y));m=[a,b,c,d,e+a*x+c*y,f+b*x+d*y]},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    rect(){},clip(){},beginPath(){path=[]},closePath(){},moveTo:add,lineTo:add,quadraticCurveTo:add,bezierCurveTo:add,
    ellipse(x,y,a,b,r,start,end){
      // A vanishing arc may reach zero radius at a phase boundary.
      assert.ok(a>=0&&b>=0&&Number.isFinite(r+start+end))
      arcs.push(xy(x,y))
      add(x-a,y-b,x+a,y+b)
    },
    fillRect(x,y,a,b){path=[];add(x,y,x+a,y+b);this.fill()},
    fill(){paint(this.fillStyle)},stroke(){
      { // Compare the same stroke envelope on both sides of the cut.
        const d=this.lineWidth/2,dx=Math.hypot(m[0],m[2])*d/1.5,dy=Math.hypot(m[1],m[3])*d/1.25
        path=path.flatMap(([x,y])=>[[x-dx,y-dy],[x+dx,y+dy]])
      }
      paint(this.strokeStyle)
    }
  }
  const draw=source?story:scope.paintMemento
  draw(c,Object.freeze({kind,step,w,H,day,season}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,initial);assert.equal(c.globalAlpha,alpha)
  if(!source){assert.equal(c.lineCap,'butt');assert.equal(c.lineWidth,1)}
  return {points,inks,arcs,origins}
}

test('only the ordinary chapters, no drawing at invalid sizes or progress',()=>{
  assert.equal(typeof scope.paintMemento,'function')
  assert.equal(special.length,8)
  for(const kind of [...special,'unknown'])for(const step of [0,1,2])assert.deepEqual(frame(kind,step).inks,[])
  for(const step of [-1,3,'1',null])assert.deepEqual(frame('plum',step).inks,[])
  for(const n of [0,-3,Infinity,NaN]){
    assert.deepEqual(frame('forest',1,0,n,320).inks,[]);assert.deepEqual(frame('seoul',0,0,320,n).inks,[])
  }
  for(const u of [-.1,1.1,Infinity,NaN])assert.deepEqual(frame('lake',2,u).inks,[])
})

test('all 36 endings are deterministic, animated, respect inherited opacity and terminate',()=>{
  const shapes=new Set()
  for(const kind of kinds)for(const step of [0,1,2]){
    const a=frame(kind,step,.13),b=frame(kind,step,.54),night=frame(kind,step,.13,840,600,{day:false})
    assert.deepEqual(a,frame(kind,step,.13));assert.ok(a.points.length&&b.points.length,kind)
    assert.notDeepEqual(a.points,b.points,kind);assert.notDeepEqual(a.inks,night.inks,kind)
    assert.equal(frame(kind,step,1).inks.length,0)
    assert.ok(frame(kind,step,.65,840,600,{alpha:0}).inks.every(([,alpha])=>alpha===0))
    shapes.add(JSON.stringify([a.points,b.points]))
  }
  assert.equal(shapes.size,36)
})

test('portrait, square, wide and panoramic cuts: upper sky, lower veil and mill sails remain clear',()=>{
  for(const [w,H] of [[236,860],[499,499],[500,320],[840,600],[2560,420]]){
    const F=Math.min(.251*H,.27*w),cx=.419*w-.013*F,cy=.679*H-.809*F
    for(const kind of kinds)for(const step of [0,1,2])for(let i=0;i<=36;i++){
      const {points}=frame(kind,step,i/36,w,H,{day:i%2===0,season:i%2?'autumn':'winter'})
      const bad=points.find(([x,y])=>!(x>=0&&x<=w&&y>=.12*H&&y<=.88*H)||
        (kind==='mill'&&Math.hypot(x-cx,y-cy)<.70*F))
      assert.ok(!bad,`${kind}/${step} ${w}×${H} @${i}/36: ${bad}`)
    }
  }
})

// At a cut the submerged silhouette must continue from its actual screen
// position. An identical new ring at the splash point is not a continuation.
test('seamless cut at 10s: animals have already moved beyond the jump before the coda',()=>{
  for(const [w,H] of [[320,640],[910,510]])for(const kind of ['lake','jeju'])for(const step of [0,1,2]){
    const a=frame(kind,step,1,w,H,{source:true}),b=frame(kind,step,0,w,H)
    assert.deepEqual(a.points,b.points);assert.deepEqual(a.inks,b.inks)
    assert.equal(b.arcs.length,0);assert.equal(b.origins.length,2*(step+1))
    assert.ok(b.points.every(([,y])=>y>.75*H));assert.equal(scope.chapterOpacity(kind,1,true),1)
    assert.equal(scope.chapterOpacity(kind,1,false),0)
    const hit=scope.swimLane(kind,w,H,step===2,step).entry
    assert.equal(10000+scope.codaTime(kind,step)-hit,kind==='jeju'?12000:6600)
  }
})
test('the three westbound swimmers and their last ripple stay off the basalt promontory',()=>{
  for(const [w,H] of [[236,860],[340,460],[840,600],[1200,630],[2560,420]]){
    for(let j=0;j<102;j++){
      const p=frame('jeju',2,j/102,w,H).points
      assert.ok(p.length&&p.every(([x,y])=>x>.55*w&&y>.74*H),`${w}×${H}, ${j}`)
    }
  }
})

test('Jeju: quiet below surface, moving fin, separate flukes and only a brief final ripple',()=>{
  const cut=t=>frame('jeju',0,(t-4.1)/7.9)
  const y=600*.813,fin=cut(5),arch=cut(7.8),tail=cut(9.3),settle=cut(11)
  assert.ok(fin.points.some(p=>p[1]<y-7));assert.ok(arch.origins[0][0]<fin.origins[0][0]-18)
  assert.ok(tail.points.some(p=>p[1]<y-13));assert.equal(tail.arcs.length,0)
  for(const a of [fin,arch,tail])assert.equal(a.arcs.length,0)
  assert.equal(settle.arcs.length,2);assert.ok(settle.inks[0][1]>cut(11.9).inks[0][1])
  const lake=frame('lake',0,.5);assert.equal(lake.arcs.length,0);assert.ok(lake.points.every(p=>p[1]>600*.787))
})
