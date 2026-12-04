<script setup lang="ts">
import { useRoute } from 'vue-router'
import AppLink from '../components/AppLink.vue'
import { t } from '../app/preferences'
const route = useRoute()
</script>
<template>
  <section class="panel">
    <p class="eyebrow">{{ t('preview') }}</p>
    <h1>{{ t(route.meta.title ?? 'home') }}</h1>
    <p v-if="route.name === 'search'">{{ t('searchPending') }}</p>
    <p v-else>{{ t('migration') }}</p>
    <p v-if="route.name === 'search' && typeof route.query.q === 'string'">{{ route.query.q }}</p>
    <p>{{ t('migrationDesc') }}</p>
    <AppLink path="/">{{ t('backHome') }}</AppLink>
  </section>
</template>
