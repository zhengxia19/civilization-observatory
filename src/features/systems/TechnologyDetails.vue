<script setup lang="ts">
import {computed} from 'vue'
import type {Technology} from '../../core/systems'
import {techReferences,techCategories,technologyPaths,technologyEdges} from '../../core/systems'
import {relatedTo} from '../../core/catalog'
import AppLink from '../../components/AppLink.vue'
import RelationList from './RelationList.vue'
import {display,local,validSource} from '../knowledge/text'
const props=defineProps<{node:Technology}>()
const emit=defineEmits<{select:[id:string]}>()
const up=computed(()=>technologyPaths(props.node.id,'up')),down=computed(()=>technologyPaths(props.node.id,'down'))
const direct=computed(()=>[...new Set(technologyEdges.filter(e=>e.from===props.node.id&&e.kind!=='support').map(e=>e.to))])
const linked=computed(()=>relatedTo('tech',props.node.id))
</script>
<template><section class="system-detail">
 <p class="eyebrow">{{display(techCategories[node.category])}} · {{node.id}}</p><h2>{{display(node.title)}}</h2><h3>{{local('原理与用途','Principles & uses')}}</h3><p>{{display(node.detail)}}</p><h3>{{local('资源与工程条件','Resources & engineering conditions')}}</h3><p>{{display(node.materials)}}</p>
 <h3>{{local('共同前置条件（全部满足）','Common prerequisites (all required)')}}</h3><RelationList :ids="node.common" mode="technology" @select="emit('select',$event)"/>
 <template v-if="node.routes.length"><h3>{{local('实现路线','Implementation routes')}}</h3><p class="system-note">{{local('路线内部全部满足，路线之间任选其一；模型未穷尽现实方案。','All conditions within a route; any one route suffices. The model is not exhaustive.')}}</p><div v-for="(route,i) in node.routes" :key="i" class="system-group"><strong>{{local('路线','Route')}} {{i+1}}</strong><RelationList :ids="route" mode="technology" @select="emit('select',$event)"/></div></template>
 <h3>{{local('促进因素（非必要）','Supporting factors (optional)')}}</h3><RelationList :ids="node.supports" mode="technology" @select="emit('select',$event)"/>
 <details><summary>{{local('全部候选前置路径','All candidate upstream paths')}} · {{Object.keys(up).length}}</summary><RelationList :paths="up" mode="technology" @select="emit('select',$event)"/></details>
 <h3>{{local('直接后续技术','Direct downstream technologies')}}</h3><RelationList :ids="direct" mode="technology" @select="emit('select',$event)"/>
 <details><summary>{{local('全部候选下游路径','All candidate downstream paths')}} · {{Object.keys(down).length}}</summary><RelationList :paths="down" mode="technology" @select="emit('select',$event)"/></details>
 <h3>{{local('关联知识','Related knowledge')}} · {{linked.length}}</h3><ul><li v-for="a in linked" :key="a.id"><AppLink :path="'/knowledge/article/'+a.id">{{display(a.title)}}</AppLink></li></ul>
 <h3>{{local('参考资料','References')}}</h3><ul v-if="node.refs.length"><li v-for="id in node.refs" :key="id"><a v-if="techReferences[id]&&validSource(techReferences[id]![1])" :href="techReferences[id]![1]" target="_blank" rel="noopener noreferrer">{{techReferences[id]![0]}} ↗</a><span v-else>{{id}}</span></li></ul><p v-else class="system-note">{{local('暂未逐项核查来源','Individual sources not yet verified')}}</p>
 <p class="system-note">{{local('参考资料支持相关原理或历史实例；候选图谱不代表发明顺序或完整工程要求。','References support principles or historical examples; candidate edges are not invention order or exhaustive engineering requirements.')}}</p>
 <AppLink path="/lab/rebuild" :query="{target:node.id}" class="action">{{local('计算该技术的重建路径','Calculate reconstruction path')}} →</AppLink><p class="system-note">{{local('重建工作区在 R05 接入。','Reconstruction workspace connects in R05.')}}</p>
</section></template>
