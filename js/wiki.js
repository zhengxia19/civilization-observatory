import {language,setLanguage,translate} from './i18n.js';
import {knowledge,findKnowledge,knowledgeArticle,wikiHref} from './knowledge-ui.js';
import {tech} from './data.js';
import {nodes} from './supply.js';
const $=id=>document.getElementById(id),L=(zh,en)=>language==='zh'?zh:en,pair=a=>L(...a);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const domains=[
 ['地理、气候与生态','Geography, climate & ecology'],['淡水资源与供水','Freshwater & supply'],['岩石与石材','Rocks & stone'],['矿物、矿床与采选','Minerals & mining'],['生物资源与天然原料','Biological resources'],['火、燃料与热控制','Fire, fuels & heat'],['基础工具、绳索与连接','Tools & fastening'],['木工与木质结构','Woodworking'],['陶瓷、玻璃与耐火材料','Ceramics, glass & refractories'],['农业、土壤与作物','Agriculture & soils'],['畜牧、动物材料与制革','Husbandry & leather'],['纺织、服装与染整','Textiles & clothing'],['食品加工、保存与营养','Food processing & nutrition'],['建筑、土木与基础设施','Construction & infrastructure'],['基础化学与化工原料','Chemistry & feedstocks'],['冶金、金属材料与加工','Metallurgy & metals'],['造纸、书写与印刷','Paper, writing & printing'],['计量、测量与科学方法','Measurement & science'],['机械、工具机与制造技术','Mechanical engineering'],['动力与能源工程','Energy & power'],['运输、道路与物流','Transport & logistics'],['医疗、卫生与公共健康','Health & sanitation'],['电力生成、输配与用电','Electricity'],['电子、光学、通信与计算','Electronics & computing'],['现代工业、产业链与资源循环','Industry & recycling'],['社会组织、经济与知识传承','Society & economy']
].map((title,i)=>({id:'K'+String(i+1).padStart(2,'0'),title}));
const tools=[['world','世界观测','World atlas'],['history','文明演化','Civilization history'],['tech','人类科技树','Technology tree'],['supply','世界依赖','World dependencies'],['rebuild','文明重建','Reconstruction'],['scenario','未来推演','Future scenarios']];
const catalog=new Map(knowledge.map(e=>[e.id,e])), domainMap=new Map(domains.map(d=>[d.id,d]));
const counts=new Map(domains.map(d=>[d.id,knowledge.filter(e=>e.id.startsWith(d.id+'-')).length]));
const params=new URLSearchParams(location.search);
const articleId=params.get('article')||'', domainId=params.get('domain')||'', query=params.get('q')||'';
function href(values={}){return 'wiki.html?'+new URLSearchParams({lang:language,...values})}
function toolHref(module,node=''){const p=new URLSearchParams({lang:language});if(node)p.set('node',node);return 'index.html?'+p+'#'+module}
function link(e){return '<a href="'+esc(wikiHref(e.id))+'">'+esc(pair(e.title))+'</a>'}
function domainLink(d){return '<a href="'+esc(href({domain:d.id}))+'">'+esc(pair(d.title))+'</a>'}
function title(t){document.title=t+' · Civilization Wiki';}
function itemList(entries){return '<ul class="article-list">'+entries.map(e=>'<li><div>'+link(e)+' <small>'+esc(e.id)+'</small></div><p>'+esc(pair(e.sections[0]?.text||['','']).slice(0,language==='zh'?140:240))+'</p></li>').join('')+'</ul>'}
function section(name,html,id){return '<section class="wiki-section" id="'+id+'"><h2>'+esc(name)+'</h2>'+html+'</section>'}
function render(){
 setLanguage(language);$('language').value=language;$('brand').href=href();$('brand').textContent=L('文明 Wiki','Civilization Wiki');
 $('wikiSearch').value=query;$('wikiSearch').placeholder=L('搜索词条、关键词或编号…','Search articles, keywords or IDs…');$('wikiSearch').setAttribute('aria-label',L('搜索知识','Search knowledge'));$('searchButton').textContent=L('搜索','Search');
 $('categories').setAttribute('aria-label',L('知识领域','Knowledge domains'));$('tools').setAttribute('aria-label',L('研究工具','Research tools'));$('toc').setAttribute('aria-label',L('目录','Contents'));
 const article=catalog.get(articleId),domain=domainMap.get(domainId||articleId.split('-')[0]);
 $('categories').innerHTML='<h2>'+L('知识领域','Knowledge domains')+'</h2><a href="'+esc(href())+'"'+(!articleId&&!domainId&&!query?' aria-current="page"':'')+'>'+L('全部领域','All domains')+'</a>'+domains.map(d=>'<a href="'+esc(href({domain:d.id}))+'"'+(domain?.id===d.id?' aria-current="page"':'')+'>'+esc(pair(d.title))+' <small>'+counts.get(d.id)+'</small></a>').join('');
 $('tools').innerHTML='<h2>'+L('交互研究工具','Interactive research tools')+'</h2>'+tools.map(([id,zh,en])=>'<a href="'+esc(toolHref(id))+'">'+esc(L(zh,en))+'</a>').join('');
 $('toc').innerHTML='';$('footer').textContent=L('文明观测站 · 静态知识库 · 首版资料仍需深化核实','Civilization Observatory · Static knowledge base · First-edition content requires further verification');
 const main=$('wikiMain'),home='<a href="'+esc(href())+'">'+L('文明 Wiki','Civilization Wiki')+'</a>';
 if(articleId){
  if(!article){title(L('词条不存在','Article not found'));main.innerHTML='<h1>'+L('词条不存在','Article not found')+'</h1><p>'+esc(articleId)+'</p>'+home;return}
  const rendered=knowledgeArticle(article.id),backlinks=knowledge.filter(e=>e.id!==article.id&&(e.related?.includes(article.id)||e.sections.some(s=>s.text.some(t=>t.includes('[['+article.id+']]'))||Object.values(s.conditions||{}).flat(2).includes(article.id))));
  const techLinks=article.tech.map(id=>tech.find(n=>n.id===id)).filter(Boolean).map(n=>'<li><a href="'+esc(toolHref('tech',n.id))+'">'+esc(translate(n.name))+'</a></li>').join('');
  const supplyLinks=article.supply.map(id=>nodes.find(n=>n.id===id)).filter(Boolean).map(n=>'<li><a href="'+esc(toolHref('supply',n.id))+'">'+esc(L(n.zh,n.en))+'</a></li>').join('');
  title(pair(article.title));main.innerHTML='<div class="breadcrumbs">'+home+' / '+(domain?domainLink(domain):'')+'</div><h1>'+esc(pair(article.title))+'</h1><div class="article-meta">'+esc(article.id)+' · '+esc(L(article.title[1],article.title[0]))+'</div><div class="article-body">'+rendered.html+'</div>'+section(L('反向引用','What links here'),backlinks.length?'<ul>'+backlinks.map(e=>'<li>'+link(e)+'</li>').join('')+'</ul>':'<p>'+L('暂无反向引用','No incoming links yet')+'</p>','backlinks')+section(L('关联技术与产业模型','Related technology & industry models'),'<p>'+L('以下为已有模型关联，不等同于完整工程前置条件。','Existing model associations, not exhaustive engineering prerequisites.')+'</p><h3>'+L('科技树','Technology tree')+'</h3><ul>'+(techLinks||'<li>'+L('暂无','None')+'</li>')+'</ul><h3>'+L('世界依赖','World dependencies')+'</h3><ul>'+(supplyLinks||'<li>'+L('暂无','None')+'</li>')+'</ul>','models');
  main.querySelectorAll('[data-knowledge]').forEach(b=>{const e=catalog.get(b.dataset.knowledge);if(!e)return;const a=document.createElement('a');a.href=wikiHref(e.id);a.className='knowledge-link';a.textContent=pair(e.title)+' · '+e.id;b.replaceWith(a)});
  let headings=[...main.querySelectorAll('.article-body h3, .wiki-section h2')];headings.forEach((h,i)=>{if(!h.id)h.id='section-'+(i+1)});
  $('toc').innerHTML='<h2>'+L('本页目录','Contents')+'</h2>'+headings.map(h=>'<a href="#'+esc(h.id)+'">'+esc(h.textContent)+'</a>').join('');
  if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView())}
  return;
 }
 if(query||domainId){
  if(domainId&&!domain){title(L('领域不存在','Domain not found'));main.innerHTML='<h1>'+L('领域不存在','Domain not found')+'</h1>'+home;return}
  const entries=findKnowledge(query,domainId),heading=query?L('搜索结果','Search results'):pair(domain.title);
  title(heading);main.innerHTML='<div class="breadcrumbs">'+home+(domain?' / '+domainLink(domain):'')+'</div><h1>'+esc(heading)+'</h1><p class="article-meta">'+esc(query?query+' · ':'')+entries.length+' '+L('项知识','articles')+'</p>'+(entries.length?itemList(entries):'<p>'+L('没有匹配的词条，请尝试其他关键词。','No matching articles. Try another keyword.')+'</p>');return;
 }
 title(L('文明知识百科','Civilization knowledge encyclopedia'));
 main.innerHTML='<div class="wiki-intro"><p class="overline">CIVILIZATION OBSERVATORY</p><h1>'+L('人类文明知识百科','Human Civilization Wiki')+'</h1><p>'+L('探索人类如何获取资源、制造工具、建立生产能力与发展文明。','Explore how humans obtain resources, make tools, build productive capacity and develop civilization.')+'</p><div class="wiki-stats"><span><b>'+knowledge.length+'</b> '+L('知识词条','articles')+'</span><span><b>'+domains.length+'</b> '+L('知识领域','domains')+'</span></div></div><h2>'+L('按知识领域浏览','Browse by domain')+'</h2><div class="domain-grid">'+domains.map(d=>'<a class="domain-card" href="'+esc(href({domain:d.id}))+'"><small>'+d.id+'</small><strong>'+esc(pair(d.title))+'</strong><span>'+counts.get(d.id)+' '+L('项知识','articles')+' →</span></a>').join('')+'</div><h2>'+L('交互式研究工具','Interactive research tools')+'</h2><div class="tool-grid">'+tools.map(([id,zh,en])=>'<a href="'+esc(toolHref(id))+'">'+esc(L(zh,en))+' →</a>').join('')+'</div>';
}
$('searchForm').addEventListener('submit',e=>{e.preventDefault();const q=$('wikiSearch').value.trim();location.assign(href(q?{q}:{}))});
$('language').addEventListener('change',()=>{const u=new URL(location.href);u.searchParams.set('lang',$('language').value);location.assign(u.href)});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();$('wikiSearch').focus()}});
render();
