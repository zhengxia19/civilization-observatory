<script setup lang="ts">
import { computed, nextTick, onErrorCaptured, ref, watch, watchEffect } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import AppLink from '../components/AppLink.vue'
import { sections } from './navigation'
import { chooseLocale, isLocale, locale, theme, t } from './preferences'

const route = useRoute()
const router = useRouter()
const main = ref<HTMLElement | null>(null)
const menuOpen = ref(false)
const failure = ref(false)
const section = computed(() => sections.find(item => item.key === route.meta.section))
const searchQuery = ref('')
const pageTitle = computed(() => t(route.meta.title ?? 'home'))
const changeLanguage = async (event: Event) => {
  const value = (event.target as HTMLSelectElement).value
  if (!isLocale(value)) return
  chooseLocale(value)
  await router.replace({ path: route.path, query: { ...route.query, lang: value }, hash: route.hash })
}
const search = async () => {
  const q = searchQuery.value.trim()
  await router.push({ path: '/search', query: { lang: locale.value, ...(q ? { q } : {}) } })
}
watch(() => route.path, async () => {
  menuOpen.value = false
  failure.value = false
  await nextTick()
  main.value?.focus({ preventScroll: true })
})
watch(() => route.query.q, value => { searchQuery.value = typeof value === 'string' ? value : '' }, { immediate: true })
watchEffect(() => { document.title = pageTitle.value + ' · ' + t('brand') })
onErrorCaptured(error => { console.error(error); failure.value = true; return false })
function reload() { window.location.reload() }
</script>
<template>
  <a href="#main-content" class="skip-link" @click.prevent="main?.focus()">{{ t('skip') }}</a>
  <header class="site-header">
    <div class="header-inner">
      <AppLink path="/" class="brand">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" stroke="currentColor" stroke-width="1.4"/>
          <ellipse cx="16" cy="16" rx="6" ry="13" stroke="currentColor" stroke-width="1.2" transform="rotate(35 16 16)"/>
          <path d="M3 16h26M7 8l18 16" stroke="currentColor" stroke-width="1.2"/>
        </svg>
        <span>{{ t('brand') }}</span>
      </AppLink>
      <form class="site-search" role="search" @submit.prevent="search">
        <input v-model="searchQuery" type="search" :aria-label="t('search')" :placeholder="t('search')" />
        <button type="submit">{{ t('searchPage') }}</button>
      </form>
      <div class="preferences">
        <select :aria-label="t('language')" :value="locale" @change="changeLanguage">
          <option value="zh">简体中文</option><option value="en">English</option>
        </select>
        <select v-model="theme" :aria-label="t('theme')">
          <option value="auto">{{ t('auto') }}</option><option value="light">{{ t('light') }}</option><option value="dark">{{ t('dark') }}</option>
        </select>
        <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="main-nav" @click="menuOpen = !menuOpen">{{ t('menu') }}</button>
      </div>
    </div>
    <nav id="main-nav" class="primary-nav" :class="{ open: menuOpen }" :aria-label="t('navigation')">
      <AppLink path="/" :class="{ selected: route.path === '/' }">{{ t('home') }}</AppLink>
      <AppLink v-for="item in sections" :key="item.key" :path="item.path" :class="{ selected: route.meta.section === item.key }">{{ t(item.key) }}</AppLink>
    </nav>
  </header>
  <div class="page-layout" :class="{ 'with-sidebar': section && section.children.length }">
    <aside v-if="section && section.children.length" class="section-sidebar">
      <nav :aria-label="t('subnavigation')">
        <h2>{{ t(section.key) }}</h2>
        <AppLink v-for="child in section.children" :key="child.key" :path="child.path">{{ t(child.key) }}</AppLink>
      </nav>
    </aside>
    <main ref="main" id="main-content" tabindex="-1" class="page-main">
      <div v-if="failure" role="alert" class="panel">
        <h1>{{ t('error') }}</h1><p>{{ t('errorDesc') }}</p>
        <AppLink path="/">{{ t('backHome') }}</AppLink>
        <button type="button" @click="reload">{{ t('reload') }}</button>
      </div>
      <RouterView v-else />
    </main>
  </div>
  <footer class="site-footer"><span>{{ t('brand') }} · {{ t('preview') }}</span><span>{{ t('sourceNote') }}</span></footer>
</template>
