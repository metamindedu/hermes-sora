import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const code=readFileSync(new URL('panorama.js',import.meta.url),'utf8')
const {splitOptions,panoramaLayout,panoramaCrop}=vm.runInNewContext(code+';({splitOptions,panoramaLayout,panoramaCrop})',{SCENES:Array(12).fill(true)})
const clean=x=>JSON.parse(JSON.stringify(x))
test('missing / invalid layout is unified and does not select a profile or position',()=>{
 for(const input of [null,undefined,{},'tile',{mode:'split',pin:12},{mode:'all',pin:1.4},{pin:-4}])assert.deepEqual(clean(splitOptions(input)),{mode:'wide',pin:-1,animate:true,interact:true,echo:true})
 const v={mode:'tile',pin:0,animate:false,interact:true,echo:false};assert.deepEqual(clean(splitOptions(v)),v)
})
const rect=(left,top,width,height)=>({r:{left,top,right:left+width,bottom:top+height,width,height}})
test('chat bounds exclude sidebars; pane order, gaps and nested rows retain coordinates',()=>{
 const {w,h,left,top,views:v}=panoramaLayout([rect(610,448,400,320),rect(132,48,470,720),rect(610,48,400,392)])
 assert.deepEqual([w,h,left,top],[878,720,132,48]);assert.deepEqual(v.map(p=>[p.x,p.y]).flat().join(','),'478,400,0,0,478,0')
 const boat={x:422,y:360,w:145,h:65}
 assert.deepEqual(clean(panoramaCrop(v[0],boat)),{x:478,y:400,w:89,h:25})
 assert.deepEqual(clean(panoramaCrop(v[1],boat)),{x:422,y:360,w:48,h:65})
 assert.equal(panoramaCrop(v[2],{x:0,y:0,w:478,h:218}),null)
})
test('fractional boundary and resized column never double-count landmark width',()=>{
 for(const offset of [321,525.51,675.25,911]){
 const {views}=panoramaLayout([rect(180,22,offset,700),rect(180+offset,22,1200-offset,700)])
 const cuts=views.map(v=>panoramaCrop(v,{x:489.75,y:100,w:290,h:58}));assert.ok(Math.abs(cuts.reduce((n,c)=>n+(c?.w||0),0)-290)<.0001)
 }
})