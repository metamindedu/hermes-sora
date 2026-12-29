import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'

const source=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const shared=['precip','motion','living','nature'].map(source).join('\n')
function events(){
  const rows=[]
  return {
    addEventListener(name,fn,o){
      const capture=!!o?.capture
      if(!rows.some(r=>r.name===name&&r.fn===fn&&r.capture===capture))rows.push({name,fn,capture})
    },
    removeEventListener(name,fn,o){
      const i=rows.findIndex(r=>r.name===name&&r.fn===fn&&r.capture===!!o?.capture)
      if(i!==-1)rows.splice(i,1)
    },
    emit(name,event={}){
      for(const capture of [true,false])for(const r of [...rows]){
        if(r.name===name&&r.capture===capture&&rows.includes(r))r.fn(event)
      }
    },
    count:name=>rows.filter(r=>!name||r.name===name).length
  }
}
// Run the production clocks, precipitation and landmark handlers. Substitute
// only event targets, time, drawing surfaces and unrelated decoration.
function setup(offline=false){
  let time=0,serial=0,focused=true,frames=0
  const jobs=new Map(),media={...events(),matches:false},lag={frame:16,timer:0}
  function schedule(fn,ms){jobs.set(++serial,{fn,at:time+ms});return serial}
  function advance(ms){
    const end=time+ms
    let budget=50000
    while(jobs.size){
      assert.ok(--budget>0,'runaway loop')
      const [id,{fn,at}]=[...jobs].sort((a,b)=>a[1].at-b[1].at)[0]
      if(at>end)break
      jobs.delete(id);time=at;fn(time)
    }
    time=end
  }
  const window={...events(),devicePixelRatio:1,matchMedia:()=>media,
    setTimeout:(fn,ms)=>schedule(fn,ms+(ms<1000?lag.timer:0)),clearTimeout:id=>jobs.delete(id),
    requestAnimationFrame:fn=>schedule(t=>{frames++;fn(t)},lag.frame),cancelAnimationFrame:id=>jobs.delete(id)}
  const document={...events(),hidden:false,hasFocus:()=>focused,documentElement:events(),contains:()=>true,
    createElement:()=>({...events(),style:{},dataset:{},remove(){},setAttribute(){}})}
  const context=new Proxy({globalAlpha:1,createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}})},
    {get:(o,k)=>o[k]??(()=>{})})
  const sandbox={window,document,performance:{now:()=>time},fitCanvas:el=>el.context??context,
    airVeil(){},soraBrush:()=>({stop(){},dispose(){},update(){}})}
  const api=vm.runInNewContext(shared+(offline?'':source('power'))+';({motion,livingPrint,lakeBoat,cabinGlow,plumDrift})',sandbox)
  const power=offline?undefined:sandbox.soraPower()
  function weather(kind='none'){
    const log={paints:0,clears:0,hides:0,blocked:false}
    const canvas={...events(),context:Object.create(context)}
    canvas.context.clearRect=()=>log.clears++
    const renderer=api.motion(canvas,()=>{
      log.paints++;return {width:320,height:210,ledges:[],blocked:log.blocked}
    },()=>log.hides++)
    const update=(patch={})=>renderer.update({kind,dust:kind==='none'?2:0,strength:1,power,...patch})
    update();return {...renderer,update,log,canvas}
  }
  function landmark(options={},model={},wide=false){
    const root=wide?document:{...events(),contains:()=>true}
    const sky={isConnected:true,parentElement:root,after(){},getBoundingClientRect:()=>({left:0,top:0,width:800,height:600})}
    const group=wide?{connected:()=>true,project(){},stop(){},point:e=>({x:e.clientX,y:e.clientY})}:null
    const renderer=api.livingPrint(sky,false,group),paints=[]
    const part={x:0,y:0,w:800,h:600,init:()=>({}),hit:()=>true,interval:()=>100,...model,
      paint(c,s,t,a){model.paint?.(c,s,t,a);paints.push({t,a,...s})}}
    let env={kind:'lake',w:800,height:600,H:600,enabled:true,echo:false,power,...options}
    function update(patch={},next=part){env={...env,...patch};renderer.update(env,next)}
    function send(name,x=100,y=100){
      const e={target:{closest:()=>null},clientX:x,clientY:y,isPrimary:true,pointerId:1,pointerType:'mouse',button:0,buttons:name==='pointerup'?0:1}
      window.emit(name,e);root.emit(name,e)
    }
    update();return {...renderer,update,part,root,send,paints}
  }
  return {api,window,document,media,lag,power,weather,landmark,advance,get frames(){return frames},get pending(){return jobs.size},
    focus(value){focused=value;window.emit(value?'focus':'blur')},
    hide(value){document.hidden=value;document.emit('visibilitychange')},
    reduce(value){media.matches=value;media.emit('change')},
    clean(){assert.equal(jobs.size+window.count()+document.count()+document.documentElement.count()+media.count(),0)}}
}

test('no monitors on registration, inactive prints, manual-only mode or after repeated theme swaps',()=>{
  const f=setup();f.clean()
  for(let i=0;i<20;i++){
    const a=f.landmark({enabled:false}),b=f.landmark({animate:false})
    assert.equal(f.pending+f.window.count('keydown'),0)
    a.update({enabled:true});assert.equal(f.window.count('keydown'),1)
    f.advance(125);a.update({enabled:false});assert.equal(f.pending+f.window.count('keydown'),0)
    const wx=f.weather();wx.update({dust:0});assert.equal(f.pending+f.window.count('pointermove'),0)
    a.dispose();b.dispose();wx.dispose();f.clean()
  }
  f.power.dispose();f.clean()
})

test('one window deadline: slow at 60s, static at 180s, new views and host refreshes cannot keep it awake',()=>{
  const f=setup(),a=f.landmark(),wx=f.weather()
  f.advance(1000)
  assert.ok(f.frames>=16&&f.frames<=25);assert.equal(f.frames,wx.log.paints)
  f.advance(58000)
  const b=f.landmark({interact:false})
  assert.equal(f.window.count('keydown'),1);assert.equal(f.pending,4)
  f.window.emit('pointermove',{movementX:0,movementY:0})
  f.advance(999);assert.equal(f.power.slow,false)
  f.advance(1);assert.equal(f.power.slow,true)
  const before=f.frames,n=b.paints.length
  f.advance(1000);assert.ok(f.frames-before>=6&&f.frames-before<=9);assert.equal(b.paints.length-n,3)
  wx.update();a.update({}, {...a.part});f.advance(118999);assert.equal(f.power.still,false)
  f.advance(1);assert.equal(f.power.still,true);assert.equal(f.pending,0);assert.equal(wx.stats().active,false)
  const frozen=[f.frames,a.paints.length,b.paints.length,{...wx.log}]
  f.advance(3600000);wx.update();assert.deepEqual([f.frames,a.paints.length,b.paints.length,wx.log],frozen)
  const c=f.landmark();assert.equal(f.pending,0);assert.equal(b.root.count('pointerdown'),0)
  c.update({kind:'plum'}, {...c.part});f.advance(60000);c.update({}, {...c.part})
  assert.equal(c.paints.at(-1).t,0,'scene replacement cannot restart the response clock while idle')
  f.window.emit('keydown',new Proxy({},{get(){assert.fail('inspected keyboard event')}}))
  assert.ok(!f.power.slow&&!f.power.still&&wx.stats().active)
  f.advance(101);assert.ok(f.frames>frozen[0]);assert.equal(c.paints.at(-1).a,100)
  assert.equal(a.paints.at(-1).a,100100,'slow time accounted once; no one-hour jump')
  a.dispose();c.dispose();wx.dispose();assert.equal(f.window.count('keydown'),1)
  b.dispose();f.clean()
})

test('input, wheel and movement reset the deadline without restarting the loop on every sample',()=>{
  const f=setup(),wx=f.weather()
  for(const [name,event] of [['input',{}],['wheel',{deltaY:2}],['pointermove',{movementX:3}]]){
    f.advance(59999);f.window.emit(name,event);f.advance(59999);assert.equal(f.power.slow,false)
    f.advance(1);assert.ok(f.power.slow);f.window.emit(name,event);assert.equal(f.power.slow,false)
    for(let i=0;i<1000;i++)f.window.emit(name,event)
    assert.equal(f.pending,2)
  }
  wx.dispose();f.clean()
})

test('first idle click toggles the actual cabin; first panorama drag moves the boat without waiting for a frame',()=>{
  const f=setup(),a=f.landmark({kind:'forest'},f.api.cabinGlow(800,600,'#102030','#fedcba'))
  f.advance(180000);assert.equal(f.pending,0)
  function click(){a.send('pointerdown',192,505);a.send('pointerup',192,505);f.advance(70)}
  click();assert.equal(a.paints.at(-1).on,false);assert.equal(f.pending,0)
  f.advance(180000);a.update({}, {...a.part});assert.equal(a.paints.at(-1).on,false)
  click();assert.equal(a.paints.at(-1).on,true);a.dispose()
  const b=f.landmark({},f.api.lakeBoat(800,600,'#112233','#ffffff','#ffeedd'),true)
  f.advance(180000);assert.equal(f.pending,0)
  const {u,v}=b.paints.at(-1),x=800*u,y=600*v-12,dx=u>.55?-80:80
  b.send('pointerdown',x,y);b.send('pointermove',x+dx,y);b.send('pointerup',x+dx,y)
  f.advance(20);assert.ok(Math.abs(b.paints.at(-1).u-u-dx/800)<.001)
  assert.equal(b.paints.at(-1).held,false);b.dispose();f.clean()
})

test('manual landmark time stays frozen through refresh, local response and shared power transitions',()=>{
  const f=setup(),wx=f.weather(),a=f.landmark({animate:false,kind:'plum'},f.api.plumDrift(800,600))
  f.advance(200000);a.send('pointerdown',190,168);a.send('pointerup',190,168);f.advance(100)
  assert.ok(a.paints.at(-1).burst);f.advance(2600);assert.equal(a.paints.at(-1).burst,false)
  a.update({}, {...a.part});assert.ok(a.paints.every(p=>p.a===0))
  wx.dispose();assert.equal(f.pending,0);a.dispose();f.clean()
})

test('landmark sleeps on blur; snow gets 15s grace, then freezes until focus, including blurred mount',()=>{
  const f=setup(),a=f.landmark(),wx=f.weather('snow')
  f.advance(500);assert.ok(wx.stats().snow>0)
  f.focus(false);const n=a.paints.length
  f.advance(14999);assert.equal(a.paints.length,n);assert.equal(wx.stats().active,true)
  f.advance(1);assert.equal(f.pending,0);assert.equal(wx.stats().active,false)
  const bank=wx.stats().floor.mean;assert.ok(bank>0)
  f.window.emit('wheel');f.advance(10000);assert.equal(f.pending,0)
  f.focus(true);f.advance(16);assert.equal(wx.stats().floor.mean,bank,'zero dt on return')
  f.advance(100);assert.ok(a.paints.length>n)
  f.focus(false);wx.dispose();const b=f.weather();f.advance(15000);assert.equal(f.pending,0)
  b.dispose();a.dispose();f.clean()
})

test('hidden, reduced motion, pause, canvas loss and disposal cancel pending work and cannot be undone by input',()=>{
  const f=setup(),a=f.landmark(),wx=f.weather()
  for(const set of [f.hide,f.reduce,paused=>{wx.update({paused});a.update({enabled:!paused})}]){
    f.advance(20);a.send('pointerdown');set(true);const n=f.frames
    f.window.emit('keydown');f.window.emit('focus');f.advance(250000)
    assert.equal(f.frames,n);assert.equal(f.pending+f.window.count('keydown')+a.root.count('pointerdown'),0)
    set(false);f.advance(80);assert.ok(f.frames>n)
  }
  wx.canvas.emit('contextlost',{preventDefault(){}});wx.update();assert.equal(wx.stats().active,false)
  wx.canvas.emit('contextrestored');assert.ok(wx.stats().active)
  f.power.dispose();f.power.dispose();assert.equal(f.pending+f.window.count('keydown'),0)
  wx.update();a.update();f.focus(true);assert.equal(f.pending,0)
  wx.dispose();a.dispose();f.clean()
})

test('sustained RAF delay throttles both renderers, isolated stalls do not, healthy frames restore cadence',()=>{
  const f=setup(),wx=f.weather(),a=f.landmark()
  f.advance(16);f.lag.frame=64;f.advance(104);assert.equal(f.power.slow,false)
  f.lag.frame=16;f.advance(600);assert.equal(f.power.slow,false)
  f.lag.frame=64;f.advance(1200);assert.ok(f.power.slow)
  const n=f.frames,k=a.paints.length
  f.advance(1000);assert.ok(f.frames-n<=6);assert.ok(a.paints.length-k<=4)
  f.lag.frame=16;f.advance(500);assert.ok(f.power.slow)
  f.advance(3500);assert.equal(f.power.slow,false)
  const start=f.frames;f.advance(1000);assert.ok(f.frames-start>=16)
  wx.dispose();a.dispose();f.clean()
})

test('a lone landmark adapts using its own timers with no extra RAF monitor',()=>{
  const f=setup();f.lag.timer=50;const a=f.landmark()
  f.advance(900);assert.ok(f.power.slow);f.lag.timer=0;f.advance(8000)
  assert.equal(f.power.slow,false);assert.equal(f.frames,0);a.dispose();f.clean()
})

test('standalone renderers still run without power.js; obstructed views back off',()=>{
  const f=setup(true),wx=f.weather(),a=f.landmark()
  wx.log.blocked=true;f.advance(1000);assert.ok(f.frames>0&&f.frames<=4)
  wx.log.blocked=false;f.advance(1000);assert.ok(f.frames>12&&a.paints.length>=20)
  assert.equal(f.window.count('keydown'),0);a.dispose();wx.dispose();f.clean()
})
