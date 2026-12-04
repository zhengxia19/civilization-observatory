<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { locale } from '../app/preferences'
const props = defineProps<{ path: string; query?: Record<string,string> }>()
const to = computed(() => ({ path: props.path, query: { ...props.query, lang: locale.value } }))
</script>
<template><RouterLink :to="to"><slot /></RouterLink></template>
