<script setup lang="ts">
import { computed,ref,watch } from 'vue'
import { useRoute,useRouter } from 'vue-router'
import { searchEntities,searchKinds } from '../core/catalog'
import type { Kind } from '../core/catalog'
import AppLink from '../components/AppLink.vue'
import { locale } from '../app/preferences'
import { display,local } from '../features/knowledge/text'
import '../styles/knowledge.css'
const route=useRoute(),router=useRouter()
const query=computed(()=>typeof route.query.q==='string'?route.query.q:'')
const kind=computed(()=>searchKinds.includes(route.query.kind as Kind)?route.query.kind as Kind:'all')
const results=computed(()=>searchEntities(query.value,kind.value))
const limit=ref(40)
watch([query,kind],()=>{limit.value=40})
const labels=computed(()=>({all:local('全部','All'),article:local('知识词条','Articles'),domain:local('知识领域','Domains'),technology:local('技术','Technology'),industry:local('产业资源','Industry & resources'),place:local('地点','Places'),history:local('历史事件','History')}))
function changeKind(event:Event){const value=(event.target as HTMLSelectElement).value;router.push({path:'/search',query:{q:query.value,kind:value,lang:locale.value}})}
</script>
<template><section class="search-page">
  <h1>{{ local('全站搜索','Site search') }}</h1>
  <label>{{ local('结果类型','Result type') }} <select :value="kind" @change="changeKind"><option value="all">{{ labels.all }}</option><option v-for="k in searchKinds" :key="k" :value="k">{{ labels[k] }}</option></select></label>
  <p v-if="!query">{{ local('使用顶部搜索框输入名称、编号或关键词。','Enter a name, ID or keyword in the header search.') }}</p>
  <p v-else role="status">{{ query }} · {{ results.length }} {{ local('项结果','results') }}</p>
  <p v-if="query&&!results.length">{{ local('没有匹配结果，请尝试其他关键词。','No matches. Try another keyword.') }}</p>
  <ul class="article-list"><li v-for="result in results.slice(0,limit)" :key="result.kind+':'+result.id"><AppLink :path="result.path" :query="result.query">{{ display(result.title) }}</AppLink><small>{{ labels[result.kind] }} · {{ result.id }}</small><p v-if="display(result.description)">{{ display(result.description).slice(0,280) }}</p><p v-if="['technology','industry'].includes(result.kind)" class="article-meta">{{ local('研究页面迁移中','Research page migration pending') }}</p></li></ul>
  <button v-if="results.length>limit" type="button" @click="limit+=40">{{ local('显示更多','Show more') }}</button>
</section></template>
