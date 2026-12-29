import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const source=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+source('weather-city'),scope)
const print=vm.runInNewContext(source('postcards')+'\n'+source('landscape')+';landscape',{
  mix:a=>a,minmax:a=>a
})
const cities=['seoul','busan','manhattan','paris']
const sizes=[[320,844],[499,320],[500,820],[840,600],[1440,320],[1440,900]]
const near=(a,b)=>Math.abs(a-b)<1e-6
const same=([x,y],[a,b])=>near(x,a)&&near(y,b)

// 시작 변환이 서로 다른 두 축과 타일 오프셋을 포함한다. 기록은 원화 좌표로 환산한다.
function frame(kind,u,w=840,H=600,{alpha=.38,original=false,fail=false,...options}={}){
  const marks=[],layers=[],stack=[],initial=[1.5,1.25,-73,-49]
  let m=initial,p,center
  const xy=(x,y)=>[(m[0]*x+m[2]+73)/1.5,(m[1]*y+m[3]+49)/1.25]
  function add(...args){for(let i=0;i<args.length;i+=2)p.push(xy(args[i],args[i+1]))}
  function record(color,stroke=false){
    if(!original){
      assert.ok(c.globalAlpha>=0&&c.globalAlpha<=alpha)
      assert.match(color,/^#[0-9a-f]{6}$/i)
      assert.ok(p.length>=2)
      if(fail&&m!==initial)throw Error('붓 멈춤')
    }
    marks.push({color,a:c.globalAlpha,p,center,stroke})
  }
  const c={globalAlpha:alpha,lineWidth:3,fillStyle:'old',strokeStyle:'pen',
    save(){stack.push([m,this.globalAlpha,this.lineWidth,this.fillStyle,this.strokeStyle])},
    restore(){[m,this.globalAlpha,this.lineWidth,this.fillStyle,this.strokeStyle]=stack.pop()},
    translate(x,y){m=[m[0],m[1],m[2]+m[0]*x,m[3]+m[1]*y]},
    scale(x,y){m=[m[0]*x,m[1]*y,m[2],m[3]]},
    beginPath(){p=[];center=null},closePath(){},moveTo:add,lineTo:add,quadraticCurveTo:add,bezierCurveTo:add,
    ellipse(x,y,r,h,angle,start,end){
      assert.ok(r>0&&h>0&&Number.isFinite(angle+start+end));center=xy(x,y);add(x-r,y-h,x+r,y+h)
    },
    rect(x,y,r,h){add(x,y,x+r,y+h)},fillRect(x,y,r,h){this.beginPath();this.rect(x,y,r,h);this.fill()},
    fill(){record(this.fillStyle)},stroke(){record(this.strokeStyle,true)}
  }
  const args=Object.freeze({w,H,kind,day:false,season:'spring',...options})
  try{
    if(original){
      const noop=()=>{},color=()=>'#324560'
      print({...args,c,light:0,glow:0,rand:()=>.42,x:w*.5,R:20,band:1,mid:color(),near:color(),far:color(),haze:color(),
        lamp:color(),glint:color,grad:color,disc:noop,bloom:noop,live:layer=>layers.push(layer)})
    }else scope.paintWeatherCity(c,args,u)
  }finally{
    assert.equal(stack.length,0);assert.deepEqual(m,initial);assert.equal(c.globalAlpha,alpha)
    if(!original)assert.deepEqual([c.lineWidth,c.fillStyle,c.strokeStyle],[3,'old','pen'])
  }
  return {marks,layers}
}

test('전역 진입점 하나, 잘못된 풍경·시간·크기는 무시하고 예외 때도 변환과 알파 복구',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintWeatherCity'])
  for(const args of [['jeju',.5],['seoul',-.01],['paris',1.01],['busan',NaN],['seoul',.4,0],['busan',.4,320,Infinity]])
    assert.equal(frame(...args).marks.length,0)
  assert.throws(()=>frame('manhattan',.45,840,600,{fail:true}),/붓 멈춤/)
})

test('10초 10fps 가로·세로 전 구간의 좌표와 프레임 변화, 탐색 재현성, 낮밤 및 호출자 페이드',()=>{
  for(const kind of cities){
    const still=frame(kind,.45)
    assert.notDeepEqual(still,frame(kind,.45,840,600,{day:true}))
    assert.deepEqual(still,frame(kind,.45,840,600,{wind:0}))
    assert.ok(frame(kind,.45,840,600,{alpha:0}).marks.every(m=>m.a===0))
    for(const [w,H] of sizes){
      let prev
      for(let i=0;i<=100;i++){
        const {marks}=frame(kind,i/100,w,H,{day:H<500,wind:w<500?-40:40,season:'winter',storm:true,fogIn:w===500})
        assert.ok(marks.some(m=>m.a>.01))
        const points=marks.flatMap(m=>m.p)
        const bad=points.find(([x,y])=>!(x>=0&&x<=w&&y>.32*H&&y<H))
        assert.ok(!bad,`${kind} ${w}×${H} ${i}: ${bad}`)
        assert.notDeepEqual(prev,points);prev=points
      }
    }
    assert.deepEqual(still,frame(kind,.45))
  }
})

test('남산 양쪽 실제 능선 꼭짓점이 정상부터 순차 노출되고 fogIn=true에서 역순으로 가려진다',()=>{
  for(const [w,H] of sizes){
    const banks=frame('seoul',0,w,H,{original:true}).marks.filter(m=>m.p.length===79&&m.p.at(-1)[0]<.72*w)
    assert.equal(banks.length,2)
    function sample(u,fogIn=false){
      const {marks}=frame('seoul',u,w,H,{fogIn})
      const rim=marks.filter(m=>m.p.length===4&&banks.some(b=>b.p.some((p,i)=>i&&same(p,m.p[1])&&same(b.p[i-1],m.p[0]))))
      const fog=marks.filter(m=>m.p.length===7).reduce((a,m)=>a+m.a,0)
      return {rim:rim.length,fog,depth:Math.max(...rim.map(m=>m.p[1][1]))}
    }
    const [a,b,d,e]=[.1,.45,.65,.92].map(u=>sample(u))
    assert.ok(!a.rim&&b.rim>0&&d.rim>b.rim&&e.rim>d.rim)
    assert.ok(b.depth<d.depth&&d.depth<e.depth&&a.fog>b.fog&&b.fog>d.fog&&d.fog>e.fog)
    assert.equal(sample(.55,true).rim,b.rim);assert.equal(sample(.9,true).rim,0)
    assert.ok(sample(.1,true).fog<sample(.9,true).fog);assert.deepEqual(sample(.45,1),b)
  }
})

test('광안대교의 한 줄만 기존 차량 차로를 따라 서쪽에서 동쪽으로 건너고 반영이 따른다',()=>{
  for(const [w,H] of sizes){
    const lane=frame('busan',0,w,H,{original:true}).layers.find(l=>l.w===w)
    const run=[.05,.45,.92].map(u=>{
      const {marks}=frame('busan',u,w,H)
      const lamps=marks.filter(m=>m.center)
      assert.ok(lamps.every(m=>same(m.center,lamps[0].center)))
      const [x,y]=lamps[0].center
      assert.ok(near(y,lane.y+lane.h/2))
      const water=marks.filter(m=>m.p[0][1]>.729*H)
      assert.ok(water.length&&water.every(m=>Math.abs(m.p[0][0]-x)<.09*w))
      return x/w
    })
    assert.ok(run[0]<.26&&run[1]>.45&&run[1]<.55&&run[2]>.754)
  }
})

test('브루클린 다리 진입부에 댄 예인선이 강 쪽으로 나가며 부두등이 꺼지고 수증기만 바람을 탄다',()=>{
  for(const [w,H] of sizes){
    const lip=frame('manhattan',0,w,H,{original:true}).marks.find(m=>m.p.length===4&&near(m.p[0][0],w*.762)&&near(m.p[2][0],w))
    function tug(u,wind){
      const {marks}=frame('manhattan',u,w,H,{wind})
      // 조타실 유리도 오각형이다. 폭이 8단위 이상인 선체를 추적한다.
      const hull=marks.find(m=>m.p.length===5&&m.p[2][0]-m.p[0][0]>.08*Math.min(w,H)).p
      const lights=marks.filter(m=>m.center)
      return {pier:marks[0].p,hull,light:lights[1].a,steam:lights.slice(2,7).map(m=>m.center)}
    }
    const a=tug(0),b=tug(.45),d=tug(.93)
    assert.ok(same(a.pier[0],lip.p[3]))
    assert.ok(near(a.hull[2][0],a.pier[0][0]))
    assert.ok(a.hull[0][0]>b.hull[0][0]&&b.hull[0][0]>d.hull[0][0]&&d.hull[0][0]>.45*w)
    assert.ok(d.hull[3][1]>a.hull[3][1]&&b.light>0&&d.light===0)
    const west=tug(.45,-40),east=tug(.45,40)
    assert.deepEqual(west.hull,east.hull);assert.ok(west.steam.every(([x],i)=>x<east.steam[i][0]))
  }
})

test('센강 전경 가로등 유리에 빛이 맞고, 물가 경계 안 보도에서만 반사광이 길어지고 흔들린다',()=>{
  for(const [w,H] of sizes){
    const glass=frame('paris',0,w,H,{original:true}).marks.filter(m=>m.p.length===4).at(-1).p
    const middle=[(glass[0][0]+glass[1][0])/2,(glass[0][1]+glass[2][1])/2]
    function wet(u){
      const {marks}=frame('paris',u,w,H)
      assert.ok(same(marks[0].center,middle))
      const ground=marks.filter(m=>m.p[0][1]>.858*H)
      for(const [x,y] of ground.flatMap(m=>m.p)){
        // Invert postcards.js's quadratic, from (0,.850) via (.08,.845) to (.24,.926).
        const t=Math.sqrt(1+x/(.08*w))-1
        assert.ok(t>=0&&t<1&&y>=H*(.85-.01*t+.086*t*t))
      }
      const light=ground.filter(m=>!m.stroke&&m.color!=='#192943'&&m.a>.02)
      return {end:Math.max(...light.flatMap(m=>m.p.map(p=>p[1]))),x:light[0].p[0][0],rings:ground.filter(m=>m.stroke).length}
    }
    const a=wet(.07),b=wet(.45),d=wet(.91)
    assert.ok(b.end-a.end>.03*H&&d.end-b.end>.03*H&&b.rings===1)
    assert.ok(!near(b.x,wet(.51).x))
  }
})
