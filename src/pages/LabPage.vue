<script setup lang="ts">
import {computed,watch,onBeforeUnmount} from 'vue'
import {useRoute} from 'vue-router'
import AppLink from '../components/AppLink.vue'
import RebuildPanel from '../features/lab/RebuildPanel.vue'
import FuturePanel from '../features/lab/FuturePanel.vue'
import {pause,target} from '../features/lab/session'
import {techById} from '../core/systems'
import {local} from '../features/knowledge/text'
import '../styles/lab.css'
const route=useRoute(),mode=computed(()=>route.name==='future'?'future':'rebuild')
watch([mode,()=>route.query.target],([m,id])=>{if(m==='future')pause();else if(typeof id==='string'&&techById.has(id)){pause();target(id)}},{immediate:true})
onBeforeUnmount(pause)
</script>
<template><section class="lab-page"><p class="eyebrow">{{local('仿真研究','Research lab')}}</p><h1>{{mode==='rebuild'?local('文明重建','Civilization reconstruction'):local('未来推演','Future scenarios')}}</h1><p class="lab-note">{{mode==='rebuild'?local('聚合月步长模型：设定条件，分配工作，建设设施并推进技术。所有参数为假设。','Aggregate monthly model: set conditions, allocate labor, construct facilities and develop technology. All parameters are assumed.'):local('年度情景模型：人口、资源、技术与产业约束。所有初始量与系数均为假设，不是全球预测。','Annual scenario model: population, resources, technology and industry constraints. All initial quantities and coefficients are assumptions, not global forecasts.')}}</p><nav class="lab-tabs" :aria-label="local('研究模式','Research mode')"><AppLink path="/lab/rebuild">{{local('文明重建','Reconstruction')}}</AppLink><AppLink path="/lab/future">{{local('未来推演','Future scenarios')}}</AppLink></nav><RebuildPanel v-if="mode==='rebuild'"/><FuturePanel v-else/></section></template>
