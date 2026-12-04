<script setup lang="ts">
import AppLink from '../components/AppLink.vue'
import { sections } from '../app/navigation'
import { t } from '../app/preferences'
const descriptions = {
  knowledge: 'knowledgeDesc', atlas: 'atlasDesc', systems: 'systemsDesc', lab: 'labDesc',
} as const
</script>
<template>
  <section class="hero">
    <p class="eyebrow">{{ t('preview') }}</p>
    <h1>{{ t('headline') }}</h1>
    <p>{{ t('intro') }}</p>
    <AppLink path="/knowledge" class="action">{{ t('explore') }} <span aria-hidden="true">→</span></AppLink>
  </section>
  <section class="section-grid" :aria-label="t('explore')">
    <AppLink v-for="section in sections" :key="section.key" :path="section.path" class="entry-card">
      <h2>{{ t(section.key) }} <span aria-hidden="true">→</span></h2>
      <p>{{ t(descriptions[section.key]) }}</p>
    </AppLink>
  </section>
</template>
