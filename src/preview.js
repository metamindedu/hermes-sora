
const $=q=>document.querySelector(q), nodes=[...document.querySelectorAll('[data-kind]')]
let dark=true,paused=false,kind='none',dust=0,local=null
const panel=$('.composer'), sky=$('#sky'), fx=$('#fx')
const brush=livingPrint(sky,true),story=soraStories(null,null),still=matchMedia('(prefers-reduced-motion: reduce)')
const previewTile={sky,art:{empty:true}}
const chapters=$('#chapter'),seasons=$('#season')
for(const [k,label] of Object.entries(SORA_SEASONS))seasons.add(new Option(k==='auto'?'계절 자동':k==='off'?'계절 끄기':label,k))
const visits=document.createElement('optgroup');visits.label='이어지는 이야기';chapters.append(visits)
for(let i=0;i<3;i++)visits.append(new Option(String(i+1)+'막',String(i)))
for(const [name,ids] of [['기념일',['fireworks','kite','balloons','harvest','star']],['희귀 장면',['meteor','cranes','fireflies']]]){
 const group=document.createElement('optgroup');group.label=name;chapters.append(group)
 for(const id of ids)group.append(new Option(SORA_OCCASIONS[id],id))
}
const frontGroup=document.createElement('optgroup');frontGroup.label='날씨 이야기';chapters.append(frontGroup)
const keepsakeGroup=document.createElement('optgroup');keepsakeGroup.label='풍경의 기억';chapters.append(keepsakeGroup)
function frontOptions(i){
 const kind=SCENES[i][0],current=chapters.value
 frontGroup.replaceChildren(...weatherChoices(kind).map(id=>{
   const [title,condition]=weatherSceneInfo(kind,id),opt=new Option('날씨 · '+title,id)
   opt.title=condition;return opt
 }))
 keepsakeGroup.replaceChildren(...keepsakeChoices(kind).map(id=>new Option('기억 · '+keepsakeTitle(kind,id),id)))
 if(current==='return'||current==='leaves')chapters.value=keepsakeTitle(kind,current)?current:'0'
 if(current.startsWith('weather'))chapters.value=weatherSceneInfo(kind,current)?current:'weather'
}
const eventId=id=>id==='leaves'||id==='return'||Object.hasOwn(SORA_OCCASIONS,id)||id.startsWith('weather')
const seek=$('#seek'),track=$('#track'),hold=$('#hold'),halt=$('#halt')
const marathon=$('#marathon'),rate=$('#rate'),jumps=Array.from($('#jump').children),showing=$('#nowShowing')
let displayed=null,returnChoice=null
function showProgram(state){
 const plan=state?.program,index=plan?state.step:-1
 if(displayed===plan&&(!plan||index===reel?.step))return
 if(plan){
   if(returnChoice===null)returnChoice=chapters.value
   chapters.value=String(index)
 }else if(returnChoice!==null){
   chapters.value=returnChoice;returnChoice=null
 }
 displayed=plan
 marathon.toggleAttribute('data-active',!!plan)
 track.toggleAttribute('data-series',!!plan)
 const title=index<0?'1막부터 차례로 감상':(index+1)+'막 · '+storyTitle(SCENES[Number(looks.value)][0],index)
 showing.textContent=title;marathon.title=plan?title+' · 처음부터 다시 보기':'1막부터 3막까지 한 번씩 재생'
 if(plan){
   const pct=ms=>(100*ms/plan.duration)+'%'
   const bars=plan.cuts.map(cut=>`#67829c ${pct(cut.start)} ${pct(cut.start+10000)},#81b5ad ${pct(cut.start+10000)} ${pct(cut.end)}`)
   track.style.setProperty('--strips','linear-gradient(90deg,'+bars.join(',')+')')
 }
 jumps.forEach((button,i)=>{if(index===i)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current')})
 $('#coda').disabled=chapters.disabled||(!plan&&standbyEnd===10000)
}
let reel=null,standbyEnd=10000
function showFrame(state){
 showProgram(state)
 reel=state
 const ms=state?.ms??0,total=state?.end??standbyEnd
 const value=Math.floor(ms/50)*50,after=state?.after===true
 seek.max=String(total);seek.value=String(value)
 track.style.setProperty('--pos',100*value/total+'%')
 track.style.setProperty('--cut',1000000/total+'%');track.toggleAttribute('data-tail',total>10000)
 const part=(state?.program?(state.step+1)+'막 ':'')+(after?'여운':'본편'),seconds=(value/1000).toFixed(2),end=(total/1000).toFixed(2)
 seek.setAttribute('aria-valuetext',`${part} · ${seconds}초 / ${end}초`)
 $('#part').textContent=part;$('#part').toggleAttribute('data-after',after)
 $('#length').textContent=`${seconds} / ${end}초`
 hold.textContent=state?.hold?'이어서 재생':'일시정지';hold.disabled=halt.disabled=!state
}
function prepReel(){
 const id=returnChoice??chapters.value,event=eventId(id)
 const extra=event?0:codaTime(SCENES[Number(looks.value)][0],Number(id),wetScene)
 standbyEnd=10000+extra
 seek.disabled=marathon.disabled=rate.disabled=chapters.disabled
 jumps.forEach((b,i)=>{b.disabled=chapters.disabled;b.title=chapters.options[i].textContent})
 $('#coda').disabled=chapters.disabled||(!reel?.program&&!extra)
 if(!reel)showFrame(null)
}
let wetScene=false
seek.oninput=()=>{
 const ms=Number(seek.value),id=chapters.value,event=eventId(id)?id:null
 if(!story.seek(ms,event?0:Number(id),event))showFrame(null)
}
marathon.onclick=()=>story.playAll()
rate.onchange=()=>story.rate(Number(rate.value))
jumps.forEach((b,i)=>b.onclick=()=>{
 if(!reel?.program&&!story.playAll())return
 story.jump(i)
})
hold.onclick=()=>story.toggle()
halt.onclick=()=>{story.stop();$('#watch').focus({preventScroll:true})}
let currentPrint=-1
const animation=motion(fx,()=>{
 if(cinema)return {width:innerWidth,height:innerHeight,ledges:[]}
 const b=panel.getBoundingClientRect();return {width:innerWidth,height:innerHeight,ledges:[{id:'preview',x:b.left+12,y:b.top,width:b.width-24}]}
})
const looks=$('#look'),gallery=$('#gallery'),own=$('#own'),fields=['lat','lon','temp','humidity','pm10','pm25']
for(const category of new Set(SCENES.map(s=>s[3]))){const group=document.createElement('optgroup');group.label=category;SCENES.forEach(([,label,,g],i)=>{if(g===category)group.append(new Option(label,String(i)))});looks.append(group)}
looks.value='8'
const localButton=document.createElement('button');localButton.id='local';localButton.textContent='내 날씨';$('#dust').after(localButton)
const again=document.createElement('button');again.textContent='시연으로';$('#day').closest('label').after(again)
// Keep the landscape and the timeline mounted. Only the available stage changes.
const cinemaScene=$('#cinemaScene'),large=$('#enlarge'),small=$('#smallView'),veil=$('#veilControls')
for(const group of looks.children)cinemaScene.append(group.cloneNode(true))
let cinema=false,clean=false,savedScroll=0
function stage(expand,hide=false){
 if(journal.open||gallery.open||own.open)return
 if(expand&&!cinema)savedScroll=window.scrollY
 const entering=expand&&!cinema
 cinema=expand;clean=expand&&hide
 document.body.toggleAttribute('data-cinema',cinema)
 document.body.toggleAttribute('data-clear',clean)
 cinemaScene.value=looks.value
 const label=clean?'조작부 보이기':'조작부 숨기기'
 veil.setAttribute('aria-label',label);veil.title=clean?label+' (Esc)':label
 if(cinema)window.scrollTo(0,0)
 else window.scrollTo(0,savedScroll)
 draw()
 const focus=cinema?(entering?small:veil):large
 focus.focus({preventScroll:true})
}
large.onclick=()=>stage(true)
small.onclick=()=>stage(false)
veil.onclick=()=>stage(true,!clean)
cinemaScene.onchange=()=>{looks.value=cinemaScene.value;draw()}
document.addEventListener('keydown',e=>{
 if(!cinema||e.defaultPrevented||e.isComposing||e.key!=='Escape'||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.repeat)return
 if(journal.open||gallery.open||own.open)return
 e.preventDefault();stage(clean,false)
})
const journal=$('#journal'),bookScene=$('#bookScene'),pages=$('#pages')
for(const [,label] of SCENES)bookScene.add(new Option(label,String(bookScene.options.length)))
function leaf(){
 const i=Number(bookScene.value),[kind,label,tone]=SCENES[i],canPlay=!paused&&!still.matches
 const season=soraSeason(seasons.value,Date.now()),base=PACK[tone][dark?'darkColors':'colors'].background
 $('#bookHint').textContent=(canPlay?'카드를 누르면 장면이 재생됩니다. ‘3막 연속’으로 처음부터 보거나, 막 번호를 눌러 그 막부터 감상하세요.':'움직임을 멈춘 상태라 한 컷만 표시합니다.')+' 실제 앱 기록과 연결되지 않는 시연용 수첩입니다.'
 pages.replaceChildren()
 for(const [heading,items] of [[label+' · 이어지는 이야기',[0,1,2]],['기념일',Object.keys(SORA_OCCASIONS).slice(0,5)],['드문 만남',Object.keys(SORA_OCCASIONS).slice(5)],['날씨 이야기',weatherChoices(kind)],['풍경의 기억',keepsakeChoices(kind)]]){
  const header=document.createElement('h3'),row=document.createElement('div');header.textContent=heading;row.className='set';pages.append(header,row)
  for(const item of items){
   const ordinary=typeof item==='number',front=weatherSceneInfo(kind,item),day=front?front[2]>=360&&front[2]<1080:ordinary?i!==4&&i!==5:['cranes','balloons','kite'].includes(item)
   const card=document.createElement('button'),image=document.createElement('canvas'),caption=document.createElement('span')
   const name=ordinary?storyTitle(kind,item):keepsakeTitle(kind,item)??front?.[0]??SORA_OCCASIONS[item]
   if(front){card.title=front[1];card.setAttribute('aria-description',front[1]);card.dataset.weatherScene=item}
   const w=440,H=paintSky(image,w,220,{variant:i,season,base,dark,weather:null,clock:{day,p:.56,light:day?.94:.08,glow:0,dawn:false,lunar:.49}})
   const c=image.getContext('2d');image.setAttribute('aria-hidden','true');card.append(image);card.disabled=!canPlay
   if(ordinary){
    storyArt(c,{kind,w,H,day,step:item},.44)
    const badge=document.createElement('span');badge.className='ribbon';badge.textContent=(item+1)+'막';card.append(badge)
   }else if(keepsakeTitle(kind,item))paintKeepsakeVisit(c,{kind,w,H,day,event:item,season},.45)
   else if(front)paintWeatherStory(c,{kind,w,H,day,event:item,season},.45)
   else paintSpecial(c,{kind,w,H,day,event:item},.52)
   caption.className='caption';caption.textContent=name
   if(canPlay){const arrow=document.createElement('span');arrow.className='playmark';arrow.setAttribute('aria-hidden','true');arrow.textContent='▶';caption.append(arrow)}
   card.append(caption);row.append(card)
   card.onclick=()=>{
    if(!journal.open||paused||still.matches)return
    story.stop();looks.value=String(i);frontOptions(i);chapters.value=String(item);journal.close();draw();playChapter()
   }
  }
 }
}
$('#notebook').onclick=$('#toBook').onclick=()=>{
 if(gallery.open)gallery.close()
 bookScene.value=looks.value;journal.showModal();journal.scrollTop=0;draw();leaf()
}
$('#endBook').onclick=()=>journal.close();bookScene.onchange=()=>{journal.scrollTop=0;leaf()}
journal.addEventListener('close',()=>{if(!journal.open){pages.replaceChildren();draw()}})
still.addEventListener('change',()=>{if(journal.open)leaf()})
function draw(){
 const variant=Number(looks.value),theme=PACK[SCENES[variant][2]],palette=dark?theme.darkColors:theme.colors
 for(const [key,v] of Object.entries({bg:palette.background,fg:palette.foreground,ink:palette.primary,soft:palette.muted,muted:palette.mutedForeground,card:palette.card,on:palette.primaryForeground}))document.documentElement.style.setProperty('--'+key,v)
 document.documentElement.style.colorScheme=dark?'dark':'light'
 const now=new Date();if(!local)now.setHours(0,+$('#day').value,0,0)
 const wx=local?offlineWeather(local,+now):sample(kind,dust),clock=sunPath(+now,wx),[one,two]=report(wx,clock)
 $('#luna').hidden=!!local
 if(!local&&$('#luna').value!=='auto')clock.lunar=Number($('#luna').value)
 const busy=$('#work').getAttribute('aria-pressed')==='true'&&!paused
 $('#work').disabled=paused
 $('#time').textContent=now.toTimeString().slice(0,5);$('#phase').textContent=local?offlineCaption(wx,+now):clock.phase+'  /  먼지 '+pmReading('pm10',wx.pm10).name
 $('#quick').title='배경 변경 · '+SCENES[variant][1];$('#now').textContent=one
 const meter=$('#air');meter.title=two;meter.replaceChildren()
 if(local&&(!wx.hasObservation||wx.expired))meter.textContent=two
 else {
   for(const key of ['pm10','pm25']){
     const pm=pmReading(key,wx[key]),n=document.createElement('b')
     n.style.color=pmInks.dark[pm.grade]??'inherit';n.textContent=pm.text;n.title=pm.name
     meter.append(key==='pm10'?'PM10 ':' · PM2.5 ',n)
   }
   meter.append(' µg/m³')
 }
 $('#hint').textContent=local?wx.label+' · PC 시각 기준 / '+(wx.expired?'관측값이 만료됐습니다.':wx.hasObservation?'직접 입력한 값은 1시간 동안 표시됩니다.':'좌표로 하늘을 계산합니다. 날씨는 입력하지 않았습니다.'):paused?'움직임이 멈췄습니다. 재개를 누르면 다시 반응합니다.':sceneTips[variant]+(kind==='snow'?' · 커서를 멈추면 눈이 쌓입니다.':kind==='rain'?' · 빗방울은 커서에서도 튑니다.':' · 빈 배경은 왼쪽 클릭')
 localButton.setAttribute('aria-pressed',!!local);again.hidden=!local;$('#day').hidden=!!local
 $('#dust').hidden=!!local;$('#dust').setAttribute('aria-pressed',dust>0);$('#dust').textContent='황사 '+dust+'/6';$('#dust').title='누를 때마다 한 단계씩 바뀝니다. 6단계 다음은 맑은 상태입니다.';$('#pause').textContent=paused?'재개':'정지';$('#mode').textContent=dark?'밝게 보기':'어둡게 보기'
 nodes.forEach(b=>{b.hidden=!!local;b.setAttribute('aria-pressed',b.dataset.kind===kind)})
 let part=null
 const amount=Number($('#helpers').value)
 const helpers=!paused&&Number.isSafeInteger(amount)&&amount>0?amount:0,trail=$('#trace').value
 $('#crew').hidden=!helpers;$('#crew').textContent=helpers?'✦ '+helpers:''
 $('#crew').title=helpers?'현재 이 대화에서 작업 중인 서브에이전트: '+helpers+'명 (시연)':''
 if(helpers)$('#quick').setAttribute('aria-description',$('#crew').title);else $('#quick').removeAttribute('aria-description')
 $('#quick').title='배경 변경 · '+SCENES[variant][1]+(helpers?' · 동행 '+helpers+'명 (시연)':'')
 $('#plus').disabled=paused;$('#minus').disabled=$('#allDone').disabled=!helpers
 $('#helpers').disabled=paused;$('#trace').disabled=!!local
 const trace=!local&&['wet','snow'].includes(trail)&&kind==='none'?{kind:trail,strength:.94,rainbow:trail==='wet'&&clock.day?.95:0}:null
 const season=soraSeason(seasons.value,Date.now())
 const trial=trialMark(local?'':trail,season),blend=trial.blend??seasonBlend(seasons.value,Date.now())
 const H=paintSky(sky,innerWidth,innerHeight,{season,blend,mark:trial.mark,live:item=>{part=item},variant,dark,busy,helpers,trace,base:palette.background,clock,weather:wx,showcase:true,edgeToEdge:clean,room:clean?innerHeight:(cinema?$('.dock').getBoundingClientRect().top:$('.chapter').getBoundingClientRect().top+window.scrollY)*.88})
 brush.update({enabled:!!H&&!paused&&!journal.open&&!gallery.open&&!own.open,height:innerHeight,empty:true,w:innerWidth,H,kind:SCENES[variant][0],day:clock.day,strength:1},part)
 if(H)sky.style.maskImage=clean?'none':`linear-gradient(black ${Math.floor(H*.89)}px,transparent ${Math.floor(H)}px)`
 animation.update(effect(wx,dark,paused,1.1))
 const available=!!H&&!paused&&!still.matches&&!journal.open&&!gallery.open&&!own.open
 if(variant!==currentPrint){
   story.stop();currentPrint=variant;frontOptions(variant)
   for(let i=0;i<3;i++)chapters.options[i].textContent=(i+1)+'막 · '+storyTitle(SCENES[variant][0],i)
 }
 $('#watch').disabled=$('#frontPlay').disabled=!available;chapters.disabled=!available
 const scene=weatherSceneInfo(SCENES[variant][0],chapters.value)
 $('#frontPlay').title=weatherChoices(SCENES[variant][0]).map(id=>weatherSceneInfo(SCENES[variant][0],id).slice(0,2).join(' · ')).join(' / ')
 if(scene&&!local&&!paused)$('#hint').textContent='날씨 이야기 시연 · '+scene[0]+' — '+scene[1]
 wetScene=['rain','snow','mixed'].includes(wx?.kind)
 story.update(available?{manual:true,reframe:true,owner:previewTile,mementos:true,onFrame:showFrame,storm:wetScene,season,kind:SCENES[variant][0],day:clock.day,w:innerWidth,height:innerHeight,H,views:[{t:previewTile,x:0,y:0,w:innerWidth,h:innerHeight}]}:null)
 prepReel()
}
$('#quick').onclick=$('#browse').onclick=()=>{
 const grid=$('#grid');grid.replaceChildren()
 SCENES.forEach(([,label,tone,group],i)=>{
  const btn=document.createElement('button'),img=document.createElement('canvas'),name=document.createElement('span');name.textContent=label;btn.append(img,name);grid.append(btn);btn.setAttribute('aria-pressed',Number(looks.value)===i)
  const day=group==='전원'||i===11
  paintSky(img,340,167,{clock:{day,p:day?.61:.52,light:day?.90:.15,glow:[2,5,9,10].includes(i)?.8:0,dawn:false},weather:null,dark:true,variant:i,base:PACK[tone].darkColors.background,showcase:true})
  btn.onclick=()=>{looks.value=String(i);gallery.close();draw()}
 });gallery.showModal();draw()
}
for(const dialog of [gallery,own])dialog.addEventListener('close',draw)
$('#close').onclick=()=>gallery.close();$('#back').onclick=()=>own.close()
places.forEach(([name],i)=>$('#city').add(new Option(name,String(i))));$('#city').add(new Option('직접 좌표','custom'));observations.forEach(([id,label])=>$('#condition').add(new Option(label,id)))
$('#city').onchange=()=>{for(const id of ['lat','lon'])$('#'+id).parentElement.hidden=$('#city').value!=='custom'}
localButton.onclick=()=>{$('#invalid').textContent='';own.showModal();draw()}
function resetEntry(){fields.forEach(k=>$('#'+k).value='');$('#condition').selectedIndex=0;$('#city').selectedIndex=0;$('#city').onchange()}
$('#clear').onclick=again.onclick=()=>{local=null;resetEntry();own.close();draw()}
$('#apply').onclick=()=>{
 const values=Object.fromEntries(fields.map(k=>[k,$('#'+k).value]))
 try{local=makeLocal({...values,city:$('#city').value,sky:$('#condition').value},Date.now())}catch(e){$('#invalid').textContent=e.message;return}
 fields.slice(2).forEach(k=>$('#'+k).value='');$('#condition').selectedIndex=0;own.close();draw()
}
function playChapter(){
 // Explicitly selecting a card or replaying one chapter supersedes the return target.
 if(reel?.program){returnChoice=null;story.stop()}
 prepReel()
 const id=chapters.value,event=eventId(id)?id:null
 if(!local&&event){
   const front=weatherSceneInfo(SCENES[Number(looks.value)][0],event)
   if(event==='leaves'){seasons.value='autumn';kind='none';$('#trace').value='leaves'}
   if(front){kind=event==='weather-snow'?'snow':'none';dust=0;$('#trace').value=''}
   $('#day').value=keepsakeTitle(SCENES[Number(looks.value)][0],event)?'925':front?String(front[2]):['balloons','cranes','kite'].includes(event)?'810':'1320'
   draw()
 }
 story.preview(event?0:Number(id),event)
}
$('#watch').onclick=chapters.onchange=playChapter
$('#frontPlay').onclick=()=>{
 const ids=weatherChoices(SCENES[Number(looks.value)][0])
 chapters.value=ids[(ids.indexOf(chapters.value)+1)%ids.length]
 playChapter()
}
$('#coda').onclick=()=>{
 if(reel){
   const resume=!reel.hold
   if(story.seek(reel.start+10000,reel.step)&&resume)story.toggle()
 }
 else story.previewCoda(Number(chapters.value))
}
seasons.onchange=draw
$('#trace').onchange=()=>{const trail=$('#trace').value;if(trail==='leaves')seasons.value='autumn';if(trail==='tomorrow')seasons.value='winter';if(trail==='turn'&&seasons.value==='off')seasons.value='auto';if(trail){kind='none';dust=0;$('#day').value='1000'}draw()}
function setCount(value){
 const el=$('#helpers');el.value=String(Number.isSafeInteger(value)&&value>=0?value:0);draw()
}
$('#helpers').oninput=draw
$('#helpers').onchange=()=>setCount(Number($('#helpers').value))
$('#minus').onclick=()=>setCount(Number($('#helpers').value)-1)
$('#plus').onclick=()=>setCount(Number($('#helpers').value)+1)
$('#allDone').onclick=()=>setCount(0)
still.addEventListener('change',draw)
$('#work').onclick=()=>{$('#work').setAttribute('aria-pressed',$('#work').getAttribute('aria-pressed')!=='true');draw()}
$('#luna').onchange=()=>{if($('#luna').value!=='auto'&&+$('#day').value>=360&&+$('#day').value<1080)$('#day').value='1230';draw()}
nodes.forEach(b=>b.onclick=()=>{kind=b.dataset.kind;$('#trace').value='';draw()});$('#pause').onclick=()=>{paused=!paused;draw()};$('#mode').onclick=()=>{dark=!dark;draw()};$('#dust').onclick=()=>{dust=(dust+1)%dustExamples.length;draw()};$('#day').oninput=looks.onchange=draw
window.addEventListener('resize',draw);window.addEventListener('pagehide',e=>{if(!e.persisted){animation.dispose();brush.dispose();story.dispose()}});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&local)draw()});setInterval(()=>{if(local&&!document.hidden)draw()},30000);draw()
