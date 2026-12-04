import test from 'node:test'
import assert from 'node:assert/strict'
import {legacyRoute} from '../src/app/legacy.js'
test('legacy routes and hash URLs preserve identifiers and language',()=>{
 assert.equal(legacyRoute('?lang=zh&article=K02-01','#section-3'),'#/knowledge/article/K02-01?section=legacy-3&lang=zh')
 assert.equal(legacyRoute('?article=K02-01','#knowledge-section-K02-01-2'),'#/knowledge/article/K02-01?section=s2')
 assert.equal(legacyRoute('','#toString'),null)
 assert.equal(legacyRoute('?lang=en&article=K02-01','#backlinks'),'#/knowledge/article/K02-01?section=incoming&lang=en')
 assert.equal(legacyRoute('?domain=K02','#wiki'),'#/knowledge/domain/K02')
 assert.equal(legacyRoute('?q=water&domain=K02','#wiki'),'#/search?q=water&kind=article&domain=K02')
 assert.equal(legacyRoute('?node=metallurgy&lang=en','#tech'),'#/systems/technology?node=metallurgy&lang=en')
 assert.equal(legacyRoute('?node=oil','#supply'),'#/systems/industry?node=oil')
 assert.equal(legacyRoute('?node=computing','#rebuild'),'#/lab/rebuild?target=computing')
 assert.equal(legacyRoute('','#world'),'#/atlas/world')
 assert.equal(legacyRoute('','#history'),'#/atlas/history')
 assert.equal(legacyRoute('','#scenario'),'#/lab/future')
 assert.equal(legacyRoute('','#wiki'),'#/knowledge')
 assert.equal(legacyRoute('','#/knowledge/article/K02-01?lang=en'),null)
})
