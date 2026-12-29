import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const source=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const {soraAfterglow,paintAfterglow}=vm.runInNewContext(source('afterglow.js')+';({soraAfterglow,paintAfterglow})',{
  Date:undefined,Math:Object.assign(Object.create(Math),{random:()=>assert.fail('non-deterministic paint')})
})
const time=m=>1800000000000+60000*m, sun={day:true,p:.07,glow:.15,light:.925}
const sample=(m,kind='none',more={})=>Object.freeze({station:'A',time:time(m)/1000,kind,temp:10,cloud:10,dust:0,text:'맑음',...more})
function sequence(kind='rain',extra={},delay=0){
  const s=soraAfterglow()
  s.observe(sample(0,kind,extra),time(0));s.observe(sample(15,'none',extra),time(15+delay))
  return s
}

test('one live station, two distinct adjacent reports; reset and precipitation break the trace',()=>{
  const s=soraAfterglow()
  s.observe(sample(0),time(0));assert.equal(s.read(time(0),sun),null)
  s.observe(sample(15,'rain'),time(15));s.observe(sample(15),time(20));assert.equal(s.read(time(20),sun),null)
  s.observe(sample(30),time(30));const pose=s.read(time(30),sun)
  assert.deepEqual(Object.keys(pose).sort(),['kind','rainbow','strength']);assert.equal(pose.kind,'wet')
  assert.equal(pose.strength,1);assert.ok(pose.rainbow>0&&pose.rainbow<=1)
  pose.strength=0;assert.equal(s.read(time(30),sun).strength,1)
  const earlier=s.read(time(35),sun)
  s.observe(sample(30,'rain',{temp:65}),time(35));assert.deepEqual(s.read(time(35),sun),earlier)
  s.observe(sample(45,'snow'),time(45));assert.equal(s.read(time(45),sun),null)
  s.observe(sample(60),time(60));assert.equal(s.read(time(60),sun).kind,'snow')
  s.reset();s.observe(sample(75),time(75));assert.equal(s.read(time(75),sun),null)
})

test('offline, keyed, demo, disconnect, error, invalid input and station changes cannot bridge observations',()=>{
  for(const bad of [null,{demo:true},{manual:true},{offline:true},{keyed:true},{expired:true},{issue:'error'},
    {station:'B'},{station:' '},{station:null},{kind:'unknown'},{time:NaN},{time:time(17)/1000},{time:time(-40)/1000}]){
    const s=soraAfterglow()
    s.observe(sample(0,'rain'),time(0));s.observe(bad&&sample(15,'none',bad),time(15))
    assert.equal(s.read(time(15),sun),null)
    s.observe(sample(30),time(30));assert.equal(s.read(time(30),sun),null)
    const active=sequence();active.observe(bad&&sample(15,'none',bad),time(15))
    assert.equal(active.read(time(15),sun),null)
  }
  const s=soraAfterglow()
  s.observe(sample(0,'rain'),time(0));s.observe(sample(0,'snow',{station:'B'}),time(0))
  s.observe(sample(15,'none',{station:'B'}),time(15));assert.equal(s.read(time(15),sun).kind,'snow')
})

test('45-minute boundary, delayed receipt, expiry and out-of-order samples',()=>{
  const s=soraAfterglow()
  s.observe(sample(0,'snow'),time(0));s.observe(sample(45,'none',{temp:-4}),time(45))
  assert.equal(s.read(time(90),sun).kind,'snow');assert.equal(s.read(time(90)+1,sun),null)
  s.observe(sample(91),time(91));assert.equal(s.read(time(91),sun),null)
  for(const [m,at] of [[46,46],[40,46],[15,31]]){
    s.reset();s.observe(sample(0,'rain'),time(m===15?32:0));s.observe(sample(m),time(at));assert.equal(s.read(time(at),sun),null)
  }
  s.reset();s.observe(sample(15,'rain'),time(15));s.observe(sample(0),time(16));assert.equal(s.read(time(16),sun),null)
  s.observe(sample(5,'snow'),time(17));s.observe(sample(30),time(30));assert.equal(s.read(time(30),sun),null)
  const late=sequence('rain',{},10)
  assert.equal(late.read(time(24),sun),null);assert.deepEqual(late.read(time(25),sun),sequence().read(time(25),sun))
})

test('continuous drying and melting depend on elapsed time and temperature, not redraw count',()=>{
  for(const kind of ['rain','snow']){
    const cold=sequence(kind,{temp:-3}),warm=sequence(kind,{temp:18})
    assert.ok(cold.read(time(25),sun).strength>warm.read(time(25),sun).strength)
    const before=warm.read(time(36),sun)
    warm.observe(sample(30,'none',{temp:-10}),time(36))
    assert.equal(warm.read(time(36),sun).strength,before.strength)
    let level=1
    for(let i=30;i<=225;i+=15){
      cold.observe(sample(i,'none',{temp:-3}),time(i))
      const v=cold.read(time(i),sun)?.strength??0
      assert.ok(v>=0&&(level===0?v===0:v<level));level=v
    }
    assert.equal(level,0)
  }
  assert.equal(sequence('mixed',{temp:0}).read(time(15),sun).kind,'snow')
  assert.equal(sequence('mixed',{temp:6}).read(time(15),sun).kind,'wet')
  assert.ok(Number.isFinite(sequence('snow',{temp:null}).read(time(25),sun).strength))
})

test('only recently cleared rain under low daylight can produce a rainbow',()=>{
  const s=sequence('rain',{cloud:93})
  assert.equal(s.read(time(15),sun).rainbow,0)
  s.observe(sample(30),time(30));assert.ok(s.read(time(30),{...sun,p:.94}).rainbow>0)
  assert.equal(s.read(time(45),sun).rainbow,0)
  for(const more of [{cloud:90},{dust:6},{text:'안개'},{text:'흐림'}])assert.equal(sequence('rain',more).read(time(15),sun).rainbow,0)
  for(const clock of [{day:false},{p:.5},{light:0},{p:NaN}])assert.equal(sequence().read(time(15),{...sun,...clock}).rainbow,0)
  for(const kind of ['snow','mixed'])assert.equal(sequence(kind).read(time(15),sun).rainbow,0)
})

// Record the actual transformed vertices, not a screenshot or a browser dependency.
function draw(env,pose){
  const stack=[],shapes=[],arcs=[]
  let path=[],matrix=[1,0,0,1,0,0]
  function point(x,y){const [a,b,c,d,e,f]=matrix;return [a*x+c*y+e,b*x+d*y+f]}
  const ctx={
    globalAlpha:1,save(){stack.push([matrix,this.globalAlpha])},restore(){[matrix,this.globalAlpha]=stack.pop()},
    transform(a,b,c,d,e,f){const [A,B,C,D]=matrix;matrix=[A*a+C*b,B*a+D*b,A*c+C*d,B*c+D*d,...point(e,f)]},
    translate(x,y){this.transform(1,0,0,1,x,y)},scale(x,y){this.transform(x,0,0,y,0,0)},
    beginPath(){path=[]},moveTo(x,y){path.push(point(x,y))},lineTo(x,y){path.push(point(x,y))},closePath(){},
    fill(){shapes.push({path,alpha:this.globalAlpha,color:this.fillStyle})},
    arc(...args){arcs.push(args)},stroke(){},createLinearGradient(){return {addColorStop(){}}}
  }
  paintAfterglow(ctx,env,pose)
  assert.equal(stack.length,0);assert.equal(ctx.globalAlpha,1);assert.deepEqual(matrix,[1,0,0,1,0,0])
  return {shapes,arcs}
}

test('all twelve prints: bounded, repeatable cutouts on the terrain, partial arc only by day',()=>{
  const ids=vm.runInNewContext(source('landscape.js')+';SCENES.map(([id])=>id)')
  assert.equal(ids.length,12)
  for(const kind of ids)for(const [w,H] of [[280,720],[1100,720],[2100,350]]){
    const env={w,H,kind,day:true},wet=sequence().read(time(15),sun),snow=sequence('snow').read(time(15),sun)
    const minY={palace:.24,fuji:.42,village:.54,jeju:.58,paris:.60,busan:.64,manhattan:.71,seoul:.76,mill:.78}[kind]??.79
    // landscape.js: Brooklyn's deck rises from the .71H quay by a width-dependent offset.
    const deck={manhattan:x=>.71*H+Math.min(H,w*.82)*(.111-x/w*.088),
      seoul:()=>.774*H,busan:()=>.729*H-.071*Math.min(H,w*.91)}[kind]
    for(const pose of [snow,wet]){
      const art=draw(env,pose)
      assert.deepEqual(art,draw(env,pose));assert.ok(art.shapes.length>0)
      assert.equal(art.arcs.length,pose===wet?6:0)
      for(const [,,r,start,end] of art.arcs)assert.ok(r>0&&end-start<Math.PI/2)
      for(const {path,alpha} of art.shapes){
        assert.ok(alpha>0&&alpha<1)
        const xs=path.map(([x])=>x)
        assert.ok(Math.max(...xs)-Math.min(...xs)<w*.25)
        for(const [x,y] of path){
          assert.ok(x>=0&&x<=w&&y>=minY*H&&y<H,`${kind} ${x/w}, ${y/H}`)
          if(deck&&pose===snow)assert.ok(Math.abs(y-deck(x))<.008*Math.min(w,H))
        }
      }
    }
    assert.equal(draw({...env,day:false},wet).arcs.length,0)
    assert.equal(draw(env,null).shapes.length,0)
  }
})
