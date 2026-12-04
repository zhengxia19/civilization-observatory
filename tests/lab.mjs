import test from 'node:test'
import assert from 'node:assert/strict'
import {newSimulation,step,population,plans,chosenPlan,advanceMonths,enqueue,cancelConstruction,simulate,fields,presets,indicators,maxYear,seriesPath} from '../src/core/lab.js'
test('monthly simulation adapter preserves steps, route choices, stocks and queues',()=>{
 const s=newSimulation();s.target='electricity';const p=chosenPlan(s,plans(s));assert.ok(p);s.routeChoices={...p.choices}
 assert.equal(enqueue(s,'kiln'),true);assert.equal(cancelConstruction(s,0),true);assert.equal(enqueue(s,'farm'),true)
 advanceMonths(s,12,step);assert.equal(s.month,12);assert.equal(s.history.length,12)
 assert.ok(Number.isFinite(population(s)));assert.ok(Object.values(s.stock).every(n=>Number.isFinite(n)&&n>=0))
 const a=newSimulation(),b=newSimulation();advanceMonths(a,4,step);for(let i=0;i<4;i++)step(b);assert.deepEqual(a,b)
})
test('annual adapter preserves settings, indicators and comparison horizon',()=>{
 assert.equal(fields.length,34);assert.equal(presets.length,8);assert.equal(indicators.length,19)
 const base=simulate({},maxYear),alt=simulate({birth:12},maxYear)
 assert.equal(base.rows.length,301);assert.equal(alt.rows.at(-1).year,2325);assert.ok(alt.rows.at(-1).population<base.rows.at(-1).population)
 assert.equal(seriesPath([{time:0,values:{v:1}},{time:1,values:{v:2}}],'v',x=>x,y=>y),'M0.00 1.00 L1.00 2.00')
})
