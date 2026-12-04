import test from 'node:test'
import assert from 'node:assert/strict'
import {technologies,industries,technologyEdges,industryEdges,technologyPaths,technologyReady,graphLayout,selectGraph,solve,bottlenecks,groupCapacity,techById,industryById,techReferences} from '../src/core/systems.js'
test('preserve both graph models and references',()=>{
 assert.equal(technologies.length,35);assert.equal(technologyEdges.length,79)
 assert.equal(industries.length,24);assert.equal(industryEdges.length,76)
 for(const e of technologyEdges)assert.ok(techById.has(e.from)&&techById.has(e.to))
 for(const e of industryEdges)assert.ok(industryById.has(e.from)&&industryById.has(e.to))
 for(const n of technologies){assert.ok(n.title.every(Boolean));assert.ok(n.refs.every(k=>techReferences[k]))}
 for(const mode of ['technology','industry']){const g=selectGraph(mode,mode==='technology'?'metallurgy':'oil');const l=graphLayout(g.nodes);assert.ok(g.nodes.every(n=>Number.isFinite(l.positions[n.id].x)&&Number.isFinite(l.positions[n.id].y)))}
})
test('technology alternatives are OR between AND routes and support is optional',()=>{
 assert.equal(technologyReady('electricity',new Set(['conductors','battery'])),true)
 assert.equal(technologyReady('electricity',new Set(['conductors','generator'])),false)
 assert.equal(technologyReady('electricity',new Set(['conductors','generator','windpower'])),true)
 assert.equal(technologyReady('computing',new Set(['electricity','electronics','vacuumtube'])),true)
 assert.equal(technologyReady('ai',new Set(['computing'])),true)
 assert.ok(!Object.hasOwn(technologyPaths('ai','up'),'telecom'))
 assert.ok(Object.hasOwn(technologyPaths('ai','up',true),'telecom'))
 for(const p of Object.values(technologyPaths('computing','up')))assert.equal(new Set(p).size,p.length)
})
test('supply constraints and graph filtering keep the solver semantics',()=>{
 const baseline=solve();assert.equal(baseline.affected,0);assert.equal(baseline.mean,1)
 const shocked=solve({oil:.5,power:.5},.5);assert.ok(shocked.converged);assert.ok(shocked.affected>0)
 assert.equal(shocked.caps.oil,.5);assert.ok(bottlenecks(shocked,'oil').external)
 const group=industryById.get('power').groups[0];assert.ok(groupCapacity(group,shocked.values,.5)<=1)
 const g=selectGraph('industry','oil','impact',-1,shocked);assert.ok(g.nodes.every(n=>n.id==='oil'||shocked.values[n.id]<1-1e-6))
 assert.ok(g.edges.every(e=>g.nodes.some(n=>n.id===e.from)&&g.nodes.some(n=>n.id===e.to)))
})
