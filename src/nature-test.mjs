import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const {lakeBoat,cabinGlow,plumDrift}=vm.runInNewContext(readFileSync(new URL('nature.js',import.meta.url),'utf8')+';({lakeBoat,cabinGlow,plumDrift})')
const c=new Proxy({},{get:(o,k)=>o[k]??(()=>{})})
test('boat follows the hand only within the water, then sails again',()=>{
 const p=lakeBoat(1000,700,'#000000','#ffffff','#ffddee'),s=p.init();const x=s.u*1000,y=s.v*700
 assert.ok(p.hit(x,y,s));p.down(x,y,s);assert.equal(p.interval(s),0);p.move(-200,0,s);assert.ok(s.u>.31&&s.v>.72);p.move(1300,1200,s);assert.ok(s.u<.78&&s.v<.85);p.up(1300,1200,s,900);assert.ok(p.interval(s)>=96);const u=s.u;p.paint(c,s,1100);assert.ok(s.u<u)
})
test('pine window sleeps completely when switched off; plum petals return to drift',()=>{
 const lamp=cabinGlow(1000,700,'#101122','#ffa330'),s=lamp.init();assert.ok(lamp.interval(s)>0);lamp.click(0,0,s);assert.equal(lamp.interval(s),0);lamp.click(0,0,s);assert.ok(lamp.interval(s)>0)
 const plum=plumDrift(1000,700),v=plum.init();plum.click(0,0,v,100);plum.paint(c,v,600);assert.ok(v.burst);plum.paint(c,v,2550);assert.ok(!v.burst)
})
