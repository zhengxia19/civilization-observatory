<script setup lang="ts">
import {computed,ref} from 'vue'
import {seriesPath} from '../../core/lab'
import type {Config} from '../../core/lab'
import {local} from '../knowledge/text'
import {num} from './labels'
type Series={name:string;color:string;rows:{time:number;values:Config}[]}
const props=defineProps<{series:Series[];indicator:string;title:string;from:number;to:number;selected?:number;independent?:boolean}>()
const emit=defineEmits<{select:[year:number]}>()
const svg=ref<SVGSVGElement|null>(null)
const maxFor=(s:Series)=>Math.max(1,...s.rows.map(r=>r.values[props.indicator]??0))*1.05
const max=computed(()=>Math.max(1,...props.series.map(maxFor)))
const x=(t:number)=>70+(t-props.from)/Math.max(1,props.to-props.from)*670
const y=(v:number,ceiling=max.value)=>275-v/ceiling*235
const ticks=computed(()=>[0,1,2,3,4].map(i=>Math.round(props.from+(props.to-props.from)*i/4)).filter((v,i,a)=>a.indexOf(v)===i))
function select(e:MouseEvent){const m=svg.value?.getScreenCTM();if(!m)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());emit('select',Math.max(props.from,Math.min(props.to,Math.round(props.from+(p.x-70)/670*(props.to-props.from)))))}
</script>
<template><figure class="lab-chart"><figcaption>{{title}}</figcaption><svg ref="svg" viewBox="0 0 780 320" role="img" :aria-label="title" @click="select">
<g v-for="i in [0,1,2,3,4,5]" :key="i"><path :d="'M70 '+y(max*i/5)+' H740'" stroke="var(--border)"/><text v-if="!independent" x="62" :y="y(max*i/5)+4" text-anchor="end">{{num(max*i/5)}}</text></g>
<text v-for="t in ticks" :key="t" :x="x(t)" y="299" text-anchor="middle">{{t}}</text>
<g v-for="s in series" :key="s.name"><path :d="seriesPath(s.rows,indicator,x,v=>y(v,independent?maxFor(s):max))" :stroke="s.color" fill="none" stroke-width="2.3"/><circle v-if="s.rows.length===1" :cx="x(s.rows[0]!.time)" :cy="y(s.rows[0]!.values[indicator]??0,independent?maxFor(s):max)" r="3" :fill="s.color"/></g>
<path v-if="selected!==undefined" :d="'M'+x(selected)+' 40 V275'" stroke="var(--muted)" stroke-dasharray="4 4"/>
<template v-for="s in series" :key="'point'+s.name"><circle v-if="selected!==undefined&&s.rows.some(r=>r.time===selected)" :cx="x(selected)" :cy="y(s.rows.find(r=>r.time===selected)?.values[indicator]??0,independent?maxFor(s):max)" :fill="s.color" r="4"/></template>
</svg><div class="lab-legend"><span v-for="s in series" :key="s.name"><i :style="{background:s.color}"/>{{s.name}}</span></div><small v-if="independent">{{local('各序列独立归一化，不可比较绝对高度。','Each series is independently normalized; heights are not directly comparable.')}}</small></figure></template>
