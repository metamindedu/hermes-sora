import {readFileSync} from 'node:fs'
import vm from 'node:vm'
import {test} from 'node:test'
import assert from 'node:assert/strict'

const js=readFileSync(new URL('story-art.js',import.meta.url),'utf8')
const {storyArt,storyTitle}=vm.runInNewContext('Math.random=Date=undefined;'+js+';({storyArt,storyTitle})')
const kinds='lake forest plum seoul busan manhattan village mill jeju palace paris fuji'.split(' ')

// Project paths into CSS world space, independent of the canvas backing store.
function frame(kind,step,u,day=true,w=840,H=600){
  const stack=[],points=[],paints=[],origins=[]
  let m=[1,0,0,1,0,0],water=H,bottom=H
  function point(x,y){
    const [a,b,c,d,e,f]=m
    points.push([a*x+c*y+e,Math.min(bottom,b*x+d*y+f)])
  }
  function curve(...p){for(let i=0;i<p.length;i+=2)point(p[i],p[i+1])}
  function paint(color){paints.push([color,ctx.globalAlpha,points.length])}
  const ctx={
    globalAlpha:.37,
    save(){stack.push([m,bottom,this.globalAlpha])},
    restore(){[m,bottom,this.globalAlpha]=stack.pop()},
    translate(x,y){const [a,b,c,d,e,f]=m;m=[a,b,c,d,a*x+c*y+e,b*x+d*y+f];origins.push(m.slice(4))},
    scale(x,y){const [a,b,c,d,e,f]=m;m=[a*x,b*x,c*y,d*y,e,f]},
    rotate(r){const [a,b,c,d,e,f]=m,x=Math.cos(r),y=Math.sin(r);m=[a*x+c*y,b*x+d*y,c*x-a*y,d*x-b*y,e,f]},
    beginPath(){},closePath(){},moveTo:point,lineTo:point,quadraticCurveTo:curve,bezierCurveTo:curve,
    rect(x,y,a,b){water=y+b},clip(){bottom=water},
    ellipse(x,y,a,b,r){
      assert.ok(a>=0&&b>=0)
      const v=Math.cos(r),z=Math.sin(r)
      for(const i of [-a,a])for(const j of [-b,b])point(x+i*v-j*z,y+i*z+j*v)
    },
    fillRect(x,y,a,b){curve(x,y,x+a,y,x,y+b,x+a,y+b);this.fill()},
    fill(){paint(this.fillStyle)},stroke(){paint(this.strokeStyle)}
  }
  storyArt(ctx,Object.freeze({kind,step,day,w,H}),u)
  assert.equal(stack.length,0);assert.equal(ctx.globalAlpha,.37)
  assert.ok(paints.length&&paints.every(([color,a])=>color&&a>0&&a<=.37),kind)
  return {points,paints,origins}
}

test('12 short Korean title trios; all episodes move and replay identically on other tiles',()=>{
  const titles=new Set()
  for(const kind of kinds){
    for(const step of [0,1,2]){
      const title=storyTitle(kind,step)
      assert.match(title,/^[가-힣 ]{1,14}$/);titles.add(title)
      const a=frame(kind,step,.39)
      assert.notDeepEqual(a.points,frame(kind,step,.73).points,kind)
      assert.notDeepEqual(a,frame(kind,step,.39,false),kind)
      assert.deepEqual(a,frame(kind,step,.39),kind)
    }
    assert.notDeepEqual(frame(kind,0,.39).points,frame(kind,1,.39).points,kind)
    assert.notDeepEqual(frame(kind,1,.39).points,frame(kind,2,.39).points,kind)
  }
  assert.equal(titles.size,36)
})

test('portrait, square, landscape and panorama: finite bounded cuts; geese clear all blade angles',()=>{
  for(const [w,H] of [[236,860],[499,499],[500,320],[2560,420]]){
    const F=Math.min(.251*H,.27*w),cx=.419*w-.013*F,cy=.679*H-.809*F
    for(const kind of kinds)for(const step of [0,1,2])for(let j=0;j<=50;j++){
      const {points}=frame(kind,step,j/50,j%2===0,w,H)
      const bad=points.find(([x,y])=>!(x>=0&&x<=w&&y>=.12*H&&y<=.88*H)||
        (kind==='mill'&&Math.hypot(x-cx,y-cy)<.70*F))
      assert.ok(!bad,`${kind} ${step} @${j/50} ${w}×${H}: ${bad}`)
    }
  }
})

test('jump, landing, ascent, passage under the bridge and cloud follow the print landmarks',()=>{
  for(const w of [320,960]){
    const H=640,at=(kind,t,step=0)=>frame(kind,step,t,true,w,H)
    for(const kind of ['lake','jeju']){
      const top=t=>Math.min(...at(kind,t).points.map(p=>p[1]))
      assert.ok(top(.39)<Math.min(top(.08),top(.87))-.03*H)
    }
    assert.deepEqual(at('plum',.6).origins,at('plum',.95).origins)
    const station=at('seoul',1).origins[0]
    const summit=(w<500?.418:.345)*w
    assert.ok(Math.abs(station[0]-summit-.031*Math.min(w,H))<1e-9)
    assert.deepEqual(station,at('seoul',0,1).origins[0])
    assert.deepEqual(at('paris',0).origins[0],[.772*w,.708*H])
    assert.ok(at('fuji',.5,1).points.every(([,y])=>y<.669*H-Math.min(.357*H,.414*w)))
  }
})
