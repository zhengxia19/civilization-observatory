<script setup lang="ts">
import {computed} from 'vue'
import type {Industry} from '../../core/systems'
import {industryCategories,industryEdges,industries,industryById,inputKinds,pathsFrom,bottlenecks,groupCapacity,presets} from '../../core/systems'
import {relatedTo} from '../../core/catalog'
import {supplySession as state,supplyResult as result,cap,resetSupply,saveSupply,restoreSupply} from './session'
import RelationList from './RelationList.vue'
import AppLink from '../../components/AppLink.vue'
import {display,local} from '../knowledge/text'
const props=defineProps<{node:Industry}>()
const emit=defineEmits<{select:[id:string]}>()
const id=computed(()=>props.node.id),limits=computed(()=>bottlenecks(result.value,id.value)),up=computed(()=>pathsFrom(id.value,'up')),down=computed(()=>pathsFrom(id.value,'down'))
const direct=computed(()=>[...new Set(industryEdges.filter(e=>e.from===id.value).map(e=>e.to))])
const linked=computed(()=>relatedTo('supply',id.value))
const affected=computed(()=>industries.filter(n=>result.value.values[n.id]!<1-1e-6).sort((a,b)=>result.value.values[a.id]!-result.value.values[b.id]!).map(n=>n.id))
const pct=(n:number|undefined)=>n===undefined?'—':(100*n).toFixed(1)+'%'
const delta=(a:number|undefined,b:number|undefined)=>a===undefined||b===undefined?'—':((a-b)>=0?'+':'')+((a-b)*100).toFixed(1)+' pp'
const name=(k:string)=>display(industryById.get(k)?.title)||k
const presetList=computed(()=>[{key:'oil',label:local('石油 -50%','Oil -50%')},{key:'power',label:local('电力 -50%','Power -50%')},{key:'chips',label:local('芯片中断','Chips offline')},{key:'multi',label:local('多能源冲击','Multi-energy shock')}])
function applyPreset(key:string){state.shocks={...presets[key]}}
function slider(e:Event){return Number((e.target as HTMLInputElement).value)/100}
</script>
<template><section class="system-detail">
 <p class="eyebrow">{{display(industryCategories[node.category])}} · {{id}}</p><h2>{{display(node.title)}}</h2>
 <dl class="system-kv"><dt>{{local('剩余产能','Remaining capacity')}}</dt><dd>{{pct(result.values[id])}}</dd><dt>{{local('外部供应上限','External supply cap')}}</dt><dd>{{pct(result.caps[id])}}</dd></dl><p v-if="limits.external" class="system-note">{{local('外部冲击是当前瓶颈','External shock is binding')}}</p>
 <h3>{{local('情景设置','Scenario controls')}}</h3>
 <label class="system-slider">{{local('所选产业供应上限','Selected sector supply cap')}} <strong>{{pct(result.caps[id])}}</strong><input type="range" min="0" max="100" step="1" :value="Math.round((result.caps[id]??1)*100)" @input="cap(id,slider($event))"/></label>
 <label class="system-slider">{{local('全局替代可用度','Global substitute availability')}} <strong>{{pct(state.substitution)}}</strong><input type="range" min="0" max="100" step="1" :value="Math.round(state.substitution*100)" @input="state.substitution=slider($event)"/></label>
 <p class="system-note">{{local('切换产业可叠加冲击；100% 表示无额外限制。预设替换当前冲击，保留替代设置。','Select other sectors to combine shocks; 100% means no extra cap. Presets replace shocks, preserving substitution.')}}</p>
 <div class="system-actions"><button v-for="p in presetList" :key="p.key" @click="applyPreset(p.key)">{{p.label}}</button><button @click="resetSupply">{{local('清除当前情景','Reset scenario')}}</button></div>
 <div v-for="(v,k) in state.shocks" :key="k" class="shock-row"><button @click="emit('select',k)">{{name(k)}} · {{pct(v)}}</button><button :aria-label="local('移除冲击','Remove shock')+' '+name(k)" @click="cap(k,1)">×</button></div>
 <h3>{{local('情景比较','Scenario comparison')}}</h3><div class="system-actions"><button @click="saveSupply">{{local('保存当前为对照','Save comparison')}}</button><template v-if="state.saved"><button @click="restoreSupply">{{local('恢复对照','Restore comparison')}}</button><button @click="state.saved=null">{{local('删除对照','Clear comparison')}}</button></template></div>
 <dl v-if="state.saved" class="system-kv"><dt>{{local('对照所选产能','Comparison capacity')}}</dt><dd>{{pct(state.saved.result.values[id])}}</dd><dt>{{local('所选变化','Selected delta')}}</dt><dd>{{delta(result.values[id],state.saved.result.values[id])}}</dd><dt>{{local('平均变化','Mean delta')}}</dt><dd>{{delta(result.mean,state.saved.result.mean)}}</dd><dt>{{local('对照受影响节点','Comparison affected')}}</dt><dd>{{state.saved.result.affected}}</dd></dl>
 <h3>{{local('直接投入与替代路线','Direct inputs & substitutes')}}</h3><p v-if="!node.groups.length" class="system-note">{{local('此模型中的外部资源节点。','Exogenous resource in this model.')}}</p>
 <div v-for="(g,i) in node.groups" :key="i" class="system-group"><strong>{{display(inputKinds[g.kind])}} · {{g.weight===1?local('必要投入','Essential'):g.weight>=.8?local('关键投入','Critical'):local('部分约束','Partial constraint')}} {{pct(g.weight)}}</strong>
 <RelationList :ids="[g.primary]" mode="industry" :values="result.values" @select="emit('select',$event)"/>
 <template v-if="g.alternatives.length"><p class="system-note">{{local('替代上限（相对基准投入）','Substitute ceilings (relative to baseline input)')}}</p><div v-for="[k,c] in g.alternatives" :key="k" class="shock-row"><button @click="emit('select',k)">{{name(k)}}</button><span>{{pct(c)}}</span></div></template>
 <dl class="system-kv"><dt>{{local('投入可用度','Input availability')}}</dt><dd>{{pct(groupCapacity(g,result.values,state.substitution))}}</dd><dt>{{local('该组产能上限','Group capacity cap')}}</dt><dd>{{pct(result.constraints[id]?.[i]?.value)}}</dd></dl><p v-if="limits.groups.includes(i)" class="system-note">{{local('当前约束瓶颈','Binding constraint')}}</p></div>
 <h3>{{local('直接下游','Direct downstream')}}</h3><RelationList :ids="direct" mode="industry" :values="result.values" @select="emit('select',$event)"/>
 <details><summary>{{local('上游最短路径','Upstream shortest paths')}} · {{Object.keys(up).length}}</summary><RelationList :paths="up" mode="industry" :values="result.values" @select="emit('select',$event)"/></details>
 <details><summary>{{local('下游最短路径','Downstream shortest paths')}} · {{Object.keys(down).length}}</summary><RelationList :paths="down" mode="industry" :values="result.values" @select="emit('select',$event)"/></details>
 <p class="system-note">{{local('结构路径包含潜在替代边，不等于实际冲击路径；循环不重复列节点。','Structural paths include potential substitutes, not necessarily actual propagation; cycles do not repeat nodes.')}}</p>
 <h3>{{local('当前受影响产业','Affected sectors')}} · {{affected.length}}</h3><RelationList :ids="affected" mode="industry" :values="result.values" @select="emit('select',$event)"/>
 <h3>{{local('关联知识','Related knowledge')}} · {{linked.length}}</h3><ul><li v-for="a in linked" :key="a.id"><AppLink :path="'/knowledge/article/'+a.id">{{display(a.title)}}</AppLink></li></ul>
 <h3>{{local('方法与限制','Method & limits')}}</h3><p class="model-formula">c = min(s, minᵍ[1 − wᵍ(1 − aᵍ)])</p><p class="model-formula">aᵍ = max(c_primary, k_alt × u × c_alt, …)</p><p class="system-note">{{local('从外部上限同步迭代至稳定；不同投入取最小值，替代路线取最大值。不考虑共享资源分配、库存、价格、地理贸易、真实投入产出系数及时间滞后。平均值为节点等权指标，非 GDP。','Synchronous fixed-point iteration from external caps; inputs use minimum, substitutes use maximum. No shared resource allocation, inventory, prices, geographic trade, measured input-output coefficients or time lags. Mean is equally weighted, not GDP.')}}</p>
</section></template>
