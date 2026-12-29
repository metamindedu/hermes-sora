import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const read=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const kinds=Array.from(vm.runInNewContext(read('landscape')+';SCENES'),item=>item[0])
const events=Object.keys(vm.runInNewContext(read('calendar')+';SORA_OCCASIONS'))
const swim=kind=>kind==='lake'||kind==='jeju'
const art=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+['coda-time','story-art','special-art','coda-city','coda-nature','mementos'].map(read).join('\n'),art)
const scope=vm.createContext({Date:undefined,chapterOpacity:art.chapterOpacity})
for(const name of ['storyArt','paintSpecial','paintMemento'])scope[name]=(c,args,u)=>c.pass(name,args,u)
const before=Object.keys(scope)
vm.runInContext('Math.random=undefined;'+read('sequence'),scope)
const steps=[0,1,2],near=(x,y,tol=1e-10)=>assert.ok(Math.abs(x-y)<tol,`${x} ≠ ${y}`)
function visit(kind,step,storm=false){
  return {kind,step,storm,w:840,H:600,day:false,season:'winter',event:null,extra:art.codaTime(kind,step,storm)}
}

// A reduced, offset tile. Record each top-level hand-off, not storyArt's
// recursive calls for mirrored chapters. Optionally run the real painters too.
function frame(args,ms,real=false,alpha=.37){
  const tile=[.5,0,0,.375,-107,-33],stack=[],calls=[]
  let m=tile
  const c={globalAlpha:alpha,
    save(){stack.push([m,this.globalAlpha,this.lineCap,this.lineJoin,this.lineWidth,this.fillStyle,this.strokeStyle])},
    restore(){[m,this.globalAlpha,this.lineCap,this.lineJoin,this.lineWidth,this.fillStyle,this.strokeStyle]=stack.pop()},
    translate(x,y){
      const [a,b,c,d,e,f]=m,X=e+a*x+c*y,Y=f+b*x+d*y
      calls.at(-1).origins.push([(X-tile[4])/tile[0],(Y-tile[5])/tile[3]])
      m=[a,b,c,d,X,Y]
    },
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(t){const [a,b,c,d,e,f]=m,x=Math.cos(t),y=Math.sin(t);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){},moveTo(){},lineTo(){},quadraticCurveTo(){},bezierCurveTo(){},ellipse(){},closePath(){},rect(){},clip(){},
    createRadialGradient(){return {addColorStop(){}}},
    fill(){assert.ok(this.globalAlpha>=0&&this.globalAlpha<=alpha);calls.at(-1).inks.push(this.globalAlpha)},
    stroke(){this.fill()},fillRect(){this.fill()},
    pass(name,input,u){
      assert.deepEqual(m,tile);assert.equal(input,args)
      assert.ok(u>=0&&u<=1&&this.globalAlpha>=0&&this.globalAlpha<=alpha)
      calls.push({name,u,a:this.globalAlpha,origins:[],inks:[]})
      if(real)art[name](this,input,u)
    }
  }
  scope.paintSequence(c,Object.freeze(args),ms)
  assert.equal(stack.length,0);assert.deepEqual(m,tile);assert.equal(c.globalAlpha,alpha)
  return calls
}

test('단일 진입점, 유효한 세계와 재생 구간만 사용',()=>{
  assert.deepEqual(Object.keys(scope).filter(k=>!before.includes(k)),['paintSequence'])
  const args=visit('fuji',0)
  for(const ms of [-1,NaN,Infinity,20000,20001])assert.deepEqual(frame(args,ms),[])
  for(const bad of [{w:0},{H:Infinity},{step:3},{extra:NaN}])assert.deepEqual(frame({...args,...bad},500),[])
})

test('36막의 도입과 본편, 여운 OFF는 기존 시각·알파 그대로, 특별 8개는 항상 10초',()=>{
  assert.equal(kinds.length,12);assert.equal(events.length,8)
  function original(args,ms){
    const [call,...rest]=frame(args,ms)
    assert.equal(rest.length,0);assert.equal(call.name,args.event?'paintSpecial':'storyArt')
    assert.equal(call.u,ms/10000);near(call.a,.37*art.chapterOpacity(args.kind,ms/10000,!args.event&&args.extra>0))
  }
  for(const kind of kinds)for(const step of steps){
    const args=visit(kind,step),off={...args,extra:0}
    for(const ms of [0,154,1000,5200,8800])original(args,ms)
    for(const ms of [0,500,6500,9000,9670,9999])original(off,ms)
    assert.deepEqual(frame(off,10000),[])
  }
  for(const event of events){
    const args={...visit('lake',1),event}
    for(const ms of [300,5200,9360,9999])original(args,ms)
    assert.deepEqual(frame(args,10000),[])
  }
})

test('제주·호수는 한 번만 그리고 잠수 시계가 경계 양쪽에서 같은 속도로 흐른다',()=>{
  for(const kind of ['jeju','lake'])for(const step of steps){
    const args=visit(kind,step)
    for(const ms of [9600,9999,10000,10001,10200,9999+args.extra]){
      const [call,...rest]=frame(args,ms,true)
      assert.equal(rest.length,0);assert.equal(call.a,.37)
      assert.equal(call.name,ms<10000?'storyArt':'paintMemento')
      near(ms<10000?call.u*10000:10000+call.u*args.extra,ms)
    }
    assert.deepEqual(frame(args,10000+args.extra),[])
  }
})

test('나머지 30막과 강수 중 솔숲: 빈 틈 없는 교차, 본편 끝까지 전진, 여운은 서서히 출발하고 정시에 종료',()=>{
  for(const kind of kinds.filter(k=>!swim(k)))for(const step of steps)for(const storm of kind==='forest'?[true,false]:[false]){
    const args=visit(kind,step,storm)
    let prev=0,weight=0
    for(let ms=8900;ms<10000;ms+=10){
      const [story,coda,...rest]=frame(args,ms)
      assert.equal(rest.length,0);assert.equal(story.name,'storyArt');assert.ok(story.u>prev&&story.u<1)
      const a=coda?.a??0
      if(coda){assert.equal(coda.name,'paintMemento');assert.equal(coda.u,0)}
      if(ms===9640)near(a,.37/2)
      near(story.a+a,.37);assert.ok(a>=weight&&a-weight<.009)
      prev=story.u;weight=a
    }
    assert.ok(prev>.99997&&weight>.369)
    let last=-1
    for(const dt of [0,1,100,200,400,args.extra/2,args.extra-1]){
      const [call,...rest]=frame(args,10000+dt)
      assert.equal(rest.length,0);assert.equal(call.name,'paintMemento');assert.equal(call.a,.37)
      const t=call.u*args.extra
      assert.ok(t>last)
      if(dt>0&&dt<400)assert.ok(t<dt);else near(t,dt)
      if(dt===1)assert.ok(t<.01)
      last=t
    }
    assert.deepEqual(frame(args,10000+args.extra),[])
  }
})

test('실제 후지산 구름과 남산 양쪽 정류장의 세계 좌표가 축소 분할에서도 맞물린다',()=>{
  for(const [w,H] of [[236,860],[499,499],[500,320],[840,600],[2560,420]])for(const kind of ['fuji','seoul'])for(const step of steps){
    const args={...visit(kind,step),w,H},fuji=kind==='fuji',n=fuji?Math.min(2,step+1):step===2?2:1
    const [start]=frame(args,10000,true)
    // Each lens has an additional local drift translation. The second cable
    // in chapter three also has a parent lift before its hanger is positioned.
    const stops=start.origins.filter((_,i)=>!fuji||i%2===0)
    assert.equal(stops.length,n)
    for(const ms of [9640,9999]){
      const [story,coda]=frame(args,ms,true)
      assert.deepEqual(coda.origins,start.origins)
      const actors=story.origins.slice(-n)
      assert.equal(actors.length,n)
      const tol=ms===9999?.0001:fuji?.015*Math.min(.357*H,.414*w):.3*Math.min(w,H)/100
      for(const [x,y] of stops)assert.ok(actors.some(([a,b])=>Math.hypot(x-a,y-b)<tol),`${kind}/${step} ${w}×${H} @${ms}`)
    }
  }
})

test('정지·되감기·저빈도 재생은 같은 시각에 같은 호출과 실제 좌표·농도를 재현한다',()=>{
  const all=kinds.flatMap(k=>steps.map(i=>visit(k,i))).concat(events.map(event=>({...visit('forest',0),event,extra:0})))
  for(const args of all){
    const a=frame(args,9700,true)
    assert.deepEqual(frame(args,9700,true),a)
    frame(args,10000+args.extra*.6,true);frame(args,4230,true)
    assert.deepEqual(frame(args,9700,true),a)
    for(const pass of frame(args,9700,true,0))assert.ok(pass.inks.every(a=>a===0))
  }
})
