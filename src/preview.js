
const $=q=>document.querySelector(q), nodes=[...document.querySelectorAll('[data-kind]')]
let dark=true,paused=false,kind='none',dust=false,local=null
const panel=$('.composer'), sky=$('#sky'), fx=$('#fx')
const brush=soraBrush(sky,true)
window.addEventListener('pointermove',e=>{
  if(e.buttons||e.pointerType==='touch'||e.target.closest('.brand,.meter,.controls,.composer,dialog,button,select,input,textarea')||gallery.open||own.open)return brush.stop()
  brush.receive({type:'pointer',x:e.clientX,y:e.clientY})
},{passive:true})
document.documentElement.addEventListener('pointerleave',brush.stop)
const animation=motion(fx,()=>{
 const b=panel.getBoundingClientRect();return {width:innerWidth,height:innerHeight,ledges:[{id:'preview',x:b.left+12,y:b.top,width:b.width-24}]}
})
const looks=$('#look'),gallery=$('#gallery'),own=$('#own'),fields=['lat','lon','temp','humidity','pm10','pm25']
for(const category of new Set(SCENES.map(s=>s[3]))){const group=document.createElement('optgroup');group.label=category;SCENES.forEach(([,label,,g],i)=>{if(g===category)group.append(new Option(label,String(i)))});looks.append(group)}
looks.value='0'
const localButton=document.createElement('button');localButton.id='local';localButton.textContent='내 날씨';$('#dust').after(localButton)
const again=document.createElement('button');again.textContent='시연으로';$('#day').closest('label').after(again)
function draw(){
 const variant=Number(looks.value),theme=PACK[SCENES[variant][2]],palette=dark?theme.darkColors:theme.colors
 for(const [key,v] of Object.entries({bg:palette.background,fg:palette.foreground,ink:palette.primary,soft:palette.muted,muted:palette.mutedForeground,card:palette.card,on:palette.primaryForeground}))document.documentElement.style.setProperty('--'+key,v)
 document.documentElement.style.colorScheme=dark?'dark':'light'
 const now=new Date();if(!local)now.setHours(0,+$('#day').value,0,0)
 const wx=local?offlineWeather(local,+now):sample(kind,dust),clock=sunPath(+now,wx),[one,two]=report(wx,clock)
 $('#time').textContent=now.toTimeString().slice(0,5);$('#phase').textContent=local?offlineCaption(wx,+now):clock.phase+'  /  '+(dust?'먼지 나쁨':'먼지 좋음')
 $('#now').textContent=one;$('#air').textContent=two
 $('#hint').textContent=local?wx.label+' · PC 시각 기준 / '+(wx.expired?'관측값이 만료됐습니다.':wx.hasObservation?'직접 입력한 값은 1시간 동안 표시됩니다.':'좌표로 하늘을 계산합니다. 날씨는 입력하지 않았습니다.'):kind==='snow'?'커서를 잠시 멈춰 눈을 모은 뒤, 입력창과 바닥에 쌓인 눈을 쓸어 보세요.':kind==='rain'?'커서와 입력창 위, 창 맨 아래에서 빗방울이 튑니다.':dust?'황사를 끄면 풍경이 마우스에 반응합니다.':paused?'움직임이 멈췄습니다. 재개를 누르면 다시 반응합니다.':variant===6||variant===7?'하늘과 들녘을 쓸어 새와 씨앗을 찾아보세요.':'하늘과 물가 위로 마우스를 움직여 보세요. 비·눈을 켜면 날씨가 대신 반응합니다.'
 localButton.setAttribute('aria-pressed',!!local);again.hidden=!local;$('#day').hidden=!!local
 $('#dust').hidden=!!local;$('#dust').setAttribute('aria-pressed',dust);$('#pause').textContent=paused?'재개':'정지';$('#mode').textContent=dark?'밝게 보기':'어둡게 보기'
 nodes.forEach(b=>{b.hidden=!!local;b.setAttribute('aria-pressed',b.dataset.kind===kind)})
 const H=paintSky(sky,innerWidth,innerHeight,{variant,dark,base:palette.background,clock,weather:wx,showcase:true,room:$('.bar').getBoundingClientRect().top})
 brush.update({enabled:!!H&&!paused&&wx?.kind==='none'&&!wx?.dust,empty:true,w:innerWidth,H,kind:SCENES[variant][0],day:clock.day,strength:1})
 if(H)sky.style.maskImage=`linear-gradient(black ${Math.floor(H*.89)}px,transparent ${Math.floor(H)}px)`
 animation.update(effect(wx,dark,paused,1.1))
}
$('#browse').onclick=()=>{
 const grid=$('#grid');grid.replaceChildren()
 SCENES.forEach(([,label,tone,group],i)=>{
  const btn=document.createElement('button'),img=document.createElement('canvas'),name=document.createElement('span');name.textContent=label;btn.append(img,name);grid.append(btn);btn.setAttribute('aria-pressed',Number(looks.value)===i)
  const day=group==='전원'||i===11
  paintSky(img,340,167,{clock:{day,p:day?.61:.52,light:day?.90:.15,glow:[2,5,9,10].includes(i)?.8:0,dawn:false},weather:null,dark:true,variant:i,base:PACK[tone].darkColors.background,showcase:true})
  btn.onclick=()=>{looks.value=String(i);gallery.close();draw()}
 });gallery.showModal()
}
$('#close').onclick=()=>gallery.close();$('#back').onclick=()=>own.close()
places.forEach(([name],i)=>$('#city').add(new Option(name,String(i))));$('#city').add(new Option('직접 좌표','custom'));observations.forEach(([id,label])=>$('#condition').add(new Option(label,id)))
$('#city').onchange=()=>{for(const id of ['lat','lon'])$('#'+id).parentElement.hidden=$('#city').value!=='custom'}
localButton.onclick=()=>{$('#invalid').textContent='';own.showModal()}
function resetEntry(){fields.forEach(k=>$('#'+k).value='');$('#condition').selectedIndex=0;$('#city').selectedIndex=0;$('#city').onchange()}
$('#clear').onclick=again.onclick=()=>{local=null;resetEntry();own.close();draw()}
$('#apply').onclick=()=>{
 const values=Object.fromEntries(fields.map(k=>[k,$('#'+k).value]))
 try{local=makeLocal({...values,city:$('#city').value,sky:$('#condition').value},Date.now())}catch(e){$('#invalid').textContent=e.message;return}
 fields.slice(2).forEach(k=>$('#'+k).value='');$('#condition').selectedIndex=0;own.close();draw()
}
nodes.forEach(b=>b.onclick=()=>{kind=b.dataset.kind;draw()});$('#pause').onclick=()=>{paused=!paused;draw()};$('#mode').onclick=()=>{dark=!dark;draw()};$('#dust').onclick=()=>{dust=!dust;draw()};$('#day').oninput=looks.onchange=draw
window.addEventListener('resize',draw);window.addEventListener('pagehide',e=>{if(!e.persisted){animation.dispose();brush.dispose()}});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&local)draw()});setInterval(()=>{if(local&&!document.hidden)draw()},30000);draw()