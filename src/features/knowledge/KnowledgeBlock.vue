<script setup lang="ts">
import { computed } from 'vue'
import InlineText from './InlineText.vue'
import { display,local } from './text'
import type { Block } from '../../core/catalog'
const props=defineProps<{block:Block}>()
const images=import.meta.glob('../../../assets/knowledge/**/*.{svg,png,jpg,jpeg,webp}',{eager:true,query:'?url',import:'default'}) as Record<string,string>
const imageUrl=computed(()=>{
  const b=props.block
  return b.type==='diagram'||b.type==='figure'?images['../../../'+b.src]:undefined
})
</script>
<template>
  <div v-if="block.type==='table'" class="table-scroll" tabindex="0" :aria-label="local('知识数据表','Knowledge data table')">
    <table><thead><tr><th v-for="(cell,i) in block.headers" :key="i" scope="col"><InlineText :value="cell" /></th></tr></thead><tbody><tr v-for="(row,i) in block.rows" :key="i"><td v-for="(cell,j) in row" :key="j"><InlineText :value="cell" /></td></tr></tbody></table>
  </div>
  <figure v-else-if="block.type==='formula'" class="formula"><pre>{{ display(block.value) }}</pre><figcaption v-if="block.caption"><InlineText :value="block.caption" /></figcaption></figure>
  <figure v-else-if="block.type==='diagram'||block.type==='figure'">
    <img v-if="imageUrl" :src="imageUrl" :alt="display(block.alt)" loading="lazy" />
    <p v-else>{{ local('图示资源未找到','Illustration unavailable') }}: {{ block.src }}</p>
    <figcaption><InlineText :value="block.caption" /><template v-if="block.credit"> · <InlineText :value="block.credit" /></template></figcaption>
  </figure>
</template>
