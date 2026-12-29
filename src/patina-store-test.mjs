import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
import {readFileSync} from 'node:fs'
import {webcrypto as crypto} from 'node:crypto'
const code=['patina','patina-store'].map(n=>readFileSync(new URL(n+'.js',import.meta.url),'utf8')).join('\n')
const now=Date.UTC(2026,11,18,10)
function setup(){
 const city=['test-city',37,127],other=['another',11,11],places=[city,other],owner={point:city},writes=[],store=new Map()
 const storage={get:(k,d)=>store.has(k)?structuredClone(store.get(k)):d,set:(k,v)=>{writes.push(k);store.set(k,structuredClone(v))}}
 const create=()=>vm.runInNewContext(code+';soraAlbum',{places,crypto,readSource:()=>owner.point})(storage)
 const snow={kind:'snow',time:now/1000,code:71,temp:-6.128,humidity:74.565,speed:3,wind:1.87,cloud:80,day:true,intensity:.91}
 const take=(a,step=0,kind='snow')=>a.observe({...snow,kind,time:(now+step)/1000},'private-test-site',now+step,owner.point)
 return {city,other,store,owner,create,take,snow,writes,storage}
}
test('no silent opt-in, no write for IP/manual/demo sources, only the saved preset can opt in',()=>{
 const {city,other,create,take,writes,owner}=setup(),a=create();a.bind(city);take(a);assert.equal(writes.length,0)
 for(const source of [null,'ip','weatherapi',other,['manual',32,45]]){a.bind(source);assert.equal(a.enable(source),false)}
 owner.point='ip';take(a,900000);assert.equal(writes.length,0)
})
test('one bounded drawing snapshot, no station data, stale writers cannot reactivate after a clear',()=>{
 const {city,create,take,writes,store}=setup(),a=create();a.bind(city);assert.ok(a.enable(city));take(a);take(a,900000)
 const size=writes.length;take(a,900000);assert.equal(writes.length,size);assert.ok(a.read(now+900000).snow>0)
 const text=JSON.stringify([...store]);assert.ok(text.length<1024);assert.doesNotMatch(text,/private-test-site|test-city|6\.128|74\.565|latitude|longitude|humidity|station|temp|profile/i)
 const b=create();b.bind(city);assert.equal(b.read(now).snow,0);take(b,3600000,'none');assert.ok(b.read(now+3600000).snow>0)
 assert.ok(b.forget());const n=writes.length;take(a,7200000);assert.equal(writes.length,n);assert.ok([...store.values()].every(x=>x===false));assert.ok(!a.confirmed(city))
})
test('invalid weather and a mismatched current city cannot write; blocked storage never reports success',()=>{
 const {city,other,create,take,storage,writes,owner,snow}=setup(),a=create();assert.ok(a.enable(city));take(a);const n=writes.length
 for(const bad of ['demo','manual','issue','keyed','offline','expired'])a.observe({...snow,[bad]:true},'x',now,city)
 owner.point=other;a.observe({...snow,time:now/1000+300},'x',now+300000,city);assert.equal(writes.length,n)
 storage.set=()=>{throw Error('denied')};assert.equal(a.forget(),false);assert.equal(a.enable(other),false);assert.equal(a.warning,true)
})
