import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_MODULE??'playwright')
const base=process.env.TEST_URL??'http://127.0.0.1:8080/site/'
const browser=await chromium.launch({headless:true,args:['--no-sandbox']})
const context=await browser.newContext({locale:'en-US',viewport:{width:1440,height:900}})
const page=await context.newPage(),errors=[],external=[]
let navigations=0
page.on('pageerror',e=>errors.push(e.message))
page.on('request',r=>{if(r.isNavigationRequest()&&r.frame()===page.mainFrame())navigations++;if(!r.url().startsWith(base)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.push(r.url())})
const heading=()=>page.locator('main h1')
const wait=async(path)=>{await page.waitForURL(u=>u.hash.startsWith('#'+path));await heading().waitFor();await page.waitForFunction(()=>!!document.querySelector('main h1')&&!document.querySelector('main > [role=alert]'))}
const go=async(path)=>{await page.evaluate(p=>{location.hash=p},path);await wait(path)}
try{
 await page.goto(base);await heading().waitFor();assert.equal(await page.locator('html').getAttribute('lang'),'en')
 const before=navigations
 await page.locator('.primary-nav a').filter({hasText:'Knowledge'}).click();await wait('/knowledge')
 await page.locator('a[href*="/knowledge/domain/K02"]').first().click();await wait('/knowledge/domain/K02')
 await page.locator('a[href*="/knowledge/article/K02-01"]').first().click();await wait('/knowledge/article/K02-01')
 await page.locator('.article-reading').waitFor();assert.ok(await page.locator('.article-reading section').count()>2)
 await page.locator('.article-reading a[href*="/systems/technology"]').first().click();await wait('/systems/technology');await page.locator('.network-graph svg').waitFor()
 await page.locator('.system-detail a[href*="/lab/rebuild"]').click();await wait('/lab/rebuild');await page.getByRole('button',{name:'Step (month)',exact:true}).click()
 assert.equal(await page.locator('.lab-metrics strong').first().textContent(),'1')
 await go('/lab/future?lang=en');await page.locator('.lab-chart svg').waitFor();await page.getByRole('button',{name:'Save scenario',exact:true}).click()
 await page.getByRole('button',{name:'Restore scenario 1',exact:true}).waitFor()
 await go('/lab/rebuild?lang=en');assert.equal(await page.locator('.lab-metrics strong').first().textContent(),'1')
 await go('/atlas/world?lang=en');await page.locator('.map-place').first().waitFor();assert.equal(await page.locator('.map-place').count(),176)
 await page.getByRole('searchbox',{name:'Search within atlas'}).fill('Indonesia');await page.locator('.atlas-search button').click();await page.waitForURL(u=>u.hash.includes('place=Indonesia'))
 await go('/atlas/history?event=egypt&lang=en');await page.locator('.history-marker').first().waitFor()
 await go('/systems/industry?node=oil&lang=en');await page.locator('.system-slider input').first().waitFor();await page.getByRole('button',{name:'Oil -50%',exact:true}).click();await page.getByRole('button',{name:'Save comparison',exact:true}).click()
 await go('/search?q=K02-01&lang=en');await page.locator('main a[href*="K02-01"]').first().waitFor()
 await page.locator('.preferences select').first().selectOption('zh');await page.waitForFunction(()=>document.documentElement.lang==='zh-CN')
 assert.equal(navigations,before,'SPA route navigation must not load another document')
 await page.goBack();await page.locator('main h1').waitFor()
 await page.setViewportSize({width:390,height:844});await go('/knowledge/article/K02-01?lang=zh');await page.locator('.article-reading').waitFor()
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'article overflow on mobile')
 await go('/atlas/world?lang=en');await page.locator('.atlas-map').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'atlas overflow on mobile')
 await page.goto(base+'wiki.html?article=K02-01&lang=zh#section-3');await wait('/knowledge/article/K02-01');await page.locator('.article-reading').waitFor();assert.ok(page.url().includes('section=legacy-3'))
 await page.goto(base+'wiki.html?article=K02-01&lang=en#knowledge-section-K02-01-2');await wait('/knowledge/article/K02-01');await page.locator('.article-reading').waitFor();assert.ok(page.url().includes('section=s2'))
 await page.goto(base+'index.html?node=metallurgy&lang=en#tech');await wait('/systems/technology');await page.locator('.network-graph').waitFor();assert.ok(page.url().includes('node=metallurgy'))
 await page.reload();await page.locator('.network-graph').waitFor()
 assert.deepEqual(errors,[],'uncaught page errors');assert.deepEqual(external,[],'unexpected external requests')
 console.log('Production browser smoke passed: routes, language, state, maps, legacy, mobile and reload')
}finally{await browser.close()}
