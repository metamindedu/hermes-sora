import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+readFileSync(new URL('weather-land.js',import.meta.url),'utf8'),scope)
const kinds=['forest','village','mill','fuji']
const sizes=[[320,1440],[392,392],[840,600],[1440,320],[1440,1080]]
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`)

// Project actual marks through a non-uniform parent tile, then undo only the
// parent projection. No backing canvas, browser globals, clock or timers.
function frame(kind,u,{w=840,H=600,day=true,season='winter',wind,storm,refill,alpha=.38}={}){
  const tile=[1.25,0,0,1.75,-282,15],stack=[],marks=[]
  let m=tile,path,center
  function xy(x,y){
    const [a,b,c,d,e,f]=m
    return [(x*a+y*c+e+282)/1.25,(x*b+y*d+f-15)/1.75]
  }
  function add(...p){for(let i=0;i<p.length;i+=2)path.push(xy(p[i],p[i+1]))}
  function mark(col,stroke=false){
    assert.ok(path.length&&c.globalAlpha>=0&&c.globalAlpha<=alpha)
    assert.match(col,/^#[a-f0-9]{6}([a-f0-9]{2})?$/i)
    marks.push({col,stroke,path,center,alpha:c.globalAlpha})
  }
  const c={
    globalAlpha:alpha,lineWidth:3,lineCap:'square',fillStyle:'#123456',strokeStyle:'#654321',
    save(){stack.push([m,this.globalAlpha,this.lineWidth,this.lineCap,this.fillStyle,this.strokeStyle])},
    restore(){[m,this.globalAlpha,this.lineWidth,this.lineCap,this.fillStyle,this.strokeStyle]=stack.pop()},
    translate(x,y){const [a,b,c,d,e,f]=m;m=[a,b,c,d,e+a*x+c*y,f+b*x+d*y]},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){path=[];center=undefined},closePath(){},moveTo:add,lineTo:add,quadraticCurveTo:add,bezierCurveTo:add,
    ellipse(x,y,a,b,r,start,end){
      assert.ok(a>0&&b>0&&r===0&&end>start);center=xy(x,y);add(x-a,y-b,x+a,y-b,x+a,y+b,x-a,y+b)
    },
    fill(){mark(this.fillStyle)},stroke(){assert.ok(this.lineWidth>0);mark(this.strokeStyle,true)}
  }
  scope.paintWeatherLand(c,Object.freeze({kind,w,H,day,season,wind,storm,refill}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,tile)
  assert.deepEqual([c.globalAlpha,c.lineWidth,c.lineCap,c.fillStyle,c.strokeStyle],[alpha,3,'square','#123456','#654321'])
  return marks
}
const shapes=marks=>marks.map(m=>m.path)
const strokes=marks=>marks.filter(m=>m.stroke)
const span=(path,axis=0)=>Math.max(...path.map(p=>p[axis]))-Math.min(...path.map(p=>p[axis]))

test('전역 함수 하나, 잘못된 풍경·시간·크기는 무시',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintWeatherLand'])
  for(const kind of ['seoul','lake','plum',undefined])assert.deepEqual(frame(kind,.45),[])
  for(const t of [-.01,1.01,NaN,Infinity,'0'])assert.deepEqual(frame('mill',t),[])
  for(const key of ['w','H'])for(const value of [0,-1,Infinity,NaN])assert.deepEqual(frame('fuji',.45,{[key]:value}),[])
})

test('대표컷은 결정적이며 야간에도 같은 위치, 부모의 완전 투명 상태를 존중',()=>{
  const set=new Set()
  for(const kind of kinds){
    const shot=frame(kind,.45),night=frame(kind,.45,{day:false})
    assert.ok(shot.some(m=>m.alpha>.27));assert.deepEqual(shot,frame(kind,.45))
    assert.notDeepEqual(shot,night);assert.deepEqual(shapes(shot),shapes(night))
    assert.ok(frame(kind,.45,{alpha:0}).every(m=>m.alpha===0))
    set.add(JSON.stringify(shapes(shot)))
  }
  assert.equal(set.size,4)
})

test('10초 전 구간, 가로·세로 양방향 바람: 화면과 날개 궤도, 오층탑, 들길 경계',()=>{
  for(const [w,H] of sizes)for(const wind of [-40,40])for(const scene of [...kinds,'refill']){
    const F=Math.min(.251*H,.27*w),cx=.419*w-.013*F,cy=.679*H-.809*F
    const refill=scene==='refill',kind=refill?'forest':scene
    for(let i=0;i<=100;i++){
      const marks=frame(kind,i/100,{w,H,wind,storm:true,refill,season:wind>0?'autumn':'off'})
      const label=`${scene} ${w}×${H} ${wind} @${i}`
      assert.ok(marks.length>0&&marks.length<=336,label)
      for(const {path} of marks)for(const [x,y] of path){
        assert.ok(x>=0&&x<=w+1e-7&&y>.12*H&&y<.91*H,`${label}: ${x},${y}`)
        if(kind==='mill')assert.ok(Math.hypot(x-cx,y-cy)>.70*F,label)
        if(kind==='village')assert.ok((x<.406*w||x>.594*w)&&y>.66*H,label)
        if(kind==='fuji')assert.ok(x<.68*w&&wind*(x-.392*w)>0,label)
      }
    }
  }
})

test('솔숲: 원래 솔가지에 쌓인 한 덩이 → 낙하·분해와 반동 → 같은 자리에 다시 쌓임',()=>{
  const fore=(u,refill=false)=>frame('forest',u,{refill})
  const cap=marks=>marks.find(m=>m.col==='#f7fcff'&&m.path.length>5)?.path
  const grains=marks=>marks.filter(m=>m.path.length===4&&!m.center)
  const tip=marks=>strokes(marks)[0].path.at(-1)[1]
  for(const [w,H] of sizes){
    const [x,y]=strokes(frame('forest',.45,{w,H}))[0].path[0]
    near(x,w-.87*Math.min(.201*w,.37*H));near(y,.555*H+.14*Math.min(.19*H,.284*w))
  }
  const loaded=fore(.1),mid=fore(.45),empty=fore(.95),half=fore(.45,true),full=fore(1,true)
  assert.ok(cap(mid)[0][1]>cap(loaded)[0][1]+24)
  assert.ok(grains(mid).length>=20&&!cap(empty)&&!grains(empty).length)
  assert.ok(tip(loaded)>tip(empty)+9&&tip(fore(.36))<tip(empty)-5&&tip(fore(.435))>tip(empty))
  assert.ok(!cap(fore(0,true))&&grains(half).length>4&&span(cap(half))<span(cap(full)))
  assert.deepEqual(full,loaded);assert.deepEqual(fore(.45,'true'),mid)
})

test('들녘: 두 밭에 고정된 줄기가 바람이 닿는 순서대로 눕고 일어남',()=>{
  for(const wind of [-35,35]){
    const plot=u=>strokes(frame('village',u,{wind,season:'summer'})).map(m=>m.path)
    const early=plot(.26),late=plot(.62),end=plot(.96)
    assert.deepEqual(early.map(p=>p[0]),end.map(p=>p[0]))
    const bend=([a,,b])=>Math.sign(wind)*(b[0]-a[0])
    const mean=(plants,upwind)=>{
      const group=plants.filter(([a])=>((a[0]-420)*wind<0)===upwind)
      return group.reduce((n,p)=>n+bend(p),0)/group.length
    }
    assert.ok(mean(early,true)>mean(early,false)+12&&mean(late,false)>mean(late,true)+12)
    assert.ok(end.every(p=>Math.abs(bend(p))<11))
  }
  assert.notDeepEqual(shapes(frame('village',.45,{wind:0})),shapes(frame('village',.45,{wind:0,storm:true})))
})

test('풍차: 오른쪽 농가 용마루에 두 발을 고정한 뒤 고개를 숙이고 듦',()=>{
  for(const [w,H] of sizes){
    const pose=u=>frame('mill',u,{w,H}),roof=pose(.45)[3].path
    const feet=marks=>strokes(marks).filter((m,i)=>i%2===0).map(m=>m.path.at(-1))
    const beak=marks=>marks.find(m=>!m.stroke&&m.path.length===3).path[1]
    const down=pose(.62),up=pose(.83)
    assert.ok(feet(pose(.12))[0][1]<roof[0][1]-.14*H)
    assert.deepEqual(feet(down),feet(up))
    for(const [x,y] of feet(down)){near(y,roof[0][1]);assert.ok(x>roof[0][0]&&x<roof[1][0]&&x>.875*w)}
    assert.ok(beak(down)[1]>beak(up)[1]+.014*Math.min(w,H))
  }
})

test('후지산: 각 방향의 정상 윤곽에서 출발해 능선을 내려가며 얇아지고 흩어짐',()=>{
  for(const wind of [-40,40]){
    const plume=u=>frame('fuji',u,{wind}),first=plume(.04),peak=plume(.45),end=plume(.94)
    const F=Math.min(840*.414,600*.357),[x,y]=first[0].path[0]
    near(x,840*.392+F*(wind>0?.059:-.044));near(y,600*.669-F*(wind>0?.981:.996))
    assert.ok(span(peak[0].path)>2*span(first[0].path))
    assert.ok(end[0].path[0][1]>y+.12*F&&span(end[0].path)<.33*span(peak[0].path))
    assert.ok(peak.filter(m=>m.path.length===4).length>20&&end.length<peak.length/2)
    assert.ok(end[0].alpha<peak[0].alpha*.25)
  }
})
