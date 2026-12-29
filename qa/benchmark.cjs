// Trusted local Sora bundles only. No user profiles or live weather.
const fs=require('node:fs'),path=require('node:path'),{createRequire}=require('node:module'),assert=require('node:assert/strict'),cp=require('node:child_process'),crypto=require('node:crypto')
const dir=path.resolve(process.argv[2]),load=createRequire(path.join(dir,'deps.cjs'))
const esbuild=load('esbuild'),{chromium}=load('playwright-core'),root=path.resolve(__dirname,'..')
const labels={'1.5.6':'933646df4cf35aa222f313d470ccfb18b110bce5','1.14.0':'dcdb96086c1a58cc1004304c7c0fce4649a1ded0','candidate':null}
const chrome=process.env.SORA_CHROME||'C:/Program Files/Google/Chrome/Application/chrome.exe'
const args=process.argv.slice(3),mode=args[0]||'pilot',count=Number(args[1]||1),out=args[2]
const sum=a=>a.reduce((v,n)=>v+n,0),round=v=>Math.round(v*1000)/1000,hash=b=>crypto.createHash('sha256').update(b).digest('hex')
const pctl=(a,q)=>[...a].sort((a,b)=>a-b)[Math.ceil(a.length*q)-1]
function emit(row){const s=JSON.stringify(row);if(out)fs.appendFileSync(out,s+'\n');console.log(s)}
const bootstrap=`
import React from 'react';import {createRoot} from 'react-dom/client';import {flushSync} from 'react-dom';import plugin from 'candidate';
const h=React.createElement,rows=[],ends=[],storage=new Map([['weather-source-v2','city:0'],['scene-v1:["local","writer"]',8]]),writes=[];
const ctx={register:c=>rows.push(c),registerSettingsPage:c=>rows.push(c),storage:{get:(k,f)=>storage.has(k)?storage.get(k):f,set:(k,v)=>{writes.push(k);storage.set(k,v)}},onDispose:fn=>ends.push(fn),addEventListener:(n,k,f)=>{n.addEventListener(k,f);ends.push(()=>n.removeEventListener(k,f))},setInterval:(f,t)=>{const id=setInterval(f,t);ends.push(()=>clearInterval(id))}};
const app=createRoot(document.getElementById('app')),opts={count:1,focus:0,busy:[false,false],landing:false,mode:'wide',pin:-1,dark:true,scene:8,animate:false};
const Chat=React.createContext(null),listen=new Set(),owner={get:()=>({connectionId:'local',profile:'writer'}),listen:f=>{listen.add(f);return ()=>listen.delete(f)}};
let theme,Overlay;
window.sdk={host:{state:{focusedSessionOwner:owner}},THEMES_AREA:'themes',useValue:a=>a.get(),pluginSettingsHref:()=>'',PALETTE_AREA:'commands',CHAT_OVERLAY_AREA:'chat.overlay',useTheme:()=>({theme,themeName:theme.name,renderedMode:opts.dark?'dark':'light'}),useChatOverlay:()=>React.useContext(Chat),useQuery:()=>({data:{time:Math.floor(Date.now()/900000)*900,kind:opts.kind||'none',cloud:4,intensity:1,wind:13,dust:opts.dust||0,temp:19,humidity:77,pm10:9,pm25:4,offset:32400,text:'맑음',day:false}})};
function boot(){plugin.register(ctx);theme=rows.find(x=>x.area==='themes').data;Overlay=rows.find(x=>x.area==='chat.overlay').render}
function mount(changes={}){
 Object.assign(opts,changes);const {count,focus,landing,busy,scene,mode,pin,animate}=opts;
 storage.set('scene-v1:["local","writer"]',scene);storage.set('split-background-v1',{mode,pin,animate,readingFocus:!!opts.quiet});
 window.dispatchEvent(new StorageEvent('storage',{key:'hermes.plugin.newmeta-sora.split-background-v1',newValue:'{}'}));
 const w=innerWidth/count,H=innerHeight;
 flushSync(()=>app.render(Array.from({length:count},(_,i)=>h(Chat.Provider,{key:i,value:{width:w,height:H,landing,scrolledUp:!!opts.up,busy:busy[i],focused:i===focus,sessionId:'tile-'+i,composer:{left:(w-Math.min(w-40,740))/2,width:Math.min(w-40,740),top:H-97}}},h('section',{'data-chat-surface':'',style:{position:'relative',height:H,width:w,isolation:'isolate'}},h('div',{'data-slot':'composer-bounds',style:{position:'absolute',inset:0,overflow:'hidden'}},h('div',{'data-slot':'aui_thread-content',style:{width:Math.min(w-40,740),margin:'auto'}},h('div',{'data-slot':'aui_turn-pair'},h('p',{'data-slot':'aui_assistant-message-content'},'Sora · 창가의 날씨')))),h('div',{'data-slot':'chat-overlay'},h(Overlay)),h('textarea',{'data-slot':'composer-surface',defaultValue:'한글 초안',style:{position:'absolute',bottom:10,left:(w-Math.min(w-40,740))/2,height:70,width:Math.min(w-40,740)}}))))))
}
function dispose(){flushSync(()=>app.render(null));for(const f of ends.splice(0).reverse())f();rows.length=0}
boot();mount();Object.assign(window,{mount,dispose,boot,storage,writes,rows,listen})`;

async function compile(id){
 const file='newmeta-sora/desktop/plugin.js',ref=labels[id]
 const pkg=ref?cp.execFileSync('git',['show',ref+':'+file],{cwd:root,encoding:'utf8',maxBuffer:5000000}):fs.readFileSync(path.join(root,file),'utf8')
 if(ref)assert.equal(hash(pkg),id==='1.5.6'?'e1a1c356a249448216c86c84fb3a0998c82c8fa9eef074df155a0fabc18cb06f':'2d6bbc7dff759717452197de4307149fe9c425a2d3be54ac23fbae8d025e48b9')
 const bundle=(await esbuild.build({stdin:{contents:bootstrap,resolveDir:dir},bundle:true,write:false,define:{'process.env.NODE_ENV':'"production"'},plugins:[{name:'mock',setup(build){build.onResolve({filter:/^(candidate|@hermes\/plugin-sdk)$/},a=>({path:a.path,namespace:'mock'}));build.onLoad({filter:/.*/,namespace:'mock'},a=>({resolveDir:dir,contents:a.path==='candidate'?pkg:`for(const k of ['host','THEMES_AREA','useValue','pluginSettingsHref','PALETTE_AREA','CHAT_OVERLAY_AREA','useTheme','useChatOverlay','useQuery'])Object.defineProperty(exports,k,{enumerable:true,get(){return window.sdk[k]}})`}))}}]})).outputFiles[0].text;
 return {bundle,sha:hash(pkg)}
}
const cases={clear:{},snow:{kind:'snow'},dust:{dust:6},split:{kind:'snow',count:4},focus:{kind:'snow',count:4,quiet:true},scroll:{kind:'snow',count:4,up:true}}
async function session(id,item,run,app){
 const b=await chromium.launch({executablePath:chrome,args:['--disable-background-networking','--disable-extensions','--no-first-run']});try{
 const errors=[],requests=[];const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:1,timezoneId:'Asia/Seoul'});await ctx.route(/^https?:/,r=>{requests.push('external');return r.abort()})
 const p=await ctx.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(require('node:url').pathToFileURL(__filename.replace(/benchmark[.]cjs$/,'stage.html')).href);await p.setContent('<meta charset=utf-8><style>body{margin:0;background:#122130;color:white;font-family:system-ui}*{box-sizing:border-box} #app{display:flex}[data-slot=chat-overlay]{position:absolute;inset:0;pointer-events:none}textarea{border-radius:16px;background:#162538;color:white;border:1px solid #aabed3;padding:10px}dialog{color-scheme:dark}button{font:inherit}</style><div id=app></div>');
 const browser=await b.newBrowserCDPSession(),cdp=await ctx.newCDPSession(p);await cdp.send('Performance.enable');
 if(mode==='idle'){await p.clock.install({time:new Date('2026-12-29T02:00:00Z')});await p.clock.pauseAt(new Date('2026-12-29T02:00:03Z'))}
 await p.evaluate(()=>{
  let seed=713;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
  const raw=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window),pending=new Set()
  const reservations=new Set(),originalSet=window.setTimeout.bind(window),originalClear=window.clearTimeout.bind(window)
  window.setTimeout=(fn,d,...args)=>{if(typeof fn!=='function')return originalSet(fn,d,...args);const id=originalSet((...v)=>{reservations.delete(id);fn(...v)},d,...args);reservations.add(id);return id}
  window.clearTimeout=id=>{reservations.delete(id);originalClear(id)}
  const state=window.meas={raw,values:[],input:[],raf:0,paints:[],copies:0,pixels:0,pending,reservations}
  window.requestAnimationFrame=fn=>{const id=raw(t=>{pending.delete(id);state.raf++;fn(t)});pending.add(id);return id}
  window.cancelAnimationFrame=id=>{pending.delete(id);cancel(id)}
  const proto=CanvasRenderingContext2D.prototype,clear=proto.clearRect,paint=proto.drawImage
  proto.clearRect=function(x,y,w,h){if(x===0&&y===0&&w===innerWidth&&h===innerHeight&&this.canvas.hasAttribute('data-sora-weather'))state.paints.push(performance.now());return clear.call(this,x,y,w,h)}
  proto.drawImage=function(...a){if(this.canvas.hasAttribute('data-sora-behind')){state.copies++;state.pixels+=this.canvas.width*this.canvas.height}return paint.apply(this,a)}
  addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA'){const v=e.timeStamp;raw(()=>state.input.push(performance.now()-v))}},true)
 })
 await p.addScriptTag({content:app.bundle});assert.deepEqual(errors,[]);await p.evaluate(opt=>mount({scene:8,animate:true,landing:false,...opt}),cases[item]);
 const status=()=>p.evaluate(()=>({tiles:document.querySelectorAll('[data-sora-tile]').length,sky:document.querySelectorAll('[data-sora-sky]').length,weather:document.querySelectorAll('canvas[data-sora-weather]').length,pixels:Array.from(document.querySelectorAll('canvas')).reduce((s,e)=>s+e.width*e.height,0)}))
 if(mode==='endurance'){
  const started=performance.now(),snapshots=[]
  for(let j=0;j<=count;j++){
   if(j){
    await p.waitForTimeout(10000)
    // Idle phase spans 180 real seconds. Then alternate user input and reloads.
    if(j>18){await p.mouse.move(80+3*j,72);const box=p.locator('textarea').first();await box.focus();const old=await box.inputValue();await p.keyboard.insertText('가');assert.equal((await box.inputValue()).length,old.length+1)}
    if(j===21)await p.evaluate(()=>{dispose();boot();mount({count:4,kind:'snow',scene:8,animate:true})})
   }
   if(j%3===0||j===19||j===count){
    await cdp.send('HeapProfiler.collectGarbage');const mem=await cdp.send('Memory.getDOMCounters');const heap=await cdp.send('Runtime.getHeapUsage')
    const measured=await p.evaluate(()=>({paint:meas.paints.length,raf:meas.raf,pending:meas.pending.size,canvases:document.querySelectorAll('canvas').length}))
    snapshots.push({j,sec:round((performance.now()-started)/1000),used:round(heap.usedSize/1048576),...mem,...measured})
   }
  }
  await p.evaluate(()=>dispose());await p.waitForTimeout(300);await cdp.send('HeapProfiler.collectGarbage')
  const remain=await p.evaluate(()=>[document.querySelectorAll('canvas').length,meas.pending.size,listen.size]);assert.deepEqual(remain,[0,0,0]);assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);return {mode,id,item,sha:app.sha,chrome:b.version(),snapshots,remain}
 }
 if(mode==='idle'){
  await p.clock.runFor(600);await p.clock.fastForward(183000);await p.clock.runFor(600);const sample=()=>p.evaluate(()=>[meas.raf,meas.paints.length,meas.pending.size,meas.reservations.size]);const a=await sample();await p.clock.runFor(5000);const z=await sample();await p.mouse.move(100,60);await p.mouse.move(121,74);await p.clock.runFor(800);const back=await sample();assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);return {id,item,sha:app.sha,raf5s:z[0]-a[0],paints5s:z[1]-a[1],pending:z[2],pendingTimeout:z[3],wake:back[1]-z[1]}
 }
 const metrics=async()=>Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m=>[m.name,m.value]))
 const cpu=async()=>{const info=(await browser.send('SystemInfo.getProcessInfo')).processInfo;return {time:performance.now(),total:sum(info.map(p=>p.cpuTime)),renderer:sum(info.filter(p=>p.type==='renderer').map(p=>p.cpuTime)),pids:info.filter(p=>p.type==='renderer').map(p=>p.id)}}
 await p.locator('textarea').first().evaluate(e=>{e.focus();e.setSelectionRange(e.value.length,e.value.length)});await p.waitForTimeout(mode==='pilot'?800:2000);const before=await status();assert.equal(before.tiles,cases[item].count||1);assert.equal(before.weather,item==='clear'?0:1)
 const a=await cpu(),m0=await metrics();await p.evaluate(()=>{const m=meas;m.raf=m.copies=m.pixels=0;m.paints=[];m.active=true;let prev;m.raw(function f(){if(!m.active)return;const t=performance.now();if(prev)m.values.push(t-prev);prev=t;m.raw(f)})});
 const N=mode==='pilot'?12:32
 for(let i=0;i<N;i++){await p.keyboard.insertText('가');await p.waitForTimeout(75+(i%5)*4)}
 await p.waitForTimeout(110);const v=await p.evaluate(()=>{const m=meas;m.active=false;return {raf:m.raf,paint:m.paints,copies:m.copies,pixels:m.pixels,interval:m.values,input:m.input}});const m1=await metrics(),z=await cpu();
 const rss=Number(cp.execFileSync('python',['-B','-c','import sys,psutil;print(sum(psutil.Process(int(n)).memory_info().rss for n in sys.argv[1:]))',...z.pids.map(String)],{encoding:'utf8'}).trim());assert.ok(rss>0);assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);assert.equal(v.input.length,N);assert.ok(v.interval.length>10);assert.ok(item==='clear'||v.paint.length>2)
 assert.equal(await p.locator('textarea').first().inputValue(),'한글 초안'+'가'.repeat(N))
 if(item==='focus')assert.equal(v.copies,0);else if(item!=='clear')assert.ok(v.copies>0)
 const seconds=(z.time-a.time)/1000;const row={id,item,run,sha:app.sha,chrome:b.version(),seconds:round(seconds),...before,rendererCPU:round((z.renderer-a.renderer)/seconds*100),browserCPU:round((z.total-a.total)/seconds*100),rendererRSS:round(rss/1048576),heap:round(m1.JSHeapUsedSize/1048576),taskMs:round((m1.TaskDuration-m0.TaskDuration)*1000/seconds),layout:m1.LayoutCount-m0.LayoutCount,frameP95:round(pctl(v.interval,.95)),inputP95:round(pctl(v.input,.95)),over33:v.interval.filter(x=>x>33.34).length,frames:v.interval.length,inputs:v.input.length,weatherHz:round(v.paint.length/seconds),rafHz:round(v.raf/seconds),copies:v.copies,copyMPs:round(v.pixels/1e6/seconds)}
 await p.evaluate(()=>dispose());return row
 }finally{await b.close()}
}
;(async()=>{if(out&&fs.existsSync(out))throw Error('choose a new output');const ids=mode==='endurance'?['candidate']:mode==='pilot'?['1.5.6','1.14.0']:['1.5.6','1.14.0','candidate'];const bundles={};for(const id of ids)bundles[id]=await compile(id)
if(mode==='endurance'){emit(await session('candidate','split',0,bundles.candidate));return}
for(let run=0;run<count;run++)for(const item of (mode==='pilot'?['snow','split']:mode==='idle'?['clear','split']:['clear','snow','dust','split'])){for(let j=0;j<ids.length;j++){const id=ids[(run+j)%ids.length];emit(await session(id,item,run,bundles[id]))}if(mode==='measure'&&item==='split')emit(await session('candidate','focus',run,bundles.candidate))}})().catch(e=>{console.error(e);process.exitCode=1})
