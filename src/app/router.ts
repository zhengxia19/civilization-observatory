import { createRouter, createWebHashHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { locale, isLocale } from './preferences'
import { sections } from './navigation'
import type { MessageKey } from '../locales/messages'
import { legacyRoute } from './legacy.js'

const migrated = legacyRoute(location.search, location.hash)
if (migrated) history.replaceState(null, '', location.pathname + migrated)

const knowledgePage = () => import('../pages/KnowledgePage.vue')
const atlasPage = () => import('../pages/AtlasPage.vue')
const systemsPage = () => import('../pages/SystemsPage.vue')
const labPage = () => import('../pages/LabPage.vue')
const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('../pages/HomePage.vue'), meta: { title: 'home' } },
  { path: '/knowledge', name: 'knowledge', component: knowledgePage, meta: { title: 'knowledge', section: 'knowledge' } },
  { path: '/knowledge/domain/:id', name: 'domain', component: knowledgePage, meta: { title: 'knowledge', section: 'knowledge' } },
  { path: '/knowledge/article/:id', name: 'article', component: knowledgePage, meta: { title: 'knowledge', section: 'knowledge' } },
  { path: '/atlas', redirect: to => ({ path: '/atlas/world', query: to.query }) },
  { path: '/systems', redirect: to => ({ path: '/systems/technology', query: to.query }) },
  { path: '/lab', redirect: to => ({ path: '/lab/rebuild', query: to.query }) },
  ...sections.flatMap(section => section.children.map(child => ({
    path: child.path, name: child.key, component: section.key === 'atlas' ? atlasPage : section.key === 'systems' ? systemsPage : labPage,
    meta: { title: child.key, section: section.key },
  }))),
  { path: '/search', name: 'search', component: () => import('../pages/SearchPage.vue'), meta: { title: 'searchPage' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../pages/NotFoundPage.vue'), meta: { title: 'missing' } },
]
declare module 'vue-router' {
  interface RouteMeta { title?: MessageKey; section?: string }
}
export const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, saved) {
    if (saved) return saved
    if (to.query.section || to.path === from.path) return false
    return { top: 0 }
  },
})
router.beforeEach(to => {
  const requested = to.query.lang
  if (isLocale(requested)) { locale.value = requested; return true }
  return { path: to.path, query: { ...to.query, lang: locale.value }, hash: to.hash, replace: true }
})
