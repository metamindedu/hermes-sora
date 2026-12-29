import {readFileSync} from 'node:fs'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import vm from 'node:vm'
const code=['calendar','stories'].map(k=>readFileSync(new URL(k+'.js',import.meta.url),'utf8')).join('\n')
const {soraSeason,soraFestival,soraVisitor,storyBook}=vm.runInNewContext(code+';({soraSeason,soraFestival,soraVisitor,storyBook})')
const noon=d=>Date.parse(d+'T12:00:00+09:00')
test('meteorological seasons, Korean midnight boundaries and fixed choices',()=>{
 for(const [m,k] of ['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'].entries()){
   const t=Date.UTC(2026,m,1)-9*3600000
   assert.equal(soraSeason('auto',t),k);assert.equal(soraSeason('off',t),'off');assert.equal(soraSeason('spring',t),'spring');assert.equal(soraSeason('__proto__',t),k)
 }
 assert.equal(soraSeason('auto',Date.parse('2026-02-28T14:59:59Z')),'winter')
})
test('Dangi and fixed-date holidays use Korea time, not the machine or forecast time zone',()=>{
 for(const x of ['2025-01-29','2026-02-17','2027-02-07','2028-01-27'])assert.equal(soraFestival(noon(x)),'kite')
 for(const x of ['2025-10-06','2026-09-25','2027-09-15','2028-10-03'])assert.equal(soraFestival(noon(x)),'harvest')
 for(const x of ['2026-09-24','2027-02-06','2028-06-23','2026-12-31','2027-01-01'])assert.equal(soraFestival(noon(x)),null)
 assert.equal(soraFestival(noon('2026-05-05')),'balloons');assert.equal(soraFestival(noon('2026-12-25')),'star')
 for(const t of ['2026-12-31T09:00:00Z','2026-12-31T15:00:00Z','2027-01-01T09:00:00Z'])assert.equal(soraFestival(Date.parse(t)),'fireworks')
 assert.equal(soraFestival(Date.parse('2026-12-31T08:59:59Z')),null)
 const none=vm.runInNewContext(code+';soraFestival',{Intl:undefined});assert.equal(none(noon('2026-02-17')),null);assert.equal(none(noon('2026-05-05')),'balloons')
})
test('rare scene selection has real gates, holiday priority and a four-hour shared rest',()=>{
 const v={rare:true,kind:'forest',day:false,season:'summer',clear:true},clock=noon('2026-05-05')
 assert.equal(soraVisitor(v,.099),'fireflies');assert.equal(soraVisitor(v,.10),null);assert.equal(soraVisitor({...v,storm:true},.01),null)
 assert.equal(soraVisitor({...v,season:'winter'},.01),'meteor');assert.equal(soraVisitor({...v,season:'winter',clear:false},.01),null)
 assert.equal(soraVisitor({...v,day:true,season:'autumn'},.02),'cranes')
 const book=storyBook();assert.equal(book.special({...v,festivals:true},clock,0),'balloons');book.mark('fireflies',clock)
 assert.equal(book.special(v,clock+14399999,0),null);assert.equal(book.special(v,clock+14400000,0),'fireflies')
})
test('existing two-step records keep their place and now reach a finale before repeating',()=>{
 const records=new Map([['visits-v1:jeju',{step:1,at:1000}]]),s={get:k=>records.get(k),set:(k,v)=>records.set(k,v)}
 const b=storyBook(s);assert.equal(b.read('jeju',310000).step,2);b.finish('jeju',2,310000);assert.equal(storyBook(s).read('jeju',640000).step,0)
 assert.equal(b.read('lake',320000).step,0);assert.deepEqual([...records.keys()],['visits-v1:jeju'])
})
