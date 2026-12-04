<script setup lang="ts">
import AppLink from '../components/AppLink.vue'
import { t } from '../app/preferences'
</script>
<template>
  <section class="panel"><p class="eyebrow">404</p><h1>{{ t('missing') }}</h1><p>{{ t('missingDesc') }}</p><AppLink path="/">{{ t('backHome') }}</AppLink></section>
</template>
