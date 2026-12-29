import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const source=readFileSync(new URL('special-art.js',import.meta.url),'utf8')
const sandbox=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+source,sandbox)
const events='fireworks kite balloons harvest star meteor cranes fireflies'.split(' ')
const kinds='lake forest plum seoul busan manhattan village mill jeju palace paris fuji'.split(' ')

// Record world-space paths, including the caller's CSS-to-tile transform. Canvas
// state is stacked; the current path is deliberately NOT part of save/restore.
function frame(event,u,{kind='lake',day=true,w=840,H=600,alpha=.37,offset=0,scale=1}={}){
  const stack=[],points=[],paints=[],origins=[],ellipses=[]
  const initial={globalAlpha:alpha,fillStyle:'none',strokeStyle:'none',lineWidth:2,lineCap:'butt',lineJoin:'bevel'}
  const start=[scale,0,0,scale,-offset*scale,0]
  let m=start,first=0
  function point(x,y){
    const [a,b,c,d,e,f]=m
    points.push([a*x+c*y+e,b*x+d*y+f])
  }
  function curve(...args){for(let i=0;i<args.length;i+=2)point(args[i],args[i+1])}
  function state(){return Object.fromEntries(Object.keys(initial).map(k=>[k,ctx[k]]))}
  function paint(col,mode){
    assert.ok(col&&col!=='none'&&points.length>first)
    assert.ok(ctx.globalAlpha>=0&&ctx.globalAlpha<=alpha)
    paints.push([col.stops??col,ctx.globalAlpha,mode,first,points.length])
  }
  const ctx={...initial,
    save(){stack.push([m,state()])},
    restore(){const [matrix,saved]=stack.pop();m=matrix;Object.assign(this,saved)},
    translate(x,y){const [a,b,c,d,e,f]=m;m=[a,b,c,d,a*x+c*y+e,b*x+d*y+f];origins.push(m.slice(4))},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(t){const [a,b,c,d,e,f]=m,x=Math.cos(t),y=Math.sin(t);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){first=points.length},closePath(){},moveTo:point,lineTo:point,quadraticCurveTo:curve,bezierCurveTo:curve,
    ellipse(x,y,a,b,r){
      assert.ok(a>0&&b>0);ellipses.push([x,y,a,b,r])
      const v=Math.cos(r),z=Math.sin(r)
      for(const i of [-a,a])for(const j of [-b,b])point(x+i*v-j*z,y+i*z+j*v)
    },
    createRadialGradient(x,y,r,X,Y,R){
      assert.ok([x,y,r,X,Y,R].every(Number.isFinite)&&R>r&&r>=0)
      return {stops:[],addColorStop(at,col){this.stops.push([at,col])}}
    },
    fill(mode='fill'){paint(this.fillStyle,mode)},stroke(){assert.ok(this.lineWidth>0);paint(this.strokeStyle,'stroke')}
  }
  sandbox.paintSpecial(ctx,Object.freeze({kind,w,H,day,event}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,start);assert.deepEqual(state(),initial)
  return {points,paints,origins,ellipses}
}

test('one public painter; all eight scenes move, respond to daylight and replay deterministically',()=>{
  assert.deepEqual(Object.keys(sandbox).sort(),['Date','paintSpecial'])
  assert.equal(frame('other',.5).paints.length,0)
  assert.equal(frame('star',.5,{w:0}).paints.length,0)
  for(const event of events){
    const a=frame(event,.42),b=frame(event,.42,{alpha:1})
    assert.notDeepEqual(a.points,frame(event,.68).points,event)
    assert.notDeepEqual(a.paints,frame(event,.42,{day:false}).paints,event)
    assert.deepEqual(a,frame(event,.42),event)
    assert.ok(a.paints.every((p,i)=>Math.abs(p[1]-.37*b.paints[i][1])<1e-12),event)
    assert.ok(frame(event,.42,{alpha:0}).paints.every(p=>p[1]===0),event)
  }
})

test('all twelve prints: visible, bounded geometry from narrow tiles to wide panoramas',()=>{
  for(const [w,H] of [[236,860],[499,499],[500,320],[2560,420]]){
    for(const event of events)for(const kind of kinds)for(let i=0;i<=20;i++){
      const {paints,points}=frame(event,i/20,{w,H,kind,day:i%2===0})
      const bad=points.find(([x,y])=>!(x>=0&&x<=w&&y>=.065*H&&y<=.90*H))
      assert.ok(!bad&&paints.some(p=>p[1]>0),`${kind} ${event} ${i}/20 ${w}×${H}: ${bad}`)
    }
  }
})

test('an offset tile projects the same world, without resetting the caller transform',()=>{
  for(const event of events){
    const world=frame(event,.49),tile=frame(event,.49,{scale:1.25,offset:373.5})
    assert.deepEqual(tile.paints,world.paints)
    assert.ok(world.points.every(([x,y],i)=>Math.abs((x-373.5)*1.25-tile.points[i][0])<1e-9&&Math.abs(y*1.25-tile.points[i][1])<1e-9),event)
  }
})

test('broken firework reflections below the bridges and inside the canal, never in village fields',()=>{
  for(const kind of kinds)for(const u of [.13,.35,.56,.8]){
    const {points,origins}=frame('fireworks',u,{kind,day:false})
    const water=points.filter(([,y])=>y>600*.65)
    if(kind==='village'){assert.equal(water.length,0);continue}
    assert.ok(water.length>=12&&water.every(([,y])=>y>=600*.72),kind)
    for(const [x,y] of origins)if(y>600*.65)assert.ok(origins.some(([X,Y])=>X===x&&Y<600*.4))
    if(kind==='mill')for(const [x,y] of water){
      const t=(y/600-.664)/.336,bend=.18*Math.sin(2.45*t)
      assert.ok(t>.325&&x/840>.67+bend-.27*t*t&&x/840<.69+bend+.25*t*t)
    }
  }
})

test('paired open vents, five distinct balloons, a rising lantern and a hanging star',()=>{
  assert.equal(frame('kite',.5).paints.filter(p=>p[2]==='evenodd').length,2)
  const balloons=frame('balloons',.5)
  assert.equal(new Set(balloons.paints.filter(p=>p[2]==='fill'&&p[4]-p[3]===7).map(p=>p[0])).size,5)
  for(const event of ['balloons','harvest'])assert.ok(frame(event,.2).origins[0][1]-frame(event,.8).origins[0][1]>60)
  const lantern=frame('harvest',.48,{day:false})
  assert.equal(lantern.paints.filter(p=>Array.isArray(p[0])).length,1)
  assert.equal(lantern.ellipses.filter(([, ,a,b])=>a===b&&a>2).length,1) // glow only
  assert.deepEqual(frame('star',.1).origins[0],frame('star',.8).origins[0])
})

test('rare visitors: descending meteors, a travelling five-bird flock and two banks of lights',()=>{
  const a=frame('meteor',.45).origins,b=frame('meteor',.46).origins
  assert.ok(a.length>1&&b[0][0]<a[0][0]&&b[0][1]>a[0][1])
  const cranes=frame('cranes',.2).origins,later=frame('cranes',.8).origins
  assert.equal(cranes.length,5);assert.ok(cranes.every(([x],i)=>later[i][0]>x+300))
  const lights=frame('fireflies',.63,{day:false})
  for(const side of [-1,1])assert.ok(lights.origins.filter(([x])=>(x-420)*side>0).length>=5)
  assert.ok(new Set(lights.paints.map(p=>p[1])).size>8)
})
