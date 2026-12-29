import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const code=['calendar','coda-time','weather-scenes','keepsakes','stories'].map(n=>readFileSync(new URL('./'+n+'.js',import.meta.url),'utf8')).join('\n')
function mock(stored=new Map(),start=123400000){
  let time=0,seq=0,focused=true,blocked=false,callback=null
  const calls=[],jobs=new Map(),images=new Set(),writes=[]
  function target(){const live=new Map();return {live,addEventListener(k,f){live.set(k,f)},removeEventListener(k,f){assert.equal(live.get(k),f);live.delete(k)},emit(k){live.get(k)?.()}}}
  const media={...target(),matches:false},window={...target(),matchMedia:()=>media,devicePixelRatio:2,
    setTimeout(f,d){jobs.set(++seq,{at:time+d,f});return seq},clearTimeout(id){jobs.delete(id)}}
  const document={...target(),hidden:false,hasFocus:()=>focused,querySelector:()=>blocked,createElement(){
    const layer={style:{},dataset:{},setAttribute(){},remove(){images.delete(layer)},getContext:()=>({canvas:layer,save(){},restore(){},setTransform(){},clearRect(){}})};return layer}}
  const power={subscribe(f){callback=f;return ()=>{callback=null}},still:false,slow:false}
  const env={window,document,performance:{now:()=>time},Date:class extends Date {static now(){return time+start}},paintSequence(c,v,ms){calls.push([v.event||v.kind,v.step,ms,c.canvas.style.opacity,v.extra])},Math:Object.assign(Object.create(Math),{random:()=>0})}
  const storage={get:k=>stored.get(k),set(k,x){stored.set(k,x);writes.push(k)}}
  const player=vm.runInNewContext(code+';soraStories',env)(storage,power)
  const views=[true,false].map((empty,i)=>({t:{sky:{isConnected:true,after(l){images.add(l)}},art:{empty}},w:600,h:600,x:i*600,y:0}))
  const view={kind:'forest',owner:{},day:true,w:1200,H:560,height:600,views}
  const advance=ms=>{const end=time+ms;while(jobs.size){assert.equal(jobs.size,1);const [id,{at,f}]=jobs.entries().next().value;if(at>end)break;time=at;jobs.delete(id);f()}time=end}
  return {player,view,advance,calls,stored,writes,images,jobs,media,window,document,
    focus(v){focused=v;window.emit(v?'focus':'blur')},block(v){blocked=v},sleep(v){power.still=v;callback?.()},skip(ms){time+=ms;const [k,t]=jobs.entries().next().value;jobs.delete(k);t.f()},
    end(){player.dispose();for(const s of [jobs,images,window.live,media.live,document.live])assert.equal(s.size,0);assert.equal(callback,null)}}
}
test('one world clock for two tiles; only completed visits advance a device-local three-step story',()=>{
  const f=mock();f.player.update(f.view);f.advance(34999);assert.equal(f.images.size,0);f.advance(500)
  assert.equal(f.images.size,2);assert.equal(f.jobs.size,1);assert.equal(f.calls[0][2],f.calls[1][2]);assert.notEqual(f.calls[0][3],f.calls[1][3])
  f.advance(10000);assert.equal(f.images.size,0);assert.deepEqual(f.writes,['visits-v1:forest']);assert.deepEqual(Object.keys(f.stored.get(f.writes[0])).sort(),['at','seen','step']);f.end()
  const g=mock(f.stored);g.advance(46000);g.player.update(g.view);g.advance(295000);assert.equal(g.calls.length,0);g.advance(6000);assert.equal(g.calls[0][1],1);g.end()
})
test('scroll, focus, theme, owner, motion, open dialog and clock jumps cancel without advancing',()=>{
  for(const stop of [f=>f.player.update(null),f=>f.player.update({...f.view,owner:{}}),f=>f.player.update({...f.view,kind:'lake'}),f=>f.focus(false),f=>f.sleep(true),f=>{f.document.hidden=true;f.document.emit('visibilitychange')},f=>{f.media.matches=true;f.media.emit('change')},f=>f.block(true),f=>f.skip(15000)]){
    const f=mock();f.player.update(f.view);f.advance(36500);assert.ok(f.images.size);stop(f);f.advance(13000);assert.equal(f.images.size,0);assert.equal(f.writes.length,0);f.end()
  }
})
test('manual trial writes nothing; automatic correction on idle and focus return; no hidden catch-up',()=>{
  const f=mock();f.player.update({...f.view,manual:true});assert.equal(f.jobs.size,0);assert.ok(f.player.preview(1));f.advance(11000);assert.equal(f.writes.length,0);assert.equal(f.jobs.size,0)
  f.player.update(f.view);f.sleep(true);f.advance(700000);assert.equal(f.jobs.size,0);f.sleep(false);f.advance(34000);assert.equal(f.images.size,0);f.focus(false);f.advance(100000);f.focus(true);assert.equal(f.images.size,0);f.advance(46000);assert.equal(f.writes.length,1);f.end()
})
test('concurrent window finish does not replace the first visit timestamp',()=>{
  const f=mock();f.player.update(f.view);f.advance(39000)
  const record={at:123440000,step:0};f.stored.set('visits-v1:forest',record);f.advance(8000)
  assert.equal(f.writes.length,0);assert.equal(f.stored.get('visits-v1:forest'),record);f.end()
})

test('holiday special goes once, leaves the normal story intact, survives restart and is never saved by a trial',()=>{
  const origin=Date.parse('2026-12-31T14:00:00Z'),f=mock(new Map(),origin)
  f.player.update({...f.view,festivals:true});f.advance(46000)
  assert.equal(f.calls[0][0],'fireworks');assert.deepEqual(f.writes,['occasion-v1:fireworks','occasion-v1:last']);f.end()
  const g=mock(f.stored,origin+46000);g.player.update({...g.view,festivals:true});g.advance(280000);assert.equal(g.calls.length,0);g.advance(31000)
  assert.equal(g.calls[0][0],'forest');assert.equal(g.calls[0][1],0);assert.equal(g.writes.length,1)
  g.player.preview(2,'harvest');g.advance(11000);assert.equal(g.writes.length,1);g.end()
})
test('turning off rare effects aborts a visit; no saved chapter or queued replay',()=>{
  const f=mock();f.player.update({...f.view,day:false,rare:true,clear:true});f.advance(37000);assert.equal(f.calls[0][0],'meteor')
  f.player.update({...f.view,day:false,rare:false,clear:true});f.advance(14000);assert.equal(f.writes.length,0);assert.equal(f.images.size,0);f.end()
})
test('malformed visits and storage failures cannot stop future art',()=>{
  const read=vm.runInNewContext(code+';storyBook')({get:()=>({step:1,at:Infinity}),set(){throw Error('unavailable')}})
  assert.equal(read.read('lake',900).step,0);read.finish('lake',0,900);assert.equal(read.read('lake',950).remaining,299950);assert.equal(read.read('lake',950).step,1)
})

test('journal: legacy data proves one chapter; all three survive the wrap and restart',()=>{
  const stored=new Map([['visits-v1:lake',{at:12,step:1}],['occasion-v1:rare',52],['occasion-v1:kite',51],['seen-rare-v1:cranes',1]])
  const make=()=>vm.runInNewContext(code+';storyBook')({get:k=>stored.get(k),set:(k,v)=>stored.set(k,v)})
  const copy=o=>JSON.parse(JSON.stringify(o)),book=make()
  assert.deepEqual(copy(book.journal('lake',99)),{seen:[false,true,false],next:2,events:['kite']})
  assert.equal(stored.size,4)
  book.finish('lake',2,100);book.finish('lake',0,201);book.mark('meteor',241)
  assert.deepEqual(copy(make().journal('lake',300)),{seen:[true,true,true],next:1,events:['kite','meteor']})
  assert.deepEqual(copy(make().journal('forest',300)).seen,[false,false,false]);assert.equal(stored.get('seen-rare-v1:meteor'),true)
  assert.equal(make().special({rare:true,day:false,clear:true},3600,0),null)
  stored.set('visits-v1:lake',{step:2,at:200,seen:255});assert.deepEqual(copy(make().journal('lake',301)).seen,[false,false,true])
  assert.deepEqual(copy(make().journal('lake',50)).seen,[false,false,false])
})
test('unwritable storage remembers only within this window; interrupted visits never count',()=>{
  const book=vm.runInNewContext(code+';storyBook')({get(){throw Error()},set(){throw Error()}})
  book.finish('forest',1,800);book.mark('cranes',900)
  assert.deepEqual([...book.journal('forest',1000).seen],[false,true,false]);assert.deepEqual([...book.journal('forest',1000).events],['cranes'])
  const f=mock();f.player.update(f.view);f.advance(37500);f.focus(false);f.advance(13000);assert.ok(!f.player.journal('forest').seen.some(Boolean));f.end()
})
test('both tiles reuse one clock after the visit; no extra write, timer or work after dismissal',()=>{
  const f=mock();f.player.update({...f.view,mementos:true});f.advance(44000);const before=[...f.images];f.advance(2000)
  assert.equal(before.length,2);assert.ok(before.every(l=>f.images.has(l)&&!l.dataset.soraStory&&l.dataset.soraMemento==='forest'))
  assert.deepEqual([...f.player.journal('forest').seen],[true,false,false]);assert.equal(f.writes.length,1);assert.equal(f.jobs.size,1)
  f.advance(14000);assert.equal(f.images.size,2);f.advance(1500);assert.equal(f.images.size,0);assert.equal(f.writes.length,1);f.end()
})
test('manual replay leaves a temporary print but no record; storm and motion gates clear it early',()=>{
  for(const stop of [f=>f.block(true),f=>f.sleep(true),f=>f.focus(false),f=>f.player.update(null),f=>f.player.update({...f.view,manual:true,mementos:false}),f=>f.player.update({...f.view,manual:true,mementos:true,storm:true}),f=>f.skip(2500)]){
    const f=mock();f.player.update({...f.view,manual:true,mementos:true});f.player.preview(2);f.advance(11000);assert.equal(f.images.size,2)
    stop(f);f.advance(1100);assert.equal(f.images.size,0);assert.equal(f.writes.length,0);assert.equal(f.jobs.size,0);f.end()
  }
  const f=mock();f.player.update({...f.view,manual:true,mementos:true,storm:true});f.player.preview(0);f.advance(17000);assert.equal(f.images.size,2);f.advance(1200);assert.equal(f.images.size,0)
  f.player.preview(0,'meteor');f.advance(11000);assert.equal(f.images.size,0);assert.equal(f.writes.length,0);f.end()
})

test('skip to 36 codas only in the manual showcase; exact expiry, single timer and no storage',()=>{
  for(const [kind,duration] of Object.entries({jeju:7900,lake:2500,forest:16000,plum:6000,seoul:6000,busan:5000,manhattan:7000,village:8000,mill:7000,palace:6000,paris:5000,fuji:10000})){
    const f=mock();f.player.update({...f.view,kind,mementos:true});assert.equal(f.player.previewCoda(0),false)
    f.player.update({...f.view,kind,manual:true,mementos:true});assert.equal(f.player.previewCoda(3),false)
    for(let step=0;step<3;step++){
      assert.equal(f.player.previewCoda(step),true);assert.equal(f.jobs.size,1)
      f.advance(duration+(['jeju','lake'].includes(kind)?step*1150:0)-1);assert.equal(f.images.size,2,kind)
      f.advance(2);assert.equal(f.images.size,0,kind);assert.equal(f.jobs.size,0)
    }
    assert.equal(f.writes.length,0);f.end()
  }
})

test('transport scrubs the same tile pair across 10s with no new surfaces, writes or clock debt',()=>{
  const f=mock(),reports=[],reel={...f.view,kind:'jeju',manual:true,mementos:true,onFrame:r=>reports.push(r)}
  f.player.update(reel);assert.ok(f.player.preview(2));f.advance(3250)
  const cut=[...f.images],last=reports.at(-1).ms,stale=[...f.jobs.values()][0].f
  assert.ok(f.player.toggle());assert.equal(f.jobs.size,0);assert.equal(reports.at(-1).hold,true)
  f.advance(65000);assert.equal(reports.at(-1).ms,last)
  for(const ms of [10000,17900,1600,9800,13200]){
    assert.ok(f.player.seek(ms,2));assert.equal(f.jobs.size,0);assert.equal(f.calls.at(-1)[2],ms)
    assert.ok(cut.every(l=>f.images.has(l)&&!!l.dataset.soraMemento===(ms>=10000)))
    assert.equal(reports.at(-1).end,20200);assert.equal(f.calls.at(-2)[2],ms)
  }
  assert.ok(f.player.toggle());stale();assert.equal(f.jobs.size,1);f.advance(500);assert.equal(f.calls.at(-1)[2],13700)
  f.advance(6501);assert.equal(f.images.size,0);assert.equal(f.jobs.size,0);assert.equal(reports.at(-1),null);assert.equal(f.writes.length,0);f.end()
})
test('paused cuts are removed immediately on focus, motion, visibility and owner changes',()=>{
  for(const leave of [f=>f.focus(false),f=>f.sleep(true),f=>f.player.update(null),f=>f.player.update(f.view),f=>{f.media.matches=true;f.media.emit('change')},f=>{f.document.hidden=true;f.document.emit('visibilitychange')}]){
    const f=mock();f.player.update({...f.view,manual:true,mementos:true})
    assert.ok(f.player.seek(11000,1));assert.equal(f.jobs.size,0);assert.equal(f.images.size,2)
    leave(f);assert.equal(f.images.size,0);assert.equal(f.player.toggle(),false);assert.equal(f.writes.length,0);f.end()
  }
})
test('ambient and command playback are not seekable; special scenes stop at 10s; seeking end restarts cleanly',()=>{
  const f=mock();f.player.update({...f.view,mementos:true});f.advance(39000)
  assert.equal(f.player.seek(6000,0),false);assert.equal(f.player.toggle(),false);f.advance(6100)
  assert.equal(f.writes.length,1);assert.equal(f.images.size,2);f.player.preview(0);assert.equal(f.player.toggle(),false)
  const track=[];f.player.update({...f.view,manual:true,mementos:true,onFrame:r=>track.push(r)})
  for(const ms of [Infinity,NaN,-Infinity])assert.equal(f.player.seek(ms,0),false)
  assert.equal(f.player.seek(0,0,'not-an-event'),false);assert.ok(f.player.seek(15000,0,'kite'))
  assert.equal(track.at(-1).end,10000);assert.equal(track.at(-1).ms,10000);assert.equal(track.at(-1).after,false)
  assert.ok(f.player.toggle());assert.equal(track.at(-1).ms,0);f.advance(10001);assert.equal(track.at(-1),null)
  assert.equal(f.writes.length,1);assert.equal(f.jobs.size,0);f.end()
})

test('three-cut program uses precise exclusive ends, variable codas, and stable frozen metadata',()=>{
  const make=vm.runInNewContext(code+';soraProgram')
  for(const [kind,storm,follow,lengths] of [['jeju',false,true,[17900,19050,20200]],['lake',false,true,[12500,13650,14800]],['forest',true,true,[18000,18000,18000]],['forest',false,true,[26000,26000,26000]],['forest',false,false,[10000,10000,10000]]]){
    const p=make(kind,storm,follow);let next=0
    assert.equal(p.at(-900).ms,0);assert.equal(p.at(NaN).step,0)
    assert.ok(Object.isFrozen(p)&&Object.isFrozen(p.cuts))
    lengths.forEach((length,i)=>{
      assert.deepEqual({...p.at(next)},{step:i,start:next,end:next+length,extra:length-10000,ms:0})
      next+=length;assert.equal(p.at(next-1).step,i);assert.equal(p.at(next-1).ms,length-1)
    })
    assert.equal(p.duration,next);assert.equal(p.at(next+550).step,2);assert.equal(p.at(next).ms,lengths[2])
  }
})
test('all 12 printed trilogies play exactly once, reusing one clock and one pair of surfaces',()=>{
  for(const kind of 'lake forest plum seoul busan manhattan village mill jeju palace paris fuji'.split(' ')){
    const f=mock(),frames=[];f.player.update({...f.view,kind,manual:true,mementos:true,onFrame:r=>frames.push(r)})
    assert.equal(f.player.rate(2),true);assert.ok(f.player.playAll());const surfaces=[...f.images],program=frames.at(-1).program
    assert.equal(f.jobs.size,1);f.advance(program.duration/2-1)
    assert.deepEqual([...new Set(frames.map(r=>r.step))],[0,1,2]);assert.equal(f.images.size,2)
    assert.ok(surfaces.every(l=>f.images.has(l)&&l.dataset.soraMemento===kind))
    for(const cut of program.cuts){
      const shot=frames.find(r=>r.step===cut.step);assert.equal(shot.local,0);assert.equal(shot.ms,cut.start)
      assert.ok(frames.some(r=>r.step===cut.step&&r.after&&r.local===10000))
    }
    f.advance(2);assert.equal(frames.at(-1),null);f.advance(60000);assert.equal(f.images.size,0);assert.equal(f.jobs.size,0);assert.equal(f.writes.length,0);f.end()
  }
})
test('seek across chapters, switch rates while paused, jump and resume without temporal drift',()=>{
  const f=mock(),frames=[],last=()=>frames.at(-1)
  f.player.update({...f.view,kind:'jeju',manual:true,mementos:true,onFrame:r=>frames.push(r)})
  f.player.playAll();const stale=[...f.jobs.values()][0].f;f.advance(405);f.player.rate(.5);assert.equal(last().ms,405)
  stale();assert.equal(f.jobs.size,1);f.advance(820);assert.equal(last().ms,815)
  f.player.seek(36900,0);assert.equal(last().step,1);assert.equal(last().local,19000);assert.ok(last().after)
  assert.ok(f.player.rate(1.5));f.advance(160000);assert.equal(f.jobs.size,0);assert.equal(last().ms,36900)
  f.player.jump(2);assert.equal(last().ms,36950);assert.equal(last().step,2);assert.equal(last().local,0);assert.equal(f.jobs.size,0)
  assert.ok([...f.images].every(l=>l.dataset.soraEpisode==='3'&&!l.dataset.soraMemento))
  for(const value of [0,-1,NaN,Infinity,'2',3])assert.equal(f.player.rate(value),false)
  f.player.jump(0);assert.equal(last().ms,0);assert.equal(f.player.jump(3),false);assert.equal(f.jobs.size,0)
  f.player.toggle();f.advance(1000);f.player.rate(1);assert.equal(last().ms,1500);f.player.jump(1);assert.equal(last().ms,17900);assert.equal(f.jobs.size,1)
  f.player.preview(0,'kite');assert.equal(last().program,null);assert.equal(f.player.jump(1),false);assert.equal(last().end,10000)
  f.player.rate(2);f.advance(5001);assert.equal(f.images.size,0);assert.equal(f.writes.length,0);f.end()
})
test('program controls cannot reach ambient or palette playback; focus loss cancels instead of resuming',()=>{
  const f=mock(),frames=[];f.player.update({...f.view,mementos:true})
  assert.equal(f.player.playAll(),false);assert.equal(f.player.rate(2),false);assert.equal(f.player.jump(0),false)
  f.player.preview(1);assert.equal(f.player.playAll(),false);assert.equal(f.player.rate(.5),false)
  f.player.update({...f.view,manual:true,mementos:false,onFrame:r=>frames.push(r)});f.player.playAll();f.advance(10001)
  assert.equal(frames.at(-1).end,30000);assert.equal(frames.at(-1).step,1);assert.ok([...f.images].every(l=>l.dataset.soraEpisode==='2'))
  f.focus(false);f.focus(true);assert.equal(f.jobs.size,0);assert.equal(f.images.size,0);assert.equal(f.writes.length,0);f.end()
})

test('one manual stage resizes on the same clock and redraws the exact held frame, without a second layer',()=>{
  const f=mock(),frames=[],view={...f.view,manual:true,mementos:true,reframe:true,kind:'jeju',onFrame:r=>frames.push(r)}
  const size=(w,h,H)=>f.player.update({...view,w,height:h,H,views:[{...view.views[0],w,h}]})
  size(320,750,360);f.player.rate(1.5);f.player.playAll();f.advance(2000)
  const layer=[...f.images][0],old=[...f.jobs.values()][0].f
  size(320,750,610);assert.equal(frames.at(-1).ms,3000);assert.equal(f.jobs.size,1);old();assert.equal(f.jobs.size,1)
  f.player.seek(31250,1);f.advance(50000);assert.equal(f.jobs.size,0)
  for(const dim of [[1360,768,768],[760,420,280],[320,750,360]]){
    size(...dim);assert.deepEqual([...f.images],[layer]);assert.equal(f.jobs.size,0);assert.equal(frames.at(-1).ms,31250)
    assert.equal(frames.at(-1).step,1);assert.equal(layer.dataset.soraMemento,'jeju');assert.equal(frames.at(-1).rate,1.5)
    assert.ok(layer.width*layer.height<=682000)
  }
  f.player.toggle();f.advance(1000);f.player.rate(1);assert.equal(frames.at(-1).ms,32750)
  assert.equal(f.jobs.size,1);assert.equal(f.writes.length,0);f.end()
})
test('reframing never transfers an ambient visit, changed owner or split panes',()=>{
  for(const what of ['ambient','tile','owner','opt-out','modal']){
    const f=mock(),view={...f.view,manual:what!=='ambient',reframe:what!=='opt-out',mementos:true,views:f.view.views.slice(0,what==='tile'?2:1)}
    f.player.update(view);assert.ok(f.player.preview(0));f.advance(2500)
    if(what==='modal')f.block(true)
    f.player.update({...view,owner:what==='owner'?{}:view.owner,H:440});assert.equal(f.images.size,0);assert.equal(f.writes.length,0);f.end()
  }
})

test('one immediate weather story spans two tiles; no ordinary, occasion or timing records; manual trials unchanged',()=>{
  const f=mock(),v={...f.view,weatherStories:true,mementos:true,observed:100}
  f.player.update(v);f.player.offerWeather({forest:'weather'},200,4);f.player.update(v)
  assert.equal(f.images.size,0);f.player.update({...v,observed:200,day:false})
  assert.equal(f.images.size,2);assert.ok([...f.images].every(l=>l.dataset.soraFront==='forest'&&l.dataset.soraEpisode==='weather'))
  assert.equal(f.jobs.size,1);f.advance(9900);f.player.offerWeather({forest:'weather-snow'},201,2)
  f.advance(150);assert.equal(f.writes.length,0);assert.equal(f.images.size,0);assert.equal(f.jobs.size,1)
  f.player.update({...v,observed:201});assert.equal(f.images.size,0);f.advance(46000)
  assert.deepEqual(f.writes,['visits-v1:forest']);f.end()
})
test('weather cannot cross focus, owner, consent, view, power, intervening overlay or delivery deadline',()=>{
  for(const action of ['source','observer','inactive','blur','sleep','hidden','modal','pause','theme','deadline','motion','other','lost']){
    const f=mock(),view={...f.view,weatherStories:true,observed:100}
    f.player.update(view);f.player.offerWeather({forest:'weather'},200,3)
    const next={...view,observed:200}
    if(action==='source')f.player.clearWeather()
    if(action==='observer')next.observed=300
    if(action==='inactive')next.weatherStories=false
    if(action==='blur'){f.focus(false);f.focus(true)}
    if(action==='sleep'){f.sleep(true);f.sleep(false)}
    if(action==='hidden'){f.document.hidden=true;f.document.emit('visibilitychange');f.document.hidden=false}
    if(action==='modal')f.block(true)
    if(action==='pause')f.player.update(null)
    if(action==='theme')next.kind='jeju'
    if(action==='deadline')f.advance(4000)
    if(action==='motion'){f.media.matches=true;f.media.emit('change');f.media.matches=false}
    if(action==='other')next.owner={}
    if(action==='lost')next.revision=2
    f.player.update(next);assert.equal(f.images.size,0,action);f.block(false);f.player.update({...view,observed:200});assert.equal(f.images.size,0,action)
    f.end()
  }
})
test('weather choice is a ten-second decorative interlude, never stored or delayed on interruption',()=>{
  const f=mock(),v={...f.view,kind:'seoul',weatherStories:true,observed:20}
  f.player.update(v);f.player.offerWeather({seoul:'weather-fog'},21,-1);f.player.update({...v,observed:21})
  assert.equal(f.images.size,2);f.advance(2000);f.player.clearWeather();assert.equal(f.images.size,0);assert.equal(f.writes.length,0)
  f.player.update({...v,manual:true,mementos:true});f.player.preview(0,'weather-fog');f.advance(3000);f.player.seek(4200,0,'weather-fog');assert.equal(f.jobs.size,0)
  f.player.toggle();f.advance(5801);assert.equal(f.images.size,0);assert.deepEqual(f.writes,[]);f.end()
})

test('after a full third chapter a returning family visits once before chapter one; interruption and trials cannot consume it',()=>{
  for(const kind of ['lake','forest','plum','mill','jeju','palace']){
    const key='visits-v1:'+kind,stored=new Map([[key,{at:100,step:2,seen:7}]])
    const f=mock(stored),v={...f.view,kind,keepsakes:true,mementos:true}
    f.player.update(v);f.advance(36400);assert.equal(f.calls.at(-1)[0],'return');f.focus(false);assert.equal(f.writes.length,0)
    f.focus(true);f.player.preview(0,'return');f.advance(11000);assert.equal(f.writes.length,0);f.end()
    const g=mock(stored);g.player.update({...g.view,kind,keepsakes:true});g.advance(45010)
    assert.deepEqual(g.writes,[key]);assert.equal(stored.get(key).returned,true);assert.equal(stored.get(key).seen,7)
    assert.equal(g.player.journal(kind).next,0);g.end()
    const h=mock(stored,125000000);h.player.update({...h.view,kind,keepsakes:true});h.advance(35500)
    assert.equal(h.calls.at(-1)[0],kind);assert.equal(h.calls.at(-1)[1],0);h.end()
  }
})
test('legacy or incomplete visits, a non-animal landscape, and opt-out never infer a return',()=>{
  for(const [kind,seen,keepsakes] of [['forest',undefined,true],['lake',5,true],['paris',7,true],['jeju',7,false]]){
    const f=mock(new Map([['visits-v1:'+kind,{at:100,step:2,seen}]]));f.player.update({...f.view,kind,keepsakes});f.advance(35100)
    assert.equal(f.calls.at(-1)[0],kind);assert.equal(f.calls.at(-1)[1],0);f.end()
  }
})
test('dry autumn gusts animate leaves without duplicating weather or advancing the visit',()=>{
 for(const [season,enabled,storm,other,expected] of [['autumn',true,false,false,'leaves'],['summer',true,false,false,null],['autumn',false,false,false,null],['autumn',true,true,false,null],['autumn',true,false,true,'weather']]){
  const f=mock(),view={...f.view,season,keepsakes:enabled,storm,observed:100,weatherStories:true};f.player.update(view)
  f.player.offerWeather({leafGust:true,forest:other?'weather':undefined},200,40);f.player.update({...view,observed:200})
  assert.equal(f.calls[0]?.[0]??null,expected);f.advance(11000);assert.equal(f.writes.length,0);f.end()
 }
})
test('calendar transitions cover exactly two weeks straddling the four KST boundaries, manual modes stay fixed',()=>{
 const mix=vm.runInNewContext(code+';seasonBlend'),day=86400000
 for(const [m,a,b] of [[3,'winter','spring'],[6,'spring','summer'],[9,'summer','autumn'],[12,'autumn','winter']]){
  const edge=Date.UTC(2028,m-1,1)-9*3600000
  assert.equal(mix('auto',edge-7*day),null);assert.equal(mix('auto',edge+7*day),null)
  assert.deepEqual({...mix('auto',edge)},{from:a,to:b,amount:.5})
  let last=0;for(let i=-6;i<=6;i++){const p=mix('auto',edge+day*i).amount;assert.ok(p>last);last=p}
  assert.equal(mix('off',edge),null);assert.equal(mix('winter',edge),null)
 }
})
