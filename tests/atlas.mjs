import test from 'node:test'
import assert from 'node:assert/strict'
import { places,allHistory,historyRefs,historyPopulation,project,routePath,validRange,clampYear,yearIndex,indexYear,visibleHistory,findPlaces,findHistory,populationInRange } from '../src/core/atlas.js'
test('atlas geography and history remain intact',()=>{
 assert.equal(places.length,176)
 assert.equal(allHistory.length,35)
 assert.equal(historyPopulation.length,11)
 assert.equal(new Set(places.map(p=>p.id)).size,176)
 for(const p of places){assert.ok(p.title.every(Boolean));assert.ok(p.path.startsWith('M'));assert.ok(p.anchor.every(Number.isFinite))}
 for(const r of allHistory){assert.ok(r.name.every(Boolean));assert.ok(r.refs.every(id=>historyRefs[id]));assert.ok(project(r.point).every(Number.isFinite))}
 assert.ok(findPlaces('印度尼西亚').some(p=>p.id==='Indonesia'))
 assert.ok(findPlaces('IDN').some(p=>p.id==='Indonesia'))
 assert.ok(findHistory('埃及').length)
 assert.equal((routePath([[170,10],[180,10],[-180,10],[-160,10]]).match(/M/g)||[]).length,2)
})
test('time windows, BCE/CE boundary and population',()=>{
 assert.equal(indexYear(yearIndex(-1)+1),1)
 assert.equal(clampYear(0,-5,5),1)
 assert.ok(validRange(-60000,2024))
 assert.equal(validRange(0,2024),false)
 assert.equal(validRange(100,1),false)
 assert.ok(visibleHistory(-10000,-2500).length)
 for(const r of visibleHistory(1800,1900))assert.ok(r.start===r.end?r.start>=1800&&r.start<=1900:r.start<=1900&&r.end>=1900)
 assert.ok(populationInRange(1900,2000).every(p=>p.year>=1900&&p.year<=2000))
 assert.equal(populationInRange(-60000,-20000).length,0)
})
