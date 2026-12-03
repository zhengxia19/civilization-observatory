import {language} from './i18n.js';
import {waterKnowledge,waterSources} from '../data/knowledge/water.js';
// One shared catalog; add domain exports here as content is delivered.
import {stoneKnowledge,stoneSources} from '../data/knowledge/stone.js';
import {mineralKnowledge,mineralSources} from '../data/knowledge/minerals.js';
import {biologicalKnowledge,biologicalSources} from '../data/knowledge/biological.js';
import {fireKnowledge,fireSources} from '../data/knowledge/fire.js';
import {toolKnowledge,toolSources} from '../data/knowledge/tools.js';
import {measurementKnowledge,measurementSources} from '../data/knowledge/measurement.js';
import {woodKnowledge,woodSources} from '../data/knowledge/woodworking.js';
import {ceramicKnowledge,ceramicSources} from '../data/knowledge/ceramics.js';
import {geoKnowledge,geoSources} from '../data/knowledge/geography.js';
import {agricultureKnowledge,agricultureSources} from '../data/knowledge/agriculture.js';
import {animalKnowledge,animalSources} from '../data/knowledge/animal-husbandry.js';
import {textileKnowledge,textileSources} from '../data/knowledge/textiles.js';
import {foodKnowledge,foodSources} from '../data/knowledge/food-processing.js';
import {healthKnowledge,healthSources} from '../data/knowledge/health-sanitation.js';
import {buildingKnowledge,buildingSources} from '../data/knowledge/construction.js';
import {chemistryKnowledge,chemistrySources} from '../data/knowledge/chemistry.js';
import {metalKnowledge,metalSources} from '../data/knowledge/metallurgy.js';
import {paperKnowledge,paperSources} from '../data/knowledge/paper-printing.js';
import {mechanicalKnowledge,mechanicalSources} from '../data/knowledge/mechanical.js';
import {energyKnowledge,energySources} from '../data/knowledge/energy-power.js';
import {transportKnowledge,transportSources} from '../data/knowledge/transport-logistics.js';
import {electricityKnowledge,electricitySources} from '../data/knowledge/electricity.js';
import {electronicsKnowledge,electronicsSources} from '../data/knowledge/electronics-computing.js';
import {industryKnowledge,industrySources} from '../data/knowledge/industrial-systems.js';
import {societyKnowledge,societySources} from '../data/knowledge/society-economy.js';
export const knowledge=[...societyKnowledge,...industryKnowledge,...electronicsKnowledge,...electricityKnowledge,...transportKnowledge,...energyKnowledge,...mechanicalKnowledge,...paperKnowledge,...metalKnowledge,...chemistryKnowledge,...buildingKnowledge,...healthKnowledge,...foodKnowledge,...textileKnowledge,...animalKnowledge,...agricultureKnowledge,...geoKnowledge,...waterKnowledge,...stoneKnowledge,...mineralKnowledge,...biologicalKnowledge,...fireKnowledge,...toolKnowledge,...measurementKnowledge,...woodKnowledge,...ceramicKnowledge];
const references={...societySources,...industrySources,...electronicsSources,...electricitySources,...transportSources,...energySources,...mechanicalSources,...paperSources,...metalSources,...chemistrySources,...buildingSources,...healthSources,...foodSources,...textileSources,...animalSources,...agricultureSources,...geoSources,...waterSources,...stoneSources,...mineralSources,...biologicalSources,...fireSources,...toolSources,...measurementSources,...woodSources,...ceramicSources}, byId=Object.fromEntries(knowledge.map(e=>[e.id,e]));
const $=id=>document.getElementById(id), L=(zh,en)=>language==='zh'?zh:en, pair=a=>L(a[0],a[1]);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function button(e,sub=false){return '<button class="knowledge-link" data-knowledge="'+esc(e.id)+'"><span>'+esc(pair(e.title))+'</span>'+(sub?'<small>'+esc(e.id)+'</small>':'')+'<b aria-hidden="true">↗</b></button>';}
export function knowledgeLinks(kind,id){const list=knowledge.filter(e=>e[kind]?.includes(id));return list.length?'<section class="detail-section knowledge-links"><h3>'+L('详细知识与技术路线','Knowledge & technical routes')+' · '+list.length+'</h3><p class="note">'+L('查看原理、不同方法、适用条件、计算示例及来源；与仿真假设分开维护。','Explore principles, methods, conditions, calculations and references, separate from simulation assumptions.')+'</p>'+list.map(e=>button(e,true)).join('')+'</section>':'';}
const normalized=value=>String(value??'').normalize('NFKC').toLowerCase().trim();
export function findKnowledge(query='',domain=''){
 const q=normalized(query), tokens=q.split(/\s+/).filter(Boolean);
 return knowledge.filter(e=>!domain||e.id.startsWith(domain+'-')).map(e=>{
  const id=normalized(e.id),titles=e.title.map(normalized),keys=normalized([e.keywords,...(e.aliases||[])].flat().join(' ')),sections=normalized(e.sections.flatMap(s=>s.title).join(' ')),body=normalized([...e.sections.flatMap(s=>s.text),...e.flow.flat()].join(' '));
  const fields=[id,...titles,keys,sections,body];
  if(tokens.some(t=>!fields.some(f=>f.includes(t))))return null;
  const score=!q?0:id===q?100:titles.includes(q)?90:titles.some(t=>t.includes(q))?70:keys.includes(q)?50:sections.includes(q)?30:10;
  return {e,score};
 }).filter(Boolean).sort((a,b)=>b.score-a.score||a.e.id.localeCompare(b.e.id)).map(x=>x.e);
}
export function wikiHref(id=''){const p=new URLSearchParams({lang:language});if(id)p.set('article',id);return 'wiki.html?'+p;}
export function searchKnowledge(query){return normalized(query)?findKnowledge(query).slice(0,8).map(e=>button(e,true)).join(''):'';}
// Rich blocks are optional and never load external assets at runtime.
function inlineKnowledge(value){
 return String(value??'').split(/(\[\[K\d{2}-\d+\]\])/g).map(part=>{
 const id=part.match(/^\[\[(K\d{2}-\d+)\]\]$/)?.[1],e=byId[id];
 return e?'<a href="'+esc(wikiHref(id))+'">'+esc(pair(e.title))+'</a>':esc(part);
 }).join('');
}
export function renderKnowledgeBlock(b){
 if(!b||typeof b!=='object')return '';
 const text=v=>inlineKnowledge(Array.isArray(v)?pair(v):v);
 if(b.type==='table'&&Array.isArray(b.headers)&&Array.isArray(b.rows))return '<div class="knowledge-table"><table><thead><tr>'+b.headers.map(v=>'<th scope="col">'+text(v)+'</th>').join('')+'</tr></thead><tbody>'+b.rows.filter(Array.isArray).map(row=>'<tr>'+row.map(v=>'<td>'+text(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 if(b.type==='formula')return '<figure class="knowledge-formula"><pre>'+esc(Array.isArray(b.value)?pair(b.value):b.value)+'</pre>'+(b.caption?'<figcaption>'+text(b.caption)+'</figcaption>':'')+'</figure>';
 if((b.type==='figure'||b.type==='diagram')&&typeof b.src==='string'&&/^assets\/[a-zA-Z0-9_/-]+\.(png|jpg|jpeg|webp|svg)$/i.test(b.src)&&!b.src.includes('..'))return '<figure class="knowledge-figure"><img loading="lazy" src="'+esc(b.src)+'" alt="'+esc(Array.isArray(b.alt)?pair(b.alt):b.alt)+'"><figcaption>'+text(b.caption)+(b.credit?' · '+text(b.credit):'')+'</figcaption></figure>';
 return '';
}
function renderConditions(s){
 const labels={required:L('必要条件（全部）','Required (all)'),alternatives:L('替代条件（任选一组）','Alternatives (any one group)'),support:L('促进因素','Supporting factors')};
 const groups=s.conditions;if(!groups)return '';
 const entries=Object.entries(labels).filter(([key])=>Array.isArray(groups[key])&&groups[key].length);
 const entry=id=>byId[id]?'<a href="'+esc(wikiHref(id))+'">'+esc(pair(byId[id].title))+'</a>':esc(id);
 return entries.length?'<dl class="knowledge-conditions">'+entries.map(([key,label])=>'<dt>'+label+'</dt><dd>'+groups[key].map(item=>Array.isArray(item)?item.map(entry).join(' + '):entry(item)).join(key==='alternatives'?' / ':', ')+'</dd>').join('')+'</dl>':'';
}
const typeName=type=>({route:L('可选路线','Route'),calculation:L('演算示例（假设输入）','Worked example (assumed inputs)'),history:L('历史实例','Historical example'),knowledge:L('技术知识','Technical knowledge')}[type]||'');
function sourceLinks(keys){return keys.map(k=>{const ref=references[k];if(!ref)return '<span>'+esc(k)+' · '+L('来源待核实','Source unverified')+'</span>';const [name,url]=ref;return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(name)+' ↗</a>';}).join('');}
export function knowledgeArticle(id){const e=byId[id];if(!e)return null;const routes=e.sections.filter(s=>s.type==='route');
 const flow='<div class="knowledge-flow" role="group" aria-label="'+L('工艺或调查流程示意','Process or investigation sequence')+'">'+e.flow.map((step,i)=>'<span class="knowledge-step"><small>'+String(i+1).padStart(2,'0')+'</small>'+esc(pair(step))+'</span>').join('<span class="knowledge-arrow" aria-hidden="true">→</span>')+'</div>';
 const routeList='<div class="knowledge-route-list">'+routes.map((r,i)=>'<a href="#knowledge-section-'+e.id+'-'+e.sections.indexOf(r)+'" data-knowledge-jump="knowledge-section-'+e.id+'-'+e.sections.indexOf(r)+'">'+esc(pair(r.title))+'</a>').join('')+'</div>';
 const sections=e.sections.map((s,i)=>'<section class="knowledge-section" id="knowledge-section-'+esc(e.id)+'-'+i+'"><div class="knowledge-type">'+esc(typeName(s.type))+'</div><h3>'+esc(pair(s.title))+'</h3><p>'+inlineKnowledge(pair(s.text))+'</p>'+renderConditions(s)+(s.blocks||[]).map(renderKnowledgeBlock).join('')+(s.refs.length?'<div class="knowledge-refs">'+sourceLinks(s.refs)+'</div>':'')+'</section>').join('');
 const refs=[...new Set(e.sections.flatMap(s=>s.refs))];
 return {title:e.id+' · '+pair(e.title),html:'<div class="knowledge-article"><p class="note">'+L('知识条目 · 原创综合说明；计算例仅为明确标注的假设演算。流程图为自绘示意，不代表通用工程图。','Authored knowledge synthesis; calculation inputs are illustrative. Flow diagrams are original schematics, not universal engineering drawings.')+'</p><h3>'+L('过程概览','Process overview')+'</h3>'+flow+'<h3>'+L('可选技术路线（跳转）','Available routes (jump to section)')+'</h3>'+routeList+sections+'<section class="knowledge-section"><h3>'+L('关联知识','Related knowledge')+'</h3>'+e.related.filter(k=>byId[k]).map(k=>button(byId[k],true)).join('')+'</section><section class="knowledge-section"><h3>'+L('参考资料索引','Reference index')+' · '+refs.length+'</h3><div class="knowledge-refs">'+sourceLinks(refs)+'</div><p class="note">'+L('参考链接用于主动查阅，不在运行时加载。资料检索或复核日期：','References open on request, never loaded at runtime. Consulted or reviewed: ')+esc(e.reviewed||'2026-12-02')+'</p></section></div>'};}
export function setupKnowledge(){
 document.addEventListener('click',e=>{const b=e.target.closest('[data-knowledge]');if(b){if(!byId[b.dataset.knowledge])return;location.assign(wikiHref(b.dataset.knowledge));return;}
 const link=e.target.closest('[data-knowledge-jump]');if(link){e.preventDefault();$(link.dataset.knowledgeJump)?.scrollIntoView({block:'start'});}
 });
}
