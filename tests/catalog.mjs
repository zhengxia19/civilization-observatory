import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { articles,domains,articleById,domainById,sourceFor,articleRelations,technologyById,industryById,searchEntities,backlinks } from '../src/core/catalog.js'
test('all original domains and article ids are indexed',()=>{
  assert.equal(domains.length,26)
  assert.equal(articleById.size,articles.length)
  assert.ok(articles.length>=271)
  for(const a of articles){
    assert.ok(domainById.has(a.id.split('-')[0]),a.id)
    assert.equal(a.title.length,2,a.id)
    assert.ok(a.sections.length,a.id)
    for(const s of a.sections){
      assert.equal(s.title.length,2,a.id)
      assert.equal(s.text.length,2,a.id)
      for(const k of s.refs) assert.ok(sourceFor(a.id,k),a.id+':'+k)
      for(const b of s.blocks??[]) if(b.type==='diagram'||b.type==='figure') assert.ok(existsSync(new URL('../'+b.src,import.meta.url)),b.src)
    }
    for(const id of a.tech)assert.ok(technologyById.has(id),a.id+':'+id)
    for(const id of a.supply)assert.ok(industryById.has(id),a.id+':'+id)
    for(const id of articleRelations(a))if(articleById.has(id))assert.ok(backlinks(id).includes(a))
  }
  console.log('Knowledge articles:',articles.length)
})
test('bilingual and typed search',()=>{
  assert.equal(searchEntities('K02-01','article')[0]?.id,'K02-01')
  assert.ok(searchEntities('淡水').some(e=>e.kind==='article'))
  assert.ok(searchEntities('water','technology').length)
  assert.ok(searchEntities('Indonesia','place').length)
  assert.ok(searchEntities('埃及','history').length)
  assert.ok(searchEntities('steel','industry').length)
  assert.deepEqual(searchEntities(''),[])
})
