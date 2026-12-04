<script setup lang="ts">
import { computed } from 'vue'
import { sourceFor } from '../../core/catalog'
import { local,validSource } from './text'
const props=defineProps<{articleId:string;ids:string[]}>()
const sources=computed(()=>props.ids.map(id=>({id,source:sourceFor(props.articleId,id)})))
</script>
<template><ul class="reference-list"><li v-for="s in sources" :key="s.id"><a v-if="s.source && validSource(s.source[1])" :href="s.source[1]" target="_blank" rel="noopener noreferrer">{{ s.source[0] }} ↗</a><span v-else>{{ s.id }} · {{ local('来源待核实','Source unverified') }}</span></li></ul></template>
