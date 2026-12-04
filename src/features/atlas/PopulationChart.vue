<script setup lang="ts">
import { computed } from 'vue'
import { populationInRange,yearIndex,indexYear } from '../../core/atlas'
import { local } from '../knowledge/text'
const props=defineProps<{from:number;to:number;year:number}>()
const data=computed(()=>populationInRange(props.from,props.year))
const x=(y:number)=>60+(yearIndex(y)-yearIndex(props.from))/Math.max(1,yearIndex(props.to)-yearIndex(props.from))*710
const y=(n:number)=>270-n/8000*235
const ticks=computed(()=>Array.from({length:4},(_,i)=>indexYear(Math.round(yearIndex(props.from)+(yearIndex(props.to)-yearIndex(props.from))*i/3))))
const date=(n:number)=>n<0?local('前'+(-n),(-n)+' BCE'):String(n)
</script>
<template><figure class="population-figure"><figcaption>{{ local('全球人口估计 · 百万人 · 仅离散观测','Global population estimates · millions · discrete observations only') }}</figcaption><svg viewBox="0 0 800 320" role="img" :aria-label="local('全球人口离散估计图','Discrete global population estimates')"><g v-for="v in [0,2000,4000,6000,8000]" :key="v"><path :d="'M60 '+y(v)+' H770'" stroke="var(--border)"/><text x="50" :y="y(v)+4" text-anchor="end">{{v}}</text></g><text v-for="(v,i) in ticks" :key="v" :x="x(v)" y="296" :text-anchor="i===0?'start':i===3?'end':'middle'">{{date(v)}}</text><circle v-for="p in data" :key="p.year" :cx="x(p.year)" :cy="y(p.millions)" r="5" fill="var(--accent)"><title>{{ date(p.year) }}: {{p.millions}} {{local('百万人','million')}}</title></circle><text v-if="!data.length" x="400" y="160" text-anchor="middle">{{local('当前范围无估计','No estimates in this range')}}</text></svg></figure></template>
