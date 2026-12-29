import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'

const source=readFileSync(new URL('return-art.js',import.meta.url),'utf8')
const scope=vm.createContext({Date:undefined})
vm.runInContext('Math.random=undefined;'+source,scope)
const kinds=['lake','forest','plum','mill','jeju','palace']
const sizes=[[236,860],[320,1440],[499,499],[640,590],[840,600],[2560,420]]
const seasons=['spring','summer','autumn','winter','off']
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} ≠ ${b}`)

// Use an offset, non-uniform parent tile. Keep the actual painted control
// points and ellipse bounds, then undo only the transform owned by the host.
function frame(kind,u,{w=840,H=600,alpha=.37,day=true,wind,season='spring',step=2}={}){
  const tile=[1.5,0,0,2,-83,31],stack=[],marks=[]
  const old={globalAlpha:alpha,lineWidth:3,lineCap:'butt',lineJoin:'miter',fillStyle:'old',strokeStyle:'old'}
  let m=tile,path,center
  function xy(x,y){const [a,b,c,d,e,f]=m;return [(a*x+c*y+e+83)/1.5,(b*x+d*y+f-31)/2]}
  function add(...p){for(let i=0;i<p.length;i+=2)path.push(xy(p[i],p[i+1]))}
  function record(col,stroke=false){
    assert.ok(path.length&&c.globalAlpha>=0&&c.globalAlpha<=alpha)
    assert.match(col,/^#[0-9a-f]{6}([0-9a-f]{2})?$/i)
    marks.push({path,center,col,alpha:c.globalAlpha,stroke})
  }
  const c={...old,
    save(){stack.push([m,this.globalAlpha,this.lineWidth,this.lineCap,this.lineJoin,this.fillStyle,this.strokeStyle])},
    restore(){[m,this.globalAlpha,this.lineWidth,this.lineCap,this.lineJoin,this.fillStyle,this.strokeStyle]=stack.pop()},
    translate(x,y){const [a,b,c,d,e,f]=m;m=[a,b,c,d,e+a*x+c*y,f+b*x+d*y]},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){path=[];center=undefined},moveTo:add,lineTo:add,quadraticCurveTo:add,bezierCurveTo:add,closePath(){},
    ellipse(x,y,a,b,r,start,end){
      assert.ok(a>0&&b>0&&r===0&&end>start)
      center=xy(x,y);add(x-a,y-b,x+a,y-b,x+a,y+b,x-a,y+b)
    },
    fill(){record(this.fillStyle)},stroke(){assert.ok(this.lineWidth>0);record(this.strokeStyle,true)}
  }
  scope.paintReturn(c,Object.freeze({kind,w,H,day,wind,season,step}),u)
  assert.equal(stack.length,0);assert.deepEqual(m,tile)
  for(const [key,val] of Object.entries(old))assert.equal(c[key],val)
  return marks
}
const geometry=marks=>marks.map(m=>m.path)
const width=m=>{const x=m.path.map(p=>p[0]);return Math.max(...x)-Math.min(...x)}
const color=col=>m=>m.col===col

test('단일 전역 함수, 여섯 풍경만 그리고 잘못된 좌표·시각은 무시한다',()=>{
  assert.deepEqual(Object.keys(scope).sort(),['Date','paintReturn'])
  for(const k of ['seoul','busan','manhattan','village','paris','fuji','other',undefined])assert.deepEqual(frame(k,.45),[])
  for(const t of [-1,NaN,Infinity,1.01,undefined])assert.deepEqual(frame('lake',t),[])
  for(const v of [0,-1,NaN,Infinity])for(const key of ['w','H'])assert.deepEqual(frame('forest',.4,{[key]:v}),[])
})

test('대표컷 6종: 앞뒤 탐색·기존 장 번호와 독립, 낮밤 구도와 부모 감쇠 유지',()=>{
  const prints=new Set()
  for(const kind of kinds){
    const a=frame(kind,.45),night=frame(kind,.45,{day:false}),full=frame(kind,.45,{alpha:1})
    frame(kind,.98,{wind:44});frame(kind,.02,{wind:-40,season:'winter'})
    for(const step of [0,1,2])assert.deepEqual(a,frame(kind,.45,{step,wind:NaN}))
    assert.deepEqual(geometry(a),geometry(night));assert.notDeepEqual(a,night)
    assert.deepEqual(geometry(a),geometry(full));a.forEach((m,i)=>near(m.alpha,.37*full[i].alpha))
    assert.ok(frame(kind,.45,{alpha:0}).every(m=>m.alpha===0))
    prints.add(JSON.stringify(geometry(a)))
  }
  assert.equal(prints.size,6)
})

test('10초 10fps: 236~2560px에서 여백·지형·풍차 날개를 피하며 계속 움직인다',()=>{
  for(const [index,[w,H]] of sizes.entries())for(const kind of kinds){
    const F=Math.min(.251*H,.27*w),cx=.419*w-.013*F,cy=.679*H-.809*F
    let last
    for(let i=0;i<=100;i++){
      const marks=frame(kind,i/100,{w,H,wind:index%2?-50:50,day:index%2===0,season:seasons[index%5]})
      const label=`${kind} ${w}×${H} @${i}/100`
      assert.ok(marks.length<=120&&marks.some(m=>m.alpha>.18),label)
      const active=geometry(marks.filter(m=>m.alpha>.02))
      assert.notDeepEqual(active,last,label);last=active
      for(const {path} of marks)for(const [x,y] of path){
        const inPrint=x>=0&&x<=w&&y>=.12*H&&y<=.88*H
        const clear=kind==='mill'?Math.hypot(x-cx,y-cy)>.70*F:
          kind==='jeju'?x>.58*w&&y>.752*H:
          kind==='forest'?x>.79*w:
          kind==='lake'?x>.35*w&&x<.639*w&&y<.869*H:true
        if(!inPrint||!clear)assert.fail(`${label} (${x}, ${y})`)
      }
    }
  }
})

test('호수: 어미 양옆으로 나뉘는 두 새끼와 세 쌍의 독립된 물길',()=>{
  const tracks=t=>frame('lake',t).filter(color('#20394c89'))
  const birds=t=>frame('lake',t).filter(color('#20394c71')).map(m=>m.center)
  const [a,b,c]=birds(.45),spread=t=>birds(t)[2][1]-birds(t)[0][1]
  assert.ok(a[1]<b[1]&&b[1]<c[1]&&b[0]>Math.max(a[0],c[0]))
  assert.ok(spread(.45)>2*spread(0)&&spread(.45)>2*spread(.96))
  assert.equal(tracks(.45).length,6)
  for(const [i,m] of tracks(.45).entries()){
    assert.ok(width(m)>width(tracks(0)[i]))
    assert.ok(m.path[2][0]<birds(.45)[Math.floor(i/2)][0])
  }
  assert.ok(birds(.91)[2][0]-c[0]>birds(.91)[1][0]-b[0])
})

test('솔숲: 자란 새끼가 먼저 뛰고 뒤돌아 기다린 뒤 둘이 함께 올라간다',()=>{
  const shadows=t=>frame('forest',t).filter(color('#20394c8c'))
  const nose=t=>frame('forest',t).filter(m=>m.center&&m.col==='#20394c').at(-2).center
  const [doe,young]=shadows(.45)
  assert.ok(width(young)/width(doe)>.8&&width(young)<width(doe))
  assert.ok(young.center[0]>doe.center[0]&&young.center[1]<doe.center[1])
  assert.ok(nose(.26)[1]<nose(.45)[1]-6)
  assert.ok(nose(.47)[0]<young.center[0]+4&&nose(.8)[0]>shadows(.8)[1].center[0]+17)
  for(const [i,m] of shadows(.95).entries())assert.ok(m.center[0]>shadows(.45)[i].center[0])
})

test('자두빛: 오른쪽 가지에 둥지를 걸고 물고 온 줄기를 놓은 뒤 부리만 들어 올린다',()=>{
  for(const [w,H] of sizes){
    const draw=t=>frame('plum',t,{w,H}),q=.84,s=Math.min(w,H)/100
    const [x,y]=draw(.45)[0].path[0]
    near(x,w+2-Math.min(w*.29,H*.84)*q*(.82+.18*q));near(y,H*(.63-.28*q*(1.56-.56*q)))
    const stem=t=>draw(t).find(color('#60392b')).path
    const bill=t=>draw(t).find(m=>m.col==='#ffb743'&&!m.stroke).path[1]
    const join=t=>{const [a,b,c]=stem(t);return a.map((v,i)=>(v+2*b[i]+c[i])/4)}
    assert.ok(join(.45)[0]-join(.08)[0]>15*s)
    for(const t of [.18,.45,.66])assert.ok(Math.hypot(...bill(t).map((v,i)=>v-join(t)[i]))<s)
    near(join(.69)[0],join(.98)[0]);assert.ok(join(.98)[1]-bill(.98)[1]>s)
  }
})

test('풍차: 일곱 부리 중 한쪽 끝만 두 자리 뒤처졌다가 V자로 복귀한다',()=>{
  const flock=t=>frame('mill',t).filter(color('#ffb743')).map(m=>m.path[1])
  const gap=t=>flock(t)[5][0]-flock(t)[6][0]
  assert.equal(flock(.45).length,7);near(gap(.1),0);near(gap(.87),0)
  assert.ok(gap(.45)>60)
  for(const t of [.1,.45,.87]){
    const a=flock(t)
    for(const i of [1,3,5]){
      assert.ok(a[i][1]>a[0][1]&&a[i+1][1]<a[0][1]);assert.ok(a[i][0]<a[Math.max(0,i-2)][0])
    }
  }
})

test('제주: 수중 동행 → 등 → 꼬리 시차 잠수, 각 물보라는 0.8초 안에 사라진다',()=>{
  const bodies=t=>frame('jeju',t).filter(m=>m.col==='#164560'&&m.path.length>10)
  const spray=t=>frame('jeju',t).filter(m=>m.center&&m.col==='#e1fffa')
  const [adult,calf]=bodies(.45)
  assert.ok(width(adult)>width(calf)&&adult.path[0][0]>calf.path[0][0])
  for(const [i,sea] of [600*.797,600*.797+3.55*6].entries()){
    const body=t=>bodies(t)[i].path
    const lift=i?.77:.63
    assert.ok(body(.03)[2][1]>sea&&body(.45)[2][1]<sea)
    assert.ok(body(.45)[0][1]>sea&&body(lift)[0][1]<sea&&body(lift)[2][1]>sea)
    assert.ok(body(.98)[0][1]>sea&&body(.98)[2][1]>sea)
  }
  assert.ok(bodies(.63)[1].path[0][1]>600*.797+3.55*6)
  for(const t of [.74,.88])assert.equal(spray(t).length,4)
  for(const t of [.45,.699,.78,.838,.919,.99])assert.equal(spray(t).length,0)
})

test('경회루: 짝만 내려와 차례로 고개를 숙이고 발치 파문은 짧게 끝난다',()=>{
  const heads=t=>frame('palace',t).filter(m=>m.center&&m.col==='#fff7de').map(m=>m.center)
  const rings=t=>frame('palace',t).filter(m=>m.stroke&&m.center)
  assert.ok(heads(.1)[1][1]<heads(.45)[1][1]-150)
  assert.ok(Math.abs(heads(.1)[0][1]-heads(.45)[0][1])<3)
  for(const i of [0,1]){
    assert.ok(heads(.64)[i][1]>heads(.45)[i][1]+13&&heads(.64)[i][1]>heads(.91)[i][1]+13)
    assert.ok((heads(.64)[i][0]-heads(.45)[i][0])*(i?-1:1)>4)
  }
  assert.ok(rings(.45).length&&rings(.84).length)
  assert.ok(width(rings(.48)[0])>width(rings(.44)[0]))
  for(const t of [.39,.55,.7,.93,1])assert.equal(rings(t).length,0)
})
