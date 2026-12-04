<script setup lang="ts">
import { computed } from 'vue'
import AppLink from '../../components/AppLink.vue'
import { articleById } from '../../core/catalog'
import type { Cell } from '../../core/catalog'
import { display } from './text'
const props=defineProps<{value:Cell|undefined}>()
const parts=computed(()=>display(props.value).split(/(\[\[K\d{2}-\d+\]\])/g).map(text=>{
  const id=text.match(/^\[\[(K\d{2}-\d+)\]\]$/)?.[1]
  const article=id?articleById.get(id):undefined
  return {text,article}
}))
</script>
<template><template v-for="(p,i) in parts" :key="i"><AppLink v-if="p.article" :path="'/knowledge/article/'+p.article.id">{{ display(p.article.title) }}</AppLink><template v-else>{{ p.text }}</template></template></template>
