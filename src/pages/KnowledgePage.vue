<script setup lang="ts">
import { computed, nextTick, watch, ref } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import AppLink from '../components/AppLink.vue'
import ArticleList from '../features/knowledge/ArticleList.vue'
import InlineText from '../features/knowledge/InlineText.vue'
import KnowledgeBlock from '../features/knowledge/KnowledgeBlock.vue'
import ReferenceLinks from '../features/knowledge/ReferenceLinks.vue'
import { display,local } from '../features/knowledge/text'
import { articles,domains,articleById,domainById,inDomain,backlinks,articleRelations,referencesIn,technologyById,industryById } from '../core/catalog'
import { locale } from '../app/preferences'
import '../styles/knowledge.css'
const route=useRoute(),router=useRouter()
const id=computed(()=>String(route.params.id??''))
const article=computed(()=>route.name==='article'?articleById.get(id.value):undefined)
const domain=computed(()=>domainById.get(route.name==='article'?id.value.split('-')[0]??'':id.value))
const invalid=computed(()=>route.name==='article'?!article.value:route.name==='domain'&&!domain.value)
const entries=computed(()=>domain.value?inDomain(domain.value.id):[])
const incoming=computed(()=>article.value?backlinks(article.value.id):[])
const outgoing=computed(()=>article.value?articleRelations(article.value):[])
const expanded=ref(false)
const typeName=(type:string)=>({route:local('可选路线','Route'),calculation:local('演算示例（假设输入）','Worked example (assumed inputs)'),history:local('历史实例','Historical example'),knowledge:local('技术知识','Technical knowledge')} as Record<string,string>)[type]??type
const conditionName=(key:string)=>({required:local('必要条件（全部）','Required (all)'),alternatives:local('替代条件（任选一组）','Alternatives (any one group)'),support:local('促进因素','Supporting factors')} as Record<string,string>)[key]??key
const sectionEls=new Map<string,HTMLElement>()
function normalizeSection(s:string){if(!s.startsWith('legacy-'))return s;const n=Number(s.slice(7))-3;const count=article.value?.sections.length??0;return n<count?'s'+n:n===count?'related':n===count+1?'references':'models'}
function recordSection(id:string,el:unknown){if(el instanceof HTMLElement)sectionEls.set(id,el);else sectionEls.delete(id)}
function goSection(section:string){return router.push({path:route.path,query:{...route.query,section,lang:locale.value}})}
watch([()=>route.path,()=>route.query.section],async()=>{await nextTick();const s=route.query.section;if(typeof s==='string')sectionEls.get(normalizeSection(s))?.scrollIntoView({block:'start'})},{immediate:true,flush:'post'})
watch(()=>route.path,()=>{expanded.value=false})
</script>
<template>
  <div class="knowledge-layout">
    <aside class="knowledge-nav">
      <button class="domain-toggle" type="button" :aria-expanded="expanded" @click="expanded=!expanded">{{ local('知识领域','Knowledge domains') }} ({{ domains.length }})</button>
      <nav :class="{expanded}" :aria-label="local('知识领域','Knowledge domains')">
        <h2>{{ local('知识领域','Knowledge domains') }}</h2>
        <AppLink path="/knowledge">{{ local('全部领域','All domains') }}</AppLink>
        <AppLink v-for="d in domains" :key="d.id" :path="'/knowledge/domain/'+d.id" :class="{active:domain?.id===d.id}">{{ display(d.title) }} <small>{{ inDomain(d.id).length }}</small></AppLink>
      </nav>
    </aside>
    <div class="knowledge-content">
      <div v-if="invalid" class="panel"><h1>{{ local('知识条目或领域不存在','Article or domain not found') }}</h1><AppLink path="/knowledge">{{ local('返回知识百科','Back to knowledge') }}</AppLink></div>
      <template v-else-if="article">
        <div class="article-layout">
          <article class="article-reading">
            <nav class="breadcrumbs" :aria-label="local('面包屑','Breadcrumb')"><AppLink path="/knowledge">{{ local('知识百科','Knowledge') }}</AppLink> / <AppLink v-if="domain" :path="'/knowledge/domain/'+domain.id">{{ display(domain.title) }}</AppLink></nav>
            <h1>{{ display(article.title) }}</h1>
            <p class="article-meta">{{ article.id }} · {{ article.title[locale==='zh'?1:0] }}<template v-if="article.reviewed"> · {{ article.reviewed }}</template></p>
            <p class="article-note">{{ local('原创综合说明；演算示例为假设输入，流程和图示不代表通用工程图。','Authored synthesis; calculation examples use assumed inputs, and diagrams are not universal engineering drawings.') }}</p>
            <h2 :ref="el=>recordSection('overview',el)">{{ local('过程概览','Process overview') }}</h2>
            <ol class="process-flow"><li v-for="(step,i) in article.flow" :key="i">{{ display(step) }}</li></ol>
            <section :ref="el=>recordSection('routes',el)" class="article-section"><h2>{{local('可选技术路线','Available routes')}}</h2><ul><li v-for="(s,i) in article.sections" v-show="s.type==='route'" :key="i"><AppLink :path="route.path" :query="{section:'s'+i}">{{display(s.title)}}</AppLink></li></ul><p v-if="!article.sections.some(s=>s.type==='route')" class="article-note">{{local('没有单独标注的候选路线。','No separately labeled routes.')}}</p></section>
            <section v-for="(s,i) in article.sections" :key="article.id+'-'+i" :ref="el=>recordSection('s'+i,el)" class="article-section" :id="'s'+i">
              <p class="eyebrow">{{ typeName(s.type) }}</p><h2>{{ display(s.title) }}</h2>
              <p class="article-text"><InlineText :value="s.text" /></p>
              <dl v-if="s.conditions" class="conditions"><template v-for="(groups,key) in s.conditions" :key="key"><template v-if="groups.length"><dt>{{ conditionName(key) }}</dt><dd v-for="(group,j) in groups" :key="j"><template v-for="(item,k) in (Array.isArray(group)?group:[group])" :key="k"><template v-if="k"> + </template><AppLink v-if="articleById.has(item)" :path="'/knowledge/article/'+item">{{ display(articleById.get(item)?.title) }}</AppLink><template v-else>{{ item }}</template></template></dd></template></template></dl>
              <KnowledgeBlock v-for="(block,j) in s.blocks??[]" :key="j" :block="block"/>
              <ReferenceLinks v-if="s.refs.length" :article-id="article.id" :ids="s.refs" />
            </section>
            <section class="article-section" :ref="el=>recordSection('related',el)"><h2>{{ local('关联知识','Related knowledge') }}</h2><ul><li v-for="k in outgoing" :key="k"><AppLink v-if="articleById.has(k)" :path="'/knowledge/article/'+k">{{ display(articleById.get(k)?.title) }} · {{ k }}</AppLink><span v-else>{{ k }}</span></li></ul></section>
            <section class="article-section" :ref="el=>recordSection('incoming',el)"><h2>{{ local('反向引用','What links here') }}</h2><ul><li v-for="a in incoming" :key="a.id"><AppLink :path="'/knowledge/article/'+a.id">{{ display(a.title) }}</AppLink></li></ul><p v-if="!incoming.length">{{ local('暂无反向引用','No incoming links') }}</p></section>
            <section class="article-section" :ref="el=>recordSection('models',el)"><h2>{{ local('关联技术与产业模型','Related technology & industry models') }}</h2><p class="article-note">{{ local('现有模型关联不等同于完整工程前置条件。','Model associations are not exhaustive engineering prerequisites.') }}</p><ul><li v-for="k in article.tech" :key="'t'+k"><AppLink path="/systems/technology" :query="{node:k}">{{ local('科技树','Technology') }} · {{ display(technologyById.get(k)?.title)||k }}</AppLink></li><li v-for="k in article.supply" :key="'i'+k"><AppLink path="/systems/industry" :query="{node:k}">{{ local('产业','Industry') }} · {{ display(industryById.get(k)?.title)||k }}</AppLink></li></ul></section>
            <section class="article-section" :ref="el=>recordSection('references',el)"><h2>{{ local('参考资料索引','Reference index') }}</h2><ReferenceLinks :article-id="article.id" :ids="referencesIn(article)" /></section>
          </article>
          <aside class="article-toc"><nav :aria-label="local('本页目录','Contents')"><h2>{{ local('本页目录','Contents') }}</h2><AppLink v-for="(s,i) in article.sections" :key="i" :path="route.path" :query="{section:'s'+i}" :class="{active:route.query.section==='s'+i}">{{ display(s.title) }}</AppLink><button v-for="[key,title] in [['related',local('关联知识','Related')],['incoming',local('反向引用','Backlinks')],['models',local('关联模型','Models')],['references',local('参考资料','References')]]" :key="key" @click="goSection(key!)">{{ title }}</button></nav></aside>
        </div>
      </template>
      <template v-else-if="domain"><nav class="breadcrumbs"><AppLink path="/knowledge">{{ local('知识百科','Knowledge') }}</AppLink> / {{ domain.id }}</nav><h1>{{ display(domain.title) }}</h1><p>{{ entries.length }} {{ local('项知识','articles') }}</p><ArticleList :entries="entries" /></template>
      <template v-else><p class="eyebrow">{{ local('文明知识体系','Civilization knowledge') }}</p><h1>{{ local('知识百科','Knowledge') }}</h1><p>{{ domains.length }} {{ local('个领域','domains') }} · {{ articles.length }} {{ local('项知识','articles') }}</p><div class="domain-grid"><AppLink v-for="d in domains" :key="d.id" :path="'/knowledge/domain/'+d.id" class="entry-card"><small>{{ d.id }}</small><h2>{{ display(d.title) }}</h2><p>{{ inDomain(d.id).length }} {{ local('项知识','articles') }} →</p></AppLink></div></template>
    </div>
  </div>
</template>
