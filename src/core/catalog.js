import {waterKnowledge,waterSources} from '../../data/knowledge/water.js';
import {stoneKnowledge,stoneSources} from '../../data/knowledge/stone.js';
import {mineralKnowledge,mineralSources} from '../../data/knowledge/minerals.js';
import {biologicalKnowledge,biologicalSources} from '../../data/knowledge/biological.js';
import {fireKnowledge,fireSources} from '../../data/knowledge/fire.js';
import {toolKnowledge,toolSources} from '../../data/knowledge/tools.js';
import {measurementKnowledge,measurementSources} from '../../data/knowledge/measurement.js';
import {woodKnowledge,woodSources} from '../../data/knowledge/woodworking.js';
import {ceramicKnowledge,ceramicSources} from '../../data/knowledge/ceramics.js';
import {geoKnowledge,geoSources} from '../../data/knowledge/geography.js';
import {agricultureKnowledge,agricultureSources} from '../../data/knowledge/agriculture.js';
import {animalKnowledge,animalSources} from '../../data/knowledge/animal-husbandry.js';
import {textileKnowledge,textileSources} from '../../data/knowledge/textiles.js';
import {foodKnowledge,foodSources} from '../../data/knowledge/food-processing.js';
import {healthKnowledge,healthSources} from '../../data/knowledge/health-sanitation.js';
import {buildingKnowledge,buildingSources} from '../../data/knowledge/construction.js';
import {chemistryKnowledge,chemistrySources} from '../../data/knowledge/chemistry.js';
import {metalKnowledge,metalSources} from '../../data/knowledge/metallurgy.js';
import {paperKnowledge,paperSources} from '../../data/knowledge/paper-printing.js';
import {mechanicalKnowledge,mechanicalSources} from '../../data/knowledge/mechanical.js';
import {energyKnowledge,energySources} from '../../data/knowledge/energy-power.js';
import {transportKnowledge,transportSources} from '../../data/knowledge/transport-logistics.js';
import {electricityKnowledge,electricitySources} from '../../data/knowledge/electricity.js';
import {electronicsKnowledge,electronicsSources} from '../../data/knowledge/electronics-computing.js';
import {industryKnowledge,industrySources} from '../../data/knowledge/industrial-systems.js';
import {societyKnowledge,societySources} from '../../data/knowledge/society-economy.js';
export const domains=[
 ['地理、气候与生态','Geography, climate & ecology'],['淡水资源与供水','Freshwater & supply'],['岩石与石材','Rocks & stone'],['矿物、矿床与采选','Minerals & mining'],['生物资源与天然原料','Biological resources'],['火、燃料与热控制','Fire, fuels & heat'],['基础工具、绳索与连接','Tools & fastening'],['木工与木质结构','Woodworking'],['陶瓷、玻璃与耐火材料','Ceramics, glass & refractories'],['农业、土壤与作物','Agriculture & soils'],['畜牧、动物材料与制革','Husbandry & leather'],['纺织、服装与染整','Textiles & clothing'],['食品加工、保存与营养','Food processing & nutrition'],['建筑、土木与基础设施','Construction & infrastructure'],['基础化学与化工原料','Chemistry & feedstocks'],['冶金、金属材料与加工','Metallurgy & metals'],['造纸、书写与印刷','Paper, writing & printing'],['计量、测量与科学方法','Measurement & science'],['机械、工具机与制造技术','Mechanical engineering'],['动力与能源工程','Energy & power'],['运输、道路与物流','Transport & logistics'],['医疗、卫生与公共健康','Health & sanitation'],['电力生成、输配与用电','Electricity'],['电子、光学、通信与计算','Electronics & computing'],['现代工业、产业链与资源循环','Industry & recycling'],['社会组织、经济与知识传承','Society & economy']
].map((title,i)=>({id:'K'+String(i+1).padStart(2,'0'),title}));

import { tech } from '../../js/data.js'
import { nodes } from '../../js/supply.js'
import { countries } from '../../data/world.js'
import { countryZh, countryEn, countryAliases } from '../../data/world-names.js'
import { allHistory } from '../../data/history-atlas.js'
import { english } from './model-labels.js'

const groups = [
  [geoKnowledge, geoSources],
  [waterKnowledge, waterSources],
  [stoneKnowledge, stoneSources],
  [mineralKnowledge, mineralSources],
  [biologicalKnowledge, biologicalSources],
  [fireKnowledge, fireSources],
  [toolKnowledge, toolSources],
  [woodKnowledge, woodSources],
  [ceramicKnowledge, ceramicSources],
  [agricultureKnowledge, agricultureSources],
  [animalKnowledge, animalSources],
  [textileKnowledge, textileSources],
  [foodKnowledge, foodSources],
  [buildingKnowledge, buildingSources],
  [chemistryKnowledge, chemistrySources],
  [metalKnowledge, metalSources],
  [paperKnowledge, paperSources],
  [measurementKnowledge, measurementSources],
  [mechanicalKnowledge, mechanicalSources],
  [energyKnowledge, energySources],
  [transportKnowledge, transportSources],
  [healthKnowledge, healthSources],
  [electricityKnowledge, electricitySources],
  [electronicsKnowledge, electronicsSources],
  [industryKnowledge, industrySources],
  [societyKnowledge, societySources],
]
export const articles = groups.flatMap(([entries]) => entries).sort((a,b) => a.id.localeCompare(b.id))
export const articleById = new Map(articles.map(a=>[a.id,a]))
export const domainById = new Map(domains.map(d=>[d.id,d]))
const scopedSources = new Map(domains.map((d,i)=>[d.id,groups[i][1]]))
const globalSources = Object.assign({}, ...groups.map(g=>g[1]))
export function sourceFor(articleId,key) {
  return scopedSources.get(articleId.split('-')[0])?.[key] ?? globalSources[key]
}
export function inDomain(id) { return articles.filter(a=>a.id.startsWith(id+'-')) }
export const technology = tech.map(n=>({id:n.id,title:[n.name,english(n.name)],description:[n.description,english(n.description)]}))
export const industries = nodes.map(n=>({id:n.id,title:[n.zh,n.en]}))
export const technologyById = new Map(technology.map(x=>[x.id,x]))
export const industryById = new Map(industries.map(x=>[x.id,x]))
export const referencesIn = a => [...new Set(a.sections.flatMap(s=>s.refs))]
export function articleRelations(a) {
  const ids = new Set(a.related)
  for (const section of a.sections) {
    for (const match of JSON.stringify([section.text,section.blocks]).matchAll(/\[\[(K\d{2}-\d+)\]\]/g)) ids.add(match[1])
    for (const id of Object.values(section.conditions ?? {}).flat(Infinity)) if (typeof id==='string') ids.add(id)
  }
  return [...ids].filter(id=>id!==a.id)
}
const incoming = new Map()
for (const a of articles) for (const id of articleRelations(a)) {
  if (!incoming.has(id)) incoming.set(id,[])
  incoming.get(id).push(a)
}
export const backlinks = id=>incoming.get(id) ?? []
export function relatedTo(kind,id) { return articles.filter(a=>a[kind].includes(id)) }
const norm = v=>String(v??'').normalize('NFKC').toLowerCase().trim()
let searchIndex
const buildSearchIndex = () => [
  ...articles.map(a=>({kind:'article',id:a.id,title:a.title,description:a.sections[0]?.text ?? ['',''],keywords:[a.keywords,a.aliases],body:[a.sections.map(s=>[s.title,s.text,s.blocks,s.conditions]),a.flow],path:'/knowledge/article/'+a.id})),
  ...domains.map(d=>({kind:'domain',...d,description:['',''],path:'/knowledge/domain/'+d.id})),
  ...technology.map(n=>({kind:'technology',...n,path:'/systems/technology',query:{node:n.id}})),
  ...industries.map(n=>({kind:'industry',...n,description:['',''],path:'/systems/industry',query:{node:n.id}})),
  ...countries.map(c=>({kind:'place',id:c.name,title:[countryZh[c.name]??c.name,countryEn[c.name]??c.name],description:[c.iso,c.iso],keywords:[countryAliases[c.name],c.iso,c.name],path:'/atlas/world',query:{place:c.name}})),
  ...allHistory.map(h=>({kind:'history',id:h.id,title:h.name,description:h.description,keywords:h.place,path:'/atlas/history',query:{event:h.id}})),
].map(({keywords,body,...e})=>({...e,fields:[norm(e.id),...e.title.map(norm),norm(JSON.stringify(keywords??'')),norm(e.description.join(' ')),norm(JSON.stringify(body??''))]}))
export const searchKinds=['article','domain','technology','industry','place','history']
export function searchEntities(query,kind='all') {
  const q=norm(query),tokens=q.split(/\s+/).filter(Boolean)
  if (!tokens.length) return []
  return (searchIndex ??= buildSearchIndex()).filter(e=>(kind==='all'||e.kind===kind)&&tokens.every(t=>e.fields.some(f=>f.includes(t)))).map(({fields,...e})=>{
    const score=fields[0]===q?100:fields.slice(1,3).includes(q)?90:fields.slice(1,3).some(f=>f.includes(q))?70:fields[3].includes(q)?50:fields[4].includes(q)?30:10
    return {...e,score}
  }).sort((a,b)=>b.score-a.score||a.kind.localeCompare(b.kind)||a.id.localeCompare(b.id))
}
