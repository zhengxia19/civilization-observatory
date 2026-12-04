const zh = {
  brand: '文明观测站', home: '首页', knowledge: '知识百科', atlas: '地理与历史',
  systems: '技术与产业', lab: '仿真研究', world: '世界观测', history: '文明演化',
  technology: '科技树', industry: '世界依赖', rebuild: '文明重建', future: '未来推演',
  knowledgeDesc: '从资源获取、工艺方法到现代工程，循着知识关系探索文明。',
  atlasDesc: '在地理空间和历史时间中理解文明的形成与演变。',
  systemsDesc: '探索技术前置条件、产业网络、资源约束及替代路线。',
  labDesc: '调整假设并比较文明重建和未来发展的情景。',
  headline: '理解文明如何形成、运行与发展',
  intro: '知识、历史、技术与研究工具的统一入口。',
  explore: '探索领域', research: '交互研究', navigation: '主导航', subnavigation: '功能导航',
  language: '界面语言', theme: '显示主题', auto: '跟随系统', light: '浅色', dark: '深色',
  menu: '菜单', skip: '跳到主要内容', preview: 'V0.3 开发预览',
  migration: '该模块正在迁移。此分支不是正式发布版本。',
  migrationDesc: '现有知识与计算模型均保留在仓库中，本阶段只建立统一页面框架。',
  backHome: '返回首页', missing: '页面不存在', missingDesc: '此地址未对应有效页面。',
  error: '页面加载失败', errorDesc: '请返回首页重试。', reload: '重新加载',
  search: '全站搜索', searchPending: '全站检索将在知识迁移阶段接入。',
  searchPage: '搜索', clear: '清除', sourceNote: '区分事实、证据、假设与模型结果。',
} as const
type MessageKey = keyof typeof zh
const en: Record<MessageKey, string> = {
  brand: 'Civilization Observatory', home: 'Home', knowledge: 'Knowledge', atlas: 'Atlas',
  systems: 'Systems', lab: 'Research lab', world: 'World atlas', history: 'Civilization history',
  technology: 'Technology tree', industry: 'World dependencies', rebuild: 'Reconstruction', future: 'Future scenarios',
  knowledgeDesc: 'Explore resources, processes and engineering through connected knowledge.',
  atlasDesc: 'Understand civilization across geography and historical time.',
  systemsDesc: 'Explore technology prerequisites, industry networks, resource constraints and alternatives.',
  labDesc: 'Adjust assumptions and compare reconstruction and future scenarios.',
  headline: 'Understand how civilizations form, operate and evolve',
  intro: 'One place for knowledge, history, technology and research tools.',
  explore: 'Explore knowledge', research: 'Interactive research', navigation: 'Main navigation', subnavigation: 'Section navigation',
  language: 'Language', theme: 'Theme', auto: 'System', light: 'Light', dark: 'Dark',
  menu: 'Menu', skip: 'Skip to main content', preview: 'V0.3 development preview',
  migration: 'This module is being migrated. This branch is not a production release.',
  migrationDesc: 'Existing knowledge and calculation models remain in the repository. This stage establishes the common application shell.',
  backHome: 'Back to home', missing: 'Page not found', missingDesc: 'This address does not match an available page.',
  error: 'Page failed to load', errorDesc: 'Return to the home page and try again.', reload: 'Reload',
  search: 'Site search', searchPending: 'Site-wide search will be connected during knowledge migration.',
  searchPage: 'Search', clear: 'Clear', sourceNote: 'Distinguish facts, evidence, assumptions and model results.',
}
export const messages = { zh, en } as const
export type { MessageKey }
export type Locale = keyof typeof messages
