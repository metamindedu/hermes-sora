import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const read=name=>readFileSync(new URL(name+'.js',import.meta.url),'utf8')
const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+read('coda-city'),scope)
const story=vm.runInNewContext(read('story-art')+';storyArt')
const frames={seoul:60,busan:50,manhattan:70,paris:50},steps=[0,1,2]
const sizes=[[236,860],[499,499],[500,320],[840,600],[2560,420]]
const near=(a,b)=>Math.abs(a-b)<1e-6
const same=([x,y],[a,b])=>near(x,a)&&near(y,b)

// Record the real paths in CSS coordinates through an offset, non-square tile.
function frame(kind,step,u=0,w=840,H=600,{source=false,alpha=.38,day=true,storm=false,season='spring'}={}){
  const initial=[1.5,0,0,1.25,-90,-42],stack=[],marks=[],origins=[]
  let m=initial,points,ellipse
  function xy(x,y){const [a,b,c,d,e,f]=m;return [(a*x+c*y+e+90)/1.5,(b*x+d*y+f+42)/1.25]}
  function add(...p){for(let i=0;i<p.length;i+=2)points.push(xy(p[i],p[i+1]))}
  function paint(color){
    assert.ok(c.globalAlpha>=0&&c.globalAlpha<=alpha&&points.length)
    assert.match(color,/^#[0-9a-f]{6}([0-9a-f]{2})?$/i)
    marks.push({color,a:c.globalAlpha,points,ellipse})
  }
  const c={
    globalAlpha:alpha,lineCap:'butt',lineWidth:1,
    save(){stack.push([m,this.globalAlpha,this.lineCap,this.lineWidth,this.fillStyle,this.strokeStyle])},
    restore(){[m,this.globalAlpha,this.lineCap,this.lineWidth,this.fillStyle,this.strokeStyle]=stack.pop()},
    translate(x,y){origins.push(xy(x,y));const [a,b,c,d,e,f]=m;m=[a,b,c,d,e+a*x+c*y,f+b*x+d*y]},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){points=[];ellipse=null},closePath(){},moveTo:add,lineTo:add,quadraticCurveTo:add,
    ellipse(x,y,r,h,angle,start,end){
      assert.ok((source||r>0&&h>0)&&Number.isFinite(angle+start+end))
      ellipse=[xy(x,y),xy(x+r,y+h)];add(x-r,y-h,x+r,y+h)
    },
    fillRect(x,y,r,h){this.beginPath();add(x,y,x+r,y+h);this.fill()},
    fill(){paint(this.fillStyle)},stroke(){paint(this.strokeStyle)}
  }
  const draw=source?story:scope.paintCityCoda
  draw(c,Object.freeze({w,H,kind,step,day,storm,season}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,initial);assert.equal(c.globalAlpha,alpha)
  if(!source)assert.deepEqual([c.lineCap,c.lineWidth,c.fillStyle,c.strokeStyle],['butt',1,undefined,undefined])
  return {marks,origins,points:marks.flatMap(m=>m.points)}
}

test('단일 진입점, 잘못된 크기·시각·막·다른 풍경 무시',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintCityCoda'])
  for(const args of [['jeju',1],['paris',-1],['busan',3],['seoul','1'],['manhattan',1,0,0],['seoul',1,0,300,NaN]])
    assert.equal(frame(...args).marks.length,0)
  for(const u of [-.1,1.001,Infinity,NaN])assert.equal(frame('busan',0,u).marks.length,0)
})

test('12막 10fps 전 구간: 세계 좌표 경계, 낮밤, 재현성, 호출자 알파와 변환 보존',()=>{
  const shapes=new Set()
  for(const [kind,n] of Object.entries(frames))for(const step of steps){
    const first=frame(kind,step),night=frame(kind,step,0,840,600,{day:false})
    assert.deepEqual(first,frame(kind,step));assert.deepEqual(first.points,night.points)
    assert.notDeepEqual(first.marks,night.marks);shapes.add(JSON.stringify(first.points))
    assert.ok(frame(kind,step,.4,840,600,{alpha:0}).marks.every(m=>!m.a))
    for(const [w,H] of sizes){
      let prev
      for(let i=0;i<=n;i++){
        const {marks,points}=frame(kind,step,i/n,w,H,{day:w<500,storm:H===860,season:H===420?'winter':'summer'})
        assert.ok(marks.some(m=>m.a>.01),`${kind}/${step} @${i}`)
        const bad=points.find(([x,y])=>!(x>=0&&x<=w&&y>=.12*H&&y<=.88*H)||kind==='paris'&&x<=.628*w)
        assert.ok(!bad,`${kind}/${step} ${w}x${H} @${i}: ${bad}`)
        assert.notDeepEqual(points,prev);prev=points
      }
    }
  }
  assert.equal(shapes.size,12)
})

test('본편의 마지막 정류장·선체와 일치하며 실제 진행 방향을 따라 잔광이 옮겨간다',()=>{
  for(const [w,H] of sizes)for(const kind of Object.keys(frames))for(const step of steps){
    const last=frame(kind,step,1,w,H,{source:true}),start=frame(kind,step,0,w,H)
    const anchors=last.origins.slice(kind==='seoul'&&step===2?-2:-1)
    assert.equal(start.origins.length,anchors.length)
    for(const p of anchors)assert.ok(start.origins.some(q=>same(q,p)),`${kind}/${step}`)
    if(kind==='seoul'||kind==='paris'&&step===2)continue
    const [x]=anchors[0],[before]=frame(kind,step,.96,w,H,{source:true}).origins.at(-1)
    const dir=Math.sign(x-before),s=Math.min(w,H)/100
    // The three bright streaks continue the exact positions of storyArt's reflected windows.
    const boxes=last.marks.filter(m=>m.color.endsWith('8a'));assert.equal(boxes.length,3)
    for(const {points:[[a,b],[A,B]]} of boxes){
      assert.ok(start.marks.some(m=>m.points.length===5&&near(m.points[0][0],a)&&near(m.points[2][0],A)&&near(m.points[0][1],(b+B)/2)))
    }
    const mid=frame(kind,step,.42,w,H)
    assert.ok(mid.points.some(([X])=>(X-x)*dir>1.8*s))
    assert.ok(mid.points.some(([X])=>(X-x)*dir<-(kind==='paris'?2:8)*s))
  }
})

test('남산 창 세 칸은 도착 후 순차 소등, 교행한 두 번째 차는 한 박자 늦게 소등',()=>{
  function lit(step,u){return frame('seoul',step,u).marks.filter(m=>m.points.length===4&&m.color!=='#284453'&&near(Math.abs(m.points[0][0]-m.points[1][0]),1.42*6)).length}
  for(const step of [0,1])assert.deepEqual([0,.42,.64,.88].map(u=>lit(step,u)),[3,2,1,0])
  assert.deepEqual([0,.42,.56,.88,.96].map(u=>lit(2,u)),[6,5,4,1,0])
})

test('광안대교 항적의 길이·폭 증가 후 분산, 마지막 막만 깃발 반사',()=>{
  for(const step of steps){
    const wake=u=>{
      const {marks,origins:[[x,y]],points}=frame('busan',step,u)
      return {length:Math.max(...points.map(([X])=>(X-x)*(step?1:-1))),width:Math.max(...points.map(([,Y])=>y-Y)),n:marks.length,flags:marks.filter(m=>m.points.length===3).length}
    }
    const a=wake(0),b=wake(.48),d=wake(.94)
    assert.ok(b.length>a.length+30&&b.width>a.width+4&&d.n<b.n)
    assert.equal(a.flags,step===2?9:0);assert.equal(d.flags,0)
  }
})

test('맨해튼은 예인선 나선 파문 뒤 2막에만 바지선 선미의 먼 파문이 늦게 남는다',()=>{
  for(const step of steps){
    const eddies=u=>frame('manhattan',step,u).marks.filter(m=>m.ellipse)
    const a=eddies(0),b=eddies(.5),d=eddies(.93)
    assert.equal(a.length,step===1?10:8);assert.equal(d.length,step===1?2:0)
    assert.ok((a[0].ellipse[0][0]-b[0].ellipse[0][0])*(step===2?-1:1)>8)
    if(step===1)assert.ok(d.every(m=>m.ellipse[0][0]<a[0].ellipse[0][0]-85))
  }
})

test('센강 양안에서는 대각선 물결이 부두로 이어지고, 회항하면 중앙 아치의 네 파문이 퍼진다',()=>{
  for(const step of [0,1]){
    const {points,origins:[[x,y]]}=frame('paris',step,.36)
    assert.ok(points.some(([X,Y])=>(X-x)*(step?1:-1)<-12&&Y<y-12))
    assert.ok(points.some(([X,Y])=>(X-x)*(step?1:-1)>15&&Y>y+12))
  }
  const old=frame('paris',2,1,840,600,{source:true}).marks.filter(m=>m.ellipse)
  const arcs=u=>frame('paris',2,u).marks.filter(m=>m.ellipse)
  assert.equal(old.length,4);assert.equal(arcs(0).length,8)
  old.forEach(({ellipse:[p,q]},i)=>{
    const [a,b]=arcs(0)[2*i].ellipse,[c,d]=arcs(.52)[2*i].ellipse
    assert.ok(same(p,a)&&same(q,b)&&c[1]>a[1]&&d[0]-c[0]>b[0]-a[0])
  })
  assert.equal(arcs(.94).length,2)
})
