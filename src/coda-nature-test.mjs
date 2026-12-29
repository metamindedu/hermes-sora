import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const scope=vm.createContext({Date:undefined})
const code=readFileSync(new URL('coda-nature.js',import.meta.url),'utf8')
vm.runInContext('Math.random=undefined;'+code,scope)
const seconds={forest:16,plum:6,village:8,mill:7,palace:6,fuji:10}
const steps=[0,1,2],seasons=['spring','summer','autumn','winter']

// Record only painted geometry, projecting control points back out of a tile's
// nonuniform transform. The mock has no canvas, time, DOM or ambient state.
function frame(kind,step,u=0,{w=840,H=600,day=true,season='spring',alpha=.37,storm=false}={}){
  const tile=[1.5,0,0,2,-91,-35],stack=[],paint=[]
  let m=tile,path=[],arc
  function xy(x,y){const [a,b,c,d,e,f]=m;return [(a*x+c*y+e+91)/1.5,(b*x+d*y+f+35)/2]}
  function add(...p){for(let i=0;i<p.length;i+=2)path.push(xy(p[i],p[i+1]))}
  function record(col,stroke){
    assert.ok(path.length&&c.globalAlpha>=0&&c.globalAlpha<=alpha)
    assert.match(col,/^#[a-f0-9]{6}([a-f0-9]{2})?$/i)
    paint.push({path,arc,col,stroke,alpha:c.globalAlpha})
  }
  const c={
    globalAlpha:alpha,lineWidth:1,lineCap:'butt',
    save(){stack.push([m,this.globalAlpha,this.lineWidth,this.lineCap,this.fillStyle,this.strokeStyle])},
    restore(){[m,this.globalAlpha,this.lineWidth,this.lineCap,this.fillStyle,this.strokeStyle]=stack.pop()},
    translate(x,y){const [a,b,c,d,e,f]=m;m=[a,b,c,d,e+a*x+c*y,f+b*x+d*y]},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){path=[];arc=undefined},closePath(){},moveTo:add,lineTo:add,quadraticCurveTo:add,bezierCurveTo:add,
    ellipse(x,y,a,b,r,start,end){
      assert.ok(a>0&&b>0&&Number.isFinite(start+end)&&r===0)
      arc=xy(x,y);add(x-a,y-b,x+a,y-b,x+a,y+b,x-a,y+b)
    },
    fill(){record(this.fillStyle,false)},stroke(){assert.ok(this.lineWidth>0);record(this.strokeStyle,true)}
  }
  scope.paintNatureCoda(c,Object.freeze({w,H,kind,step,day,season,storm}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,tile);assert.equal(c.globalAlpha,alpha)
  assert.equal(c.lineWidth,1);assert.equal(c.lineCap,'butt')
  return paint
}
const geometry=paint=>paint.map(item=>item.path)
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} ≠ ${b}`)

test('one independent painter; only ordinary nature chapters and valid inputs draw',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintNatureCoda'])
  for(const kind of ['lake','seoul','other'])assert.deepEqual(frame(kind,0),[])
  for(const step of [-1,3,'1',null])assert.deepEqual(frame('forest',step),[])
  for(const u of [-1,NaN,Infinity,1.01])assert.deepEqual(frame('mill',1,u),[])
  for(const size of [0,-1,NaN,Infinity])for(const key of ['w','H'])assert.deepEqual(frame('fuji',1,0,{[key]:size}),[])
})

test('18 distinct openings; no blank first frame, day/night jump or override of caller fade',()=>{
  const shapes=new Set()
  for(const kind of Object.keys(seconds))for(const step of steps){
    const first=frame(kind,step),night=frame(kind,step,0,{day:false})
    assert.ok(first.some(p=>p.alpha>.2));assert.deepEqual(first,frame(kind,step))
    assert.deepEqual(geometry(first),geometry(night));assert.notDeepEqual(first,night)
    assert.ok(frame(kind,step,.92,{alpha:0}).every(p=>p.alpha===0))
    shapes.add(JSON.stringify(geometry(first)))
  }
  assert.equal(shapes.size,18)
})

test('10 fps: geometry keeps moving inside the print, clear of sails and the summit',()=>{
  for(const [w,H] of [[320,740],[499,499],[840,600],[1440,420]]){
    const F=Math.min(.251*H,.27*w),cx=.419*w-.013*F,cy=.679*H-.809*F
    for(const kind of [...Object.keys(seconds),'wet'])for(const step of steps){
      const storm=kind==='wet',n=(storm?8:seconds[kind])*10,scene=storm?'forest':kind
      let last
      for(let i=0;i<=n;i++){
        const p=frame(scene,step,i/n,{w,H,storm,season:seasons[step]}),label=`${kind}/${step} ${w}×${H} @${i}/${n}`
        assert.ok(p.length<=120&&p.some(item=>item.alpha>.12),label)
        const points=geometry(p.filter(item=>item.alpha>.01))
        assert.notDeepEqual(points,last,label);last=points
        for(const path of points)for(const [x,y] of path){
          assert.ok(x>=0&&x<=w&&y>=.12*H&&y<=.88*H,label)
          if(scene==='mill')assert.ok(Math.hypot(x-cx,y-cy)>.70*F,label)
          if(scene==='fuji')assert.ok(y<.669*H-Math.min(.357*H,.414*w),label)
        }
      }
    }
  }
})

test('deer: tracks close in walking order; tufts rise where the ink has gone',()=>{
  const ink=p=>p.col==='#284453',grass=p=>p.col==='#c3df78'
  for(const step of steps){
    const start=frame('forest',step),mid=frame('forest',step,.36),end=frame('forest',step,.99)
    const hoof=mid.filter(ink),lastAdult=hoof[hoof.length/(step?2:1)-1]
    assert.ok(hoof[0].alpha<lastAdult.alpha)
    assert.equal(hoof[0].path[0][0]>lastAdult.path[0][0],step!==2)
    assert.ok(end.filter(ink).length<hoof.length/2)
    assert.ok(end.find(grass).path[2][1]<start.find(grass).path[2][1]-6)
    assert.notDeepEqual(geometry(mid),geometry(frame('forest',step,.36,{storm:true})))
  }
})

test('plum: the spur is rooted, the tip rebounds, petals and seasonal leaves fall',()=>{
  for(const step of steps){
    const a=frame('plum',step),b=frame('plum',step,.1)
    assert.deepEqual(a[0].path[0],b[0].path[0]);assert.notDeepEqual(a[0].path[2],b[0].path[2])
    const petal=p=>p.path.length===7
    assert.ok(b.find(petal).path[0][1]>a.find(petal).path[0][1]+10)
    const colors=new Set(seasons.map(season=>frame('plum',step,.21,{season}).map(p=>p.col).join()))
    assert.equal(colors.size,4)
    assert.ok(!frame('plum',step,.21,{season:'autumn'}).some(petal))
  }
})

test('village: chaff at the baskets clears while the grain bends on the corresponding lot',()=>{
  for(const step of steps){
    const a=frame('village',step),b=frame('village',step,.91),stems=p=>p.filter(x=>x.stroke)
    for(let i=0;i<=(step?1:0);i++){
      const x=840*(step===2?.24:.71)-66*i,y=600*(step===2?.566:.26)-36*i+5.9*6*(i?.69:1)
      assert.ok(a.some(p=>Math.hypot(p.path[0][0]-x,p.path[0][1]-y)<18))
    }
    assert.ok(b.every(p=>p.path[0][1]>600*.66))
    assert.ok(stems(a).every(p=>step===2?p.path[0][0]<840*.38:p.path[0][0]>840*.62))
    assert.deepEqual(stems(a).map(p=>p.path[0]),stems(b).map(p=>p.path[0]))
    assert.notDeepEqual(stems(a).map(p=>p.path[2]),stems(b).map(p=>p.path[2]))
  }
})

test('mill: feathers follow the V outwards and down; reeds stay rooted below the crossing',()=>{
  for(const step of steps){
    const a=frame('mill',step),b=frame('mill',step,.75),reeds=p=>p.filter(item=>item.stroke)
    const [x,y]=a[0].path[0],[X,Y]=b[0].path[0]
    assert.ok(Y-y>90&&(X-x)*(step===2?-1:1)>0)
    assert.deepEqual(reeds(a).map(p=>p.path[0]),reeds(b).map(p=>p.path[0]))
    assert.notDeepEqual(geometry(reeds(a)),geometry(reeds(b)))
    for(const {path:[[x,y]]} of reeds(a)){
      const t=(y/600-.664)/.336;assert.ok(t>.325);near(x/840,.69+.18*Math.sin(2.45*t)+.25*t*t)
    }
  }
})

test('palace: expanding beak/foot rings die before the drifting pads',()=>{
  for(const step of steps){
    const rings=u=>frame('palace',step,u).filter(p=>p.arc&&p.stroke),a=rings(0),b=rings(.15)
    near(a[0].arc[0],840*.365+(step===2?0:42));near(a[0].arc[1],600*.814)
    if(step)near(a.at(-1).arc[0],840*.365+108-(step===2?0:42*.81))
    assert.ok(b[0].path[0][0]<a[0].path[0][0]&&b[0].alpha<a[0].alpha)
    assert.equal(rings(.55).length,0)
    const pad=u=>frame('palace',step,u).find(p=>p.arc).arc
    assert.notDeepEqual(pad(.55),pad(.88))
  }
})

test('Fuji: one or two lenses thin and advect; the finale does not re-inflate',()=>{
  const depth=p=>p.path[3][1]-p.path[1][1],base='#abbdd5'
  for(const step of steps){
    const lenses=u=>frame('fuji',step,u).filter(p=>p.col===base),a=lenses(0),b=lenses(.85)
    assert.equal(a.length,step?2:1)
    for(const [i,p] of a.entries()){
      const center=q=>(q.path[0][0]+q.path[2][0])/2
      near(center(p),840*.392+600*.357*(step===2?.31:.135+i*.09))
      assert.ok(center(b[i])-center(p)>50&&depth(b[i])<.5*depth(p))
    }
  }
  assert.ok(depth(frame('fuji',2)[0])<.3*depth(frame('fuji',0)[0]))
})
