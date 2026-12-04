<script setup lang="ts">
import {computed} from 'vue'
import type {Paths,Mode} from '../../core/systems'
import {techById,industryById} from '../../core/systems'
import {display,local} from '../knowledge/text'
const props=defineProps<{ids?:string[];paths?:Paths;mode:Mode;values?:Record<string,number>}>()
const emit=defineEmits<{select:[id:string]}>()
const rows=computed(()=>props.paths?Object.entries(props.paths).sort((a,b)=>a[1].length-b[1].length||a[0].localeCompare(b[0])):(props.ids??[]).map(id=>[id,[id]] as [string,string[]]))
const name=(id:string)=>display((props.mode==='technology'?techById:industryById).get(id)?.title)||id
</script>
<template><ul v-if="rows.length" class="relation-list"><li v-for="[id,path] in rows" :key="id"><button type="button" @click="emit('select',id)"><span>{{path.map(name).join(' → ')}}</span><small v-if="values">{{((values[id]??1)*100).toFixed(1)}}%</small></button></li></ul><p v-else class="system-note">{{local('无已建模关联','No modeled relations')}}</p></template>
