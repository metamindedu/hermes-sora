import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const source=f=>readFileSync(new URL(f+'.js',import.meta.url),'utf8')
const kinds=Array.from(vm.runInNewContext(source('landscape')+';SCENES'),row=>row[0])
const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+source('keepsake-art'),scope)
const {paintKeepsake,paintLeafWind}=scope
const full={snow:1,wet:1,leaves:1,shift:.4}
const sizes=[[212,96],[284,812],[800,700],[1920,370]]
const scene=(kind,w=960,H=650)=>({kind,w,H,season:'autumn',day:true})

// A tile with an existing fade. No transform API, clock or browser objects:
// only paths in the caller's world can be drawn. Record every actual vertex.
function draw(env,value,fade=.38){
  let path
  const stack=[],cuts=[]
  const c={globalAlpha:fade,fillStyle:'original',
    save(){stack.push([this.globalAlpha,this.fillStyle])},
    restore(){[this.globalAlpha,this.fillStyle]=stack.pop()},
    beginPath(){path=[]},moveTo(x,y){path.push([x,y])},lineTo(x,y){path.push([x,y])},closePath(){},
    fill(){
      assert.match(this.fillStyle,/^#[a-f0-9]{6}$/i)
      assert.ok(this.globalAlpha>=0&&this.globalAlpha<=fade)
      assert.ok(path.length>=3)
      for(const [x,y] of path){
        if(!(x>=0&&x<=env.w&&y>=0&&y<=env.H))assert.fail(`${env.kind} ${env.w}×${env.H}, ${JSON.stringify(value)}: ${x/env.w},${y/env.H}`)
      }
      cuts.push({path,ink:this.fillStyle,alpha:this.globalAlpha})
    }}
  const fn=typeof value==='number'?paintLeafWind:paintKeepsake
  fn(c,Object.freeze(env),Object.freeze(value))
  assert.equal(stack.length,0);assert.equal(c.globalAlpha,fade);assert.equal(c.fillStyle,'original')
  return cuts
}
const geometry=cuts=>cuts.map(c=>c.path)
const mean=a=>a.reduce((sum,x)=>sum+x,0)/a.length
const midpoint=({path})=>[0,1].map(j=>mean(path.map(p=>p[j])))
const span=({path},j)=>Math.max(...path.map(p=>p[j]))-Math.min(...path.map(p=>p[j]))
const feet=cuts=>cuts.filter(c=>c.ink==='#24394b').map(midpoint)
const bodies=cuts=>cuts.filter(c=>['#e7552b','#ffba36','#b93840','#ec782e'].includes(c.ink))

test('two exports only; invalid frames and empty marks do no drawing',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintKeepsake','paintLeafWind'])
  assert.equal(kinds.length,12)
  const env=scene('forest')
  for(const v of [null,{},undefined,{shift:1},{leaves:-1,snow:NaN,wet:Infinity},NaN,-.001,1.001,Infinity])assert.deepEqual(draw(env,v),[])
  for(const v of [full,.45]){
    for(const n of [NaN,Infinity,0,-1])for(const dim of ['w','H'])assert.deepEqual(draw({...env,[dim]:n},v),[])
    assert.deepEqual(draw(scene('unknown'),v),[])
  }
})

test('twelve distinct terrains, stable on seek; night inks preserve geometry and inherited fades',()=>{
  for(const v of [{snow:1},{wet:1},{leaves:1},.45]){
    const prints=new Set()
    for(const kind of kinds){
      const env=scene(kind),a=draw(env,v),night=draw({...env,day:false},v)
      assert.ok(a.length>0&&a.length<=60)
      draw(env,.83);assert.deepEqual(a,draw(env,v))
      assert.deepEqual(geometry(a),geometry(night));assert.notDeepEqual(a.map(c=>c.ink),night.map(c=>c.ink))
      assert.deepEqual(a.map(c=>c.alpha/2),draw(env,v,.19).map(c=>c.alpha))
      prints.add(JSON.stringify(geometry(a)))
    }
    assert.equal(prints.size,12)
  }
})

test('snow shrinks on its supports; water retreats faster than the underlying stain',()=>{
  for(const kind of kinds){
    const env=scene(kind)
    for(const key of ['snow','wet']){
      const hi=draw(env,{[key]:1}),lo=draw(env,{[key]:.3})
      assert.equal(hi.length,lo.length)
      for(const [i,cut] of hi.entries()){
        assert.ok(span(lo[i],0)<span(cut,0));assert.ok(lo[i].alpha<cut.alpha)
      }
      if(key==='wet')assert.ok(span(lo[1],0)/span(hi[1],0)<span(lo[0],0)/span(hi[0],0))
    }
    assert.deepEqual(draw(env,{wet:.7,snow:.3,shift:-1}),draw(env,{wet:.7,snow:.3,shift:1}))
    const left=feet(draw(env,{leaves:1,shift:-1})),right=feet(draw(env,{leaves:1,shift:1}))
    assert.equal(left.length,12);assert.ok(left.every(([x],i)=>x<right[i][0]))
  }
})

test('snow rests on all three pine fans and the cabin ridge only above its size cutoff',()=>{
  for(const [w,H] of sizes){
    const a=Math.min(.201*w,.37*H),b=Math.min(.19*H,.284*w)
    for(const season of ['winter','off']){
      const snow=draw({...scene('forest',w,H),season},{snow:1}).filter(c=>c.ink==='#fffdf1').map(midpoint)
      for(const [u,v] of [[.2,.11],[.52,.125],[.87,.14]]){
        const X=w-a*u,Y=H*.555+b*v
        assert.ok(snow.some(([x,y])=>Math.abs(x-X)<a*.06&&y<Y&&y>Y-b*.25))
      }
    }
    const r=Math.min(.056*H,.101*w)
    const cabin=draw(scene('lake',w,H),{snow:1}).map(midpoint)
    assert.equal(cabin.some(([x,y])=>Math.abs(x-.216*w-.665*r)<r*.12&&Math.abs(y-.866*H+1.09*r)<r*.18),w>315&&H>140)
  }
})

// Independent, conservative footprints from sky.js / landscape.js / postcards.js.
// No puddles or sleeping leaves on the lake, the river or the mill canal.
function solid({kind,w,H,season},[X,Y]){
  const x=X/w,y=Y/H,s=Math.min(w,H),near=d=>Math.abs(Y-d)<s*.009
  switch(kind){
    case 'lake':case 'plum':case 'forest':return (x<.216||x>.82)&&y>.855&&y<.94-(x<.5?x/.32:(1-x)/.21)*.04
    case 'seoul':return near(.774*H)||(season!=='off'&&x<.2&&y>.87&&y<.978)
    case 'busan':return near(.729*H-.071*Math.min(H,w*.91))||(season!=='off'&&x>.91&&y>.87&&y<.96)
    case 'manhattan':return near(.71*H+(.111-.088*x)*Math.min(H,w*.82))||(season!=='off'&&x>.86&&y>.84&&y<.96)
    case 'village':return y>.8&&y<.96
    case 'mill':{
      const t=(y-.664)/.336
      return t>0&&t<1&&x<.67+.18*Math.sin(t*2.45)-.27*t*t
    }
    case 'jeju':return (x<.23&&y>.923-.126*Math.cos(6.4*x)+.012*Math.cos(37*x))||(x>.128&&x<.31&&y>.584&&y<.643)
    case 'palace':return near(.718*H)&&Math.abs(X-w*.48)<.455*Math.min(w*.84,H*1.08)
    case 'paris':return (x<.24&&y>.85+.076*(x/.24)**2)||(x>.532&&near(.644*H-.079*s*(.29-.1*Math.abs((x-.532)/.24-1))))
    case 'fuji':return (x<.24&&y>.645&&y<.689)||(x>.85&&y>.65&&y<.71)
  }
}
test('ground contact on sloping bridges, banks and fields; no invented seasonal shore when off',()=>{
  for(const kind of kinds)for(const [w,H] of sizes)for(const season of ['autumn','off']){
    const env={...scene(kind,w,H),season}
    draw(env,full)
    for(const v of [{wet:1},{leaves:1,shift:-1},{leaves:1,shift:1},0,1]){
      for(const pt of feet(draw(env,v)))assert.ok(solid(env,pt),`${kind} ${season} ${w}×${H} ${JSON.stringify(v)}: ${pt[0]/w},${pt[1]/H}`)
    }
  }
})

test('roll, lift, scatter and resettle downwind; bounded even in portrait and panoramic prints',()=>{
  for(const kind of kinds)for(const wind of [-40,40,undefined]){
    for(const [w,H] of sizes){
      const env={...scene(kind,w,H),wind}
      const [first,roll,high,last]=[0,.15,.45,1].map(u=>bodies(draw(env,u)))
      for(const leaves of [first,roll,high,last])assert.equal(leaves.length,12)
      const center=(a,j)=>mean(a.map(c=>midpoint(c)[j]))
      const dir=wind<0?-1:1
      assert.ok(dir*(center(last,0)-center(first,0))>0)
      assert.ok(center(high,1)<(center(first,1)+center(last,1))*.5-.06*Math.min(w,H))
      assert.ok(mean(roll.map(c=>span(c,1)))>mean(first.map(c=>span(c,1))))
      assert.ok(mean(high.map(c=>span(c,1)))>mean(last.map(c=>span(c,1))))
      assert.deepEqual(last,bodies(draw(env,.98)))
    }
  }
  const env=scene('mill')
  assert.notDeepEqual(draw({...env,wind:0},.45),draw({...env,wind:40},.45))
  assert.deepEqual(draw({...env,wind:NaN},.45),draw(env,.45))
})
