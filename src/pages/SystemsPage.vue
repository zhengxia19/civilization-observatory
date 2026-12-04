<script setup lang="ts">
import {computed,ref,watch,nextTick} from 'vue'
import {useRoute,useRouter} from 'vue-router'
import AppLink from '../components/AppLink.vue'
import NetworkGraph from '../features/systems/NetworkGraph.vue'
import TechnologyDetails from '../features/systems/TechnologyDetails.vue'
import IndustryDetails from '../features/systems/IndustryDetails.vue'
import {supplyResult} from '../features/systems/session'
import {technologies,industries,technologyEdges,industryEdges,techById,industryById,techCategories,industryCategories,selectGraph} from '../core/systems'
import type {Mode,Scope} from '../core/systems'
import {display,local} from '../features/knowledge/text'
import {locale} from '../app/preferences'
import '../styles/systems.css'
const route=useRoute(),router=useRouter(),graph=ref<InstanceType<typeof NetworkGraph>|null>(null)
const mode=computed<Mode>(()=>route.name==='industry'?'industry':'technology')
const selected=ref('metallurgy'),scope=ref<Scope>('all'),category=ref(-1),query=ref('')
const nodes=computed(()=>mode.value==='technology'?technologies:industries)
const categories=computed(()=>mode.value==='technology'?techCategories:industryCategories)
const edges=computed(()=>mode.value==='technology'?technologyEdges:industryEdges)
const techNode=computed(()=>techById.get(selected.value)),industryNode=computed(()=>industryById.get(selected.value))
const selectedNode=computed(()=>mode.value==='technology'?techNode.value:industryNode.value)
const visible=computed(()=>selectGraph(mode.value,selected.value,scope.value,category.value,supplyResult.value))
const results=computed(()=>{const q=query.value.trim().normalize('NFKC').toLowerCase();return nodes.value.filter(n=>[n.id,...n.title,...('detail' in n?n.detail:[])].join(' ').normalize('NFKC').toLowerCase().includes(q))})
const scopeOptions=computed(()=>[{key:'all',label:local('全部关系','All relations')},{key:'up',label:local('上游路径','Upstream')},{key:'down',label:local('下游路径','Downstream')},mode.value==='technology'?{key:'direct',label:local('直接关系','Direct relations')}:{key:'impact',label:local('冲击范围','Affected')}])
function defaultId(){return mode.value==='technology'?'metallurgy':'oil'}
async function select(id:string,focus=false){if(!nodes.value.some(n=>n.id===id))return;selected.value=id;if(focus){category.value=-1;scope.value='all'}if(route.query.node!==id)await router.push({path:route.path,query:{...route.query,node:id,lang:locale.value}});await nextTick();if(focus)graph.value?.focus(id)}
watch([()=>route.name,()=>route.query.node],async([name,id],previous)=>{
 if(name!==previous?.[0]){scope.value='all';category.value=-1;query.value=''}
 const target=typeof id==='string'&&nodes.value.some(n=>n.id===id)?id:defaultId()
 const changed=selected.value!==target||name!==previous?.[0]
 if(changed){selected.value=target;category.value=-1;scope.value='all';await nextTick();if(typeof id==='string')graph.value?.focus(target)}
},{immediate:true})
function full(){scope.value='all';category.value=-1;nextTick(()=>graph.value?.fit())}
function searchFirst(){const first=results.value[0];if(first)select(first.id,true)}
const pct=(n:number)=>(100*n).toFixed(1)+'%'
</script>
<template><section class="systems-page">
 <p class="eyebrow">{{local('技术与产业','Systems')}}</p><h1>{{mode==='technology'?local('科技树','Technology tree'):local('世界依赖','World dependencies')}}</h1><p class="system-note">{{mode==='technology'?local('候选技术能力关系，不是发明顺序。','Candidate capability relations, not invention order.'):local('静态假设网络，产能为归一化模型指标，不是实测经济数据。','Illustrative static network; normalized capacities are model indicators, not measured economics.')}}</p>
 <nav class="system-tabs" :aria-label="local('图谱模式','Network mode')"><AppLink path="/systems/technology">{{local('科技树','Technology tree')}}</AppLink><AppLink path="/systems/industry">{{local('世界依赖','World dependencies')}}</AppLink></nav>
 <div class="system-metrics"><div><small>{{local('节点','Nodes')}}</small><strong>{{nodes.length}}</strong></div><div><small>{{local('依赖连接','Dependencies')}}</small><strong>{{edges.length}}</strong></div><template v-if="mode==='technology'"><div><small>{{local('技术领域','Domains')}}</small><strong>{{categories.length}}</strong></div><div><small>{{local('当前技术','Selected technology')}}</small><strong>{{display(selectedNode?.title)}}</strong></div></template><template v-else><div><small>{{local('受影响节点','Affected sectors')}}</small><strong>{{supplyResult.affected}}</strong></div><div><small>{{local('平均剩余产能','Mean capacity')}}</small><strong>{{pct(supplyResult.mean)}}</strong></div></template></div>
 <div class="systems-workspace">
  <div class="systems-main">
   <div class="system-actions"><label>{{local('显示范围','Scope')}} <select v-model="scope"><option v-for="o in scopeOptions" :key="o.key" :value="o.key">{{o.label}}</option></select></label><label v-if="mode==='technology'">{{local('技术领域','Domain')}} <select v-model.number="category"><option :value="-1">{{local('全部领域','All domains')}}</option><option v-for="(c,i) in categories" :key="i" :value="i">{{display(c)}}</option></select></label><button @click="full">{{local('全图','Full graph')}}</button><button @click="graph?.focus()">{{local('定位所选','Focus selection')}}</button></div>
   <NetworkGraph ref="graph" :nodes="visible.nodes" :edges="visible.edges" :categories="categories" :mode="mode" :selected="selected" :values="mode==='industry'?supplyResult.values:undefined" @select="select"/>
   <div class="system-legend"><span><i class="required"/> {{mode==='technology'?local('必要条件','Required'):local('主要投入','Primary input')}}</span><span><i class="alternative"/> {{mode==='technology'?local('替代路线','Alternative'):local('替代投入','Substitute')}}</span><span v-if="mode==='technology'"><i class="support"/> {{local('促进因素','Support')}}</span><template v-else><span>{{local('绿色：基准 / 黄色：下降 / 红色：严重下降','Green: baseline / amber: reduced / red: severe')}}</span></template></div>
   <p class="system-note">{{visible.nodes.length}} {{local('个可见节点','visible nodes')}} · {{visible.edges.length}} {{local('条连接','edges')}}<template v-if="mode==='industry'"> · {{supplyResult.converged?local('已收敛','Converged'):local('未收敛：暂定结果','Not converged: provisional')}} · {{supplyResult.iterations}} {{local('轮','iterations')}}</template></p>
   <p class="system-note">{{local('箭头从前置条件或供应方指向使用方。拖拽平移，滚轮缩放，双击定位；也可使用下方列表。','Arrows point from prerequisites or suppliers to users. Drag to pan, scroll to zoom, double click to focus; list navigation is also available.')}}</p>
   <form class="system-search" role="search" @submit.prevent="searchFirst"><input type="search" v-model="query" :aria-label="local('检索节点','Find nodes')" :placeholder="local('检索节点名称或 ID','Search name or ID')"/><button type="submit">{{local('定位','Locate')}}</button></form><ul class="system-node-list"><li v-for="n in results" :key="n.id"><button type="button" :class="{active:n.id===selected}" @click="select(n.id,true)">{{display(n.title)}} <small>{{n.id}}</small></button></li></ul><p v-if="!results.length" role="status">{{local('没有匹配节点','No matching nodes')}}</p>
  </div>
  <aside class="systems-inspector"><TechnologyDetails v-if="mode==='technology'&&techNode" :node="techNode" @select="id=>select(id,true)"/><IndustryDetails v-else-if="mode==='industry'&&industryNode" :node="industryNode" @select="id=>select(id,true)"/></aside>
 </div>
</section></template>
