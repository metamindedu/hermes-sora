import assert from 'node:assert/strict'
import {test} from 'node:test'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const code=readFileSync(new URL('weather-shore.js',import.meta.url),'utf8')
const world=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+code,world)
const kinds=['lake','plum','jeju','palace']
const sizes=[[320,1440],[320,320],[640,800],[840,600],[1440,320]]
const seasons=['spring','summer','autumn','winter','off']
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} ≠ ${b}`)

// No backing store. Project painted paths (including their control points)
// through a cropped, non-uniform parent tile and undo just the parent transform.
function frame(kind,u,{w=840,H=600,wind,season='spring',day=true,alpha=.37}={}){
  const tile=[2,0,0,1.5,-170,13],stack=[],marks=[]
  const initial={globalAlpha:alpha,fillStyle:'old',strokeStyle:'old',lineWidth:3,lineCap:'butt'}
  let m=tile,points,arc
  function xy(x,y){
    const [a,b,c,d,e,f]=m
    return [(a*x+c*y+e+170)/2,(b*x+d*y+f-13)/1.5]
  }
  function add(...p){for(let j=0;j<p.length;j+=2)points.push(xy(p[j],p[j+1]))}
  function record(color,stroke=false){
    assert.ok(c.globalAlpha>=0&&c.globalAlpha<=alpha&&points.length)
    assert.match(color,/^#[a-f0-9]{6}([a-f0-9]{2})?$/i)
    marks.push({color,points,arc,stroke,alpha:c.globalAlpha})
  }
  const c={...initial,
    save(){stack.push([m,Object.fromEntries(Object.keys(initial).map(k=>[k,this[k]]))])},
    restore(){const [matrix,state]=stack.pop();m=matrix;Object.assign(this,state)},
    translate(x,y){const [a,b,c,d,e,f]=m;m=[a,b,c,d,e+a*x+c*y,f+b*x+d*y]},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){points=[];arc=undefined},closePath(){},moveTo:add,lineTo:add,quadraticCurveTo:add,bezierCurveTo:add,
    ellipse(x,y,rx,ry,r,start,end){
      assert.ok(rx>0&&ry>0&&r===0&&end>start)
      arc=xy(x,y);add(x-rx,y-ry,x+rx,y-ry,x+rx,y+ry,x-rx,y+ry)
    },
    fill(){record(this.fillStyle)},stroke(){assert.ok(this.lineWidth>0);record(this.strokeStyle,true)}
  }
  world.paintWeatherShore(c,Object.freeze({w,H,kind,day,season,storm:false,wind}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,tile)
  for(const [k,v] of Object.entries(initial))assert.equal(c[k],v)
  return marks
}
const shape=p=>p.map(m=>m.points)
const bounds=marks=>{
  const points=marks.flatMap(m=>m.points),x=points.map(p=>p[0]),y=points.map(p=>p[1])
  return {left:Math.min(...x),right:Math.max(...x),top:Math.min(...y),bottom:Math.max(...y)}
}
const width=m=>bounds([m]).right-bounds([m]).left

test('물가 그림 한 개만 노출하고 범위 밖의 입력은 그리지 않는다',()=>{
  assert.deepEqual(Object.keys(world).sort(),['Date','paintWeatherShore'])
  for(const kind of ['forest','mill','fuji','other',undefined])assert.deepEqual(frame(kind,.45),[])
  for(const t of [-1,NaN,Infinity,1.01,undefined])assert.deepEqual(frame('lake',t),[])
  for(const v of [0,-1,NaN,Infinity])for(const k of ['w','H'])assert.deepEqual(frame('jeju',.45,{[k]:v}),[])
})

test('대표컷은 네 가지이며 재탐색·다른 타일의 감쇠와 독립적이다',()=>{
  const frames=new Set()
  for(const kind of kinds){
    const first=frame(kind,.45),full=frame(kind,.45,{alpha:1})
    frame(kind,.95,{wind:-40,day:false});frame(kind,.06,{wind:40})
    assert.deepEqual(first,frame(kind,.45,{wind:NaN}))
    assert.deepEqual(shape(first),shape(full))
    assert.ok(first.every((mark,i)=>Math.abs(mark.alpha-full[i].alpha*.37)<1e-9))
    assert.ok(frame(kind,.45,{alpha:0}).every(mark=>mark.alpha===0))
    frames.add(JSON.stringify(shape(first)))
  }
  assert.equal(frames.size,4)
})

test('10초를 10 fps로 확인: 320~1440 세로·가로에서 움직임과 조작 여백 유지',()=>{
  for(const [i,[w,H]] of sizes.entries())for(const kind of kinds){
    let last
    for(let j=0;j<=100;j++){
      const marks=frame(kind,j/100,{w,H,day:i%2===0,wind:i%2?-40:40,season:seasons[i]})
      const box=bounds(marks),label=`${kind} ${w}×${H} ${j}/100: ${JSON.stringify(box)}`
      assert.ok(marks.length<=120&&marks.some(m=>m.alpha>.12),label)
      assert.ok(box.left>=0&&box.right<=w&&box.top>=.12*H&&box.bottom<=.88*H,label)
      const active=shape(marks.filter(m=>m.alpha>.02))
      assert.notDeepEqual(active,last,label);last=active
    }
  }
})

test('호수: 착수 뒤 날개가 낮아지고 물길은 같은 자리에서 길어진다',()=>{
  for(const [w,H] of sizes){
    const draw=t=>frame('lake',t,{w,H}),s=Math.min(w,H)/100
    const head=t=>draw(t).find(m=>m.color==='#14615b').arc
    const wake=t=>draw(t).filter(m=>m.color==='#233c4e65')
    assert.ok(head(.1)[1]<head(.45)[1]-.11*H)
    assert.ok(head(.45)[0]<head(.85)[0]&&head(.85)[0]<.61*w)
    assert.ok(Math.abs(head(.45)[1]-head(.85)[1])<s)
    // Track the blue wing patch itself: the head stays above the folded tip.
    const tip=t=>draw(t).find(m=>m.color==='#456faf').points[0][1]
    assert.ok(tip(.34)<tip(.69)-2*s)
    assert.equal(wake(.23).length,0);assert.equal(wake(.45).length,2)
    near(bounds(wake(.45)).left,bounds(wake(.89)).left)
    assert.ok(width(wake(.89)[0])>.14*w&&width(wake(.89)[0])>width(wake(.45)[0]))
  }
})

test('자두빛: 오른쪽 가지에서 합쳐진 물방울이 아래 꽃·잎을 거쳐 떨어진다',()=>{
  const cuts=new Set()
  for(const season of seasons){
    const draw=t=>frame('plum',t,{season}),drops=t=>draw(t).filter(m=>m.color==='#73b8c9')
    const first=draw(.45);cuts.add(JSON.stringify(first))
    assert.ok(first.some(m=>m.stroke&&Math.abs(m.points[0][0]-(842-840*.29))<1e-6&&m.points[0][1]===210))
    assert.equal(drops(.22).length,3);assert.equal(drops(.45).length,2)
    assert.ok(drops(.16)[0].arc[0]>drops(.42)[0].arc[0])
    assert.ok(drops(.45)[0].arc[1]<drops(.55)[0].arc[1])
    assert.ok(drops(.55)[0].arc[1]<drops(.95)[0].arc[1]-60)
  }
  assert.equal(cuts.size,4);assert.deepEqual(frame('plum',.45,{season:'off'}),frame('plum',.45))
})

test('제주: 바람을 따라 먼 비가 걷히고 등대 아래 현무암에 빛이 옮겨 간다',()=>{
  for(const wind of [-40,undefined,40]){
    const draw=t=>frame('jeju',t,{wind}),rain=t=>draw(t).filter(m=>m.stroke)
    const dir=wind<0?-1:1
    assert.ok((bounds(rain(.68)).left-bounds(rain(.15)).left)*dir>50)
    assert.ok(rain(.45).every(m=>(m.points.at(-1)[0]-m.points[0][0])*dir>0))
    assert.ok(bounds(rain(.45)).left>.36*840&&bounds(rain(.45)).bottom<.65*600)
    assert.equal(rain(.92).length,0)
    const rock=t=>draw(t).filter(m=>m.color==='#96c5c9')
    assert.deepEqual(shape(rock(.38)),shape(rock(.71)))
    assert.ok((rock(.38)[0].alpha-rock(.71)[0].alpha)*dir>0)
    assert.ok(bounds(rock(.45)).right<.42*840&&bounds(rock(.45)).top>.65*600)
  }
})

test('경회루: 양발에서 시작한 두 파문이 교차하고 연잎이 기울며 왜가리가 떠난다',()=>{
  const draw=t=>frame('palace',t),rings=t=>draw(t).filter(m=>m.stroke&&m.arc&&m.color!=='#233c4e98')
  const feet=draw(.28).filter(m=>m.stroke&&!m.arc&&m.color==='#233c4e').map(m=>m.points.at(-1))
  const crossed=rings(.45)
  assert.equal(rings(.28).length,0);assert.equal(rings(.32).length,1)
  assert.equal(crossed.length,2);assert.equal(rings(.64).length,0)
  for(const [j,m] of crossed.entries()){
    near(m.arc[0],feet[j][0]);near(m.arc[1],feet[j][1]);near(m.arc[0],rings(.5)[j].arc[0])
    assert.ok(width(m)<width(rings(.5)[j]))
  }
  const gap=crossed[1].arc[0]-crossed[0].arc[0],r=width(crossed[0])/2,R=width(crossed[1])/2
  assert.ok(Math.abs(r-R)<gap&&gap<r+R)
  const pad=t=>draw(t).find(m=>m.color==='#317866').arc
  assert.ok(Math.abs(pad(.45)[1]-pad(.36)[1])>1)
  const eye=t=>draw(t).find(m=>m.color==='#e79535').arc
  assert.ok(eye(.2)[1]>eye(.45)[1]&&eye(.45)[1]>eye(.85)[1]+150&&eye(.45)[0]<eye(.85)[0])
})
