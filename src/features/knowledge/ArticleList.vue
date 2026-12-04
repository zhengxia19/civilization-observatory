<script setup lang="ts">
import type { Article } from '../../core/catalog'
import AppLink from '../../components/AppLink.vue'
import { display,local } from './text'
defineProps<{entries:Article[]}>()
</script>
<template><ul class="article-list"><li v-for="a in entries" :key="a.id"><AppLink :path="'/knowledge/article/'+a.id">{{ display(a.title) }}</AppLink><small>{{ a.id }}</small><p>{{ display(a.sections[0]?.text).replace(/\[\[(K\d{2}-\d+)\]\]/g,'$1').slice(0,local('160','280')==='160'?160:280) }}</p></li></ul></template>
