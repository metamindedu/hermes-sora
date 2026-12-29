import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const read=file=>readFileSync(new URL(file+'.js',import.meta.url),'utf8')
const kinds=Array.from(vm.runInNewContext(read('landscape')+'; SCENES'),row=>row[0])
const seasons=['spring','summer','autumn','winter']
const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+read('season-art'),scope)

// Record the CSS-space geometry separately from the inks. The limited context
// deliberately has no pixels, canvas, DOM, wall clock or scheduling facilities.
function print(kind,season,w=900,H=570,day=true){
  const stack=[],geometry=[],inks=[],roots=[],bounds=[]
  let sx=1,sy=1,tx=0,ty=0,x0,x1,y0,y1
  function point(x,y){
    const a=tx+sx*x,b=ty+sy*y
    assert.ok(Number.isFinite(a)&&Number.isFinite(b))
    x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)
    geometry.push(a,b)
  }
  function curve(...p){for(let i=0;i<p.length;i+=2)point(p[i],p[i+1])}
  function mark(col){
    assert.match(col,/^#[0-9a-f]{6}([0-9a-f]{2})?$/i)
    assert.ok(x0<=x1&&y0<=y1)
    inks.push(col);geometry.push('|');bounds.push([x0/w,y0/H,x1/w,y1/H])
  }
  const c={
    save(){stack.push([sx,sy,tx,ty])},restore(){[sx,sy,tx,ty]=stack.pop()},
    translate(x,y){tx+=sx*x;ty+=sy*y;if(stack.length===2)roots.push([tx/w,ty/H])},
    scale(a,b){sx*=a;sy*=b},
    beginPath(){x0=y0=Infinity;x1=y1=-Infinity},closePath(){},
    moveTo:point,lineTo:point,quadraticCurveTo:curve,bezierCurveTo:curve,
    ellipse(x,y,a,b,r){
      assert.ok(a>0&&b>0&&Number.isFinite(r))
      const dx=Math.hypot(a*Math.cos(r),b*Math.sin(r)),dy=Math.hypot(a*Math.sin(r),b*Math.cos(r))
      point(x-dx,y-dy);point(x+dx,y+dy);geometry.push(r)
    },
    fill(){mark(this.fillStyle)},stroke(){assert.ok(this.lineWidth>0);geometry.push(this.lineWidth);mark(this.strokeStyle)}
  }
  scope.paintSeason(c,Object.freeze({kind,season,w,H,day}))
  assert.equal(stack.length,0);assert.deepEqual([sx,sy,tx,ty],[1,1,0,0])
  return {geometry,inks,bounds,roots}
}

test('single painter, no fallback season or invalid-sized artwork',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintSeason'])
  for(const season of [undefined,null,'auto','snow',''])assert.equal(print('forest',season).inks.length,0)
  for(const n of [0,-3,Infinity,NaN])assert.equal(print('mill','spring',n).inks.length,0)
  assert.equal(print('unknown','summer').inks.length,0)
})

test('48 distinct seasonal cuts; repeatable geometry and separate night inks',()=>{
  const shapes=new Set()
  for(const kind of kinds)for(const season of seasons){
    const a=print(kind,season),night=print(kind,season,900,570,false)
    assert.deepEqual(a,print(kind,season));assert.deepEqual(a.geometry,night.geometry)
    assert.notDeepEqual(a.inks,night.inks);assert.ok(new Set(night.inks).size>=5)
    shapes.add(JSON.stringify(a.geometry))
  }
  assert.equal(shapes.size,48)
})

// Conservative clear windows over peaks, boats, towers, bridges and the farm lane.
const windows={lake:[.23,.68,.665,.83],forest:[.22,.52,.678,.83],plum:[.49,.4,.63,.8],
  seoul:[.29,.24,.821,.8],busan:[.225,.36,.783,.755],manhattan:[.16,.21,.82,.8],
  village:[.4,.59,.6,.94],mill:[.24,.28,.593,.682],jeju:[.145,.21,.292,.602],
  palace:[.18,.27,.78,.753],paris:[.227,.21,.445,.694],fuji:[.34,.25,.855,.667]}
test('foreground visible above the fade; landmarks clear in thumbnails, tiles and panoramas',()=>{
  for(const [w,H] of [[212,96],[320,812],[768,700],[1920,370]])for(const kind of kinds)for(const season of seasons){
    const {bounds}=print(kind,season,w,H,false),[l,t,r,b]=windows[kind],why=[w,H,kind,season].join(' ')
    assert.ok(bounds.some(([x,y,X,Y])=>X>0&&x<1&&y<.8&&Y-y>.024),why)
    assert.ok(bounds.every(([x,y,X,Y])=>X<=l||x>=r||Y<=t||y>=b),why)
  }
})

test('coastal flowers follow the basalt or near bank; mill rows stay on the dry side of the canal',()=>{
  for(const season of seasons){
    for(const [u,v] of print('jeju',season).roots){
      const rim=.584+1.32*Math.max(0,.128-u)+.87*Math.max(0,u-.31)+.27*Math.max(0,u-.415)
      const bank=.923-.126*Math.cos(u*6.4)+.012*Math.cos(u*37)
      assert.ok((u<.45&&v>rim&&v<rim+.055)||(u<.23&&v>=bank))
    }
    for(const [u,v] of print('mill',season).roots){
      const t=(v-.664)/.336
      assert.ok(t>=0&&t<=1&&u<.67+.18*Math.sin(t*2.45)-.27*t*t)
    }
  }
})
